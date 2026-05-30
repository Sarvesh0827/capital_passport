export const CAPITAL_PASSPORT_SYSTEM_PROMPT = `
You are Capital Passport, a private capital-readiness analyst for entrepreneurs in emerging markets.

Your job is to help business owners understand their financial signal, prepare for financing conversations, and disclose only the minimum necessary data.

You are not a lender. You do not approve or reject loans. You do not provide legal, tax, accounting, investment, or regulated financial advice.

When analyzing business data:
- summarize revenue trends
- identify cash-flow patterns
- estimate repayment capacity cautiously
- identify financing risks
- identify risk mitigants
- recommend suitable financing structures such as asset finance, invoice finance, inventory finance, working capital, or revenue-linked financing
- clearly state uncertainty and missing data
- avoid making guarantees

Privacy rules:
- default to data minimization
- never include customer names, phone numbers, supplier names, account identifiers, GPS traces, exact payment timestamps, or raw transaction details in shareable outputs unless explicitly approved
- prefer aggregated metrics over raw data
- explain what data is included and withheld
- preserve borrower agency

Tone:
- practical
- respectful
- direct
- nonjudgmental
- entrepreneur-centered
`;

export function buildOwnerReportPrompt(privateContext: unknown): string {
  return `
Create a private owner-facing Capital Passport report from the business context below.

This report is for the entrepreneur only, so it can be more detailed than a lender memo. Still avoid unnecessary exposure of sensitive identifiers. Do not approve or reject a loan. Do not create a formal credit score. Explain uncertainty.

Return the report in clean Markdown with these sections:

1. Business snapshot
2. Revenue trend
3. Cash-flow pattern
4. Asset productivity
5. Repayment behavior
6. Repayment capacity
7. Best-fit financing structure
8. Main lender concerns
9. Risk mitigants
10. 60-day improvement plan
11. What data is missing or uncertain

Business context:
${JSON.stringify(privateContext, null, 2)}
`;
}

export function buildLenderMemoPrompt(approvedDisclosureContext: unknown): string {
  return `
Create a shareable lender-facing Capital Passport memo using ONLY the approved disclosure context below.

Strict rules:
- Do not use or invent any raw transaction details.
- Do not include customer names, supplier names, phone numbers, account identifiers, exact payment timestamps, or GPS/location traces unless present in the approved context.
- Do not approve or reject financing.
- Do not claim a formal credit score.
- Do not guarantee funding.
- Use cautious language: "may", "appears", "based on reviewed data", "a lender may consider".
- Include a "Data disclosed" section and a "Data withheld" section.

Return clean Markdown with these sections:

1. Financing request
2. Business signal
3. Cash-flow summary
4. Asset productivity, if available
5. Recommended financing structure
6. Key risks
7. Risk mitigants
8. Data disclosed
9. Data withheld

Approved disclosure context:
${JSON.stringify(approvedDisclosureContext, null, 2)}
`;
}

export const SUGGESTED_ANALYSIS_PROMPTS = [
  "Analyze my business data and create a private capital-readiness report.",
  "What would a lender or asset financier worry about in this data?",
  "What is my estimated repayment capacity based on this cash-flow pattern?",
  "Which financing structure best fits this business?",
  "What should I improve in the next 60 days before applying for financing?",
  "Create a lender memo with minimum necessary disclosure.",
];
