import {
  BarChart3,
  Brain,
  CheckCircle2,
  ChevronRight,
  Loader2,
  Shield,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { isKravaConfigured } from "../../lib/krava/kravaClient";
import type { FinancialMetrics, MonthlyFinancial } from "../../lib/capital/types";
import { FinancialSummaryCards } from "./FinancialSummaryCards";

interface PrivateAnalysisPanelProps {
  metrics: FinancialMetrics;
  monthlyFinancials: MonthlyFinancial[];
  ownerReportMarkdown: string;
  isGenerating: boolean;
  error: string | null;
  onGenerate: () => void;
  onNext: () => void;
  isDemoMode: boolean;
}

export function PrivateAnalysisPanel({
  metrics,
  monthlyFinancials,
  ownerReportMarkdown,
  isGenerating,
  error,
  onGenerate,
  onNext,
  isDemoMode,
}: PrivateAnalysisPanelProps) {
  const hasReport = Boolean(ownerReportMarkdown);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="section-title">Private Analysis</h2>
          {isDemoMode ? (
            <span className="badge-warning">
              <Sparkles className="w-3 h-3" /> Demo mode — pre-written report
            </span>
          ) : (
            <span className="badge-privacy">
              <Shield className="w-3 h-3" /> Live Krava analysis
            </span>
          )}
        </div>
        <p className="text-slate-500 text-sm mt-1">
          {isDemoMode
            ? "Krava integration is ready. In demo mode, a pre-written report for Amani Cold Chain is shown."
            : "Your analysis runs through Krava privacy infrastructure. Only you see this report."}
        </p>
      </div>

      {/* Financial summary — always renders, no Krava needed */}
      <FinancialSummaryCards metrics={metrics} monthlyFinancials={monthlyFinancials} />

      {/* Analysis card */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-1">
          <Brain className="w-4 h-4 text-navy-700" />
          <h3 className="font-semibold text-slate-900 text-sm">Capital Readiness Analysis</h3>
          <span
            className={`ml-auto text-xs px-2 py-0.5 rounded-full font-medium border ${
              isDemoMode
                ? "bg-amber-50 text-amber-700 border-amber-200"
                : "bg-emerald-50 text-emerald-700 border-emerald-200"
            }`}
          >
            {isDemoMode ? "Demo mode" : "Krava-private"}
          </span>
        </div>

        <p className="text-xs text-slate-400 mb-4">
          Capital Passport prepares a financing conversation. It does not approve loans, provide
          legal or tax advice, or guarantee funding.
        </p>

        {error && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 mb-3">
            <TriangleAlert className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {hasReport && (
          <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-emerald-50 border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <p className="text-emerald-700 text-xs font-medium">
              {isDemoMode
                ? "Demo report generated — showing Amani Cold Chain pre-written analysis"
                : "Private report generated via Krava"}
            </p>
          </div>
        )}

        {!hasReport && (
          <button
            className="btn-primary w-full sm:w-auto mb-4"
            onClick={onGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isDemoMode ? "Generating demo report…" : "Analyzing via Krava…"}
              </>
            ) : (
              <>
                <BarChart3 className="w-4 h-4" />
                Analyze Capital Readiness
              </>
            )}
          </button>
        )}

        {hasReport && !isGenerating && (
          <button
            className="btn-secondary text-xs mb-4"
            onClick={onGenerate}
            disabled={isGenerating}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Regenerate report
          </button>
        )}

        {hasReport && (
          <div className="mt-2 pt-4 border-t border-slate-100">
            <div className="prose-report">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{ownerReportMarkdown}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <p className="text-slate-400 text-xs">
          {hasReport
            ? "Review your private report above, then continue to choose what to share with lenders."
            : "Generate your private report first, then continue — or skip to set disclosure settings."}
        </p>
        <button className="btn-primary flex items-center gap-1.5" onClick={onNext}>
          {hasReport ? "Next: Disclosure Builder" : "Skip to Disclosure →"}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
