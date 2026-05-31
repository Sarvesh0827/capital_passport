import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Loader2,
  Shield,
  Sparkles,
  TriangleAlert,
  Wand2,
} from "lucide-react";
import { useState } from "react";
import type { PrivacyScanResult } from "../../lib/capital/demoReports";

// Human-readable labels for field keys returned by Krava
const FIELD_LABELS: Record<string, string> = {
  founder_name: "Founder name",
  customer_names: "Customer names",
  phone_numbers: "Phone numbers",
  account_identifiers: "Account identifiers",
  account_numbers: "Account numbers",
  gps_location: "GPS / location traces",
  gps_traces: "GPS / location traces",
  exact_payment_timestamps: "Exact payment timestamps",
  payment_timestamps: "Payment timestamps",
  raw_transactions: "Raw transaction records",
  transaction_records: "Raw transaction records",
  exact_revenue: "Exact monthly revenue",
  exact_monthly_revenue: "Exact monthly revenue",
  supplier_names: "Supplier names",
  repayment_schedule: "Repayment schedule",
  country: "Country",
  sector: "Sector",
  financing_purpose: "Financing purpose",
  use_of_funds: "Use of funds",
  business_name: "Business name",
  financing_request: "Financing request",
  monthly_revenue_range: "Monthly revenue range",
  revenue_range: "Monthly revenue range",
  cash_flow_summary: "Cash-flow summary",
  asset_utilization: "Asset utilization summary",
  risk_summary: "Risk summary",
  mitigants: "Risk mitigants",
  risk_mitigants: "Risk mitigants",
  sixty_day_plan: "60-day improvement plan",
};

function label(key: string): string {
  return FIELD_LABELS[key] ?? key.replace(/_/g, " ");
}

interface ScanBandProps {
  level: "HIGH" | "MEDIUM" | "LOW";
  fields: string[];
  reasoning: Record<string, string>;
}

function ScanBand({ level, fields, reasoning }: ScanBandProps) {
  const [expanded, setExpanded] = useState(false);
  if (!fields.length) return null;

  const colors =
    level === "HIGH"
      ? { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-100 text-red-700", dot: "bg-red-500", text: "text-red-800" }
      : level === "MEDIUM"
      ? { bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-100 text-amber-700", dot: "bg-amber-500", text: "text-amber-800" }
      : { bg: "bg-emerald-50", border: "border-emerald-200", badge: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500", text: "text-emerald-800" };

  const icon =
    level === "HIGH" ? <TriangleAlert className="w-3.5 h-3.5" /> :
    level === "MEDIUM" ? <AlertTriangle className="w-3.5 h-3.5" /> :
    <CheckCircle2 className="w-3.5 h-3.5" />;

  const description =
    level === "HIGH" ? "Will be unchecked — strongly recommended to withhold" :
    level === "MEDIUM" ? "Will be unchecked — consider withholding" :
    "Will be checked — safe to share";

  return (
    <div className={`rounded-lg border ${colors.border} ${colors.bg} p-3`}>
      <div className="flex items-center gap-2 mb-1.5">
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${colors.badge}`}>
          {icon} {level} RISK
        </span>
        <span className="text-xs text-slate-500">{description}</span>
      </div>
      <ul className="space-y-1">
        {fields.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${colors.dot}`} />
            <div className="flex-1">
              <span className={`text-sm font-medium ${colors.text}`}>{label(f)}</span>
              {reasoning[f] && (
                <button
                  className="ml-2 text-slate-400 hover:text-slate-600"
                  onClick={() => setExpanded((v) => !v)}
                  title="Toggle reasoning"
                >
                  {expanded ? <ChevronUp className="w-3 h-3 inline" /> : <ChevronDown className="w-3 h-3 inline" />}
                </button>
              )}
              {expanded && reasoning[f] && (
                <p className="text-xs text-slate-500 mt-0.5">{reasoning[f]}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface AiPrivacyScanProps {
  scanResult: PrivacyScanResult | null;
  isScanning: boolean;
  scanError: string | null;
  isDemoMode: boolean;
  onScan: () => void;
  onApply: (result: PrivacyScanResult) => void;
}

export function AiPrivacyScan({
  scanResult,
  isScanning,
  scanError,
  isDemoMode,
  onScan,
  onApply,
}: AiPrivacyScanProps) {
  const [applied, setApplied] = useState(false);

  function handleApply() {
    if (!scanResult) return;
    onApply(scanResult);
    setApplied(true);
  }

  return (
    <div className="card p-5 border border-navy-200 bg-navy-50/40">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <Shield className="w-4 h-4 text-navy-700" />
        <h3 className="font-semibold text-slate-900 text-sm">AI Privacy Scan</h3>
        {isDemoMode && (
          <span className="badge-warning ml-auto">
            <Sparkles className="w-3 h-3" /> Demo
          </span>
        )}
      </div>
      <p className="text-xs text-slate-500 mb-4">
        Ask Krava to analyze your business data and classify each field by sensitivity. The result
        is a recommendation — you retain full control over every checkbox.
      </p>

      {/* Scan button */}
      {!scanResult && (
        <button
          className="btn-secondary w-full sm:w-auto"
          onClick={onScan}
          disabled={isScanning}
        >
          {isScanning ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Scanning with Krava…
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              Analyze Sensitive Information
            </>
          )}
        </button>
      )}

      {/* Error */}
      {scanError && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200 mt-3">
          <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-amber-700 text-xs">
            AI privacy analysis unavailable. Using default disclosure settings.
          </p>
        </div>
      )}

      {/* Results */}
      {scanResult && (
        <div className="space-y-3 mt-1">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <p className="text-sm font-semibold text-slate-800">AI Privacy Recommendations</p>
            <button
              className="btn-ghost text-xs ml-auto"
              onClick={onScan}
              disabled={isScanning}
            >
              {isScanning ? <Loader2 className="w-3 h-3 animate-spin" /> : "Re-scan"}
            </button>
          </div>

          <ScanBand level="HIGH" fields={scanResult.high} reasoning={scanResult.reasoning} />
          <ScanBand level="MEDIUM" fields={scanResult.medium} reasoning={scanResult.reasoning} />
          <ScanBand level="LOW" fields={scanResult.low} reasoning={scanResult.reasoning} />

          {/* Apply button */}
          <div className="pt-2 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <button
                className="btn-primary text-sm"
                onClick={handleApply}
                disabled={applied}
              >
                {applied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Recommendations applied
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    Apply AI Recommendations
                  </>
                )}
              </button>
              <p className="text-xs text-slate-400 leading-relaxed">
                HIGH + MEDIUM fields unchecked. LOW fields checked.
                You can still override any checkbox below.
              </p>
            </div>
            {applied && (
              <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Settings updated. Adjust any checkbox below to override.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
