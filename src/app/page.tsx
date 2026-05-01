"use client";

import { useRouter } from "next/navigation";
import { UploadZone } from "@/components/upload/UploadZone";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { useFileUpload } from "@/hooks/useFileUpload";

export default function Home() {
  const router = useRouter();
  const { state, error, progress, handleFileUpload, reset } = useFileUpload();

  const isLoading = state === "parsing" || state === "analyzing" || state === "analyzed";
  const isDone = state === "done";

  // Redirect to results when analysis is complete
  if (isDone) {
    router.push("/results");
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Find Hidden Tax Savings
        </h2>
        <p className="text-xl text-gray-600 mb-6">
          Upload your ITR JSON file and let AI analyze your deductions to find tax-saving
          opportunities you may have missed.
        </p>
        <div className="inline-flex gap-2 text-sm text-gray-700 bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
          <span>🔒</span>
          <span>Your data is processed securely and never stored permanently</span>
        </div>
      </div>

      {/* Upload Section */}
      {error && !isDone ? (
        <div className="space-y-4 mb-8">
          <ErrorAlert message={error} onDismiss={reset} />
          <button
            onClick={reset}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      ) : (
        <div className="mb-8">
          <UploadZone
            onFileSelected={handleFileUpload}
            disabled={isLoading}
          />
        </div>
      )}

      {/* Progress Indicator */}
      {isLoading && (
        <div className="text-center">
          <div className="inline-block">
            <div className="animate-spin text-4xl mb-4">⏳</div>
            <p className="text-gray-700 font-medium">{progress}</p>
            <div className="mt-4 text-sm text-gray-600">
              This may take 15-30 seconds...
            </div>
          </div>
        </div>
      )}

      {/* Info Cards */}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 pt-8 border-t border-gray-200">
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="font-semibold text-gray-900 mb-2">Multiple ITR Types</h3>
            <p className="text-sm text-gray-600">
              Supports ITR-1, ITR-2, ITR-3, ITR-4 and flat JSON exports
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-3xl mb-2">🤖</div>
            <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Analysis</h3>
            <p className="text-sm text-gray-600">
              GitHub Copilot analyzes all deductions and calculates potential savings
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-3xl mb-2">🔐</div>
            <h3 className="font-semibold text-gray-900 mb-2">Privacy First</h3>
            <p className="text-sm text-gray-600">
              No data stored permanently. Analyzed in real-time, cleared on page close
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
