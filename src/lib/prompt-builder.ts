import { ParsedITR, AnalysisResult } from "./types";

/**
 * Format number as Indian currency (en-IN)
 */
function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Get marginal tax rate based on income and slab for old regime
 */
function getMarginalRateOldRegime(income: number): number {
  if (income <= 300000) return 0;
  if (income <= 500000) return 0.05;
  if (income <= 1000000) return 0.2;
  if (income <= 1500000) return 0.3;
  return 0.45;
}

/**
 * Build comprehensive ITR analysis prompt for Claude
 */
export function buildITRAnalysisPrompt(parsed: ParsedITR): string {
  const marginalRate = getMarginalRateOldRegime(parsed.grossTotalIncome);
  const effectiveRate = marginalRate + 0.04; // Education cess

  const formatter = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return `You are a tax expert analyzing Indian Income Tax Returns (ITR) to identify tax-saving opportunities.

# Taxpayer Information
- PAN: ${parsed.panMasked}
- Assessment Year: ${parsed.filedYear}
- Filed Under: ${parsed.taxRegime === "old" ? "Old Tax Regime" : "New Tax Regime"}

# Income Summary
- Gross Total Income: ${formatINR(parsed.grossTotalIncome)}
- Total Income (after loss): ${formatINR(parsed.totalIncome)}
- Taxable Income: ${formatINR(parsed.taxableIncome)}
- Tax & Cess Paid: ${formatINR(parsed.totalTaxAndCess)}

# Deductions Claimed (Chapter VI-A)
- Section 80C (Life Insurance, PPF, NSC, ELSS): ${formatINR(parsed.deductions.section80C)} / ${formatINR(150000)} (limit)
- Section 80CCD(1B) (NPS): ${formatINR(parsed.deductions.section80CCD1B)} / ${formatINR(50000)} (limit)
- Section 80D (Medical Insurance): ${formatINR(parsed.deductions.section80D)} / ${formatINR(50000)} (limit for senior citizen, 25000 otherwise)
- Section 80E (Education Loan Interest): ${formatINR(parsed.deductions.section80E)} (no limit)
- Section 80EE (First-Time Home Buyer): ${formatINR(parsed.deductions.section80EE)} / ${formatINR(150000)} (limit)
- Section 80EEA (Affordable Housing): ${formatINR(parsed.deductions.section80EEA)} / ${formatINR(150000)} (limit)
- Section 80G (Charitable Donations): ${formatINR(parsed.deductions.section80G)} (varies by type)
- Section 80U (Persons with Disabilities): ${formatINR(parsed.deductions.section80U)} / ${formatINR(75000)} (limit)
- Other Deductions: ${formatINR(parsed.deductions.other)}

# Tax Marginal Details
- Gross Total Income: ${formatter.format(Math.round(parsed.grossTotalIncome))}
- Estimated Marginal Tax Rate: ${(marginalRate * 100).toFixed(0)}%
- With Education + Secondary Cess: ${(effectiveRate * 100).toFixed(2)}%

# Your Task
Analyze this ITR and identify up to 8 tax-saving opportunities where the taxpayer is underutilizing deductions or missing applicable sections.

For EACH opportunity, provide:
1. Section number (e.g., "80C", "80D")
2. Current amount claimed in this ITR
3. Maximum allowed under statute
4. Potential annual tax saving (calculate as: (max allowed - current amount) × marginal tax rate of ${(effectiveRate * 100).toFixed(2)}%)
5. Priority: "HIGH" if saving > ₹15,000, "MEDIUM" if ₹5,000-₹15,000, "LOW" if < ₹5,000
6. User-friendly description of the deduction
7. Specific action required from the taxpayer

Also provide:
- A brief summary of the tax situation (2-3 sentences)
- Comparison of old vs new tax regime (estimate new regime tax, consider no deductions in new regime)
- Recommended regime based on income level
- List of 3-5 important disclaimers

CRITICAL: Return ONLY valid JSON (no markdown, no extra text). Structure exactly as follows:
{
  "summary": "string",
  "suggestions": [
    {
      "section": "string",
      "currentAmount": number,
      "maxAllowed": number,
      "potentialSaving": number,
      "priority": "HIGH" | "MEDIUM" | "LOW",
      "description": "string",
      "actionRequired": "string"
    }
  ],
  "regimeComparison": {
    "oldRegimeTax": number,
    "newRegimeTax": number,
    "recommendedRegime": "old" | "new",
    "taxDifferential": number,
    "note": "string"
  },
  "disclaimers": ["string"],
  "totalPotentialSaving": number
}

All monetary values MUST be numbers (not strings). Be thorough and specific. Focus on practical deductions the taxpayer can claim.`;
}

/**
 * Validate Claude's JSON response
 */
export function validateAnalysisResult(data: any): data is AnalysisResult {
  if (!data || typeof data !== "object") return false;
  if (typeof data.summary !== "string") return false;
  if (!Array.isArray(data.suggestions)) return false;
  if (!data.regimeComparison || typeof data.regimeComparison !== "object")
    return false;
  if (!Array.isArray(data.disclaimers)) return false;
  return true;
}
