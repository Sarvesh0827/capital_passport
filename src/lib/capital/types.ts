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
  utilizationRate: number;
  downtimeDays: number;
};

export type RepaymentRecord = {
  month: string;
  scheduledPaymentUsd: number;
  paidUsd: number;
  daysLate: number;
};

export type SensitiveContact = {
  customerName?: string;
  supplierName?: string;
  phoneNumber?: string;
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
