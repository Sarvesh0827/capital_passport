# Team name: Capital Passport

## Deployed app URL: https://capital-passport.vercel.app/

# Participant names and emails:
<!-- Add manually -->

# Short project description:

Capital Passport is a privacy-first AI-powered capital-readiness workspace for entrepreneurs in emerging markets. Small businesses often have real financial signals — mobile-money revenue, freezer utilization, invoice history, repayment records — but cannot safely share raw data with lenders. Capital Passport lets entrepreneurs upload their financial data, get a private AI-generated analysis of their capital readiness, and then choose exactly which fields to disclose when generating a lender memo. Sensitive identifiers (customer names, phone numbers, GPS traces, raw transactions) are off by default. The lender sees only what the entrepreneur approved — never more. A downloadable privacy receipt provides a full audit trail of what was shared vs. withheld.

# Explanation of how you used Krava:

Krava is the private AI backbone of Capital Passport. Every AI-powered feature in the app runs through Krava. Here is exactly how we use it:

## 1. Anonymous User Identity

When a user visits the app, a UUID is generated in the browser and stored in `localStorage` as `anon-{uuid}`. This anonymous ID is sent to our Supabase Edge Function with every Krava request, giving each visitor a stable Krava identity without requiring sign-up or login.

## 2. User Provisioning via Krava Platform SDK

Our Supabase Edge Function (`supabase/functions/krava-chat/index.ts`) uses the `@kravalabs/api-client` SDK to provision a Krava user:

```typescript
const platform = createKravaPlatformClient({ appKey: KRAVA_APP_KEY });
const { userToken } = await platform.users.getOrCreate(externalUserId);
```

The `KRAVA_APP_KEY` is stored in Supabase secrets and never exposed to the frontend. The returned `userToken` is used to authenticate all subsequent chat calls for that user.

## 3. Three AI-Powered Modes

We call Krava's chat API for three distinct tasks, each with a carefully crafted prompt and the same system persona:

### Mode A — Private Owner Report
The entrepreneur clicks "Analyze Capital Readiness." We send their full, unfiltered financial data (monthly revenue, cash flow, asset utilization, repayment history, computed metrics) to Krava as a user message. Krava returns a private Markdown report covering 11 sections: revenue trend, cash-flow patterns, repayment capacity, best-fit financing, main lender concerns, and a 60-day improvement plan. This report is only ever shown to the entrepreneur — it is never sent to lenders.

### Mode B — Minimum Disclosure Lender Memo
After the entrepreneur toggles which fields they consent to share, we build an "approved context" object containing only the enabled fields. We send this filtered dataset to Krava with the instruction: *"Do not invent withheld data."* Krava generates a professional lender memo using only what was explicitly approved. The memo includes a "Data Disclosed" and "Data Withheld" section for transparency.

### Mode C — AI-Assisted Privacy Scan
The entrepreneur can click "Analyze with AI" in the disclosure step. We send only field *names* (not values) to Krava, asking it to classify each field as HIGH (never disclose), MEDIUM (commercially sensitive), or LOW (safe to share), and return a JSON object with reasoning. The app then auto-applies the recommendations — HIGH and MEDIUM fields are toggled off, LOW fields are toggled on.

Example classification:
```json
{
  "high": ["customer_names", "founder_name", "phone_numbers"],
  "medium": ["exact_revenue", "raw_transactions"],
  "low": ["country", "sector", "financing_purpose"]
}
```

## 4. System Prompt (Privacy Persona)

Every Krava call includes the same system prompt that establishes the Capital Passport persona and privacy guardrails:

> *"You are Capital Passport, a private capital-readiness analyst for entrepreneurs in emerging markets. Your job is to help business owners understand their financial signal, prepare for financing conversations, and disclose only the minimum necessary data. Default to data minimization. Never include customer names, phone numbers, supplier names, account identifiers, GPS traces, exact payment timestamps, or raw transaction details in shareable outputs unless explicitly approved."*

## 5. Architecture Overview

```
Browser
  └─ src/lib/krava/kravaClient.ts        ← generateWithKrava() entry point
       └─ supabase.functions.invoke("krava-chat")
            └─ supabase/functions/krava-chat/index.ts   ← Edge Function (Deno)
                 ├─ platform.users.getOrCreate(userId)  ← Krava SDK: user provisioning
                 └─ POST https://krava.io/api/platform/chat   ← Krava chat API (SSE)
                      └─ Returns streamed text → collected → returned to browser
```

The Edge Function reads Krava's Server-Sent Events stream, collects all text chunks, and returns the assembled response to the frontend, where it is rendered as Markdown.

## 6. Why Krava

Krava's privacy-first design aligns directly with Capital Passport's core promise: entrepreneurs in emerging markets should not have to choose between accessing capital and protecting their data. Krava enables us to run sensitive financial analysis without exposing raw identifiers to third parties, and its user-scoped token model lets us maintain per-user AI context without requiring account creation.

# GitHub repo:
<!-- Add manually -->
