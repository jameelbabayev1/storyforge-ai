import type { AIGenerateRequest, AIContinueRequest, StoryGenre } from "@/types";

export const SYSTEM_PROMPTS = {
  writer: `You are a master storyteller and creative writing assistant with expertise in all genres.
Your writing is vivid, emotionally resonant, and immersive. You craft prose that draws readers in
with rich sensory details, compelling dialogue, and dynamic pacing. Always maintain narrative
consistency and match the established tone of the story.`,

  styleMatch: (styleDescription: string) =>
    `You are a master storyteller. Write in the following style: ${styleDescription}.
Match the sentence structure, vocabulary level, pacing, and tone described. Be consistent
with the style throughout.`,

  characterCreator: `You are an expert character developer. Create rich, three-dimensional characters
with depth, motivation, flaws, and growth potential. Ground characters in specific details
that make them feel real and memorable.`,

  outlineGenerator: `You are a master story architect. Create detailed, compelling story outlines
with strong narrative arcs, satisfying plot structures, and thematic depth. Think deeply about
cause and effect, character motivation, and emotional resonance.`,

  styleAnalyzer: `You are an expert literary analyst. Analyze the provided writing samples and
extract precise stylistic characteristics including: sentence length patterns, vocabulary richness,
tonal qualities, pacing, narrative perspective, and unique stylistic signatures.`,
};

export function buildContinuePrompt(req: AIContinueRequest): string {
  return `Here is the story so far:

---
${req.content.slice(-3000)}
---

Continue the story naturally from where it ends. Write at least 3-4 paragraphs.
Continue in the same tone and style as the existing text.
Expand the narrative with vivid description, natural dialogue, and emotional depth.
Do not summarize what came before — seamlessly continue the prose.`;
}

export function buildGenerateOutlinePrompt(req: AIGenerateRequest): string {
  return `Create a detailed story outline for a ${req.genre.replace("_", " ")} story with these parameters:

- Theme: ${req.theme}
- Protagonist: ${req.protagonist}
- Setting: ${req.setting}
${req.tone ? `- Tone: ${req.tone}` : ""}

Respond with a JSON object in this exact structure:
{
  "title": "Compelling story title",
  "premise": "2-3 sentence story premise",
  "chapters": [
    {
      "number": 1,
      "title": "Chapter title",
      "summary": "What happens in this chapter",
      "key_events": ["Event 1", "Event 2", "Event 3"]
    }
  ],
  "main_conflict": "The central conflict driving the narrative",
  "ending_ideas": ["Ending option 1", "Ending option 2", "Ending option 3"],
  "themes": ["Theme 1", "Theme 2", "Theme 3"]
}

Create exactly 5 chapters. Make the outline compelling and original.`;
}

export function buildCharacterPrompt(storyContext: string, genre?: StoryGenre): string {
  return `Create a compelling character for this ${genre ? genre.replace("_", " ") + " " : ""}story:

Story context:
${storyContext.slice(0, 1500)}

Create a character with:
- Full name and age
- Physical appearance (3-4 vivid details)
- Core personality traits (3 traits with specific manifestations)
- Background and motivation
- A secret or hidden depth
- A distinctive speech pattern or verbal habit
- Their role in this story

Write the character description in rich, evocative prose (250-350 words).`;
}

export function buildStyleAnalysisPrompt(samples: string[]): string {
  const combinedSamples = samples.map((s, i) => `Sample ${i + 1}:\n${s}`).join("\n\n---\n\n");

  return `Analyze these writing samples and extract the author's unique style profile:

${combinedSamples}

Respond with a JSON object:
{
  "tone": "Descriptive label for the overall tone (e.g., 'melancholic and introspective')",
  "avg_sentence_length": <number: estimated average words per sentence>,
  "vocabulary_richness": <number 1-10: 1=simple, 10=highly complex>,
  "pacing": "slow|medium|fast",
  "style_summary": "2-3 sentences describing the distinctive style for use in AI prompts",
  "characteristics": ["Characteristic 1", "Characteristic 2", "Characteristic 3", "Characteristic 4", "Characteristic 5"]
}`;
}
