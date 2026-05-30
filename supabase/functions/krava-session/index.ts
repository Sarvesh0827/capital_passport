import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { createKravaPlatformClient } from "npm:@kravalabs/api-client";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const kravaAppKey = Deno.env.get("KRAVA_APP_KEY");

    if (!kravaAppKey) {
      return new Response(JSON.stringify({ error: "KRAVA_APP_KEY is not set" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const authHeader = req.headers.get("Authorization") ?? "";
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    // Accept an optional anonymousId from the request body.
    // The frontend generates this once and stores it in localStorage so each
    // browser visitor gets a stable, unique Krava identity without Supabase auth.
    let anonymousId: string | undefined;
    try {
      const body = await req.json() as { anonymousId?: string };
      anonymousId = body.anonymousId;
    } catch {
      // GET requests or bodies with no JSON are fine — anonymousId stays undefined
    }

    // Resolve externalUserId in priority order:
    //   1. Supabase-authenticated user ID (most stable, server-verified)
    //   2. Browser-generated anonymous ID sent in the request body
    //   3. Session-scoped fallback (only if caller sent nothing — safe for demo)
    let externalUserId = anonymousId ?? `session-${crypto.randomUUID()}`;
    const { data: userData } = await supabase.auth.getUser();
    if (userData?.user?.id) {
      externalUserId = userData.user.id;
    }

    // POST /api/platform/users — SDK wraps this with Authorization: Bearer appKey
    // Returns { userId, userToken, isNew }
    const platform = createKravaPlatformClient({ appKey: kravaAppKey });
    const { userToken, userId, isNew } = await platform.users.getOrCreate(externalUserId);

    return new Response(JSON.stringify({ userToken, userId, isNew }), {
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
