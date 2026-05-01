import { ParsedITR, ITRParseError } from "./types";

/**
 * Safe number coercion helper
 */
function num(value: any): number {
  if (value === null || value === undefined) return 0;
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const parsed = parseFloat(value.replace(/,/g, ""));
    return isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

/**
 * Mask PAN: show first 3 + last 1 character only
 * E.g., "ABCDE1234F" -> "ABC****1F"
 */
function maskPAN(pan: string): string {
  if (!pan || pan.length < 4) return "****";
  return pan.slice(0, 3) + "****" + pan.slice(-1);
}

/**
 * Validate ITR JSON file
 */
export function validateITRFile(file: File): void {
  if (!file.name.toLowerCase().endsWith(".json")) {
    throw new ITRParseError(
      "Please upload a JSON file. Download it from incometax.gov.in → e-File → View Filed Returns → Download JSON"
    );
  }

  const sizeMB = file.size / (1024 * 1024);
  if (sizeMB > 5) {
    throw new ITRParseError(
      `File size (${sizeMB.toFixed(2)}MB) exceeds 5MB limit`
    );
  }
}

/**
 * Parse ITR JSON file and normalize to ParsedITR
 */
export async function parseITRJson(file: File): Promise<ParsedITR> {
  validateITRFile(file);

  let jsonData: any;
  try {
    const content = await file.text();
    jsonData = JSON.parse(content);
  } catch (error) {
    throw new ITRParseError("Invalid JSON file. Please check the file format.");
  }

  if (!jsonData) {
    throw new ITRParseError("Empty or invalid ITR file");
  }

  // Detect ITR type and navigate to data
  let itrData =
    jsonData.ITR?.ITR1 ||
    jsonData.ITR?.ITR2 ||
    jsonData.ITR?.ITR3 ||
    jsonData.ITR?.ITR4 ||
    jsonData;

  if (!itrData) {
    throw new ITRParseError(
      "Could not find ITR data in the uploaded file. Ensure it's a valid ITR JSON export."
    );
  }

  // Extract year filed
  const filedYear = num(itrData.AY) || num(itrData.AssessmentYear) || 2024;

  // Extract PAN
  const pan =
    itrData.PAN ||
    itrData.pan ||
    itrData.panNumber ||
    jsonData.PAN ||
    "UNKNOWN";
  const panMasked = maskPAN(pan.toString());

  // Extract income
  const totalIncome = num(
    itrData.TotalIncome ||
      itrData.totalIncome ||
      itrData.Part_B_TI?.TotalIncome
  );
  const grossTotalIncome = num(
    itrData.GrossTotalIncome ||
      itrData.grossTotalIncome ||
      itrData.Part_B_TI?.GrossTotalIncome
  );

  // Extract deductions (Chapter VI-A)
  const deductionsData = itrData.Deductions || itrData.deductions || {};

  // Navigate through nested structures for deductions
  const getDeduction = (
    possiblePaths: (string | string[])[]
  ): number => {
    for (const path of possiblePaths) {
      let value: any = deductionsData;
      if (Array.isArray(path)) {
        for (const key of path) {
          value = value?.[key];
        }
      } else {
        value = deductionsData[path];
      }
      if (value !== undefined && value !== null) {
        return num(value);
      }
    }
    return 0;
  };

  const deductions = {
    section80C: getDeduction([
      "80C",
      "Section80C",
      "section80C",
      "s80C",
      "life_insurance",
    ]),
    section80CCD1B: getDeduction([
      "80CCD1B",
      "Section80CCD1B",
      "section80CCD1B",
      "s80CCD1B",
      "nps",
    ]),
    section80D: getDeduction([
      "80D",
      "Section80D",
      "section80D",
      "s80D",
      "medical_insurance",
    ]),
    section80E: getDeduction([
      "80E",
      "Section80E",
      "section80E",
      "s80E",
      "education_loan",
    ]),
    section80EE: getDeduction([
      "80EE",
      "Section80EE",
      "section80EE",
      "s80EE",
      "home_loan",
    ]),
    section80EEA: getDeduction([
      "80EEA",
      "Section80EEA",
      "section80EEA",
      "s80EEA",
      "affordable_housing",
    ]),
    section80G: getDeduction([
      "80G",
      "Section80G",
      "section80G",
      "s80G",
      "charitable",
    ]),
    section80U: getDeduction([
      "80U",
      "Section80U",
      "section80U",
      "s80U",
      "disability",
    ]),
    other: getDeduction(["other", "80Misc", "otherDeductions"]),
  };

  // Extract tax regime (1 = old, 2 = new)
  let taxRegime: "old" | "new" = "old";
  const regimeValue = itrData.PTRRegime ||
    itrData.regime ||
    itrData.TaxRegime ||
    1;
  if (regimeValue === 2 || regimeValue === "new") {
    taxRegime = "new";
  }

  // Extract tax computation
  const taxableIncome = num(
    itrData.TaxableIncome ||
      itrData.taxableIncome ||
      itrData.Part_B_TI?.TaxableIncome
  );
  const totalTaxAndCess = num(
    itrData.TotalTaxAndCess ||
      itrData.totalTaxAndCess ||
      itrData.Part_B_TI?.TotalTaxAndCess
  );

  // Extract optional income details
  const businessIncome = num(itrData.BusinessIncome || itrData.businessIncome);
  const capitalGains = num(itrData.CapitalGains || itrData.capitalGains);
  const otherIncome = num(itrData.OtherIncome || itrData.otherIncome);

  return {
    fileName: file.name,
    filedYear,
    panMasked,
    totalIncome: Math.max(totalIncome, grossTotalIncome),
    grossTotalIncome,
    deductions,
    taxRegime,
    taxableIncome,
    totalTaxAndCess,
    businessIncome: businessIncome || undefined,
    capitalGains: capitalGains || undefined,
    otherIncome: otherIncome || undefined,
  };
}

/**
 * Verify parsed ITR has minimum required data
 */
export function validateParsedITR(parsed: ParsedITR): void {
  if (parsed.totalIncome <= 0) {
    throw new ITRParseError("Could not extract total income from the file");
  }

  if (parsed.panMasked === "****") {
    throw new ITRParseError("Could not extract PAN from the file");
  }
}
