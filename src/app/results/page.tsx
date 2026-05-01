"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ParsedITR, AnalysisResult } from "@/lib/types";
import { ResultsDashboard } from "@/components/results/ResultsDashboard";
import { SkeletonLoader } from "@/components/results/SkeletonLoader";
import { ErrorAlert } from "@/components/ui/ErrorAlert";

interface StoredAnalysis {
  parsedITR: ParsedITR;
  analysisResult: AnalysisResult;
  timestamp: string;
}

export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState<StoredAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load analysis from sessionStorage
    const stored = sessionStorage.getItem("itrAnalysis");

    if (!stored) {
      // No data found, redirect to home
      setError("No analysis data found. Please upload an ITR file first.");
      setIsLoading(false);
      setTimeout(() => {
        router.push("/");
      }, 2000);
      return;
    }

    try {
      const parsed = JSON.parse(stored) as StoredAnalysis;
      setData(parsed);
      setError(null);
    } catch (err) {
      console.error("Failed to parse stored analysis:", err);
      setError("Failed to load analysis data. Please try uploading again.");
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  if (error) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <ErrorAlert message={error} />
        <p className="text-center text-gray-600 mt-4">Redirecting to home...</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <SkeletonLoader />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <ErrorAlert message="No data available. Please upload an ITR file." />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12">
      <ResultsDashboard
        result={data.analysisResult}
        panMasked={data.parsedITR.panMasked}
        taxableIncome={data.parsedITR.taxableIncome}
      />
    </div>
  );
}
