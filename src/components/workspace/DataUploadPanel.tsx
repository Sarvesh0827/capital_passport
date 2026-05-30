import { AlertCircle, CheckCircle2, FileSpreadsheet, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { parseMonthlyFinancialCsv } from "../../lib/capital/csv";
import type { MonthlyFinancial } from "../../lib/capital/types";

interface DataUploadPanelProps {
  onDataLoaded: (data: MonthlyFinancial[]) => void;
  currentCount: number;
}

export function DataUploadPanel({ onDataLoaded, currentCount }: DataUploadPanelProps) {
  const [parseError, setParseError] = useState<string | null>(null);
  const [parseSuccess, setParseSuccess] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setParseError(null);
    setParseSuccess(null);
    const result = await parseMonthlyFinancialCsv(file);
    if (result.ok) {
      onDataLoaded(result.data);
      setParseSuccess(`Loaded ${result.data.length} months of data from ${file.name}.`);
    } else {
      setParseError(result.error);
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-3">
        <FileSpreadsheet className="w-4 h-4 text-navy-700" />
        <h3 className="font-semibold text-slate-900 text-sm">Upload monthly CSV (optional)</h3>
      </div>

      <p className="text-xs text-slate-500 mb-3">
        Columns: <code className="bg-slate-100 px-1 rounded">month</code>,{" "}
        <code className="bg-slate-100 px-1 rounded">revenue_usd</code>,{" "}
        <code className="bg-slate-100 px-1 rounded">expenses_usd</code>,{" "}
        <code className="bg-slate-100 px-1 rounded">existing_debt_payment_usd</code>,{" "}
        <code className="bg-slate-100 px-1 rounded">net_cash_flow_usd</code> (optional, calculated if missing)
      </p>

      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${
          isDragging ? "border-navy-500 bg-navy-50" : "border-slate-200 hover:border-slate-300"
        }`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileRef.current?.click()}
      >
        <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
        <p className="text-sm text-slate-500">Drop CSV here or click to browse</p>
        <input
          ref={fileRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={handleInputChange}
        />
      </div>

      {parseError && (
        <div className="mt-3 flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
          <AlertCircle className="w-3.5 h-3.5 text-red-500 mt-0.5 flex-shrink-0" />
          <p className="text-red-700 text-xs">{parseError}</p>
        </div>
      )}

      {parseSuccess && (
        <div className="mt-3 flex items-start gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
          <p className="text-emerald-700 text-xs">{parseSuccess}</p>
        </div>
      )}

      <p className="text-xs text-slate-400 mt-2">
        Currently using {currentCount} months of data. Demo data is loaded by default.
      </p>
    </div>
  );
}
