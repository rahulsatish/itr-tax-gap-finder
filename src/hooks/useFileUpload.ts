"use client";

import { useState } from "react";
import { parseITRJson, validateParsedITR } from "@/lib/itr-parser";
import { AnalyzeResponse, ParsedITR, AnalysisResult, ITRParseError } from "@/lib/types";

type State = "idle" | "parsing" | "analyzed" | "analyzing" | "done" | "error";

interface UseFileUploadState {
  state: State;
  parsedITR: ParsedITR | null;
  analysisResult: AnalysisResult | null;
  error: string | null;
  progress: string;
}

interface UseFileUploadActions {
  handleFileUpload: (file: File) => Promise<void>;
  reset: () => void;
}

export function useFileUpload(): UseFileUploadState & UseFileUploadActions {
  const [state, setState] = useState<State>("idle");
  const [parsedITR, setParsedITR] = useState<ParsedITR | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string>("");

  const handleFileUpload = async (file: File) => {
    // Reset state
    setState("idle");
    setError(null);
    setParsedITR(null);
    setAnalysisResult(null);

    try {
      // Parse ITR file
      setState("parsing");
      setProgress("Parsing ITR file...");

      const parsed = await parseITRJson(file);
      validateParsedITR(parsed);

      setParsedITR(parsed);
      setState("analyzed");
      setProgress("ITR parsed successfully");

      // Send to Copilot for analysis
      setState("analyzing");
      setProgress("Analyzing with GitHub Copilot (this may take 30-60 seconds)...");

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ parsedITR: parsed }),
      });

      if (!response.ok) {
        const data: AnalyzeResponse = await response.json();
        throw new Error(data.error || "Failed to analyze ITR");
      }

      const data: AnalyzeResponse = await response.json();

      if (!data.success || !data.data) {
        throw new Error(data.error || "Analysis returned no results");
      }

      setAnalysisResult(data.data);

      // Store in sessionStorage for results page
      sessionStorage.setItem(
        "itrAnalysis",
        JSON.stringify({
          parsedITR: parsed,
          analysisResult: data.data,
          timestamp: new Date().toISOString(),
        })
      );

      setState("done");
      setProgress("Analysis complete!");
    } catch (err) {
      setState("error");

      let errorMessage = "An unexpected error occurred";

      if (err instanceof ITRParseError) {
        errorMessage = err.message;
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }

      setError(errorMessage);
      setProgress("");
    }
  };

  const reset = () => {
    setState("idle");
    setParsedITR(null);
    setAnalysisResult(null);
    setError(null);
    setProgress("");
  };

  return {
    state,
    parsedITR,
    analysisResult,
    error,
    progress,
    handleFileUpload,
    reset,
  };
}
