import { NextRequest, NextResponse } from "next/server";
import { generateText } from "@/lib/anthropic/client";
import {
  buildGenerateOutlinePrompt,
  buildCharacterPrompt,
  SYSTEM_PROMPTS,
} from "@/lib/anthropic/prompts";
import type { AIGenerateRequest, StoryOutline } from "@/types";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { type, context } = body;

  // Character generation (quick mode from AI panel)
  if (type === "character" && context) {
    const prompt = buildCharacterPrompt(context);
    const text = await generateText(prompt, SYSTEM_PROMPTS.characterCreator, 800);
    return NextResponse.json({ text });
  }

  // Plot idea generation
  if (type === "plot" && context) {
    const prompt = `Based on this story context, generate a compelling plot twist or new story development:

${context.slice(0, 2000)}

Write 2-3 paragraphs describing a dramatic plot development that feels earned and exciting. Make it specific to the tone and world established.`;

    const text = await generateText(prompt, SYSTEM_PROMPTS.writer, 600);
    return NextResponse.json({ text });
  }

  // Full story outline generation
  const {
    genre,
    theme,
    protagonist,
    setting,
    tone,
    style_profile_id,
  } = body as AIGenerateRequest;

  if (!genre || !theme || !protagonist || !setting) {
    return NextResponse.json(
      { error: "Missing required fields: genre, theme, protagonist, setting" },
      { status: 400 }
    );
  }

  const prompt = buildGenerateOutlinePrompt({ genre, theme, protagonist, setting, tone });

  const rawText = await generateText(
    prompt,
    SYSTEM_PROMPTS.outlineGenerator,
    3000
  );

  // Parse JSON from response
  let outline: StoryOutline;
  try {
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("No JSON found in response");
    outline = JSON.parse(jsonMatch[0]);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to parse AI response", raw: rawText },
      { status: 500 }
    );
  }

  return NextResponse.json({ outline });
}
