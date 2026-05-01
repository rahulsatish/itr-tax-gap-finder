import { RegimeComparison } from "@/lib/types";

interface TaxRegimeComparisonProps {
  comparison: RegimeComparison;
}

export function TaxRegimeComparison({ comparison }: TaxRegimeComparisonProps) {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  });

  const isOldRegimeBetter = comparison.oldRegimeTax < comparison.newRegimeTax;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Tax Regime Comparison</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
        {/* Old Regime */}
        <div
          className={`border-2 rounded-lg p-4 ${
            isOldRegimeBetter
              ? "border-green-400 bg-green-50"
              : "border-gray-200 bg-gray-50"
          }`}
        >
          <h3 className="font-semibold text-gray-900 mb-2">Old Regime</h3>
          <div className="text-3xl font-bold text-gray-900 mb-2">
            {formatter.format(comparison.oldRegimeTax)}
          </div>
          <p className="text-sm text-gray-600">
            With chapter VI-A deductions applied
          </p>
          {isOldRegimeBetter && (
            <div className="mt-2 inline-block px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded">
              ✓ Recommended
            </div>
          )}
        </div>

        {/* New Regime */}
        <div
          className={`border-2 rounded-lg p-4 ${
            !isOldRegimeBetter
              ? "border-blue-400 bg-blue-50"
              : "border-gray-200 bg-gray-50"
          }`}
        >
          <h3 className="font-semibold text-gray-900 mb-2">New Regime</h3>
          <div className="text-3xl font-bold text-gray-900 mb-2">
            {formatter.format(comparison.newRegimeTax)}
          </div>
          <p className="text-sm text-gray-600">No deductions allowed</p>
          {!isOldRegimeBetter && (
            <div className="mt-2 inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded">
              ✓ Recommended
            </div>
          )}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded p-3 text-sm text-blue-900">
        <strong>Potential Annual Saving:</strong> {formatter.format(comparison.taxDifferential)} by
        filing under {comparison.recommendedRegime === "old" ? "Old" : "New"} Regime
      </div>

      {comparison.note && (
        <p className="mt-3 text-sm text-gray-600 italic">{comparison.note}</p>
      )}
    </div>
  );
}
