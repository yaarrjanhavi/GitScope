import { NextRequest, NextResponse } from "next/server";
import { parseGitHubUrl, fetchGitHubRepo } from "@/lib/github";
import { analyzeRepository } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();

    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { error: "A valid repository URL is required." },
        { status: 400 }
      );
    }

    const parsed = parseGitHubUrl(url);
    if (!parsed) {
      return NextResponse.json(
        { error: "Invalid GitHub URL format. Please provide a standard owner/repo format or a full GitHub link." },
        { status: 400 }
      );
    }

    const { owner, repo } = parsed;

    // 1. Fetch metadata from GitHub REST & Contents API
    const repoDetails = await fetchGitHubRepo(owner, repo);

    // 2. Perform AI Analysis (Gemini API with offline fallback)
    const aiAnalysis = await analyzeRepository(repoDetails);

    return NextResponse.json({
      details: repoDetails,
      analysis: aiAnalysis,
    });
  } catch (error: any) {
    console.error("API Error during analysis:", error);
    return NextResponse.json(
      { error: error.message || "An unexpected error occurred while analyzing the repository." },
      { status: 500 }
    );
  }
}
