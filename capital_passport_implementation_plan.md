# Capital Passport - Complete Implementation Plan for VSCode Agent

## Purpose of this file

This file is the build spec for **Capital Passport**, a Krava-powered private AI capital-readiness workspace for entrepreneurs in emerging markets.

Paste this file into the repo as one of these filenames:

- `AGENTS.md` if your coding agent reads agent instructions automatically.
- `BUILD_PLAN.md` if you want to reference it manually.
- `CAPITAL_PASSPORT_IMPLEMENTATION_PLAN.md` if you want to keep it as project documentation.

The coding agent should read this file first, then implement the project phase by phase. Do not integrate Linq. This project is Krava-only.

---

## Current verified Krava assumptions

These are the implementation assumptions to use unless the installed package or starter repo shows a newer interface:

1. Krava public docs show a TypeScript integration with `@kravalabs/api-client` and `createKravaPlatformClient`.
2. Krava user provisioning returns a per-user encrypted `userToken` through something equivalent to `krava.users.getOrCreate(user.id)` or `krava.users.getOrCreate({ externalUserId })`.
3. The Krava starter template uses Supabase Edge Functions named:
   - `krava-session`
   - `krava-chat`
   - `krava-burn`
   - `research`
4. The starter README describes `KRAVA_APP_KEY` as the required secret for Krava.
5. The Krava platform exposes `POST /api/platform/apps`, `POST /api/platform/users`, and `POST /api/platform/chat` according to the starter README.
6. The starter template has a streaming chat UI with SSE and a one-tap data burn feature.

Important: The agent must inspect the actual repo and installed dependencies before coding. If the Krava SDK API differs, adapt to the repo's actual implementation and keep the product behavior unchanged.

---

## Product summary

**Name:** Capital Passport

**Tagline:** Capital without surveillance.

**One-liner:** Capital Passport helps entrepreneurs turn messy mobile-money, invoice, repayment, and asset-revenue data into a lender-ready financing memo while using Krava privacy infrastructure for sensitive AI analysis.

**Core thesis:** Entrepreneurs should not have to choose between being invisible to capital and being naked to platforms.

**Primary user:** A small or growing business owner in an emerging market who has useful operating data but lacks traditional financial statements.

**Demo business:** Amani Cold Chain, a fictional solar freezer operator in Rwanda seeking USD 12,000 to buy five additional solar freezers.

**Main output:**

1. A private owner-facing capital-readiness report.
2. A shareable lender-facing memo that reveals only user-approved, aggregated fields.
3. A privacy receipt showing what was used, what was shared, and what was withheld.

---

## Non-negotiable product constraints

The app must:

- Use Krava for sensitive AI analysis and memo generation.
- Avoid Linq entirely.
- Default to data minimization.
- Treat the entrepreneur as the owner/controller of disclosure.
- Never frame the app as approving or rejecting loans.
- Never claim to produce a formal credit score.
- Never guarantee financing.
- Never recommend predatory debt.
- Never log raw uploaded financial data to the console in production code.
- Never expose customer names, phone numbers, account identifiers, supplier names, GPS traces, or raw transactions in the shareable memo unless explicitly selected by the user.
- Provide a demo mode that works even without real uploaded data.

The app can:

- Analyze capital readiness.
- Estimate repayment capacity cautiously.
- Identify lender concerns.
- Recommend financing structures at a high level.
- Create a financing memo.
- Explain uncertainty and missing data.

---

## Recommended stack

Use the existing repo stack if present. Otherwise build with:

- React
- Vite
- TypeScript
- Tailwind CSS
- shadcn/ui or existing component library
- Supabase for auth, storage, database, and edge functions
- Krava through `@kravalabs/api-client` or existing starter functions
- PapaParse for CSV parsing
- Zod for runtime validation
- Lucide React for icons
- Recharts or simple SVG/CSS cards for basic charts

Do not overbuild. A polished hackathon MVP is better than an incomplete production system.

---

## Final demo flow

The demo must support this exact sequence:

1. User opens landing page.
2. User clicks `Try Demo Business` or `Create Capital Passport`.
3. User sees Amani Cold Chain profile preloaded.
4. User sees demo data: monthly revenue, expenses, repayment history, and freezer utilization.
5. User clicks `Analyze Capital Readiness`.
6. App sends the structured business context to Krava-powered AI.
7. App displays a private owner report.
8. User opens `Minimum Disclosure Builder`.
9. Sensitive fields are unchecked by default.
10. User clicks `Generate Lender Memo`.
11. App sends only approved disclosure fields to Krava-powered AI.
12. App displays a lender memo.
13. App displays a privacy receipt listing data disclosed and data withheld.
14. Optional: user clicks `Burn workspace` or `Delete workspace`.

---

## User experience principles

The UI should feel like a serious, trustworthy fintech product, not a generic chatbot.

Use copy like:

- `Get capital-ready without giving up your financial privacy.`
- `Share the signal, not the surveillance.`
- `Your private analysis can be detailed. Your lender memo does not have to be.`
- `This is capital readiness, not loan approval.`

Avoid copy like:

- `You are approved.`
- `Your credit score is...`
- `Guaranteed funding.`
- `We will get you a loan.`

Visual style:

- Calm fintech palette.
- Deep navy, off-white, muted green, slate gray, soft gold accents.
- Card-based dashboard.
- Clear privacy badges.
- Side-by-side private vs shareable comparison.
- Minimal animation.

---

## Information architecture

Routes can be implemented as separate pages or as a single wizard. Prefer separate routes if React Router is already present.

Recommended routes:

- `/` - Landing page
- `/app` - Main workspace dashboard
- `/app/profile` - Business profile form
- `/app/data` - Demo data and upload
- `/app/analysis` - Private owner analysis
- `/app/disclosure` - Minimum disclosure builder
- `/app/memo` - Shareable lender memo
- `/app/privacy` - Privacy receipt

If time is limited, implement one route `/app` with step state:

- `profile`
- `data`
- `analysis`
- `disclosure`
- `memo`
- `receipt`

---

## Target file structure

If the repo already has a structure, adapt this plan without unnecessary churn. If starting fresh, create this structure:

```text
src/
  App.tsx
  main.tsx
  config.ts
  routes/
    LandingPage.tsx
    WorkspacePage.tsx
  components/
    layout/
      AppShell.tsx
      Header.tsx
      Stepper.tsx
    landing/
      Hero.tsx
      FeatureCards.tsx
      HowItWorks.tsx
    workspace/
      BusinessProfileForm.tsx
      DemoDatasetPanel.tsx
      DataUploadPanel.tsx
      FinancialSummaryCards.tsx
      PrivateAnalysisPanel.tsx
      DisclosureBuilder.tsx
      LenderMemoPanel.tsx
      PrivacyReceipt.tsx
      BurnWorkspaceButton.tsx
    ui/
      existing shadcn components or local UI primitives
  lib/
    capital/
      types.ts
      demoData.ts
      metrics.ts
      disclosure.ts
      prompts.ts
      reportBuilders.ts
      validation.ts
    krava/
      kravaClient.ts
      useKravaChat.ts
      kravaMessages.ts
    supabase/
      client.ts
  hooks/
    useCapitalPassport.ts
    useLocalStorageState.ts
  styles/
    globals.css
supabase/
  functions/
    krava-session/
      index.ts
    krava-chat/
      index.ts
    krava-burn/
      index.ts
```

