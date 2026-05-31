export type KravaChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type KravaGenerateOptions = {
  messages: KravaChatMessage[];
  mode?: "private_analysis" | "lender_memo" | "privacy_scan" | "general";
  /** Browser-generated anonymous ID — sent so the edge function can provision
   *  a stable per-visitor Krava user when Supabase auth is not active. */
  anonymousId?: string;
};
