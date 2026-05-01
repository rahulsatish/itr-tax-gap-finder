import { TaxSuggestion } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface SavingsOpportunitiesProps {
  suggestions: TaxSuggestion[];
}

export function SavingsOpportunities({ suggestions }: SavingsOpportunitiesProps) {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  });

  if (!suggestions || suggestions.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
        <p className="text-gray-600">No tax-saving opportunities identified.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">Tax-Saving Opportunities</h2>

      {suggestions.map((suggestion, idx) => (
        <div
          key={idx}
          className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">
                Section {suggestion.section}
              </h3>
              <p className="text-sm text-gray-600">{suggestion.description}</p>
            </div>
            <Badge priority={suggestion.priority}>
              {suggestion.priority === "HIGH"
                ? "High Impact"
                : suggestion.priority === "MEDIUM"
                  ? "Medium Impact"
                  : "Low Impact"}
            </Badge>
          </div>

          <div className="bg-gray-50 rounded p-3 mb-3">
            <ProgressBar
              current={suggestion.currentAmount}
              max={suggestion.maxAllowed}
              label="Deduction Utilization"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
            <div>
              <span className="text-gray-600">Currently Claimed:</span>
              <div className="font-semibold text-gray-900">
                {formatter.format(suggestion.currentAmount)}
              </div>
            </div>
            <div>
              <span className="text-gray-600">Maximum Allowed:</span>
              <div className="font-semibold text-gray-900">
                {formatter.format(suggestion.maxAllowed)}
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded p-3 mb-3">
            <div className="text-sm text-green-900 font-semibold">
              💰 Potential Annual Tax Saving: {formatter.format(suggestion.potentialSaving)}
            </div>
          </div>

          <details className="text-sm text-gray-700">
            <summary className="font-medium cursor-pointer text-blue-600 hover:text-blue-700">
              💡 What to do
            </summary>
            <p className="mt-2 text-gray-700">{suggestion.actionRequired}</p>
          </details>
        </div>
      ))}
    </div>
  );
}