If using the official Krava starter, preserve its existing functions and components where possible.

---

## Phase 0 - Repo inspection and setup

### Goal

Understand the current codebase and choose the lowest-risk implementation path.

### Agent tasks

1. Inspect `package.json`.
2. Identify whether this is:
   - Krava starter template
   - Lovable-generated app
   - Empty Vite app
   - Other React app
3. Search for existing Krava code:
   - `krava-session`
   - `krava-chat`
   - `krava-burn`
   - `@kravalabs/api-client`
   - `createKravaPlatformClient`
   - `KRAVA_APP_KEY`
4. Search for Supabase client setup.
5. Search for routing setup.
6. Search for Tailwind/shadcn setup.
7. Create or update `.env.example` with required variables.
8. Do not remove working existing code unless replacing generic starter content.

### Commands the agent may use

```bash
cat package.json
find src -maxdepth 4 -type f | sort
find supabase -maxdepth 5 -type f | sort || true
grep -R "krava\|KRAVA\|supabase\|createKrava" -n src supabase package.json .env.example 2>/dev/null || true
```

### Done criteria

- Agent knows whether to build on existing Krava starter or from scratch.
- Agent has identified the correct files to edit.
- App still installs and starts.

---

## Phase 1 - Project configuration

### Goal

Configure app name, copy, theme, and environment variables.

### Required app constants

Create or update `src/config.ts`:

```ts
export const APP_NAME = "Capital Passport";
export const APP_TAGLINE = "Capital without surveillance.";
export const APP_DESCRIPTION =
  "A private AI capital-readiness workspace for entrepreneurs in emerging markets.";

export const HERO_HEADLINE =
  "Get capital-ready without giving up your financial privacy.";

export const HERO_SUBHEAD =
  "Upload mobile-money, invoice, repayment, or asset-revenue data. Capital Passport privately turns it into a financing memo you control.";

export const DEMO_BUSINESS_NAME = "Amani Cold Chain";
```

### Required `.env.example`

Use this shape. Keep any existing variables too.

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_PROJECT_ID=
KRAVA_APP_KEY=
LOVABLE_API_KEY=
```

If the project does not use Lovable/Gemini fallback, `LOVABLE_API_KEY` can remain optional. Krava must remain the main sensitive AI path.

### Branding requirements

- Replace generic starter branding with Capital Passport.
- Replace generic persona with Capital Passport system prompt from this plan.
- Replace generic feature cards with privacy-native finance feature cards.
- Update `index.html` title and meta description.

### Done criteria

- Browser tab title says `Capital Passport`.
- Landing page contains the correct headline.
- No generic Krava Coach, PrivyAI, or companion-app copy remains except in technical code comments if needed.

---

## Phase 2 - Domain model and demo data

### Goal

Create the core TypeScript models and synthetic demo dataset.

### Create `src/lib/capital/types.ts`

```ts
export type FinancingType =
  | "working_capital"
  | "inventory_finance"
  | "invoice_finance"
  | "asset_finance"
  | "revenue_based_finance"
  | "not_sure";

export type DisclosureLevel = "minimal" | "standard" | "detailed" | "full_raw";

export type BusinessProfile = {
  businessName: string;
  founderName?: string;
  country: string;
  sector: string;
  yearsOperating: number;
  employees?: number;
  financingNeedUsd: number;
  useOfFunds: string;
  preferredFinancingType: FinancingType;
};

export type MonthlyFinancial = {
  month: string;
  revenueUsd: number;
  expensesUsd: number;
  existingDebtPaymentUsd: number;
  netCashFlowUsd: number;
};

export type AssetUsage = {
  month: string;
  activeAssets: number;
  utilizationRate: number; // 0 to 1
  downtimeDays: number;
};

export type RepaymentRecord = {
  month: string;
  scheduledPaymentUsd: number;
  paidUsd: number;
  daysLate: number;
};

export type DemoDataset = {
  profile: BusinessProfile;
  monthlyFinancials: MonthlyFinancial[];
  assetUsage: AssetUsage[];
  repaymentHistory: RepaymentRecord[];
};

export type FinancialMetrics = {
  monthsCovered: number;
  totalRevenueUsd: number;
  averageMonthlyRevenueUsd: number;
  averageMonthlyExpensesUsd: number;
  averageNetCashFlowUsd: number;
  lowestNetCashFlowUsd: number;
  highestNetCashFlowUsd: number;
  revenueGrowthPct: number;
  revenueVolatility: "low" | "medium" | "high";
  existingDebtBurdenPctOfRevenue: number;
  conservativeAdditionalPaymentCapacityUsd: number;
  balancedAdditionalPaymentCapacityUsd: number;
  repaymentDiscipline: "strong" | "mixed" | "weak";
  assetUtilizationSignal: "strong" | "moderate" | "weak" | "not_available";
  recommendedFinancingStructure: string;
};

export type DisclosureSettings = {
  level: DisclosureLevel;
  includeBusinessName: boolean;
  includeFounderName: boolean;
  includeCountry: boolean;
  includeSector: boolean;
  includeFinancingRequest: boolean;
  includeUseOfFunds: boolean;
  includeMonthlyRevenueRange: boolean;
  includeExactMonthlyRevenue: boolean;
  includeCashFlowSummary: boolean;
  includeRepaymentHistorySummary: boolean;
  includeAssetUtilizationSummary: boolean;
  includeRiskSummary: boolean;
  includeMitigants: boolean;
  includeSixtyDayPlan: boolean;
  includeRawTransactions: boolean;
  includeCustomerNames: boolean;
  includeSupplierNames: boolean;
  includePhoneNumbers: boolean;
  includeAccountIdentifiers: boolean;
  includeExactPaymentTimestamps: boolean;
  includeGpsOrLocationTraces: boolean;
};

export type OwnerReport = {
  title: string;
  businessSnapshot: string;
  revenueTrend: string;
  cashFlowPattern: string;
  repaymentCapacity: string;
  assetProductivity: string;
  lenderConcerns: string[];
  riskMitigants: string[];
  recommendedStructure: string;
  sixtyDayPlan: string[];
  uncertaintyNotes: string[];
};

export type LenderMemo = {
  title: string;
  disclosureLevel: DisclosureLevel;
  financingRequest: string;
  businessSignal: string;
  cashFlowSummary: string;
  assetProductivity?: string;
  recommendedStructure: string;
  keyRisks: string[];
  riskMitigants: string[];
  dataDisclosed: string[];
  dataWithheld: string[];
};
```

### Create `src/lib/capital/demoData.ts`

```ts
import type { DemoDataset, DisclosureSettings } from "./types";

