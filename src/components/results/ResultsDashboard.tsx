"use client";

import { AnalysisResult } from "@/lib/types";
import { SummaryCard } from "./SummaryCard";
import { TaxRegimeComparison } from "./TaxRegimeComparison";
import { SavingsOpportunities } from "./SavingsOpportunities";

interface ResultsDashboardProps {
  result: AnalysisResult;
  panMasked: string;
  taxableIncome: number;
}

export function ResultsDashboard({
  result,
  panMasked,
  taxableIncome,
}: ResultsDashboardProps) {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  });

  const highPriority = result.suggestions.filter((s) => s.priority === "HIGH")
    .length;
  const mediumPriority = result.suggestions.filter((s) => s.priority === "MEDIUM")
    .length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Tax Analysis Results
        </h1>
        <p className="text-gray-600">
          PAN: {panMasked} | Taxable Income: {formatter.format(taxableIncome)}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard
          title="Potential Annual Saving"
          value={formatter.format(result.totalPotentialSaving)}
          icon="💰"
          subtitle="By optimizing deductions"
        />
        <SummaryCard
          title="High-Impact Opportunities"
          value={highPriority}
          icon="🎯"
          subtitle="Deductions worth >₹15,000"
        />
        <SummaryCard
          title="All Opportunities"
          value={result.suggestions.length}
          icon="📋"
          subtitle={`${highPriority} high + ${mediumPriority} medium priority`}
        />
      </div>

      {/* Summary Text */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="font-semibold text-blue-900 mb-2">Summary</h2>
        <p className="text-blue-900">{result.summary}</p>
      </div>

      {/* Regime Comparison */}
      <TaxRegimeComparison comparison={result.regimeComparison} />

      {/* Savings Opportunities */}
      <SavingsOpportunities suggestions={result.suggestions} />

      {/* Disclaimers */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-3">Important Disclaimers</h3>
        <ul className="space-y-2">
          {result.disclaimers.map((disclaimer, idx) => (
            <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
              <span className="text-lg flex-shrink-0">⚠️</span>
              <span>{disclaimer}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6 text-center">
        <h3 className="font-semibold mb-2 text-lg">Ready to Save Taxes?</h3>
        <p className="mb-4 text-blue-100">
          Consult with a tax advisor to implement these recommendations and file your ITR accordingly.
        </p>
        <button
          onClick={() => window.location.href = "/"}
          className="inline-block bg-white text-blue-600 px-6 py-2 rounded font-semibold hover:bg-blue-50 transition-colors"
        >
          Analyze Another ITR
        </button>
      </div>
    </div>
  );
}
