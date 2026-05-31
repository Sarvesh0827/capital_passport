import { supabase, isSupabaseConfigured } from "../supabase/client";
import {
  DEMO_LENDER_MEMO_MARKDOWN,
  DEMO_OWNER_REPORT_MARKDOWN,
  DEMO_PRIVACY_SCAN,
  type PrivacyScanResult,
} from "../capital/demoReports";
import type { KravaGenerateOptions } from "./kravaMessages";

export const isKravaConfigured = isSupabaseConfigured;

export const KRAVA_SETUP_STEPS =
  "To enable live Krava analysis: set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY, add KRAVA_APP_KEY to Supabase secrets, and deploy the edge functions.";

// ---------------------------------------------------------------------------
// Anonymous ID — gives each browser visitor a stable, unique Krava identity
// when Supabase auth is not active. Stored in localStorage so it persists
// across page reloads. The edge function uses this as the externalUserId
// fallback rather than one shared hardcoded string.
// ---------------------------------------------------------------------------
const ANON_ID_KEY = "cp_anon_id";

function getOrCreateAnonymousId(): string {
  try {
    const stored = localStorage.getItem(ANON_ID_KEY);
    if (stored) return stored;
    const id = `anon-${crypto.randomUUID()}`;
    localStorage.setItem(ANON_ID_KEY, id);
    return id;
  } catch {
    // localStorage unavailable (SSR, private mode, etc.) — return a session-scoped ID
    return `anon-${crypto.randomUUID()}`;
  }
}

function simulateDelay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function generateDemoFallback(mode: KravaGenerateOptions["mode"]): Promise<string> {
  await simulateDelay(1800);
  if (mode === "lender_memo") return DEMO_LENDER_MEMO_MARKDOWN;
  if (mode === "privacy_scan") return JSON.stringify(DEMO_PRIVACY_SCAN);
  return DEMO_OWNER_REPORT_MARKDOWN;
}

// Parse the raw Krava text response for a privacy scan into a PrivacyScanResult.
// Krava is instructed to return JSON only, but may occasionally wrap it in
// markdown fences — this strips those before parsing.
export function parsePrivacyScanResponse(raw: string): PrivacyScanResult {
  const trimmed = raw.trim();
  // Strip markdown code fences if present
  const jsonStr = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();
  const parsed = JSON.parse(jsonStr) as Partial<PrivacyScanResult>;
  return {
    high: Array.isArray(parsed.high) ? parsed.high : [],
    medium: Array.isArray(parsed.medium) ? parsed.medium : [],
    low: Array.isArray(parsed.low) ? parsed.low : [],
    reasoning: parsed.reasoning && typeof parsed.reasoning === "object" ? parsed.reasoning : {},
  };
}

export async function generateWithKrava(options: KravaGenerateOptions): Promise<string> {
  if (!isKravaConfigured || !supabase) {
    return generateDemoFallback(options.mode);
  }

  const { data: sessionData } = await supabase.auth.getSession();
  const accessToken = sessionData.session?.access_token;

  // Pass the browser-generated anonymous ID so the edge function can provision
  // a unique Krava user per visitor when Supabase auth is not active.
  const body: KravaGenerateOptions = {
    ...options,
    anonymousId: getOrCreateAnonymousId(),
  };

  const { data, error } = await supabase.functions.invoke("krava-chat", {
    body,
    headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined,
  });

  if (error) {
    // When Krava is configured, throw the real error so the UI shows what
    // actually went wrong. Never silently return Amani Cold Chain demo data
    // when the user has provided their own business values.
    throw new Error(
      error.message || "Krava analysis failed. Check your edge function deployment and KRAVA_APP_KEY secret.",
    );
  }

  // Also surface Krava-level errors returned in the response body
  if (data?.error) {
    throw new Error(String(data.error));
  }

  if (typeof data === "string") return data;
  if (data?.text) return data.text as string;
  if (data?.content) return data.content as string;
  if (data?.message) return data.message as string;
  return JSON.stringify(data, null, 2);
}
