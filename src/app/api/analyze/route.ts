import { NextRequest, NextResponse } from "next/server";
import { buildITRAnalysisPrompt, validateAnalysisResult } from "@/lib/prompt-builder";
import { analyzeWithClaude } from "@/lib/claude-client";
import {
  AnalyzeRequest,
  AnalyzeResponse,
  ParsedITR,
  ITRParseError,
} from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 120; // Allow 120s for Copilot CLI initialization and response

/**
 * POST /api/analyze
 * Analyzes a parsed ITR and returns tax-saving recommendations
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<AnalyzeResponse>> {
  try {
    // Parse request body
    let body: AnalyzeRequest;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid request body" },
        { status: 400 }
      );
    }

    // Validate required fields
    if (!body.parsedITR) {
      return NextResponse.json(
        { success: false, error: "parsedITR is required" },
        { status: 400 }
      );
    }

    const parsedITR: ParsedITR = body.parsedITR;

    // Basic validation
    if (!parsedITR.panMasked || parsedITR.totalIncome <= 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid ITR data: missing PAN or income information",
        },
        { status: 400 }
      );
    }

    // Build prompt for Claude
    const prompt = buildITRAnalysisPrompt(parsedITR);

    // Call Claude API
    const analysisResult = await analyzeWithClaude(prompt);

    // Return analysis
    return NextResponse.json(
      {
        success: true,
        data: analysisResult,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in /api/analyze:", error);

    let errorMessage = "Failed to analyze ITR";

    if (error instanceof ITRParseError) {
      errorMessage = error.message;
    } else if (error instanceof Error) {
      errorMessage = error.message;

      // Don't expose token errors to client
      if (errorMessage.includes("GITHUB_TOKEN")) {
        errorMessage =
          "Server configuration error. Please contact support.";
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}

// OPTIONS for CORS
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, { status: 204 });
}
