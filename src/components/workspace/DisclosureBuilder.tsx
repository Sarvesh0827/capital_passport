import { AlertTriangle, CheckSquare, ChevronRight, Lock, Shield, Square } from "lucide-react";
import type { DisclosureLevel, DisclosureSettings } from "../../lib/capital/types";
import type { PrivacyScanResult } from "../../lib/capital/demoReports";
import { AiPrivacyScan } from "./AiPrivacyScan";

interface DisclosureBuilderProps {
  settings: DisclosureSettings;
  onChange: (settings: DisclosureSettings) => void;
  disclosedCount: number;
  withheldCount: number;
  onNext: () => void;
  // Privacy scan props
  scanResult: PrivacyScanResult | null;
  isScanning: boolean;
  scanError: string | null;
  isDemoMode: boolean;
  onScan: () => void;
  onApplyRecommendations: (result: PrivacyScanResult) => void;
}

type ToggleKey = keyof Omit<DisclosureSettings, "level">;

interface FieldItem {
  key: ToggleKey;
  label: string;
  sensitive?: boolean;
}

interface FieldGroup {
  title: string;
  fields: FieldItem[];
}

const FIELD_GROUPS: FieldGroup[] = [
  {
    title: "Business basics",
    fields: [
      { key: "includeBusinessName", label: "Business name" },
      { key: "includeFounderName", label: "Founder name", sensitive: true },
      { key: "includeCountry", label: "Country" },
      { key: "includeSector", label: "Sector" },
      { key: "includeFinancingRequest", label: "Financing request" },
      { key: "includeUseOfFunds", label: "Use of funds" },
    ],
  },
  {
    title: "Financial signals",
    fields: [
      { key: "includeMonthlyRevenueRange", label: "Monthly revenue range" },
      { key: "includeExactMonthlyRevenue", label: "Exact monthly revenue", sensitive: true },
      { key: "includeCashFlowSummary", label: "Cash-flow summary" },
      { key: "includeRepaymentHistorySummary", label: "Repayment history summary" },
      { key: "includeAssetUtilizationSummary", label: "Asset utilization summary" },
    ],
  },
  {
    title: "Risk and mitigants",
    fields: [
      { key: "includeRiskSummary", label: "Risk summary" },
      { key: "includeMitigants", label: "Risk mitigants" },
      { key: "includeSixtyDayPlan", label: "60-day improvement plan" },
    ],
  },
  {
    title: "Sensitive identifiers",
    fields: [
      { key: "includeCustomerNames", label: "Customer names", sensitive: true },
      { key: "includeSupplierNames", label: "Supplier names", sensitive: true },
      { key: "includePhoneNumbers", label: "Phone numbers", sensitive: true },
    ],
  },
  {
    title: "Raw data",
    fields: [{ key: "includeRawTransactions", label: "Raw transaction records", sensitive: true }],
  },
];

const LEVELS: { value: DisclosureLevel; label: string; desc: string }[] = [
  { value: "minimal", label: "Minimal", desc: "Business basics only" },
  { value: "standard", label: "Standard", desc: "Basics + aggregated financial signals" },
  { value: "detailed", label: "Detailed", desc: "Standard + risk analysis" },
  { value: "full_raw", label: "Full raw data", desc: "Everything including raw records" },
];

