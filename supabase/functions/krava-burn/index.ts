import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { createKravaClient, createKravaPlatformClient } from "npm:@kravalabs/api-client";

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

    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Step 1: Provision / refresh the user to get a valid userToken.
    const platform = createKravaPlatformClient({ appKey: kravaAppKey });
    const { userToken } = await platform.users.getOrCreate(userData.user.id);

    // Step 2: Create a user-scoped client authenticated with the userToken.
    // The x-privy-token header is set via the getToken callback — this is the
    // documented pattern from createKravaClient in the SDK.
    const userClient = createKravaClient({
      getToken: () => userToken,
    });

    // Step 3: Clear all Krava memories for this user.
    // memory.clear() is the documented method on KravaClient.
    const result = await userClient.memory.clear();

    return new Response(JSON.stringify({ cleared: true, message: result.message ?? null }), {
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
