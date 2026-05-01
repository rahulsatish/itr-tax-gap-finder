import { CopilotClient } from "@github/copilot-sdk";
import { AnalysisResult } from "./types";
import { validateAnalysisResult } from "./prompt-builder";

/**
 * Lazily instantiate Copilot client
 */
let copilotClient: CopilotClient | null = null;

async function getCopilotClient(): Promise<CopilotClient> {
  if (!copilotClient) {
    const token = process.env.GITHUB_TOKEN;
    if (!token) {
      throw new Error(
        "GITHUB_TOKEN environment variable is not set. Please add it to .env.local"
      );
    }

    copilotClient = new CopilotClient({
      token,
    });
  }

  return copilotClient;
}

/**
 * Call Copilot API for ITR analysis using GitHub Copilot SDK
 */
export async function analyzeWithClaude(prompt: string): Promise<AnalysisResult> {
  const client = await getCopilotClient();

  try {
    // Create a new session with Claude model
    const session = await client.createSession({
      model: "claude-3-5-sonnet",
    });

    try {
      // Send prompt and wait for response
      const response = await session.sendAndWait(
        {
          prompt: prompt,
        },
        90000 // 90 second timeout
      );

      if (!response) {
        throw new Error("No response from Copilot");
      }

      // Extract text from response
      const responseText = response.data.content;

      let jsonText = responseText;

      // Try to extract JSON if there's extra text (model sometimes adds a brief preamble)
      const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        jsonText = jsonMatch[0];
      }

      // Parse JSON
      let result: any;
      try {
        result = JSON.parse(jsonText);
      } catch (parseError) {
        console.error("Failed to parse Copilot response as JSON:", jsonText);
        throw new Error(
          "Copilot response was not valid JSON. Please try again or contact support."
        );
      }

      // Validate structure
      if (!validateAnalysisResult(result)) {
        throw new Error(
          "Copilot response is missing required fields. Please try again."
        );
      }

      // Ensure all suggestions have required fields and proper types
      result.suggestions = (result.suggestions || []).map((suggestion: any) => ({
        section: String(suggestion.section || ""),
        currentAmount: Number(suggestion.currentAmount || 0),
        maxAllowed: Number(suggestion.maxAllowed || 0),
        potentialSaving: Number(suggestion.potentialSaving || 0),
        priority: String(suggestion.priority || "LOW"),
        description: String(suggestion.description || ""),
        actionRequired: String(suggestion.actionRequired || ""),
      }));

      // Sort suggestions by potential saving (descending)
      result.suggestions.sort(
        (a: any, b: any) => b.potentialSaving - a.potentialSaving
      );

      // Ensure numeric fields in regime comparison
      result.regimeComparison = {
        oldRegimeTax: Number(result.regimeComparison?.oldRegimeTax || 0),
        newRegimeTax: Number(result.regimeComparison?.newRegimeTax || 0),
        recommendedRegime: String(
          result.regimeComparison?.recommendedRegime || "old"
        ),
        taxDifferential: Number(result.regimeComparison?.taxDifferential || 0),
        note: String(result.regimeComparison?.note || ""),
      };

      // Calculate total potential saving if not provided
      if (!result.totalPotentialSaving || result.totalPotentialSaving === 0) {
        result.totalPotentialSaving = (result.suggestions || []).reduce(
          (sum: number, s: any) => sum + (s.potentialSaving || 0),
          0
        );
      } else {
        result.totalPotentialSaving = Number(result.totalPotentialSaving);
      }

      return result as AnalysisResult;
    } finally {
      // Clean up session
      await session.disconnect();
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error(
      "Failed to analyze ITR with Copilot. Please check your GitHub token and try again."
    );
  }
}
