import { ArrowRight, Building2, CheckCircle2, MapPin, RefreshCw, Upload, Zap } from "lucide-react";
import type { BusinessProfile } from "../../lib/capital/types";

interface DemoDatasetPanelProps {
  profile: BusinessProfile;
  isUsingDemoData: boolean;
  financialMonthsLoaded: number;
  onLoadDemo: () => void;
  onNext: () => void;
}

export function DemoDatasetPanel({
  profile,
  isUsingDemoData,
  financialMonthsLoaded,
  onLoadDemo,
  onNext,
}: DemoDatasetPanelProps) {
  if (!isUsingDemoData) {
    // User's own business — show their profile and prompt CSV upload
    return (
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="section-title">Your Business: {profile.businessName}</h2>
            <span className="badge-privacy">
              <CheckCircle2 className="w-3 h-3" /> Profile saved
            </span>
          </div>
          <p className="text-slate-500 text-sm mt-1">
            Upload your financial data below. Drag and drop a CSV file or click to browse.
          </p>
        </div>

        <div className="card p-6 mb-4">
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-slate-400 text-xs">Business</dt>
              <dd className="font-medium text-slate-800">{profile.businessName}</dd>
            </div>
            <div>
              <dt className="text-slate-400 text-xs flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Country
              </dt>
              <dd className="font-medium text-slate-800">{profile.country}</dd>
            </div>
            <div>
              <dt className="text-slate-400 text-xs flex items-center gap-1">
                <Building2 className="w-3 h-3" /> Sector
              </dt>
              <dd className="font-medium text-slate-800">{profile.sector}</dd>
            </div>
            <div>
              <dt className="text-slate-400 text-xs">Financing request</dt>
              <dd className="font-medium text-slate-800">USD {profile.financingNeedUsd.toLocaleString()}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-slate-400 text-xs">Use of funds</dt>
              <dd className="font-medium text-slate-800">{profile.useOfFunds}</dd>
            </div>
            <div>
              <dt className="text-slate-400 text-xs">Financial data</dt>
              <dd className={`font-medium ${financialMonthsLoaded > 0 ? "text-emerald-700" : "text-amber-600"}`}>
                {financialMonthsLoaded > 0
                  ? `${financialMonthsLoaded} months loaded`
                  : "No data uploaded yet — please upload CSV below"}
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-between">
          <button className="btn-secondary flex items-center gap-2" onClick={onLoadDemo}>
            <RefreshCw className="w-4 h-4" />
            Switch to demo business instead
          </button>
          <button
            className="btn-primary flex items-center gap-2"
            onClick={onNext}
            disabled={financialMonthsLoaded === 0}
            title={financialMonthsLoaded === 0 ? "Upload your CSV data first" : ""}
          >
            {financialMonthsLoaded === 0 ? (
              <>
                <Upload className="w-4 h-4" />
                Upload CSV to continue
              </>
            ) : (
              <>
                Analyze Capital Readiness
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  // Demo business — show Amani Cold Chain story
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
