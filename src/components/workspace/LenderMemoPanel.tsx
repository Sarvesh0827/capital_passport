import {
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Loader2,
  Shield,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { isKravaConfigured } from "../../lib/krava/kravaClient";
import { copyToClipboard, downloadAsPdf, downloadTextFile } from "../../lib/capital/export";

interface LenderMemoPanelProps {
  lenderMemoMarkdown: string;
  isGenerating: boolean;
  error: string | null;
  disclosedCount: number;
  withheldCount: number;
  onGenerate: () => void;
  onNext: () => void;
  isDemoMode: boolean;
  aiAssisted: boolean;
  businessName: string;
}

export function LenderMemoPanel({
  lenderMemoMarkdown,
  isGenerating,
  error,
  disclosedCount,
  withheldCount,
  onGenerate,
  onNext,
  isDemoMode,
  aiAssisted,
  businessName,
}: LenderMemoPanelProps) {
  const [copied, setCopied] = useState(false);
  const memoRef = useRef<HTMLDivElement>(null);
  const hasMemo = Boolean(lenderMemoMarkdown);

  async function handleCopy() {
    const ok = await copyToClipboard(lenderMemoMarkdown);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  function handleDownload() {
    downloadTextFile("capital-passport-lender-memo.md", lenderMemoMarkdown);
  }

  function handleDownloadPdf() {
    const htmlContent = memoRef.current?.innerHTML ?? lenderMemoMarkdown;
    downloadAsPdf(businessName, htmlContent);
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="section-title">Lender Memo</h2>
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-navy-50 text-navy-700 border border-navy-200">
            Shareable view
          </span>
          {isDemoMode && (
            <span className="badge-warning">
              <Sparkles className="w-3 h-3" /> Demo mode
            </span>
          )}
        </div>
        <p className="text-slate-500 text-sm mt-1">
          Generated from only the fields you approved in the disclosure builder.
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge-privacy">
            <Shield className="w-3 h-3" /> {disclosedCount} fields shared
          </span>
          <span className="badge-warning">{withheldCount} fields withheld</span>
          {aiAssisted ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
              <Shield className="w-3 h-3" /> Disclosure settings assisted by AI privacy analysis
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
              Disclosure settings manually selected by entrepreneur
            </span>
          )}
        </div>
      </div>

      {/* Memo card */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="w-4 h-4 text-navy-700" />
          <h3 className="font-semibold text-slate-900 text-sm">Shareable Lender Memo</h3>
          <span
            className={`ml-auto text-xs px-2 py-0.5 rounded-full font-medium border ${
              isDemoMode
                ? "bg-amber-50 text-amber-700 border-amber-200"
                : "bg-navy-50 text-navy-700 border-navy-200"
            }`}
          >
            {isDemoMode ? "Demo mode" : "Krava-generated"}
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

        {hasMemo && (
          <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-emerald-50 border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <p className="text-emerald-700 text-xs font-medium">
              {isDemoMode
                ? "Demo memo generated — only approved disclosure fields are included"
                : "Lender memo generated via Krava — minimum disclosure applied"}
            </p>
          </div>
        )}

        {!hasMemo && (
          <button
            className="btn-primary w-full sm:w-auto mb-4"
            onClick={onGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isDemoMode ? "Building demo memo…" : "Generating via Krava…"}
              </>
            ) : (
              <>
                <FileText className="w-4 h-4" />
                Generate Lender Memo
              </>
            )}
          </button>
        )}

        {hasMemo && (
          <>
            <div className="flex flex-wrap gap-2 mb-4">
              <button className="btn-secondary text-xs" onClick={onGenerate} disabled={isGenerating}>
                {isGenerating ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <FileText className="w-3.5 h-3.5" />
                )}
                Regenerate
              </button>
              <button className="btn-secondary text-xs" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy memo
                  </>
                )}
              </button>
              <button className="btn-secondary text-xs" onClick={handleDownload}>
                <Download className="w-3.5 h-3.5" /> Download .md
              </button>
              <button className="btn-secondary text-xs" onClick={handleDownloadPdf}>
                <Download className="w-3.5 h-3.5" /> Download PDF
              </button>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="prose-report" ref={memoRef}>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{lenderMemoMarkdown}</ReactMarkdown>
              </div>
            </div>
          </>
        )}
      </div>

      {hasMemo && (
        <div className="flex items-center justify-between">
          <p className="text-slate-400 text-xs">
            Review the memo above. Only approved fields are visible. Continue to see your privacy receipt.
          </p>
          <button className="btn-primary flex items-center gap-1.5" onClick={onNext}>
            View Privacy Receipt
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
