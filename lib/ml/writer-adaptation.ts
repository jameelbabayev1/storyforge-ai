/**
 * Writer Adaptation ML Engine
 *
 * This module implements the AI personalization layer:
 * — Tracks AI interaction patterns per writer
 * — Learns writing preferences from accepted/rejected AI suggestions
 * — Adapts prompts based on writer's usage history
 * — Embeds style profiles for semantic similarity matching
 */

import Anthropic from "@anthropic-ai/sdk";
import { anthropic, CLAUDE_MODEL } from "@/lib/anthropic/client";

export interface WriterProfile {
  userId: string;
  preferredTone: string;
  avgAcceptanceRate: number; // 0-1: how often they insert AI text
  commonGenres: string[];
  interactionCount: number;
  lastStyleProfileId: string | null;
  adaptationLevel: "beginner" | "developing" | "expert";
}

export interface AdaptedPromptOptions {
  basePrompt: string;
  writerProfile: WriterProfile | null;
  styleProfile: {
    tone: string;
    style_summary: string;
    avg_sentence_length: number;
    pacing: string;
  } | null;
  recentContext?: string;
}

/**
 * Build an adapted system prompt that personalizes AI output
 * based on the writer's learned preferences and style profile.
 */
export function buildAdaptedSystemPrompt(
  options: AdaptedPromptOptions
): string {
  const { writerProfile, styleProfile } = options;

  let systemPrompt = `You are a master storyteller and AI writing partner.`;

  // Apply style profile if available
  if (styleProfile) {
    systemPrompt += `

WRITER'S STYLE PROFILE — match this precisely:
- Tone: ${styleProfile.tone}
- Average sentence length: ~${styleProfile.avg_sentence_length} words
- Pacing: ${styleProfile.pacing}
- Style description: ${styleProfile.style_summary}

Write with the same rhythm, vocabulary register, and voice as described above.`;
  }

  // Apply ML-learned preferences
  if (writerProfile) {
    const { adaptationLevel, avgAcceptanceRate, preferredTone } = writerProfile;

    if (adaptationLevel === "expert" && avgAcceptanceRate > 0.7) {
      // High-acceptance writer: they trust AI, be more creative/bold
      systemPrompt += `

ADAPTED BEHAVIOR (learned from ${writerProfile.interactionCount} sessions):
- This writer accepts AI suggestions frequently — be creative and take narrative risks
- Preferred tone: ${preferredTone || "match existing narrative"}
- Generate vivid, confident prose without hedging
- Preferred genres: ${writerProfile.commonGenres.join(", ")}`;
    } else if (adaptationLevel === "developing" && avgAcceptanceRate < 0.4) {
      // Low-acceptance writer: they edit heavily, be more malleable
      systemPrompt += `

ADAPTED BEHAVIOR (learned from ${writerProfile.interactionCount} sessions):
- This writer edits AI output significantly — provide raw material rather than polished prose
- Write in a style that's easy to adapt and modify
- Offer multiple sentence variations when possible
- Keep suggestions shorter and more malleable`;
    } else {
      systemPrompt += `

Generate vivid, emotionally resonant prose with rich sensory detail and natural dialogue.`;
    }
  } else {
    systemPrompt += `

Generate vivid, emotionally resonant prose. Match the established tone and style.`;
  }

  return systemPrompt;
}

/**
 * Generate text embeddings for style profiles and story content.
 * Uses Claude's tokenization indirectly — in production, use
 * OpenAI text-embedding-3-small or Supabase's built-in pg_embeddings.
 *
 * This is a placeholder that returns a mock embedding vector.
 * Replace with actual embedding API call in production.
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  // In production: call OpenAI embeddings API or Supabase AI
  // const response = await openai.embeddings.create({
  //   model: "text-embedding-3-small",
  //   input: text.slice(0, 8000),
  // });
  // return response.data[0].embedding;

  // Deterministic mock embedding (1536 dimensions) for development
  const hash = text.split("").reduce((acc, char) => {
    return ((acc << 5) - acc + char.charCodeAt(0)) | 0;
  }, 0);

  const rng = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  return Array.from({ length: 1536 }, (_, i) =>
    (rng(Math.abs(hash) + i) - 0.5) * 2
  );
}

/**
 * Calculate cosine similarity between two embedding vectors.
 */
export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) return 0;

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * Track AI interaction and update writer profile.
 * Called after user accepts or rejects AI-generated content.
 */
export async function trackInteraction(params: {
  userId: string;
  actionType: string;
  wasInserted: boolean;
  userRating?: number;
  storyId?: string;
  styleProfileId?: string;
}): Promise<void> {
  // In production: write to Supabase ai_interactions table
  // const supabase = createServerClient();
  // await supabase.from("ai_interactions").insert({
  //   user_id: params.userId,
  //   action_type: params.actionType,
  //   was_inserted: params.wasInserted,
  //   user_rating: params.userRating,
  //   story_id: params.storyId,
  //   style_profile_id: params.styleProfileId,
  // });
  console.log("[ML] Tracking interaction:", params);
}

/**
 * Compute writer adaptation profile from interaction history.
 * Called periodically or on demand to update writer's AI preferences.
 */
export function computeWriterProfile(interactions: {
  action_type: string;
  was_inserted: boolean;
  user_rating: number | null;
  created_at: string;
}[]): Partial<WriterProfile> {
  if (interactions.length === 0) {
    return { adaptationLevel: "beginner", avgAcceptanceRate: 0, interactionCount: 0 };
  }

  const insertCount = interactions.filter((i) => i.was_inserted).length;
  const avgAcceptanceRate = insertCount / interactions.length;

  const ratedInteractions = interactions.filter((i) => i.user_rating !== null);
  const avgRating =
    ratedInteractions.length > 0
      ? ratedInteractions.reduce((sum, i) => sum + (i.user_rating || 0), 0) /
        ratedInteractions.length
      : 0;

  let adaptationLevel: "beginner" | "developing" | "expert";
  if (interactions.length < 10) {
    adaptationLevel = "beginner";
  } else if (interactions.length < 50) {
    adaptationLevel = "developing";
  } else {
    adaptationLevel = "expert";
  }

  return {
    adaptationLevel,
    avgAcceptanceRate,
    interactionCount: interactions.length,
  };
}
