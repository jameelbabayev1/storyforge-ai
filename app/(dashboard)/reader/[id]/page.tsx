"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ImmersiveReader } from "@/components/reader/immersive-reader";
import { Button } from "@/components/ui/button";
import { Eye, BookOpen, Star, Clock } from "lucide-react";
import type { ImmersiveScene } from "@/types";

// Mock story data — replace with Supabase fetch
const MOCK_STORY = {
  id: "1",
  title: "The Last Cartographer",
  author: "Elena Marsh",
  genre: "Fantasy",
  rating: 4.9,
  wordCount: 12400,
  immersive_scene: "forest" as ImmersiveScene,
  content: `
The fog rolled in from the harbor just after midnight, swallowing the last lights of the fishing boats one by one. Mira stood at the window of the cartographer's guild, watching the world disappear.

She had been apprenticed to the guild for eleven years. She knew every map in the archive by touch — the crisp vellum of the ancient coastal surveys, the smooth silk of the royal road maps, the strange weight of the charts that depicted places no one had ever confirmed existed. But she had never made a map of her own. Master Aldric had always insisted she wasn't ready.

Tonight, with Aldric three weeks dead and the fog pressing against the glass like something that wanted in, Mira reached for the first clean sheet of parchment she had ever touched and began to draw.

The quill moved of its own accord. That was the only way she could explain it later, when explaining was something she still could do. The lines appeared without her intending them — a coastline she didn't recognize, mountains that folded in impossible ways, a city at the center of the map that seemed to breathe with its own inner light.

At dawn, when the fog finally retreated, she saw that the map was done. And in the harbor below, exactly where the map said it would be, sat a ship with black sails and no name on its hull.

The captain was already looking up at her window.

Mira had spent her life making sense of distances — the precise measurement of how far one thing was from another. Now, staring down at a face she somehow recognized from a dream she could no longer remember, she understood for the first time that some distances could not be measured. They could only be crossed.

She rolled the map carefully, tucked it beneath her arm, and went down to meet the ship.

The cobblestones were still slick from the night's fog. Her footsteps echoed strangely, as if the sound were trying to follow her somewhere she hadn't yet been. The harbormaster's office was dark; the dock boys were still asleep. Only the black-sailed ship and its captain waited, patient as stone, patient as the deep water beneath the pier.

"You drew the map," the captain said. It was not a question.

"I drew a map," Mira corrected. "I don't know what map."

The captain smiled. His face was weathered and kind, the face of someone who had spent decades looking at horizons. "That is always how it begins. Come aboard. I'll explain what I can."

"What can't you explain?"

"Most of it," he said honestly. "But that's navigation for you. You learn to trust the instrument even when you can't see the destination."

Mira stepped onto the gangplank. Below her, the black water of the harbor moved in slow, heavy swells, as if something vast breathed beneath it. She did not look down. She had learned, in eleven years of guild apprenticeship, that cartographers must never be afraid of the edge of what they know.

The only map that matters, Aldric used to say, is the one you haven't drawn yet.

She climbed aboard. The ship moved. And the harbor, and the guild, and everything she had known for eleven years, slowly receded into the morning mist.
  `,
};

export default function ReaderPage({ params }: { params: { id: string } }) {
  const [immersiveMode, setImmersiveMode] = useState(false);

  return (
    <>
      {/* Normal reading view */}
      {!immersiveMode && (
        <div className="max-w-3xl mx-auto">
          {/* Story header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="text-xs text-forge-400 font-medium uppercase tracking-wider">
                  {MOCK_STORY.genre}
                </span>
                <h1 className="text-3xl font-serif font-bold text-white mt-2 mb-1">
                  {MOCK_STORY.title}
                </h1>
                <p className="text-white/40 text-sm">by {MOCK_STORY.author}</p>
              </div>

              <Button
                variant="forge"
                size="sm"
                onClick={() => setImmersiveMode(true)}
                className="flex-shrink-0"
              >
                <Eye className="w-4 h-4" />
                Immersive Mode
              </Button>
            </div>

            <div className="flex items-center gap-5 text-xs text-white/35 py-4 border-y border-white/5">
              <div className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>{MOCK_STORY.rating}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>~62 min read</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{MOCK_STORY.wordCount.toLocaleString()} words</span>
              </div>
            </div>
          </motion.div>

          {/* Story content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="prose prose-invert max-w-none"
          >
            {MOCK_STORY.content
              .trim()
              .split("\n\n")
              .filter(Boolean)
              .map((para, i) => (
                <p
                  key={i}
                  className="text-white/75 font-serif text-lg leading-[1.9] mb-6 tracking-wide"
                >
                  {para.trim()}
                </p>
              ))}
          </motion.div>
        </div>
      )}

      {/* Immersive reader overlay */}
      {immersiveMode && (
        <ImmersiveReader
          title={MOCK_STORY.title}
          author={MOCK_STORY.author}
          content={MOCK_STORY.content}
          scene={MOCK_STORY.immersive_scene}
          onClose={() => setImmersiveMode(false)}
        />
      )}
    </>
  );
}
