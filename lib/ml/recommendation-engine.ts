/**
 * Story Recommendation Engine
 *
 * ML-powered story recommendations based on:
 * 1. Reading history (collaborative filtering signals)
 * 2. Content similarity (semantic embeddings)
 * 3. Genre preferences learned over time
 * 4. Reading session engagement scores
 */

import type { Story } from "@/types";

export interface RecommendationScore {
  storyId: string;
  score: number;
  reasons: string[];
}

export interface UserReadingSignals {
  completedStories: string[];
  favoriteGenres: Record<string, number>;  // genre -> interaction count
  avgCompletionRate: number;
  preferredScenes: string[];
  sessionDurations: number[];
}

/**
 * Compute engagement score from a reading session.
 * Higher score = more engaging content for this user.
 */
export function computeEngagementScore(session: {
  completionPercentage: number;
  durationSeconds: number;
  pausedCount: number;
  wordCount: number;
}): number {
  const { completionPercentage, durationSeconds, pausedCount, wordCount } = session;

  // Expected reading time at 200wpm
  const expectedSeconds = (wordCount / 200) * 60;
  const paceRatio = expectedSeconds > 0 ? durationSeconds / expectedSeconds : 1;

  // Scoring components
  const completionScore = completionPercentage / 100; // 0-1
  const paceScore = Math.min(paceRatio, 1.5) / 1.5;  // slow readers engage more
  const pauseScore = Math.max(0, 1 - pausedCount * 0.05); // too many pauses = less engaged

  return (completionScore * 0.5 + paceScore * 0.3 + pauseScore * 0.2);
}

/**
 * Extract user reading signals from session history.
 */
export function extractReadingSignals(
  sessions: {
    story: Pick<Story, "id" | "genre" | "immersive_scene">;
    completion_percentage: number;
    duration_seconds: number;
    paused_count: number;
  }[]
): UserReadingSignals {
  const favoriteGenres: Record<string, number> = {};
  const preferredScenes: Record<string, number> = {};
  let totalCompletion = 0;
  const sessionDurations: number[] = [];
  const completedStories: string[] = [];

  for (const session of sessions) {
    // Weight genre preference by completion
    const weight = session.completion_percentage / 100;
    favoriteGenres[session.story.genre] =
      (favoriteGenres[session.story.genre] || 0) + weight;

    preferredScenes[session.story.immersive_scene] =
      (preferredScenes[session.story.immersive_scene] || 0) + weight;

    totalCompletion += session.completion_percentage;
    sessionDurations.push(session.duration_seconds);

    if (session.completion_percentage >= 90) {
      completedStories.push(session.story.id);
    }
  }

  return {
    completedStories,
    favoriteGenres,
    avgCompletionRate: sessions.length > 0 ? totalCompletion / sessions.length : 0,
    preferredScenes: Object.entries(preferredScenes)
      .sort((a, b) => b[1] - a[1])
      .map(([scene]) => scene),
    sessionDurations,
  };
}

/**
 * Score a story for recommendation to a specific user.
 * Combines content-based and collaborative signals.
 */
export function scoreStoryForUser(
  story: Pick<Story, "id" | "genre" | "immersive_scene" | "rating" | "read_count">,
  userSignals: UserReadingSignals,
  contentSimilarity = 0 // 0-1 from vector DB
): RecommendationScore {
  const reasons: string[] = [];
  let score = 0;

  // Genre preference (learned)
  const genreScore = userSignals.favoriteGenres[story.genre] || 0;
  const maxGenreScore = Math.max(...Object.values(userSignals.favoriteGenres), 1);
  const normalizedGenre = genreScore / maxGenreScore;
  score += normalizedGenre * 0.35;
  if (normalizedGenre > 0.5) {
    reasons.push(`Matches your love of ${story.genre.replace("_", " ")}`);
  }

  // Scene preference
  const sceneRank = userSignals.preferredScenes.indexOf(story.immersive_scene);
  if (sceneRank >= 0 && sceneRank < 3) {
    score += 0.15;
    reasons.push(`Features ${story.immersive_scene.replace("_", " ")} ambience you enjoy`);
  }

  // Content similarity (semantic)
  score += contentSimilarity * 0.3;
  if (contentSimilarity > 0.7) {
    reasons.push("Similar style to stories you loved");
  }

  // Quality signal
  const qualityScore = (story.rating / 5) * 0.15;
  score += qualityScore;
  if (story.rating >= 4.7) {
    reasons.push("Highly rated by readers");
  }

  // Popularity signal (light weight)
  const popularityScore = Math.min(story.read_count / 1000, 1) * 0.05;
  score += popularityScore;

  return {
    storyId: story.id,
    score: Math.min(score, 1),
    reasons: reasons.slice(0, 3),
  };
}
