import Papa from "papaparse";
import type { SensitiveContact } from "./types";

export type SensitiveContactsParseResult =
  | { ok: true; data: SensitiveContact[]; count: number }
  | { ok: false; error: string };

export function parseSensitiveContactsCsv(
  fileOrText: File | string,
): Promise<SensitiveContactsParseResult> {
  return new Promise((resolve) => {
    const onComplete = (results: Papa.ParseResult<Record<string, string>>) => {
      try {
        const contacts: SensitiveContact[] = [];

        for (const row of results.data) {
          if (!row || Object.values(row).every((v) => !v?.trim())) continue;

          const contact: SensitiveContact = {
            customerName:
              row.customer_name?.trim() || row.customerName?.trim() || row.customer?.trim() || undefined,
            supplierName:
              row.supplier_name?.trim() || row.supplierName?.trim() || row.supplier?.trim() || undefined,
            phoneNumber:
              row.phone_number?.trim() || row.phoneNumber?.trim() || row.phone?.trim() || undefined,
          };

          if (contact.customerName || contact.supplierName || contact.phoneNumber) {
            contacts.push(contact);
          }
        }

        if (contacts.length === 0) {
          resolve({ ok: false, error: "No valid rows found. Expected columns: customer_name, supplier_name, phone_number" });
          return;
        }

        resolve({ ok: true, data: contacts, count: contacts.length });
      } catch {
        resolve({ ok: false, error: "Unexpected error parsing CSV." });
      }
    };

    if (typeof fileOrText === "string") {
      const results = Papa.parse<Record<string, string>>(fileOrText, {
        header: true,
        skipEmptyLines: true,
      });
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
