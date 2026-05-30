import {
  CheckCircle2,
  Download,
  Lock,
  RefreshCw,
  Shield,
  Sparkles,
  XCircle,
} from "lucide-react";
import { downloadTextFile } from "../../lib/capital/export";

interface PrivacyReceiptProps {
  businessName: string;
  dataDisclosed: string[];
  dataWithheld: string[];
  isDemoMode: boolean;
  onReset: () => void;
}

export function PrivacyReceipt({
  businessName,
  dataDisclosed,
  dataWithheld,
  isDemoMode,
  onReset,
}: PrivacyReceiptProps) {
  const timestamp = new Date().toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  });

  const receiptContent = `# Capital Passport — Privacy Receipt

**Business:** ${businessName}
**Generated:** ${timestamp}
**Mode:** ${isDemoMode ? "Demo (pre-written report)" : "Live Krava analysis"}

## What happened

Raw data was used for private analysis${isDemoMode ? " (demo mode)" : " through Krava privacy infrastructure"}.
The shareable memo includes only approved fields. Sensitive identifiers were excluded unless explicitly selected.

## Data disclosed (${dataDisclosed.length} fields)

${dataDisclosed.map((f) => `- ${f}`).join("\n") || "- None"}

## Data withheld (${dataWithheld.length} fields)

${dataWithheld.map((f) => `- ${f}`).join("\n") || "- None"}

## Privacy note

${
  isDemoMode
    ? "Running in demo mode. Krava integration is configured; live analysis requires KRAVA_APP_KEY and deployed Supabase edge functions."
    : "Sensitive AI analysis ran through Krava privacy infrastructure, not an ordinary AI chat interface."
}
Capital Passport does not approve loans, generate formal credit scores, or guarantee funding.
This receipt is for the entrepreneur's records.
`;

  function handleDownload() {
    downloadTextFile("capital-passport-privacy-receipt.md", receiptContent);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="section-title">Privacy Receipt</h2>
          {isDemoMode && (
            <span className="badge-warning">
              <Sparkles className="w-3 h-3" /> Demo mode
            </span>
          )}
        </div>
        <p className="text-slate-500 text-sm mt-1">
          A transparent record of what was analyzed privately, what was shared, and what was withheld.
        </p>
      </div>

      {/* Receipt card */}
      <div className="card p-6 border-2 border-emerald-200">
        {/* Receipt header */}
        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Capital Passport Privacy Receipt</h3>
            <p className="text-slate-400 text-xs mt-0.5">{timestamp}</p>
          </div>
          <div className="ml-auto text-right">
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium border ${
                isDemoMode
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-emerald-50 text-emerald-700 border-emerald-200"
              }`}
            >
              {isDemoMode ? "Demo mode" : "Live Krava analysis"}
            </span>
          </div>
        </div>

        {/* Summary statement */}
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 mb-6 leading-relaxed">
          Raw data was used for private analysis
          {isDemoMode ? " (demo mode)" : " through Krava privacy infrastructure"}.{" "}
          The shareable memo includes only approved fields. Sensitive identifiers were excluded
          unless explicitly selected.
        </div>

        {/* Disclosure counts summary */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-center">
            <p className="text-2xl font-bold text-emerald-700">{dataDisclosed.length}</p>
            <p className="text-xs text-emerald-600 font-medium">Fields shared</p>
          </div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-center">
            <p className="text-2xl font-bold text-slate-600">{dataWithheld.length}</p>
            <p className="text-xs text-slate-500 font-medium">Fields withheld</p>
          </div>
        </div>

        {/* Field lists */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">
                Shared with lender
              </span>
            </div>
            <ul className="space-y-1.5">
              {dataDisclosed.map((field) => (
                <li key={field} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                  <span className="text-sm text-slate-700">{field}</span>
                </li>
              ))}
              {dataDisclosed.length === 0 && (
                <li className="text-sm text-slate-400 italic">No fields shared</li>
              )}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                Kept private
              </span>
            </div>
            <ul className="space-y-1.5">
              {dataWithheld.map((field) => (
                <li key={field} className="flex items-center gap-2">
                  <XCircle className="w-3 h-3 text-slate-300 flex-shrink-0" />
                  <span className="text-sm text-slate-400">{field}</span>
                </li>
              ))}
              {dataWithheld.length === 0 && (
                <li className="text-sm text-slate-400 italic">No fields withheld</li>
              )}
            </ul>
          </div>
        </div>

        {/* Privacy attestation */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <div className="flex items-start gap-2 text-xs text-slate-500 leading-relaxed">
            <Shield className="w-3.5 h-3.5 text-navy-600 flex-shrink-0 mt-0.5" />
            <span>
              {isDemoMode
                ? "Krava integration is wired and ready for live analysis. Demo mode uses pre-written reports for Amani Cold Chain to demonstrate the full privacy-native product flow."
                : "Sensitive AI analysis ran through Krava privacy infrastructure, not an ordinary AI chat interface."}
              {" "}Capital Passport does not approve loans, generate formal credit scores, or guarantee
              funding.
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
        <button className="btn-secondary" onClick={handleDownload}>
          <Download className="w-4 h-4" />
          Download privacy receipt
        </button>
        <button
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-red-600 text-sm font-medium hover:bg-red-50 transition-colors"
          onClick={onReset}
        >
          <RefreshCw className="w-4 h-4" />
          Reset workspace
        </button>
      </div>

      {/* Pitch close */}
      <div className="card p-5 bg-navy-950 border-navy-800">
        <p className="text-navy-300 text-xs leading-relaxed">
          <span className="text-gold-400 font-semibold">Capital Passport</span> — Capital without
          surveillance. Entrepreneurs have real operating data in mobile-money, invoice, repayment,
          and asset records. That data can help them access capital — but it is also sensitive.
          Capital Passport uses Krava to privately analyze that data, generate an owner-facing
          readiness report, and create a lender-ready memo with only the minimum necessary
          disclosure. Capital access without surveillance.
        </p>
      </div>
    </div>
  );
}
