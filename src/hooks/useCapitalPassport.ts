import { useMemo, useState } from "react";
import { amaniColdChainDemo, blankProfile, defaultDisclosureSettings } from "../lib/capital/demoData";
import { calculateFinancialMetrics } from "../lib/capital/metrics";
import {
  buildApprovedDisclosureContext,
  getDisclosedFields,
  getWithheldFields,
} from "../lib/capital/disclosure";
import {
  buildLenderMemoPrompt,
  buildOwnerReportPrompt,
  buildPrivacyScanPrompt,
  CAPITAL_PASSPORT_SYSTEM_PROMPT,
} from "../lib/capital/prompts";
import {
  generateWithKrava,
  isKravaConfigured,
  parsePrivacyScanResponse,
} from "../lib/krava/kravaClient";
import type { PrivacyScanResult } from "../lib/capital/demoReports";
import type {
  AssetUsage,
  BusinessProfile,
  DisclosureSettings,
  MonthlyFinancial,
  RepaymentRecord,
  SensitiveContact,
} from "../lib/capital/types";

export type WorkspaceStep =
  | "profile"
  | "data"
  | "analysis"
  | "disclosure"
  | "memo"
  | "receipt";

// Maps Krava's field_key strings to DisclosureSettings boolean keys
const FIELD_KEY_MAP: Record<string, keyof Omit<DisclosureSettings, "level">> = {
  founder_name: "includeFounderName",
  customer_names: "includeCustomerNames",
  phone_numbers: "includePhoneNumbers",
  account_identifiers: "includeAccountIdentifiers",
  account_numbers: "includeAccountIdentifiers",
  gps_location: "includeGpsOrLocationTraces",
  gps_traces: "includeGpsOrLocationTraces",
  exact_payment_timestamps: "includeExactPaymentTimestamps",
  payment_timestamps: "includeExactPaymentTimestamps",
  raw_transactions: "includeRawTransactions",
  transaction_records: "includeRawTransactions",
  exact_revenue: "includeExactMonthlyRevenue",
  exact_monthly_revenue: "includeExactMonthlyRevenue",
  supplier_names: "includeSupplierNames",
  repayment_schedule: "includeRepaymentHistorySummary",
  country: "includeCountry",
  sector: "includeSector",
  financing_purpose: "includeUseOfFunds",
  use_of_funds: "includeUseOfFunds",
  business_name: "includeBusinessName",
  financing_request: "includeFinancingRequest",
  monthly_revenue_range: "includeMonthlyRevenueRange",
  revenue_range: "includeMonthlyRevenueRange",
  cash_flow_summary: "includeCashFlowSummary",
  asset_utilization: "includeAssetUtilizationSummary",
  risk_summary: "includeRiskSummary",
  mitigants: "includeMitigants",
  risk_mitigants: "includeMitigants",
  sixty_day_plan: "includeSixtyDayPlan",
};

