import { Info } from "lucide-react";
import type { BusinessProfile, FinancingType } from "../../lib/capital/types";

interface BusinessProfileFormProps {
  profile: BusinessProfile;
  onChange: (profile: BusinessProfile) => void;
  onNext: () => void;
}

const FINANCING_TYPES: { value: FinancingType; label: string }[] = [
  { value: "asset_finance", label: "Asset finance" },
  { value: "working_capital", label: "Working capital" },
  { value: "inventory_finance", label: "Inventory finance" },
  { value: "invoice_finance", label: "Invoice finance" },
  { value: "revenue_based_finance", label: "Revenue-based finance" },
  { value: "not_sure", label: "Not sure yet" },
];

export function BusinessProfileForm({ profile, onChange, onNext }: BusinessProfileFormProps) {
  const set = <K extends keyof BusinessProfile>(key: K, value: BusinessProfile[K]) =>
    onChange({ ...profile, [key]: value });

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="section-title mb-1">Business Profile</h2>
        <p className="text-slate-500 text-sm">
          Tell us about your business and financing needs. This stays private unless you choose to share it.
        </p>
        <div className="flex items-start gap-2 mt-3 p-3 rounded-lg bg-slate-100 text-slate-600 text-xs">
          <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
          <span>
            Capital Passport helps prepare a financing conversation. It does not approve or reject loans.
          </span>
        </div>
      </div>

      <div className="card p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Business name *</label>
            <input
              className="input-field"
              value={profile.businessName}
              onChange={(e) => set("businessName", e.target.value)}
              placeholder="e.g. Amani Cold Chain"
            />
          </div>
          <div>
            <label className="label">Founder name (optional)</label>
            <input
              className="input-field"
              value={profile.founderName || ""}
              onChange={(e) => set("founderName", e.target.value || undefined)}
              placeholder="e.g. Aline"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Country *</label>
            <input
              className="input-field"
              value={profile.country}
              onChange={(e) => set("country", e.target.value)}
              placeholder="e.g. Rwanda"
            />
          </div>
          <div>
            <label className="label">Sector *</label>
            <input
              className="input-field"
              value={profile.sector}
              onChange={(e) => set("sector", e.target.value)}
              placeholder="e.g. Solar cold storage and food logistics"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Years operating *</label>
            <input
              type="number"
              min="0"
              className="input-field"
              value={profile.yearsOperating}
              onChange={(e) => set("yearsOperating", Number(e.target.value))}
            />
          </div>
          <div>
            <label className="label">Employees (optional)</label>
            <input
              type="number"
              min="0"
              className="input-field"
              value={profile.employees ?? ""}
              onChange={(e) => set("employees", e.target.value ? Number(e.target.value) : undefined)}
            />
          </div>
        </div>

        <div>
          <label className="label">Financing need (USD) *</label>
          <input
            type="number"
            min="0"
            className="input-field"
            value={profile.financingNeedUsd}
            onChange={(e) => set("financingNeedUsd", Number(e.target.value))}
            placeholder="e.g. 12000"
          />
        </div>

        <div>
          <label className="label">Use of funds *</label>
          <textarea
            className="input-field resize-none"
            rows={2}
            value={profile.useOfFunds}
            onChange={(e) => set("useOfFunds", e.target.value)}
            placeholder="e.g. Purchase five additional solar freezers for high-demand routes."
          />
        </div>

        <div>
          <label className="label">Preferred financing type</label>
          <select
            className="select-field"
            value={profile.preferredFinancingType}
            onChange={(e) => set("preferredFinancingType", e.target.value as FinancingType)}
          >
            {FINANCING_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button className="btn-primary" onClick={onNext}>
          Next: Financial Data →
        </button>
      </div>
    </div>
  );
}
