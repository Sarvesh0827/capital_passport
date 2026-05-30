import { ArrowRight, Building2, CheckCircle2, MapPin, RefreshCw, Zap } from "lucide-react";

interface DemoDatasetPanelProps {
  onLoadDemo: () => void;
  onNext: () => void;
}

export function DemoDatasetPanel({ onLoadDemo, onNext }: DemoDatasetPanelProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="section-title">Demo Business: Amani Cold Chain</h2>
          <span className="badge-privacy">
            <CheckCircle2 className="w-3 h-3" /> Loaded
          </span>
        </div>
        <p className="text-slate-500 text-sm mt-1">
          A fictional solar freezer operator in Rwanda — real signal in a realistic emerging-market context.
        </p>
      </div>

      <div className="card p-6 mb-4">
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
            <Zap className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 text-sm">Demo story</h3>
            <p className="text-slate-500 text-sm leading-relaxed mt-1">
              Aline runs Amani Cold Chain in Rwanda. She has mobile-money revenue, freezer utilization, and
              repayment history, but no formal financial statements. She needs USD 12,000 to buy five more solar
              freezers. Capital Passport helps her understand her financing readiness and create a lender memo
              without exposing her full transaction history.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-slate-400 text-xs">Business</dt>
            <dd className="font-medium text-slate-800">Amani Cold Chain</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-xs flex items-center gap-1">
              <MapPin className="w-3 h-3" /> Country
            </dt>
            <dd className="font-medium text-slate-800">Rwanda</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-xs flex items-center gap-1">
              <Building2 className="w-3 h-3" /> Sector
            </dt>
            <dd className="font-medium text-slate-800">Solar cold storage & food logistics</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-xs">Financing request</dt>
            <dd className="font-medium text-slate-800">USD 12,000</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-slate-400 text-xs">Use of funds</dt>
            <dd className="font-medium text-slate-800">
              Purchase five additional solar freezers for high-demand routes
            </dd>
          </div>
          <div>
            <dt className="text-slate-400 text-xs">Monthly data</dt>
            <dd className="font-medium text-slate-800">6 months (Jan–Jun)</dd>
          </div>
          <div>
            <dt className="text-slate-400 text-xs">Data sources</dt>
            <dd className="font-medium text-slate-800">Revenue, expenses, asset utilization, repayment</dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <button className="btn-secondary flex items-center gap-2" onClick={onLoadDemo}>
          <RefreshCw className="w-4 h-4" />
          Reload demo data
        </button>
        <button className="btn-primary flex items-center gap-2" onClick={onNext}>
          Analyze Capital Readiness
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