export function useCapitalPassport() {
  const [isUsingDemoData, setIsUsingDemoData] = useState(false);
  const [profile, setProfile] = useState<BusinessProfile>(blankProfile);
  const [monthlyFinancials, setMonthlyFinancials] = useState<MonthlyFinancial[]>([]);
  const [assetUsage, setAssetUsage] = useState<AssetUsage[]>([]);
  const [repaymentHistory, setRepaymentHistory] = useState<RepaymentRecord[]>([]);
  const [disclosureSettings, setDisclosureSettings] = useState<DisclosureSettings>(
    defaultDisclosureSettings,
  );
  const [sensitiveContacts, setSensitiveContacts] = useState<SensitiveContact[]>([]);
  const [ownerReportMarkdown, setOwnerReportMarkdown] = useState("");
  const [lenderMemoMarkdown, setLenderMemoMarkdown] = useState("");
  const [isGeneratingOwnerReport, setIsGeneratingOwnerReport] = useState(false);
  const [isGeneratingMemo, setIsGeneratingMemo] = useState(false);
  const [ownerReportError, setOwnerReportError] = useState<string | null>(null);
  const [memoError, setMemoError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<WorkspaceStep>("profile");

  // Privacy scan state
  const [scanResult, setScanResult] = useState<PrivacyScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [aiAssisted, setAiAssisted] = useState(false);

  const metrics = useMemo(
    () => calculateFinancialMetrics(profile, monthlyFinancials, assetUsage, repaymentHistory),
    [profile, monthlyFinancials, assetUsage, repaymentHistory],
  );

  function loadDemoBusiness() {
    setIsUsingDemoData(true);
    setProfile(amaniColdChainDemo.profile);
    setMonthlyFinancials(amaniColdChainDemo.monthlyFinancials);
    setAssetUsage(amaniColdChainDemo.assetUsage);
    setRepaymentHistory(amaniColdChainDemo.repaymentHistory);
    setDisclosureSettings(defaultDisclosureSettings);
    setOwnerReportMarkdown("");
    setLenderMemoMarkdown("");
    setOwnerReportError(null);
    setMemoError(null);
    setScanResult(null);
    setScanError(null);
    setAiAssisted(false);
    setSensitiveContacts([]);
  }

  // Called when user clicks "Create Capital Passport" and advances past Profile.
  // Clears all demo financial data so the user starts with a blank slate.
  function startFreshPassport() {
    setIsUsingDemoData(false);
    setMonthlyFinancials([]);
    setAssetUsage([]);
    setRepaymentHistory([]);
    setDisclosureSettings(defaultDisclosureSettings);
    setOwnerReportMarkdown("");
    setLenderMemoMarkdown("");
    setOwnerReportError(null);
    setMemoError(null);
    setScanResult(null);
    setScanError(null);
    setAiAssisted(false);
  }

  function resetWorkspace() {
    setIsUsingDemoData(false);
    setProfile(blankProfile);
    setMonthlyFinancials([]);
    setAssetUsage([]);
    setRepaymentHistory([]);
    setDisclosureSettings(defaultDisclosureSettings);
    setOwnerReportMarkdown("");
    setLenderMemoMarkdown("");
    setOwnerReportError(null);
    setMemoError(null);
    setScanResult(null);
    setScanError(null);
    setAiAssisted(false);
    setCurrentStep("profile");
  }

  async function generateOwnerReport() {
    setIsGeneratingOwnerReport(true);
    setOwnerReportError(null);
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
      setOwnerReportError(
        err instanceof Error ? err.message : "Could not generate owner report. Try again.",
      );
    } finally {
      setIsGeneratingOwnerReport(false);
    }
  }

  async function generateLenderMemo() {
    setIsGeneratingMemo(true);
    setMemoError(null);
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
      setMemoError(
        err instanceof Error ? err.message : "Could not generate lender memo. Try again.",
      );
    } finally {
      setIsGeneratingMemo(false);
    }
  }

  async function runPrivacyScan() {
    setIsScanning(true);
    setScanError(null);
    try {
      // Send only field names/types present — not raw values — to avoid sending
      // the sensitive data we're trying to classify back through the network.
      const scanContext = {
        dataTypesPresent: {
          businessProfile: Object.keys(profile),
          monthlyFinancialMonths: monthlyFinancials.length,
          hasAssetUsage: assetUsage.length > 0,
          hasRepaymentHistory: repaymentHistory.length > 0,
          sector: profile.sector,
          country: profile.country,
          financingNeedUsd: profile.financingNeedUsd,
          hasFounderName: Boolean(profile.founderName),
          hasEmployeeCount: Boolean(profile.employees),
        },
      };
      const prompt = buildPrivacyScanPrompt(scanContext);
      const raw = await generateWithKrava({
        mode: "privacy_scan",
        messages: [
          { role: "system", content: CAPITAL_PASSPORT_SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
      });
      const result = parsePrivacyScanResponse(raw);
      setScanResult(result);
    } catch (err) {
      setScanError(
        err instanceof Error ? err.message : "AI privacy analysis unavailable. Using default disclosure settings.",
      );
    } finally {
      setIsScanning(false);
    }
  }

  function applyAiRecommendations(result: PrivacyScanResult) {
    setDisclosureSettings((prev) => {
      const next = { ...prev };

      // HIGH → uncheck (false)
      for (const fieldKey of result.high) {
        const settingKey = FIELD_KEY_MAP[fieldKey];
        if (settingKey) (next as Record<string, unknown>)[settingKey] = false;
      }
      // MEDIUM → uncheck (false)
      for (const fieldKey of result.medium) {
        const settingKey = FIELD_KEY_MAP[fieldKey];
        if (settingKey) (next as Record<string, unknown>)[settingKey] = false;
      }
      // LOW → check (true)
      for (const fieldKey of result.low) {
        const settingKey = FIELD_KEY_MAP[fieldKey];
        if (settingKey) (next as Record<string, unknown>)[settingKey] = true;
      }

      return next;
    });
    setAiAssisted(true);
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
    ownerReportError,
    memoError,
    sensitiveContacts,
    setSensitiveContacts,
    isUsingDemoData,
    loadDemoBusiness,
    startFreshPassport,
    resetWorkspace,
    generateOwnerReport,
    generateLenderMemo,
    dataDisclosed: getDisclosedFields(disclosureSettings),
    dataWithheld: getWithheldFields(disclosureSettings),
    currentStep,
    setCurrentStep,
    isDemoMode: !isKravaConfigured,
    // Privacy scan
    scanResult,
    isScanning,
    scanError,
    aiAssisted,
    setAiAssisted,
    runPrivacyScan,
    applyAiRecommendations,
  };
}