export const amaniColdChainDemo: DemoDataset = {
  profile: {
    businessName: "Amani Cold Chain",
    founderName: "Aline",
    country: "Rwanda",
    sector: "Solar cold storage and food logistics",
    yearsOperating: 2,
    employees: 6,
    financingNeedUsd: 12000,
    useOfFunds: "Purchase five additional solar freezers for high-demand routes.",
    preferredFinancingType: "asset_finance",
  },
  monthlyFinancials: [
    { month: "Jan", revenueUsd: 8200, expensesUsd: 5100, existingDebtPaymentUsd: 700, netCashFlowUsd: 2400 },
    { month: "Feb", revenueUsd: 9100, expensesUsd: 5600, existingDebtPaymentUsd: 700, netCashFlowUsd: 2800 },
    { month: "Mar", revenueUsd: 6400, expensesUsd: 4700, existingDebtPaymentUsd: 700, netCashFlowUsd: 1000 },
    { month: "Apr", revenueUsd: 8800, expensesUsd: 5300, existingDebtPaymentUsd: 700, netCashFlowUsd: 2800 },
    { month: "May", revenueUsd: 9700, expensesUsd: 5900, existingDebtPaymentUsd: 700, netCashFlowUsd: 3100 },
    { month: "Jun", revenueUsd: 10200, expensesUsd: 6200, existingDebtPaymentUsd: 700, netCashFlowUsd: 3300 },
  ],
  assetUsage: [
    { month: "Jan", activeAssets: 8, utilizationRate: 0.78, downtimeDays: 3 },
    { month: "Feb", activeAssets: 8, utilizationRate: 0.82, downtimeDays: 2 },
    { month: "Mar", activeAssets: 8, utilizationRate: 0.61, downtimeDays: 7 },
    { month: "Apr", activeAssets: 8, utilizationRate: 0.80, downtimeDays: 2 },
    { month: "May", activeAssets: 8, utilizationRate: 0.86, downtimeDays: 1 },
    { month: "Jun", activeAssets: 8, utilizationRate: 0.88, downtimeDays: 1 },
  ],
  repaymentHistory: [
    { month: "Jan", scheduledPaymentUsd: 700, paidUsd: 700, daysLate: 0 },
    { month: "Feb", scheduledPaymentUsd: 700, paidUsd: 700, daysLate: 0 },
    { month: "Mar", scheduledPaymentUsd: 700, paidUsd: 700, daysLate: 4 },
    { month: "Apr", scheduledPaymentUsd: 700, paidUsd: 700, daysLate: 0 },
    { month: "May", scheduledPaymentUsd: 700, paidUsd: 700, daysLate: 0 },
    { month: "Jun", scheduledPaymentUsd: 700, paidUsd: 700, daysLate: 0 },
  ],
};

export const defaultDisclosureSettings: DisclosureSettings = {
  level: "standard",
  includeBusinessName: true,
  includeFounderName: false,
  includeCountry: true,
  includeSector: true,
  includeFinancingRequest: true,
  includeUseOfFunds: true,
  includeMonthlyRevenueRange: true,
  includeExactMonthlyRevenue: false,
  includeCashFlowSummary: true,
  includeRepaymentHistorySummary: true,
  includeAssetUtilizationSummary: true,
  includeRiskSummary: true,
  includeMitigants: true,
  includeSixtyDayPlan: false,
  includeRawTransactions: false,
  includeCustomerNames: false,
  includeSupplierNames: false,
  includePhoneNumbers: false,
  includeAccountIdentifiers: false,
  includeExactPaymentTimestamps: false,
  includeGpsOrLocationTraces: false,
};
```

### Done criteria

- Demo dataset can be loaded with one click.
- TypeScript compiles.
- No fake data contains real people, phone numbers, or account numbers.

---

## Phase 3 - Metrics engine

### Goal

Compute basic, transparent financial metrics before calling AI. The AI should interpret these metrics; it should not be the only calculator.

### Create `src/lib/capital/metrics.ts`

Implement these functions:

```ts
import type {
  AssetUsage,
  FinancialMetrics,
  MonthlyFinancial,
  RepaymentRecord,
  BusinessProfile,
} from "./types";

const sum = (values: number[]) => values.reduce((acc, value) => acc + value, 0);
const avg = (values: number[]) => (values.length ? sum(values) / values.length : 0);
const min = (values: number[]) => (values.length ? Math.min(...values) : 0);
const max = (values: number[]) => (values.length ? Math.max(...values) : 0);

