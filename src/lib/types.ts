/**
 * Core type definitions for ITR Tax Gap Finder
 */

export class ITRParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ITRParseError";
  }
}

/**
 * Parsed ITR data extracted from the JSON file
 * This is normalized form sent to Claude for analysis
 */
export interface ParsedITR {
  // File info
  fileName: string;
  filedYear: number;

  // Taxpayer info (PAN masked)
  panMasked: string; // e.g., "ABC****Y123"

  // Income details
  totalIncome: number;
  grossTotalIncome: number;

  // Deductions (Chapter VI-A)
  deductions: {
    section80C: number;       // Life insurance, PPF, NSC, etc. (limit: 1.5L)
    section80CCD1B: number;   // NPS (limit: 50k)
    section80D: number;       // Medical insurance (limit: 25k/50k)
    section80E: number;       // Education loan interest
    section80EE: number;      // First-time home buyer (limit: 1.5L)
    section80EEA: number;     // Affordable housing (limit: 1.5L)
    section80G: number;       // Charitable donations
    section80U: number;       // Persons with disabilities (limit: 75k)
    other: number;            // Any other deductions
  };

  // Tax regime
  taxRegime: "old" | "new";

  // Tax computation
  taxableIncome: number;
  totalTaxAndCess: number;   // Including 4% education + 1% secondary cess

  // Additional info for context
  businessIncome?: number;
  capitalGains?: number;
  otherIncome?: number;
}

/**
 * Tax suggestion for a specific deduction/strategy
 */
export interface TaxSuggestion {
  section: string;           // e.g., "80C", "80D"
  currentAmount: number;     // Amount claimed in filed ITR
  maxAllowed: number;        // Statutory limit
  potentialSaving: number;   // Annual tax saving if max is used
  priority: "HIGH" | "MEDIUM" | "LOW";
  description: string;       // User-friendly explanation
  actionRequired: string;    // What taxpayer should do
}

/**
 * Regime comparison result
 */
export interface RegimeComparison {
  oldRegimeTax: number;
  newRegimeTax: number;
  recommendedRegime: "old" | "new";
  taxDifferential: number;
  note: string;
}

/**
 * Claude analysis response
 */
export interface AnalysisResult {
  summary: string;
  suggestions: TaxSuggestion[];
  regimeComparison: RegimeComparison;
  disclaimers: string[];
  totalPotentialSaving: number;
}

/**
 * API request body for /api/analyze
 */
export interface AnalyzeRequest {
  parsedITR: ParsedITR;
}

/**
 * API response from /api/analyze
 */
export interface AnalyzeResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
  message?: string;
}
