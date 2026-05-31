import { AlertCircle, CheckCircle2, FileSpreadsheet, Lock, Shield, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { parseMonthlyFinancialCsv } from "../../lib/capital/csv";
import { parseSensitiveContactsCsv } from "../../lib/capital/sensitiveContactsCsv";
import type { MonthlyFinancial, SensitiveContact } from "../../lib/capital/types";

interface DataUploadPanelProps {
  onFinancialsLoaded: (data: MonthlyFinancial[]) => void;
  onContactsLoaded: (data: SensitiveContact[]) => void;
  financialMonthCount: number;
  sensitiveContactCount: number;
}

interface UploadZoneProps {
  label: string;
  columns: string;
  onFile: (file: File) => void;
  successMessage?: string;
  errorMessage?: string;
  sensitive?: boolean;
}

function UploadZone({ label, columns, onFile, successMessage, errorMessage, sensitive }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) onFile(file);
  }

  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-1">
        {sensitive ? (
          <Lock className="w-4 h-4 text-amber-600" />
        ) : (
          <FileSpreadsheet className="w-4 h-4 text-navy-700" />
        )}
        <h3 className="font-semibold text-slate-900 text-sm">{label}</h3>
        {sensitive && (
          <span className="badge-warning ml-auto">
            <Shield className="w-3 h-3" /> sensitive — stays private
          </span>
        )}
      </div>

      <p className="text-xs text-slate-500 mb-3">
        Columns:{" "}
        {columns.split(",").map((col) => (
          <code key={col} className="bg-slate-100 px-1 rounded mr-1">
            {col.trim()}
          </code>
        ))}
      </p>

      {sensitive && (
        <div className="flex items-start gap-2 p-2.5 rounded-lg bg-amber-50 border border-amber-200 mb-3">
          <AlertCircle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-amber-700 text-xs leading-relaxed">
            This data is stored locally only. It is flagged as HIGH sensitivity and will NOT appear in the
            lender memo unless you explicitly enable it in the Disclosure Builder.
          </p>
        </div>
      )}

      <div
        className={`border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-colors ${
          isDragging ? "border-navy-500 bg-navy-50" : "border-slate-200 hover:border-slate-300"
        }`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileRef.current?.click()}
      >
        <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1.5" />
        <p className="text-sm text-slate-500">Drop CSV here or click to browse</p>
        <input
          ref={fileRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }}
        />
      </div>

      {errorMessage && (
        <div className="mt-3 flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
          <AlertCircle className="w-3.5 h-3.5 text-red-500 mt-0.5 flex-shrink-0" />
          <p className="text-red-700 text-xs">{errorMessage}</p>
        </div>
      )}

      {successMessage && (
        <div className="mt-3 flex items-start gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
          <p className="text-emerald-700 text-xs">{successMessage}</p>
        </div>
      )}
    </div>
  );
}

export function DataUploadPanel({
  onFinancialsLoaded,
  onContactsLoaded,
  financialMonthCount,
  sensitiveContactCount,
}: DataUploadPanelProps) {
  const [financialError, setFinancialError] = useState<string | null>(null);
  const [financialSuccess, setFinancialSuccess] = useState<string | null>(null);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSuccess, setContactSuccess] = useState<string | null>(null);

  async function handleFinancialFile(file: File) {
    setFinancialError(null);
    setFinancialSuccess(null);
    const result = await parseMonthlyFinancialCsv(file);
    if (result.ok) {
      onFinancialsLoaded(result.data);
      setFinancialSuccess(`Loaded ${result.data.length} months of financial data from ${file.name}.`);
    } else {
      setFinancialError(result.error);
    }
  }

  async function handleContactFile(file: File) {
    setContactError(null);
    setContactSuccess(null);
    const result = await parseSensitiveContactsCsv(file);
    if (result.ok) {
      onContactsLoaded(result.data);
      setContactSuccess(
        `Loaded ${result.count} contact records from ${file.name}. Stored locally — not shared unless you enable it.`,
      );
    } else {
      setContactError(result.error);
    }
  }

  return (
    <div className="space-y-4">
      {/* Financial data CSV */}
      <UploadZone
        label="Upload monthly financials CSV"
        columns="month, revenue_usd, expenses_usd, existing_debt_payment_usd, net_cash_flow_usd (calculated if missing)"
        onFile={handleFinancialFile}
        successMessage={financialSuccess ?? undefined}
        errorMessage={financialError ?? undefined}
      />
      <p className="text-xs text-slate-400 px-1">
        Currently using {financialMonthCount} months of financial data.
      </p>

      {/* Sensitive contacts CSV */}
      <UploadZone
        label="Upload sensitive contacts CSV"
        columns="customer_name, supplier_name, phone_number"
        onFile={handleContactFile}
        successMessage={contactSuccess ?? undefined}
        errorMessage={contactError ?? undefined}
        sensitive
      />
      <p className="text-xs text-slate-400 px-1">
        {sensitiveContactCount > 0
          ? `${sensitiveContactCount} contact records loaded — flagged HIGH sensitivity in Disclosure Builder.`
          : "No sensitive contacts uploaded. These are optional and kept private by default."}
      </p>
    </div>
  );
}
