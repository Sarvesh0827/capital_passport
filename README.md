# Capital Passport

> Capital without surveillance.

**Capital Passport** is a Krava-powered private AI capital-readiness workspace for entrepreneurs in emerging markets.

---

## 30-second pitch

Many small businesses in emerging markets have real operating signals — mobile-money revenue, freezer utilization, invoice history, repayment records — but accessing capital means exposing sensitive data they cannot afford to share freely.

Capital Passport uses **Krava privacy infrastructure** to analyze that data privately, generate an owner-facing capital-readiness report, and create a lender-ready memo with only the minimum necessary disclosure. The entrepreneur stays in control of what is shared. The lender sees what they need. No raw identifiers exposed unless explicitly approved.

**It is capital access without surveillance.**

---

## What it does

1. **Private owner analysis** — Full revenue trend, cash-flow pattern, repayment capacity estimate, and lender concerns — visible to the entrepreneur only, analyzed through Krava.
2. **Minimum disclosure builder** — A checklist of every field. Sensitive identifiers (customer names, phone numbers, GPS traces, raw transactions) are unchecked by default.
3. **Lender memo** — Generated from only the approved fields. Never invents or includes withheld data.
4. **Privacy receipt** — A downloadable record of what was shared and what was kept private.

---

## Hackathon demo flow (under 3 minutes)

### Fastest path for judges

1. Open the app and click **"Try Demo Business"** — loads Amani Cold Chain and jumps directly to the analysis step.
2. Review the **financial summary cards** — they render instantly without Krava.
3. Click **"Analyze Capital Readiness"** — in demo mode, a pre-written private report appears after a short delay.
4. Click **"Next: Disclosure Builder"** — sensitive fields are unchecked by default.
5. Toggle a few fields to show the privacy control, then click **"Generate Lender Memo"**.
6. Click **"Next: View Privacy Receipt"** — shows disclosed vs. withheld fields side by side.
7. Click **"Download privacy receipt"** to demonstrate the audit trail.

**Total: ~2 minutes. No credentials required.**

---

## Run without Krava credentials (demo mode)

```bash
git clone <repo>
cd capital-passport
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and click **"Try Demo Business"**.

Demo mode shows:
- All financial summary cards (computed locally, no AI)
- Pre-written private owner report for Amani Cold Chain
- Pre-written lender memo (minimum disclosure format)
- Fully functional disclosure builder with real toggle logic
- Privacy receipt with real disclosed/withheld counts

A **"Demo mode"** banner appears at the top of the workspace so it is clear to judges that Krava integration is wired but using pre-written reports.

---

## Enable live Krava analysis

1. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```

2. Fill in Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
   VITE_SUPABASE_PROJECT_ID=your-project-id
   ```

3. Add `KRAVA_APP_KEY` to your Supabase project secrets (Dashboard → Edge Functions → Secrets).

4. Deploy the edge functions:
   ```bash
   supabase functions deploy krava-session
   supabase functions deploy krava-chat
   supabase functions deploy krava-burn
   ```

5. Restart the dev server. The **"Demo mode"** banner disappears and all AI calls go through Krava.

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Charts | Recharts |
| Report rendering | react-markdown |
| CSV upload | PapaParse + Zod |
| Auth + functions | Supabase |
| Private AI | Krava (`@kravalabs/api-client` via edge functions) |

---

## Project structure

```
src/
  config.ts                          App constants and copy
  hooks/
    useCapitalPassport.ts            Single hook — all workspace state
  lib/
    capital/
      types.ts                       Domain types
      demoData.ts                    Amani Cold Chain demo dataset
      demoReports.ts                 Pre-written fallback reports (demo mode)
      metrics.ts                     Financial metrics engine (no AI required)
      disclosure.ts                  Disclosure context builder
      prompts.ts                     Capital Passport AI prompts
      csv.ts                         CSV upload + PapaParse + Zod validation
      export.ts                      Copy to clipboard + download helpers
    krava/
      kravaClient.ts                 Krava edge function caller + demo fallback
      kravaMessages.ts               Message types
    supabase/
      client.ts                      Nullable Supabase client (safe without env vars)
  components/
    layout/    AppShell, Header, Stepper
    landing/   Hero, FeatureCards, HowItWorks, PrivacyArchitectureCard
    workspace/ BusinessProfileForm, DemoDatasetPanel, DataUploadPanel,
               FinancialSummaryCards, PrivateAnalysisPanel, DemoModeBanner,
               DisclosureBuilder, LenderMemoPanel, PrivacyReceipt
  routes/
    LandingPage.tsx
    WorkspacePage.tsx
supabase/functions/
  krava-session/    Provisions Krava user token per Supabase user
  krava-chat/       Routes messages to Krava and returns AI output
  krava-burn/       Burns Krava memory for a user