export function formatUsd(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function classifyRevenueVolatility(revenues: number[]): "low" | "medium" | "high" {
  if (revenues.length < 2) return "medium";
  const mean = avg(revenues);
  if (mean === 0) return "high";
  const variance = avg(revenues.map((value) => Math.pow(value - mean, 2)));
  const stdDev = Math.sqrt(variance);
  const coefficientOfVariation = stdDev / mean;
  if (coefficientOfVariation < 0.12) return "low";
  if (coefficientOfVariation < 0.25) return "medium";
  return "high";
}

export function classifyRepaymentDiscipline(records: RepaymentRecord[]): "strong" | "mixed" | "weak" {
  if (!records.length) return "mixed";
  const missedOrUnderpaid = records.filter((r) => r.paidUsd < r.scheduledPaymentUsd).length;
  const latePayments = records.filter((r) => r.daysLate > 0).length;
  const maxDaysLate = max(records.map((r) => r.daysLate));
  if (missedOrUnderpaid === 0 && latePayments <= 1 && maxDaysLate <= 7) return "strong";
  if (missedOrUnderpaid <= 1 && maxDaysLate <= 30) return "mixed";
  return "weak";
}

export function classifyAssetUtilization(records: AssetUsage[]): "strong" | "moderate" | "weak" | "not_available" {
  if (!records.length) return "not_available";
  const averageUtilization = avg(records.map((r) => r.utilizationRate));
  const recent = records.slice(-2);
  const recentAverage = avg(recent.map((r) => r.utilizationRate));
  if (averageUtilization >= 0.8 || recentAverage >= 0.85) return "strong";
  if (averageUtilization >= 0.6) return "moderate";
  return "weak";
}

export function recommendFinancingStructure(
  profile: BusinessProfile,
  financials: MonthlyFinancial[],
  assets: AssetUsage[],
): string {
  const use = `${profile.useOfFunds} ${profile.sector}`.toLowerCase();
  const hasAssetData = assets.length > 0;
  const revenues = financials.map((m) => m.revenueUsd);
  const volatility = classifyRevenueVolatility(revenues);

  if (hasAssetData || use.includes("equipment") || use.includes("freezer") || use.includes("asset")) {
    if (volatility === "high" || volatility === "medium") {
      return "Asset-backed financing with flexible or revenue-linked repayment";
    }
    return "Asset-backed financing";
  }

  if (use.includes("invoice")) return "Invoice financing";
  if (use.includes("inventory") || use.includes("stock")) return "Inventory finance";
  if (volatility === "high") return "Revenue-linked financing with conservative repayment caps";
  return "Working capital facility with conservative fixed payments";
}

export function calculateFinancialMetrics(
  profile: BusinessProfile,
  financials: MonthlyFinancial[],
  assets: AssetUsage[],
  repayments: RepaymentRecord[],
): FinancialMetrics {
  const revenues = financials.map((m) => m.revenueUsd);
  const expenses = financials.map((m) => m.expensesUsd);
  const netCashFlows = financials.map((m) => m.netCashFlowUsd);
  const existingDebtPayments = financials.map((m) => m.existingDebtPaymentUsd);
  const firstRevenue = revenues[0] || 0;
  const lastRevenue = revenues[revenues.length - 1] || 0;
  const averageRevenue = avg(revenues);
  const lowestNetCashFlow = min(netCashFlows);
  const averageNetCashFlow = avg(netCashFlows);

  return {
    monthsCovered: financials.length,
    totalRevenueUsd: sum(revenues),
    averageMonthlyRevenueUsd: averageRevenue,
    averageMonthlyExpensesUsd: avg(expenses),
    averageNetCashFlowUsd: averageNetCashFlow,
    lowestNetCashFlowUsd: lowestNetCashFlow,
    highestNetCashFlowUsd: max(netCashFlows),
    revenueGrowthPct: firstRevenue ? (lastRevenue - firstRevenue) / firstRevenue : 0,
    revenueVolatility: classifyRevenueVolatility(revenues),
    existingDebtBurdenPctOfRevenue: averageRevenue ? avg(existingDebtPayments) / averageRevenue : 0,
    conservativeAdditionalPaymentCapacityUsd: Math.max(0, lowestNetCashFlow * 0.6),
    balancedAdditionalPaymentCapacityUsd: Math.max(0, averageNetCashFlow * 0.4),
    repaymentDiscipline: classifyRepaymentDiscipline(repayments),
    assetUtilizationSignal: classifyAssetUtilization(assets),
    recommendedFinancingStructure: recommendFinancingStructure(profile, financials, assets),
  };
}
```

### Done criteria

- Metrics render in dashboard cards.
- Amani demo shows positive cash flow and asset-backed/revenue-linked recommendation.
- No AI call is required to see basic metrics.

---

## Phase 4 - Disclosure engine

### Goal

Build the logic that transforms private context into approved shareable context.

### Create `src/lib/capital/disclosure.ts`

```ts
import type {
  AssetUsage,
  BusinessProfile,
  DisclosureSettings,
  FinancialMetrics,
  MonthlyFinancial,
  RepaymentRecord,
} from "./types";

export function getDisclosedFields(settings: DisclosureSettings): string[] {
  const labels: Array<[boolean, string]> = [
    [settings.includeBusinessName, "Business name"],
    [settings.includeFounderName, "Founder name"],
    [settings.includeCountry, "Country"],
    [settings.includeSector, "Sector"],
    [settings.includeFinancingRequest, "Financing request"],
    [settings.includeUseOfFunds, "Use of funds"],
    [settings.includeMonthlyRevenueRange, "Monthly revenue range"],
    [settings.includeExactMonthlyRevenue, "Exact monthly revenue"],
    [settings.includeCashFlowSummary, "Cash-flow summary"],
    [settings.includeRepaymentHistorySummary, "Repayment history summary"],
    [settings.includeAssetUtilizationSummary, "Asset utilization summary"],
    [settings.includeRiskSummary, "Risk summary"],
    [settings.includeMitigants, "Risk mitigants"],
    [settings.includeSixtyDayPlan, "60-day improvement plan"],
    [settings.includeRawTransactions, "Raw transaction records"],
    [settings.includeCustomerNames, "Customer names"],
    [settings.includeSupplierNames, "Supplier names"],
    [settings.includePhoneNumbers, "Phone numbers"],
    [settings.includeAccountIdentifiers, "Account identifiers"],
    [settings.includeExactPaymentTimestamps, "Exact payment timestamps"],
    [settings.includeGpsOrLocationTraces, "GPS or location traces"],
  ];
  return labels.filter(([enabled]) => enabled).map(([, label]) => label);
}

export function getWithheldFields(settings: DisclosureSettings): string[] {
  const allSettings = {
    includeBusinessName: "Business name",
    includeFounderName: "Founder name",
    includeCountry: "Country",
    includeSector: "Sector",
    includeFinancingRequest: "Financing request",
    includeUseOfFunds: "Use of funds",
    includeMonthlyRevenueRange: "Monthly revenue range",
    includeExactMonthlyRevenue: "Exact monthly revenue",
    includeCashFlowSummary: "Cash-flow summary",
    includeRepaymentHistorySummary: "Repayment history summary",
    includeAssetUtilizationSummary: "Asset utilization summary",
    includeRiskSummary: "Risk summary",
    includeMitigants: "Risk mitigants",
    includeSixtyDayPlan: "60-day improvement plan",
    includeRawTransactions: "Raw transaction records",
    includeCustomerNames: "Customer names",
    includeSupplierNames: "Supplier names",
    includePhoneNumbers: "Phone numbers",
    includeAccountIdentifiers: "Account identifiers",
    includeExactPaymentTimestamps: "Exact payment timestamps",
    includeGpsOrLocationTraces: "GPS or location traces",
  } as const;

  return Object.entries(allSettings)
    .filter(([key]) => !settings[key as keyof Omit<DisclosureSettings, "level">])
    .map(([, label]) => label);
}

export function buildApprovedDisclosureContext(params: {
  profile: BusinessProfile;
  financials: MonthlyFinancial[];
  assets: AssetUsage[];
  repayments: RepaymentRecord[];
  metrics: FinancialMetrics;
  settings: DisclosureSettings;
}) {
  const { profile, financials, assets, repayments, metrics, settings } = params;
  const revenues = financials.map((m) => m.revenueUsd);
  const revenueRange = revenues.length
    ? { minMonthlyRevenueUsd: Math.min(...revenues), maxMonthlyRevenueUsd: Math.max(...revenues) }
    : null;

  const context: Record<string, unknown> = {
    disclosureLevel: settings.level,
    dataDisclosed: getDisclosedFields(settings),
    dataWithheld: getWithheldFields(settings),
  };

  if (settings.includeBusinessName) context.businessName = profile.businessName;
  if (settings.includeFounderName) context.founderName = profile.founderName;
  if (settings.includeCountry) context.country = profile.country;
  if (settings.includeSector) context.sector = profile.sector;
  if (settings.includeFinancingRequest) context.financingNeedUsd = profile.financingNeedUsd;
  if (settings.includeUseOfFunds) context.useOfFunds = profile.useOfFunds;
  if (settings.includeMonthlyRevenueRange) context.monthlyRevenueRange = revenueRange;
  if (settings.includeExactMonthlyRevenue) context.exactMonthlyRevenue = financials.map((m) => ({ month: m.month, revenueUsd: m.revenueUsd }));
  if (settings.includeCashFlowSummary) {
    context.cashFlowSummary = {
      averageNetCashFlowUsd: metrics.averageNetCashFlowUsd,
      lowestNetCashFlowUsd: metrics.lowestNetCashFlowUsd,
      highestNetCashFlowUsd: metrics.highestNetCashFlowUsd,
      revenueVolatility: metrics.revenueVolatility,
    };
  }
  if (settings.includeRepaymentHistorySummary) {
    context.repaymentHistorySummary = {
      repaymentDiscipline: metrics.repaymentDiscipline,
      totalScheduledUsd: repayments.reduce((a, r) => a + r.scheduledPaymentUsd, 0),
      totalPaidUsd: repayments.reduce((a, r) => a + r.paidUsd, 0),
      latePaymentCount: repayments.filter((r) => r.daysLate > 0).length,
      maxDaysLate: Math.max(0, ...repayments.map((r) => r.daysLate)),
    };
  }
  if (settings.includeAssetUtilizationSummary) {
    context.assetUtilizationSummary = {
      signal: metrics.assetUtilizationSignal,
      averageUtilizationRate: assets.length ? assets.reduce((a, r) => a + r.utilizationRate, 0) / assets.length : null,
      latestUtilizationRate: assets.length ? assets[assets.length - 1].utilizationRate : null,
    };
  }

  return context;
}
```

### Done criteria

- Disclosure builder can count shared and withheld fields.
- Shareable memo generation uses `buildApprovedDisclosureContext`, not the full private dataset.
- Sensitive fields are off by default.

---

## Phase 5 - AI prompts

### Goal

Create clear AI instructions for private owner report and shareable lender memo.

### Create `src/lib/capital/prompts.ts`

```ts
export const CAPITAL_PASSPORT_SYSTEM_PROMPT = `
You are Capital Passport, a private capital-readiness analyst for entrepreneurs in emerging markets.

Your job is to help business owners understand their financial signal, prepare for financing conversations, and disclose only the minimum necessary data.

You are not a lender. You do not approve or reject loans. You do not provide legal, tax, accounting, investment, or regulated financial advice.

When analyzing business data:
- summarize revenue trends
- identify cash-flow patterns
- estimate repayment capacity cautiously
- identify financing risks
- identify risk mitigants
- recommend suitable financing structures such as asset finance, invoice finance, inventory finance, working capital, or revenue-linked financing
- clearly state uncertainty and missing data
- avoid making guarantees

Privacy rules:
- default to data minimization
- never include customer names, phone numbers, supplier names, account identifiers, GPS traces, exact payment timestamps, or raw transaction details in shareable outputs unless explicitly approved
- prefer aggregated metrics over raw data
- explain what data is included and withheld
- preserve borrower agency

Tone:
- practical
- respectful
- direct
- nonjudgmental
- entrepreneur-centered
`;

export function buildOwnerReportPrompt(privateContext: unknown): string {
  return `
Create a private owner-facing Capital Passport report from the business context below.

This report is for the entrepreneur only, so it can be more detailed than a lender memo. Still avoid unnecessary exposure of sensitive identifiers. Do not approve or reject a loan. Do not create a formal credit score. Explain uncertainty.

Return the report in clean Markdown with these sections:

1. Business snapshot
2. Revenue trend
3. Cash-flow pattern
4. Asset productivity
5. Repayment behavior
6. Repayment capacity
7. Best-fit financing structure
8. Main lender concerns
9. Risk mitigants
10. 60-day improvement plan
11. What data is missing or uncertain

Business context:
${JSON.stringify(privateContext, null, 2)}
`;
}

export function buildLenderMemoPrompt(approvedDisclosureContext: unknown): string {
  return `
Create a shareable lender-facing Capital Passport memo using ONLY the approved disclosure context below.

Strict rules:
- Do not use or invent any raw transaction details.
- Do not include customer names, supplier names, phone numbers, account identifiers, exact payment timestamps, or GPS/location traces unless present in the approved context.
- Do not approve or reject financing.
- Do not claim a formal credit score.
- Do not guarantee funding.
- Use cautious language: "may", "appears", "based on reviewed data", "a lender may consider".
- Include a "Data disclosed" section and a "Data withheld" section.

Return clean Markdown with these sections:

1. Financing request
2. Business signal
3. Cash-flow summary
4. Asset productivity, if available
5. Recommended financing structure
6. Key risks
7. Risk mitigants
8. Data disclosed
9. Data withheld

Approved disclosure context:
${JSON.stringify(approvedDisclosureContext, null, 2)}
`;
}

export const SUGGESTED_ANALYSIS_PROMPTS = [
  "Analyze my business data and create a private capital-readiness report.",
  "What would a lender or asset financier worry about in this data?",
  "What is my estimated repayment capacity based on this cash-flow pattern?",
  "Which financing structure best fits this business?",
  "What should I improve in the next 60 days before applying for financing?",
  "Create a lender memo with minimum necessary disclosure.",
];
```

### Done criteria

- All Krava AI calls use the Capital Passport system prompt or edge-function override.
- Outputs avoid loan approval language.
- Lender memo prompt only receives approved disclosure context.

---

## Phase 6 - Krava integration

### Goal

Wire the AI calls through Krava.

### Preferred path if using Krava starter

If the repo already includes `supabase/functions/krava-session`, `supabase/functions/krava-chat`, and `supabase/functions/krava-burn`:

1. Preserve those functions.
2. Update system prompt/persona to Capital Passport.
3. Create a frontend helper that calls `krava-chat` with the owner report prompt and lender memo prompt.
4. Use the existing SSE streaming behavior if available.
5. If streaming is too time-consuming to adapt, use a non-stream UI wrapper around the existing response.

### Required frontend helper

Create `src/lib/krava/kravaMessages.ts`:

```ts
export type KravaChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type KravaGenerateOptions = {
  messages: KravaChatMessage[];
  mode?: "private_analysis" | "lender_memo" | "general";
};
```

Create `src/lib/krava/kravaClient.ts` using the repo's Supabase client:

```ts
import { supabase } from "../supabase/client";
import type { KravaGenerateOptions } from "./kravaMessages";

export async function generateWithKrava(options: KravaGenerateOptions): Promise<string> {
  const { data: sessionData } = await supabase.auth.getSession();
  const accessToken = sessionData.session?.access_token;

  const { data, error } = await supabase.functions.invoke("krava-chat", {
    body: options,
    headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined,
  });

  if (error) {
    throw new Error(error.message || "Krava chat function failed");
  }

  if (typeof data === "string") return data;
  if (data?.text) return data.text;
  if (data?.content) return data.content;
  if (data?.message) return data.message;
  return JSON.stringify(data, null, 2);
}
```

Adapt this helper if the starter uses direct fetch/SSE instead of `supabase.functions.invoke`.

### If creating edge functions from scratch

Use this as a reference, but verify the SDK API against the installed package.

`supabase/functions/krava-session/index.ts`:

```ts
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
    const kravaAppKey = Deno.env.get("KRAVA_APP_KEY")!;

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

    const krava = createKravaPlatformClient({ appKey: kravaAppKey });

    // Adjust this call if the SDK expects { externalUserId } instead of a string.
    const { userToken } = await krava.users.getOrCreate(userData.user.id);

    return new Response(JSON.stringify({ userToken }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
```

For `krava-chat`, prefer copying the official starter implementation if present. If absent, create a simple wrapper around the current Krava SDK or `POST /api/platform/chat`, and document any SDK adjustments in comments.

### Krava error fallback

If Krava credentials are missing during local development, the app may show a clear non-production fallback:

```text
Krava is not configured yet. Add KRAVA_APP_KEY and deploy the Supabase edge functions to generate private AI reports. Demo data and local metrics are still available.
```

Do not silently call a non-private AI provider for sensitive analysis unless the UI clearly labels it as not private. For the hackathon, prefer to fail clearly instead of using an unsafe fallback.

### Done criteria

- Owner report generation calls Krava path.
- Lender memo generation calls Krava path.
- If Krava is missing, UI shows a useful setup error.
- Sensitive AI calls do not go directly from frontend to commercial model APIs.

---

## Phase 7 - Main state hook

### Goal

Create one hook that coordinates profile, data, metrics, AI reports, disclosure settings, and loading states.

### Create `src/hooks/useCapitalPassport.ts`

```ts
import { useMemo, useState } from "react";
import { amaniColdChainDemo, defaultDisclosureSettings } from "../lib/capital/demoData";
import { calculateFinancialMetrics } from "../lib/capital/metrics";
import { buildApprovedDisclosureContext, getDisclosedFields, getWithheldFields } from "../lib/capital/disclosure";
import { buildLenderMemoPrompt, buildOwnerReportPrompt, CAPITAL_PASSPORT_SYSTEM_PROMPT } from "../lib/capital/prompts";
import { generateWithKrava } from "../lib/krava/kravaClient";
import type { BusinessProfile, DisclosureSettings, MonthlyFinancial, AssetUsage, RepaymentRecord } from "../lib/capital/types";

export function useCapitalPassport() {
  const [profile, setProfile] = useState<BusinessProfile>(amaniColdChainDemo.profile);
  const [monthlyFinancials, setMonthlyFinancials] = useState<MonthlyFinancial[]>(amaniColdChainDemo.monthlyFinancials);
  const [assetUsage, setAssetUsage] = useState<AssetUsage[]>(amaniColdChainDemo.assetUsage);
  const [repaymentHistory, setRepaymentHistory] = useState<RepaymentRecord[]>(amaniColdChainDemo.repaymentHistory);
  const [disclosureSettings, setDisclosureSettings] = useState<DisclosureSettings>(defaultDisclosureSettings);
  const [ownerReportMarkdown, setOwnerReportMarkdown] = useState("");
  const [lenderMemoMarkdown, setLenderMemoMarkdown] = useState("");
  const [isGeneratingOwnerReport, setIsGeneratingOwnerReport] = useState(false);
  const [isGeneratingMemo, setIsGeneratingMemo] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const metrics = useMemo(
    () => calculateFinancialMetrics(profile, monthlyFinancials, assetUsage, repaymentHistory),
    [profile, monthlyFinancials, assetUsage, repaymentHistory],
  );

  function loadDemoBusiness() {
    setProfile(amaniColdChainDemo.profile);
    setMonthlyFinancials(amaniColdChainDemo.monthlyFinancials);
    setAssetUsage(amaniColdChainDemo.assetUsage);
    setRepaymentHistory(amaniColdChainDemo.repaymentHistory);
    setDisclosureSettings(defaultDisclosureSettings);
    setOwnerReportMarkdown("");
    setLenderMemoMarkdown("");
    setError(null);
  }

  async function generateOwnerReport() {
    setIsGeneratingOwnerReport(true);
    setError(null);
    try {
      const privateContext = { profile, monthlyFinancials, assetUsage, repaymentHistory, metrics };
      const prompt = buildOwnerReportPrompt(privateContext);
      const report = await generateWithKrava({
        mode: "private_analysis",
        messages: [
          { role: "system", content: CAPITAL_PASSPORT_SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
      });
      setOwnerReportMarkdown(report);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate owner report");
    } finally {
      setIsGeneratingOwnerReport(false);
    }
  }

  async function generateLenderMemo() {
    setIsGeneratingMemo(true);
    setError(null);
    try {
      const approvedContext = buildApprovedDisclosureContext({
        profile,
        financials: monthlyFinancials,
        assets: assetUsage,
        repayments: repaymentHistory,
        metrics,
        settings: disclosureSettings,
      });
      const prompt = buildLenderMemoPrompt(approvedContext);
      const memo = await generateWithKrava({
        mode: "lender_memo",
        messages: [
          { role: "system", content: CAPITAL_PASSPORT_SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
      });
      setLenderMemoMarkdown(memo);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate lender memo");
    } finally {
      setIsGeneratingMemo(false);
    }
  }

  return {
    profile,
    setProfile,
    monthlyFinancials,
    setMonthlyFinancials,
    assetUsage,
    setAssetUsage,
    repaymentHistory,
    setRepaymentHistory,
    metrics,
    disclosureSettings,
    setDisclosureSettings,
    ownerReportMarkdown,
    lenderMemoMarkdown,
    isGeneratingOwnerReport,
    isGeneratingMemo,
    error,
    loadDemoBusiness,
    generateOwnerReport,
    generateLenderMemo,
    dataDisclosed: getDisclosedFields(disclosureSettings),
    dataWithheld: getWithheldFields(disclosureSettings),
  };
}
```

### Done criteria

- One hook controls the workspace.
- Demo data loads reliably.
- Owner report and lender memo have separate loading states.

---

## Phase 8 - Landing page

### Goal

Build a polished landing page that explains the product in under 30 seconds.

### Required sections

1. Hero
2. Problem statement
3. How it works
4. Privacy architecture card
5. Demo CTA

### Required hero copy

Headline:

```text
Get capital-ready without giving up your financial privacy.
```

Subhead:

```text
Upload mobile-money, invoice, repayment, or asset-revenue data. Capital Passport privately turns it into a financing memo you control.
```

Primary button:

```text
Try Demo Business
```

Secondary button:

```text
Create Capital Passport
```

### Feature cards

Use these three cards:

1. **Private owner analysis**
   - `Understand your revenue, repayment capacity, lender concerns, and financing fit before sharing anything.`
2. **Minimum viable disclosure**
   - `Create a lender memo with only the aggregated fields you approve.`
3. **Krava-powered privacy**
   - `Sensitive AI analysis runs through Krava privacy infrastructure instead of ordinary AI chat.`

### Done criteria

- User can start the demo from landing page.
- Product is understandable without reading documentation.
- Krava is visible as the privacy infrastructure layer.

---

## Phase 9 - Workspace UI

### Goal

Build the core app experience.

### Required components

#### `BusinessProfileForm.tsx`

Fields:

- Business name
- Founder name optional
- Country
- Sector
- Years operating
- Employees optional
- Financing need USD
- Use of funds
- Preferred financing type

Include a note:

```text
Capital Passport helps prepare a financing conversation. It does not approve or reject loans.
```

#### `DemoDatasetPanel.tsx`

Show:

- Amani Cold Chain summary
- Country: Rwanda
- Sector: Solar cold storage and food logistics
- Financing request: USD 12,000
- Use of funds: five additional solar freezers
- Button: `Load demo business`

#### `FinancialSummaryCards.tsx`

Cards:

- Average monthly revenue
- Average net cash flow
- Lowest monthly net cash flow
- Revenue growth
- Repayment discipline
- Asset utilization signal
- Recommended financing structure
- Conservative additional payment capacity

#### `PrivateAnalysisPanel.tsx`

Show:

- Button: `Analyze Capital Readiness`
- Loading state
- Markdown report output
- Prompt chips:
  - `What would a lender worry about?`
  - `Estimate repayment capacity`
  - `Suggest financing structure`
  - `Create 60-day improvement plan`

For MVP, prompt chips can populate a text area or trigger report generation. Full chat is optional.

#### `DisclosureBuilder.tsx`

Must include:

- Disclosure level selector:
  - Minimal
  - Standard
  - Detailed
  - Full raw data
- Field checklist grouped by:
  - Business basics
  - Financial signals
  - Risk and mitigants
  - Sensitive identifiers
  - Raw data
- Shared count and withheld count.
- Warning when full raw data or sensitive identifiers are selected.

Default unchecked sensitive fields:

- Raw transactions
- Customer names
- Supplier names
- Phone numbers
- Account identifiers
- Exact payment timestamps
- GPS/location traces

Required warning:

```text
This field may expose sensitive business or personal information. Share it only if necessary.
```

#### `LenderMemoPanel.tsx`

Show:

- Button: `Generate Lender Memo`
- Markdown memo output
- Copy button
- Optional download as `.md`
- Clear label: `Shareable view`

#### `PrivacyReceipt.tsx`

Show:

- Data disclosed list
- Data withheld list
- Krava privacy note
- Date/time generated
- Button: `Burn workspace` if implemented

Required receipt copy:

```text
Raw data was used for private analysis. The shareable memo includes only approved fields. Sensitive identifiers were excluded unless explicitly selected.
```

### Done criteria

- Workspace can be used end to end from demo data to privacy receipt.
- The shareable lender memo is clearly separate from the private owner report.
- Privacy choices are visible and easy to explain during a demo.

---

## Phase 10 - CSV upload and parsing

### Goal

Allow real or pasted CSV data while keeping demo mode robust.

### MVP scope

Support CSV upload for monthly financials only. Asset usage and repayment history can remain demo/manual unless time allows.

### Expected monthly CSV columns

Accept flexible names where possible:

- `month`
- `revenue_usd` or `revenueUsd` or `revenue`
- `expenses_usd` or `expensesUsd` or `expenses`
- `existing_debt_payment_usd` or `existingDebtPaymentUsd` or `debt_payment`
- `net_cash_flow_usd` or `netCashFlowUsd` or `net_cash_flow`

If `net_cash_flow` is missing, calculate:

```text
revenue - expenses - existing debt payment
```

### Agent tasks

1. Install PapaParse if absent.
2. Create `src/lib/capital/csv.ts`.
3. Add parser function `parseMonthlyFinancialCsv(fileOrText)`.
4. Validate parsed rows.
5. Show parsing errors in UI.
6. Never console.log the raw file contents.

### Done criteria

- User can upload a simple monthly CSV.
- Bad CSV shows friendly error.
- Demo still works if CSV parsing fails.

---

## Phase 11 - Markdown rendering and export

### Goal

Make AI outputs easy to read and copy.

### Agent tasks

1. Use existing Markdown renderer if present.
2. If absent, install `react-markdown` or render minimal Markdown safely.
3. Add `Copy memo` button.
4. Add `Download memo` button that creates a `.md` file in browser.
5. Add `Download privacy receipt` optional.

### Browser download helper

```ts
export function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
```

### Done criteria

- Lender memo can be copied.
- Lender memo can be downloaded as Markdown.
- No exported memo includes fields that were withheld.

---

## Phase 12 - Persistence and privacy behavior

### Goal

Keep the hackathon demo stable while preserving privacy-first behavior.

### MVP persistence recommendation

Use local React state first. Optionally use localStorage for non-sensitive workspace state.

Do not persist raw uploaded financial data to Supabase unless needed. If storing anything, store only:

- business profile
- computed metrics
- disclosure settings
- generated reports

For demo, local state is enough.

### If using Supabase database

Create these tables only if needed:

```sql
create table if not exists capital_passports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  business_name text not null,
  country text,
  sector text,
  financing_need_usd numeric,
  use_of_funds text,
  computed_metrics jsonb,
  disclosure_settings jsonb,
  owner_report_markdown text,
  lender_memo_markdown text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table capital_passports enable row level security;

create policy "Users can read own capital passports"
  on capital_passports for select
  using (auth.uid() = user_id);

create policy "Users can insert own capital passports"
  on capital_passports for insert
  with check (auth.uid() = user_id);

create policy "Users can update own capital passports"
  on capital_passports for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own capital passports"
  on capital_passports for delete
  using (auth.uid() = user_id);
```

### Burn workspace behavior

If `krava-burn` exists:

- Call `krava-burn`.
- Clear local React state.
- Clear localStorage keys related to Capital Passport.
- Sign user out only if the starter function already does so or UI makes it clear.

If `krava-burn` does not exist:

- Implement local-only `Reset workspace`.
- Display: `Local workspace cleared. Krava memory burn is not configured yet.`

### Done criteria

- User can reset demo data and generated reports.
- Sensitive fields are not unnecessarily persisted.
- If database is used, RLS is enabled.

---

## Phase 13 - Safety, privacy, and responsible finance QA

### Goal

Prevent unsafe or misleading outputs.

### UI disclaimers

Add this near report generation:

```text
Capital Passport prepares a financing conversation. It does not approve loans, provide legal or tax advice, or guarantee funding.
```

Add this near disclosure builder:

```text
Share only what a financing partner needs to evaluate the opportunity. Keep raw identifiers private by default.
```

### Prompt-level rules

All AI prompts must include:

- Do not approve or reject loans.
- Do not create a formal credit score.
- Do not guarantee funding.
- Use cautious language.
- Explain uncertainty.
- Avoid raw identifiers in shareable outputs unless explicitly approved.

### Test cases

The agent should manually test these scenarios:

1. Default lender memo does not include founder name.
2. Default lender memo does not include raw transactions.
3. Default lender memo does not include phone numbers.
4. Default lender memo does not include account identifiers.
5. Owner report uses detailed analysis but avoids unnecessary sensitive identifiers.
6. If exact monthly revenue is unchecked, lender memo uses range only.
7. If asset utilization is unchecked, lender memo does not mention utilization metrics.
8. App does not use `approved`, `rejected`, or `guaranteed` language in UI copy.
9. Krava missing key shows setup error, not a silent unsafe fallback.

### Done criteria

- The demo can be explained as privacy-native and responsible.
- No sensitive field leaks by default.
- The app never pretends to make lending decisions.

---

## Phase 14 - Demo polish

### Goal

Make the app compelling in a 3 to 5 minute hackathon demo.

### Must-have demo details

The final UI should make these points obvious:

1. This is for entrepreneurs in emerging markets.
2. Amani has real signals but messy data.
3. Krava powers sensitive AI analysis.
4. Private owner report is detailed.
5. Shareable lender memo is minimized.
6. Disclosure choices are user-controlled.
7. Privacy receipt proves what happened.

### Suggested demo script embedded in app

Add a small `Demo story` card:

```text
Aline runs Amani Cold Chain in Rwanda. She has mobile-money revenue, freezer utilization, and repayment history, but no formal financial statements. She needs USD 12,000 to buy five more solar freezers. Capital Passport helps her understand her financing readiness and create a lender memo without exposing her full transaction history.
```

### Suggested winning line

Place this in landing page or demo notes:

```text
Entrepreneurs should not have to choose between being invisible to capital and being naked to platforms.
```

### Done criteria

- A judge can understand the app in 30 seconds.
- A judge can see why Krava is essential.
- The final screen is a strong privacy receipt, not just a generic chat output.

---

## Phase 15 - Testing and build checks

### Required checks

Run the available checks for the repo. Common options:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

If a script is missing, do not fail the project. Use whatever scripts exist in `package.json`.

### Manual QA checklist

- [ ] Landing page loads.
- [ ] Demo business loads.
- [ ] Metrics cards render.
- [ ] Private owner report generation triggers Krava path.
- [ ] Disclosure builder defaults to safe settings.
- [ ] Lender memo generation uses approved context only.
- [ ] Privacy receipt lists disclosed and withheld data.
- [ ] Copy memo works.
- [ ] Download memo works if implemented.
- [ ] Reset/burn workspace works or shows clear setup status.
- [ ] App builds without TypeScript errors.
- [ ] No raw secrets in code.
- [ ] No raw financial data logged in production.

### Done criteria

- `npm run build` succeeds or the agent documents the exact blocker.
- Core demo flow works without needing real user data.

---

## Phase 16 - Submission/readme content

### Goal

Create concise documentation for judges and future builders.

### Update `README.md`

Include:

```md
# Capital Passport

Capital Passport is a Krava-powered private AI capital-readiness workspace for entrepreneurs in emerging markets.

## What it does

Entrepreneurs can load mobile-money, invoice, repayment, or asset-revenue data, receive a private capital-readiness analysis, and generate a shareable lender memo with only approved, aggregated fields.

## Why it matters

Many small businesses have useful financial signals but lack formal statements. The data that can help them access capital is also sensitive. Capital Passport helps them share the signal without sharing the surveillance.

## Krava use

Sensitive AI analysis and memo generation run through Krava. The product is designed around data minimization, private analysis, and user-controlled disclosure.

## Demo

Use the included Amani Cold Chain demo business.

## Local setup

1. Install dependencies.
2. Configure Supabase variables.
3. Configure `KRAVA_APP_KEY`.
4. Deploy Supabase edge functions.
5. Run the app.

## Responsible finance note

Capital Passport does not approve loans, generate formal credit scores, or guarantee funding. It helps entrepreneurs prepare for financing conversations.
```

### Done criteria

- README explains the project clearly.
- README includes setup steps.
- README mentions Krava's role.

---

## Optional stretch features

Only add these after the core flow works.

### Stretch 1 - Multilingual memo

Add output language selector:

- English
- French
- Spanish

Use prompt instruction:

```text
Write the memo in [language]. Keep financial terms clear and conservative.
```

### Stretch 2 - Impact investor memo mode

Add a memo type selector:

- Lender memo
- Asset financier memo
- Impact investor memo

Impact investor memo should emphasize:

- productive assets
- jobs supported
- local supply chains
- responsible growth
- privacy-preserving disclosure

### Stretch 3 - Simple charts

Add charts for:

- monthly revenue
- net cash flow
- asset utilization

Keep charts simple and readable.

### Stretch 4 - Redaction preview

Show side-by-side:

- Private context
- Shareable context

Highlight withheld fields.

### Stretch 5 - Scenario analysis

Add a simple repayment stress test:

- Conservative revenue case
- Base case
- Growth case

Do not make lending decisions.

---

## Known risks and mitigations

### Risk: Krava SDK API mismatch

Mitigation:

- Inspect installed SDK and starter functions first.
- Use existing starter implementation where possible.
- Keep all Krava-related code isolated in `src/lib/krava` and `supabase/functions`.

### Risk: Overbuilding underwriting

Mitigation:

- Keep app framed as capital readiness.
- Avoid formal credit scores.
- Avoid approval language.

### Risk: Sensitive data leakage

Mitigation:

- Default sensitive disclosure fields to false.
- Build lender memo context from approved fields only.
- Avoid console logging raw data.
- Include privacy receipt.

### Risk: Hackathon time pressure

Mitigation:

- Prioritize demo data flow.
- Keep CSV upload simple.
- Use local state first.
- Make Krava call work for two generation actions: owner report and lender memo.

---

## Implementation priority order

If time is limited, implement in this exact order:

1. Branding and landing page.
2. Demo dataset and metrics.
3. Workspace with summary cards.
4. Krava owner report generation.
5. Disclosure builder.
6. Krava lender memo generation from approved context only.
7. Privacy receipt.
8. Copy/download memo.
9. CSV upload.
10. Persistence and burn workspace.
11. Stretch features.

A working demo with synthetic data is better than a partially complete real integration.

---

## Definition of done for hackathon MVP

The MVP is complete when:

- The app is called Capital Passport.
- The landing page explains the problem and privacy-native solution.
- A user can load Amani Cold Chain demo data.
- Metrics appear without AI.
- User can generate a private owner report through Krava.
- User can choose disclosure settings.
- User can generate a lender memo through Krava using only approved fields.
- Sensitive fields are withheld by default.
- Privacy receipt clearly lists disclosed and withheld data.
- App avoids loan approval and credit scoring claims.
- The build runs locally.

---

## Final pitch embedded in README or app

Use this concise pitch:

```text
Capital Passport is a private AI capital-readiness workspace for entrepreneurs in emerging markets. Many small businesses have real operating signals in mobile-money, invoice, repayment, and asset data, but accessing capital often means exposing too much sensitive information. Capital Passport uses Krava to privately analyze that data, generate an owner-facing readiness report, and create a lender-ready memo with only the minimum necessary disclosure. It is capital access without surveillance.
```

---

## Agent behavior instructions

The coding agent must:

1. Work phase by phase.
2. Keep the project building after each major phase.
3. Prefer existing repo patterns over unnecessary rewrites.
4. Do not delete Krava starter functions unless replacing them with working equivalents.
5. Keep Krava-specific code isolated.
6. Keep finance logic transparent and simple.
7. Preserve privacy defaults.
8. Update README when complete.
9. Run build checks before finishing.
10. Report any blocker with the exact file and error.

