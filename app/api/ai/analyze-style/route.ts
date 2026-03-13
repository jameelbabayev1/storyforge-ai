import { NextRequest, NextResponse } from "next/server";
import { generateText } from "@/lib/anthropic/client";
import {
  buildStyleAnalysisPrompt,
  SYSTEM_PROMPTS,
} from "@/lib/anthropic/prompts";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { samples }: { samples: string[] } = body;

  if (!samples || samples.length === 0) {
    return NextResponse.json(
      { error: "No writing samples provided" },
      { status: 400 }
    );
  }

  const prompt = buildStyleAnalysisPrompt(samples);
  const rawText = await generateText(
    prompt,
    SYSTEM_PROMPTS.styleAnalyzer,
    1000
  );

  let profile;
  try {
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("No JSON in response");
    profile = JSON.parse(jsonMatch[0]);
  } catch {
    return NextResponse.json(
      { error: "Failed to parse style analysis", raw: rawText },
      { status: 500 }
    );
  }

  return NextResponse.json({ profile });
}