```

---

## Privacy and responsible finance

Capital Passport:

- Does **not** approve or reject loans
- Does **not** generate formal credit scores
- Does **not** guarantee funding
- Does **not** recommend predatory debt
- Does **not** log raw uploaded financial data in production
- Does **not** include customer names, phone numbers, account identifiers, or GPS traces in shareable outputs by default

Sensitive AI analysis goes through Krava, not a standard AI chat endpoint.

---

## Verified Krava integration

This section documents exactly how Capital Passport uses Krava, verified against the installed `@kravalabs/api-client@0.2.0` package source and its bundled OpenAPI spec.

### Credential used

| Credential | Value | Where it lives |
|------------|-------|---------------|
| `KRAVA_APP_KEY` | Server-side app key | Supabase Edge Function secret only — never in any `VITE_` variable |

No other Krava credentials are needed.

### User provisioning — `POST /api/platform/users`

Called from `krava-session` and `krava-chat` edge functions via the SDK:

```ts
const platform = createKravaPlatformClient({ appKey: KRAVA_APP_KEY });
const { userToken } = await platform.users.getOrCreate(externalUserId);
```

The SDK sends `Authorization: Bearer <appKey>` with body `{ externalUserId }`. Returns `{ userId, userToken, isNew }`.

**externalUserId resolution (priority order):**
1. Supabase `user.id` — when the visitor is authenticated
2. `anonymousId` from request body — a UUID generated by the browser, stored in `localStorage` as `cp_anon_id`, sent with every chat request
3. `session-<uuid>` — last resort, unique per request but not persistent

### Chat — `POST /api/platform/chat`

Called directly via `fetch` from the `krava-chat` edge function (not via SDK — this endpoint is not wrapped by the SDK):

```
POST https://krava.io/api/platform/chat
Content-Type: application/json
x-privy-token: <userToken>

{ "message": "<user prompt + context>", "system": "<Capital Passport persona>" }
```

**Auth header: `x-privy-token`** — confirmed from:
- `client.js` source: `KRAVA_TOKEN_HEADER = "x-privy-token"` (with comment: *"the server reads this exact header"*)
- OpenAPI `securitySchemes.userToken`: `in: header, name: x-privy-token`
- `/api/platform/chat` security: `userToken` (not `appKey`, not `gatewayToken`)

Response: SSE stream. Frames: `{"chatId":"..."}`, `{"text":"<chunk>"}`, `[DONE]`. The edge function reads the stream and returns `{ text: "<full response>" }` as JSON.

### Memory burn — `DELETE /api/memory`

Called from `krava-burn` edge function via SDK:

```ts
const userClient = createKravaClient({ getToken: () => userToken });
await userClient.memory.clear();
```

SDK sends `DELETE /api/memory` with `x-privy-token: <userToken>`. Requires Supabase auth.

### SDK Deno compatibility

The SDK is safe in Supabase Edge Functions (Deno runtime) because:
- `isBrowser()` checks `typeof window.document !== "undefined"` — returns `false` in Deno
- `process.env` access is guarded by `typeof process !== "undefined"` — no crash in Deno
- `appKey` and `baseUrl` are passed explicitly — no reliance on `process.env`
- `fetch`, `Headers`, `crypto` are all available natively in Deno

### Fallback behavior

If Supabase is not configured (`VITE_SUPABASE_URL` missing), the frontend detects this and skips all edge function calls — demo mode activates automatically with pre-written reports.

If the edge function call fails (network error, missing `KRAVA_APP_KEY`, Krava API error), the frontend catches the error, logs a warning, and falls back to demo reports. No judge-facing crash.

### How to test live mode

```bash
# 1. Set Supabase credentials in .env.local
# 2. Deploy edge functions
supabase functions deploy krava-session krava-chat krava-burn
# 3. Set KRAVA_APP_KEY as a Supabase secret
supabase secrets set KRAVA_APP_KEY=your-key
# 4. Run the SDK doctor to verify provisioning + chat end to end
KRAVA_APP_KEY=your-key npx @kravalabs/api-client doctor
# 5. Start the app — the amber demo-mode banner should NOT appear
npm run dev
```

---

## Known limitations

| Item | Status |
|------|--------|
| Krava edge function API compatibility | Edge functions use `krava.chat()` and `krava.users.burn()` — inspect actual SDK methods after installing `@kravalabs/api-client` and adjust if the SDK has changed |
| Supabase auth | App works without auth in demo mode; authenticated user sessions improve Krava user isolation |
| CSV upload | Supports monthly financials CSV only; asset usage and repayment history are demo-only |
| Bundle size | ~1 MB uncompressed due to Recharts + react-markdown — acceptable for hackathon, optimize post-demo |
| Mobile layout | Functional on mobile; not pixel-perfect below 375px |
| No persistent storage | All state is in React memory — refreshing the page resets to demo data |

---

## Demo business

**Amani Cold Chain** — Rwanda
- Solar cold storage and food logistics
- 8 active freezer units, 6 employees
- 6 months of operating data (Jan–Jun)
- Financing need: USD 12,000 for 5 additional solar freezers
- Revenue trend: $8,200 → $10,200 (+24%)
- Repayment discipline: Strong (5/6 on-time, 1 payment 4 days late)
- Asset utilization: 88% (latest month)
