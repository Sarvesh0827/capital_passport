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
  const allSettings: Record<string, string> = {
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
  };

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
  if (settings.includeExactMonthlyRevenue)
    context.exactMonthlyRevenue = financials.map((m) => ({ month: m.month, revenueUsd: m.revenueUsd }));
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
      averageUtilizationRate: assets.length
        ? assets.reduce((a, r) => a + r.utilizationRate, 0) / assets.length
        : null,
      latestUtilizationRate: assets.length ? assets[assets.length - 1].utilizationRate : null,
    };
  }

  return context;
}
