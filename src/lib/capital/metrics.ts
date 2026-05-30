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
