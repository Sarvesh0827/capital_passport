import Papa from "papaparse";
import { z } from "zod";
import type { MonthlyFinancial } from "./types";

const RawRowSchema = z.object({
  month: z.string().min(1),
  revenue_usd: z.coerce.number().optional(),
  revenueUsd: z.coerce.number().optional(),
  revenue: z.coerce.number().optional(),
  expenses_usd: z.coerce.number().optional(),
  expensesUsd: z.coerce.number().optional(),
  expenses: z.coerce.number().optional(),
  existing_debt_payment_usd: z.coerce.number().optional(),
  existingDebtPaymentUsd: z.coerce.number().optional(),
  debt_payment: z.coerce.number().optional(),
  net_cash_flow_usd: z.coerce.number().optional(),
  netCashFlowUsd: z.coerce.number().optional(),
  net_cash_flow: z.coerce.number().optional(),
});

function pickFirst(...values: (number | undefined)[]): number {
  for (const v of values) {
    if (v !== undefined && !isNaN(v)) return v;
  }
  return 0;
}

export type ParseResult =
  | { ok: true; data: MonthlyFinancial[] }
  | { ok: false; error: string };

export function parseMonthlyFinancialCsv(fileOrText: File | string): Promise<ParseResult> {
  return new Promise((resolve) => {
    const onComplete = (results: Papa.ParseResult<Record<string, string>>) => {
      try {
        const rows: MonthlyFinancial[] = [];
        const errors: string[] = [];

        for (let i = 0; i < results.data.length; i++) {
          const raw = results.data[i];
          if (!raw || Object.keys(raw).every((k) => !raw[k])) continue;

          const parsed = RawRowSchema.safeParse(raw);
          if (!parsed.success) {
            errors.push(`Row ${i + 2}: ${parsed.error.issues.map((e) => e.message).join(", ")}`);
            continue;
          }

          const d = parsed.data;
          const revenue = pickFirst(d.revenue_usd, d.revenueUsd, d.revenue);
          const expenses = pickFirst(d.expenses_usd, d.expensesUsd, d.expenses);
          const debtPayment = pickFirst(d.existing_debt_payment_usd, d.existingDebtPaymentUsd, d.debt_payment);
          const netCashFlow = pickFirst(d.net_cash_flow_usd, d.netCashFlowUsd, d.net_cash_flow)
            || (revenue - expenses - debtPayment);

          rows.push({
            month: d.month,
            revenueUsd: revenue,
            expensesUsd: expenses,
            existingDebtPaymentUsd: debtPayment,
            netCashFlowUsd: netCashFlow,
          });
        }

        if (rows.length === 0) {
          resolve({ ok: false, error: errors.length ? errors.join("; ") : "No valid rows found in CSV." });
          return;
        }

        if (errors.length) {
          resolve({ ok: false, error: `Parsed ${rows.length} rows but found errors: ${errors.join("; ")}` });
          return;
        }

        resolve({ ok: true, data: rows });
      } catch (err) {
        resolve({ ok: false, error: "Unexpected parsing error." });
      }
    };

    if (typeof fileOrText === "string") {
      const results = Papa.parse<Record<string, string>>(fileOrText, { header: true, skipEmptyLines: true });
      onComplete(results);
    } else {
      Papa.parse<Record<string, string>>(fileOrText, {
        header: true,
        skipEmptyLines: true,
        complete: onComplete,
        error: () => resolve({ ok: false, error: "Failed to read CSV file." }),
      });
    }
  });
}
