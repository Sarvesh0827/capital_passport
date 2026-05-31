import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { createKravaPlatformClient } from "npm:@kravalabs/api-client";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const KRAVA_BASE_URL = "https://krava.io";

/**
 * Read the /api/platform/chat SSE stream and collect all text chunks.
 *
 * Frame format (OpenAPI spec, each on a `data:` prefixed line):
 *   {"chatId":"<id>"}   — emitted first, ignored
 *   {"text":"<chunk>"}  — repeated text delta, collected
 *   [DONE]              — stream end
 */
async function readPlatformChatStream(response: Response): Promise<string> {
  if (!response.body) throw new Error("Krava returned an empty response body");

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let fullText = "";
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      const raw = line.startsWith("data: ") ? line.slice(6).trim() : line.trim();
      if (!raw || raw === "[DONE]") continue;
      try {
        const frame = JSON.parse(raw) as Record<string, unknown>;
        if (typeof frame.text === "string") fullText += frame.text;
      } catch {
        // Ignore non-JSON SSE comment lines
      }
    }
  }

  return fullText;
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const kravaAppKey = Deno.env.get("KRAVA_APP_KEY");

    if (!kravaAppKey) {
      return new Response(JSON.stringify({ error: "KRAVA_APP_KEY is not set on this project" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const authHeader = req.headers.get("Authorization") ?? "";
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    // Body shape: { messages, mode, anonymousId? }
    // anonymousId is a browser-generated UUID stored in localStorage by the
    // frontend — used to give each visitor a unique Krava user in live mode
    // when Supabase auth is not active.
    const body = await req.json() as {
      messages: Array<{ role: string; content: string }>;
      mode?: string;
      anonymousId?: string;
    };
    const { messages, anonymousId } = body;

    if (!messages?.length) {
      return new Response(JSON.stringify({ error: "messages array is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Resolve externalUserId in priority order:
    //   1. Supabase-authenticated user ID (most stable, server-verified)
    //   2. Browser-generated anonymous ID from request body
    //   3. Session-scoped UUID (last resort — at least unique per request)
    let externalUserId = anonymousId ?? `session-${crypto.randomUUID()}`;
    const { data: userData } = await supabase.auth.getUser();
    if (userData?.user?.id) {
      externalUserId = userData.user.id;
    }

    // Step 1 — Provision or refresh the Krava user.
    // createKravaPlatformClient calls POST /api/platform/users with
    // Authorization: Bearer appKey (handled internally by the SDK).
    // Returns { userId, userToken, isNew }.
    const platform = createKravaPlatformClient({ appKey: kravaAppKey });
    const { userToken } = await platform.users.getOrCreate(externalUserId);

    // Step 2 — Map messages array to /api/platform/chat fields.
    // /api/platform/chat takes:
    //   message (string, required) — the user turn
    //   system  (string, optional) — per-call system prompt override
    // Capital Passport sends role:"system" for the persona and role:"user"
    // for the full analysis prompt + embedded JSON context.
    const systemContent = messages
      .filter((m) => m.role === "system")
      .map((m) => m.content)
      .join("\n\n");

    const userContent = messages
      .filter((m) => m.role === "user")
      .map((m) => m.content)
      .join("\n\n");

    if (!userContent) {
      return new Response(JSON.stringify({ error: "No user message found in messages array" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Step 3 — POST to /api/platform/chat.
    // Auth: x-privy-token header (OpenAPI securityScheme: userToken, name: x-privy-token).
    // The message field has maxLength: 3000. The system field has no documented limit.
    // Capital Passport prompts embed a full JSON business context in the user message,
    // which easily exceeds 3000 chars. When that happens, move the heavy context into
    // system (no limit) and use a short trigger phrase as message.
    const MESSAGE_CHAR_LIMIT = 2800; // stay safely under the 3000 cap

    let finalSystem: string;
    let finalMessage: string;

    if (userContent.length > MESSAGE_CHAR_LIMIT) {
      // Combine system persona + full user context into system field
      finalSystem = [systemContent, userContent].filter(Boolean).join("\n\n");
      finalMessage = "Generate the response based on the full context provided in your system prompt.";
    } else {
      finalSystem = systemContent;
      finalMessage = userContent;
    }

    const chatResponse = await fetch(`${KRAVA_BASE_URL}/api/platform/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-privy-token": userToken,
      },
      body: JSON.stringify({
        message: finalMessage,
        ...(finalSystem ? { system: finalSystem } : {}),
      }),
    });

    if (!chatResponse.ok) {
      const errorText = await chatResponse.text();
      throw new Error(`Krava /api/platform/chat ${chatResponse.status}: ${errorText}`);
    }

    // Step 4 — Read SSE stream and return collected text.
    const text = await readPlatformChatStream(chatResponse);

    return new Response(JSON.stringify({ text }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