export function DisclosureBuilder({
  settings,
  onChange,
  disclosedCount,
  withheldCount,
  onNext,
  scanResult,
  isScanning,
  scanError,
  isDemoMode,
  onScan,
  onApplyRecommendations,
}: DisclosureBuilderProps) {
  const toggle = (key: ToggleKey) =>
    onChange({ ...settings, [key]: !settings[key] });

  const setLevel = (level: DisclosureLevel) => {
    const isMinimal = level === "minimal";
    const isStandard = level === "standard";
    const isDetailed = level === "detailed";
    onChange({
      level,
      includeBusinessName: true,
      includeFounderName: false,
      includeCountry: true,
      includeSector: true,
      includeFinancingRequest: true,
      includeUseOfFunds: !isMinimal,
      includeMonthlyRevenueRange: !isMinimal,
      includeExactMonthlyRevenue: false,
      includeCashFlowSummary: !isMinimal,
      includeRepaymentHistorySummary: !isMinimal,
      includeAssetUtilizationSummary: !isMinimal,
      includeRiskSummary: isDetailed || level === "full_raw",
      includeMitigants: isDetailed || level === "full_raw",
      includeSixtyDayPlan: level === "full_raw",
      includeRawTransactions: level === "full_raw",
      includeCustomerNames: false,
      includeSupplierNames: false,
      includePhoneNumbers: false,
      includeAccountIdentifiers: false,
      includeExactPaymentTimestamps: false,
      includeGpsOrLocationTraces: false,
    });
  };

  const anySensitiveEnabled =
    settings.includeRawTransactions ||
    settings.includeCustomerNames ||
    settings.includeSupplierNames ||
    settings.includePhoneNumbers ||
    settings.includeAccountIdentifiers ||
    settings.includeExactPaymentTimestamps ||
    settings.includeGpsOrLocationTraces;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div>
        <h2 className="section-title mb-1">Minimum Disclosure Builder</h2>
        <p className="text-slate-500 text-sm">
          You control what appears in the lender memo. Share the signal, not the surveillance.
          Sensitive identifiers are unchecked by default.
        </p>
      </div>

      {/* AI Privacy Scan — sits above the manual checklist */}
      <AiPrivacyScan
        scanResult={scanResult}
        isScanning={isScanning}
        scanError={scanError}
        isDemoMode={isDemoMode}
        onScan={onScan}
        onApply={onApplyRecommendations}
      />

      <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-100">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-emerald-600" />
          <span className="text-sm font-semibold text-emerald-700">{disclosedCount} shared</span>
        </div>
        <div className="w-px h-4 bg-slate-300" />
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-slate-500" />
          <span className="text-sm font-semibold text-slate-600">{withheldCount} withheld</span>
        </div>
        <span className="badge-privacy ml-auto">
          <Shield className="w-3 h-3" /> Minimum disclosure
        </span>
      </div>

      <div className="card p-4">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">Disclosure preset</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {LEVELS.map((l) => (
            <button
              key={l.value}
              onClick={() => setLevel(l.value)}
              className={`p-3 rounded-lg border text-left transition-colors ${
                settings.level === l.value
                  ? "border-navy-700 bg-navy-50"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <p className="text-xs font-semibold text-slate-900">{l.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{l.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {anySensitiveEnabled && (
        <div className="flex items-start gap-2 p-3 rounded-lg border border-amber-200 bg-amber-50">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-amber-800 text-xs">
            This field may expose sensitive business or personal information. Share it only if necessary.
          </p>
        </div>
      )}

      <div className="card p-5 space-y-5">
        {FIELD_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{group.title}</p>
            <div className="space-y-2">
              {group.fields.map((field) => {
                const enabled = settings[field.key];
                return (
                  <label
                    key={field.key}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <button
                      role="checkbox"
                      aria-checked={enabled}
                      onClick={() => toggle(field.key)}
                      className="flex-shrink-0"
                    >
                      {enabled ? (
                        <CheckSquare className="w-4 h-4 text-navy-700" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-300 group-hover:text-slate-400" />
                      )}
                    </button>
                    <span className={`text-sm ${enabled ? "text-slate-900" : "text-slate-400"}`}>
                      {field.label}
                    </span>
                    {field.sensitive && (
                      <span className="badge-warning ml-auto">sensitive</span>
                    )}
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-slate-400 text-xs">
          {disclosedCount} fields will appear in the lender memo. {withheldCount} fields stay private.
        </p>
        <button className="btn-primary flex items-center gap-1.5" onClick={onNext}>
          Generate Lender Memo
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
