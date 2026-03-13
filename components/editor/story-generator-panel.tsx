"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2, CheckCircle2, Plus, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";
import type { StoryGenre, StoryOutline } from "@/types";

interface StoryGeneratorPanelProps {
  onInsert: (outline: StoryOutline) => void;
}

const GENRES: { value: StoryGenre; label: string }[] = [
  { value: "fantasy", label: "Fantasy" },
  { value: "science_fiction", label: "Science Fiction" },
  { value: "mystery", label: "Mystery" },
  { value: "romance", label: "Romance" },
  { value: "thriller", label: "Thriller" },
  { value: "horror", label: "Horror" },
  { value: "literary_fiction", label: "Literary Fiction" },
  { value: "adventure", label: "Adventure" },
  { value: "historical", label: "Historical" },
  { value: "dystopian", label: "Dystopian" },
];

export function StoryGeneratorPanel({ onInsert }: StoryGeneratorPanelProps) {
  const [form, setForm] = useState({
    genre: "fantasy" as StoryGenre,
    theme: "",
    protagonist: "",
    setting: "",
    tone: "",
  });
  const [loading, setLoading] = useState(false);
  const [outline, setOutline] = useState<StoryOutline | null>(null);
  const [expandedChapter, setExpandedChapter] = useState<number | null>(0);

  const generate = async () => {
    if (!form.theme || !form.protagonist || !form.setting) {
      toast({
        title: "Missing fields",
        description: "Please fill in theme, protagonist, and setting.",
      });
      return;
    }

    setLoading(true);
    setOutline(null);

    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Generation failed");

      const data = await res.json();
      setOutline(data.outline);
    } catch {
      toast({ title: "Error", description: "Failed to generate story outline." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">
          Story Generator
        </h2>
        <p className="text-white/40 text-sm">
          Enter your story parameters and AI will craft a complete 5-chapter
          outline.
        </p>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Genre select */}
        <div className="space-y-2">
          <label className="text-xs text-white/50 font-medium uppercase tracking-wider">
            Genre
          </label>
          <div className="relative">
            <select
              value={form.genre}
              onChange={(e) =>
                setForm((f) => ({ ...f, genre: e.target.value as StoryGenre }))
              }
              className="w-full appearance-none px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-forge-500/50 transition-colors"
            >
              {GENRES.map((g) => (
                <option key={g.value} value={g.value} className="bg-[#111118]">
                  {g.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
          </div>
        </div>

        {/* Tone */}
        <div className="space-y-2">
          <label className="text-xs text-white/50 font-medium uppercase tracking-wider">
            Tone (optional)
          </label>
          <input
            value={form.tone}
            onChange={(e) => setForm((f) => ({ ...f, tone: e.target.value }))}
            placeholder="e.g. Dark and gritty, whimsical..."
            className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-white/25 focus:outline-none focus:border-forge-500/50 transition-colors"
          />
        </div>

        {/* Theme */}
        <div className="space-y-2">
          <label className="text-xs text-white/50 font-medium uppercase tracking-wider">
            Theme *
          </label>
          <input
            value={form.theme}
            onChange={(e) => setForm((f) => ({ ...f, theme: e.target.value }))}
            placeholder="e.g. Redemption and sacrifice"
            className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-white/25 focus:outline-none focus:border-forge-500/50 transition-colors"
          />
        </div>

        {/* Protagonist */}
        <div className="space-y-2">
          <label className="text-xs text-white/50 font-medium uppercase tracking-wider">
            Protagonist *
          </label>
          <input
            value={form.protagonist}
            onChange={(e) =>
              setForm((f) => ({ ...f, protagonist: e.target.value }))
            }
            placeholder="e.g. A disgraced knight seeking atonement"
            className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-white/25 focus:outline-none focus:border-forge-500/50 transition-colors"
          />
        </div>

        {/* Setting */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-xs text-white/50 font-medium uppercase tracking-wider">
            Setting *
          </label>
          <input
            value={form.setting}
            onChange={(e) =>
              setForm((f) => ({ ...f, setting: e.target.value }))
            }
            placeholder="e.g. A crumbling empire on the edge of a magical wasteland"
            className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-white/25 focus:outline-none focus:border-forge-500/50 transition-colors"
          />
        </div>
      </div>

      <Button
        variant="forge"
        size="lg"
        onClick={generate}
        disabled={loading}
        className="w-full"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Generating outline...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            Generate Story Outline
          </>
        )}
      </Button>

      {/* Outline results */}
      <AnimatePresence>
        {outline && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Header */}
            <div className="p-6 rounded-xl border border-forge-500/20 bg-forge-500/5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl font-semibold text-white">
                  {outline.title}
                </h3>
                <CheckCircle2 className="w-5 h-5 text-forge-400 flex-shrink-0" />
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                {outline.premise}
              </p>

              <div className="flex flex-wrap gap-2">
                {outline.themes.map((theme) => (
                  <span
                    key={theme}
                    className="px-2.5 py-1 rounded-full bg-forge-500/15 text-forge-300 text-xs border border-forge-500/20"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            {/* Chapters */}
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-white/60 uppercase tracking-wider">
                Chapters
              </h4>
              {outline.chapters.map((ch) => (
                <div
                  key={ch.number}
                  className="rounded-xl border border-white/8 bg-white/[0.02] overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setExpandedChapter(
                        expandedChapter === ch.number ? null : ch.number
                      )
                    }
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-white/8 flex items-center justify-center text-xs text-white/40 font-medium">
                        {ch.number}
                      </span>
                      <span className="text-sm text-white/80 font-medium">
                        {ch.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-white/30 transition-transform ${
                        expandedChapter === ch.number ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {expandedChapter === ch.number && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 border-t border-white/5 pt-3">
                          <p className="text-sm text-white/50 leading-relaxed mb-3">
                            {ch.summary}
                          </p>
                          <ul className="space-y-1.5">
                            {ch.key_events.map((event, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs text-white/35"
                              >
                                <span className="w-1 h-1 rounded-full bg-forge-400/50 mt-1.5 flex-shrink-0" />
                                {event}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Conflict & Endings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-white/8 bg-white/[0.02]">
                <h4 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-2">
                  Main Conflict
                </h4>
                <p className="text-sm text-white/65 leading-relaxed">
                  {outline.main_conflict}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-white/8 bg-white/[0.02]">
                <h4 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-2">
                  Ending Ideas
                </h4>
                <ul className="space-y-1.5">
                  {outline.ending_ideas.map((idea, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-white/50">
                      <span className="w-1 h-1 rounded-full bg-violet-400/50 mt-1.5 flex-shrink-0" />
                      {idea}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Insert button */}
            <Button
              variant="forge"
              size="lg"
              onClick={() => onInsert(outline)}
              className="w-full"
            >
              <Plus className="w-4 h-4" />
              Insert into Editor & Start Writing
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
