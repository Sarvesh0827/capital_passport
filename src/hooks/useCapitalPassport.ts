import { useMemo, useState } from "react";
import { amaniColdChainDemo, defaultDisclosureSettings } from "../lib/capital/demoData";
import { calculateFinancialMetrics } from "../lib/capital/metrics";
import {
  buildApprovedDisclosureContext,
  getDisclosedFields,
  getWithheldFields,
} from "../lib/capital/disclosure";
import {
  buildLenderMemoPrompt,
  buildOwnerReportPrompt,
  CAPITAL_PASSPORT_SYSTEM_PROMPT,
} from "../lib/capital/prompts";
import { generateWithKrava, isKravaConfigured } from "../lib/krava/kravaClient";
import type {
  AssetUsage,
  BusinessProfile,
  DisclosureSettings,
  MonthlyFinancial,
  RepaymentRecord,
} from "../lib/capital/types";

export type WorkspaceStep =
  | "profile"
  | "data"
  | "analysis"
  | "disclosure"
  | "memo"
  | "receipt";

export function useCapitalPassport() {
  const [profile, setProfile] = useState<BusinessProfile>(amaniColdChainDemo.profile);
  const [monthlyFinancials, setMonthlyFinancials] = useState<MonthlyFinancial[]>(
    amaniColdChainDemo.monthlyFinancials,
  );
  const [assetUsage, setAssetUsage] = useState<AssetUsage[]>(amaniColdChainDemo.assetUsage);
  const [repaymentHistory, setRepaymentHistory] = useState<RepaymentRecord[]>(
    amaniColdChainDemo.repaymentHistory,
  );
  const [disclosureSettings, setDisclosureSettings] = useState<DisclosureSettings>(
    defaultDisclosureSettings,
  );
  const [ownerReportMarkdown, setOwnerReportMarkdown] = useState("");
  const [lenderMemoMarkdown, setLenderMemoMarkdown] = useState("");
  const [isGeneratingOwnerReport, setIsGeneratingOwnerReport] = useState(false);
  const [isGeneratingMemo, setIsGeneratingMemo] = useState(false);
  // Separate error states so a memo error doesn't wipe an existing owner report
  const [ownerReportError, setOwnerReportError] = useState<string | null>(null);
  const [memoError, setMemoError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<WorkspaceStep>("profile");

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
    setOwnerReportError(null);
    setMemoError(null);
  }

  function resetWorkspace() {
    loadDemoBusiness();
    setCurrentStep("profile");
  }

  async function generateOwnerReport() {
    setIsGeneratingOwnerReport(true);
    setOwnerReportError(null);
    try {
      const privateContext = {
        profile,
        monthlyFinancials,
        assetUsage,
        repaymentHistory,
        metrics,
      };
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
    loadDemoBusiness,
    resetWorkspace,
    generateOwnerReport,
    generateLenderMemo,
    dataDisclosed: getDisclosedFields(disclosureSettings),
    dataWithheld: getWithheldFields(disclosureSettings),
    currentStep,
    setCurrentStep,
    isDemoMode: !isKravaConfigured,
  };
}
