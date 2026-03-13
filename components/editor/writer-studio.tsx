"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StoryEditor } from "./story-editor";
import { AIPanel } from "./ai-panel";
import { StoryGeneratorPanel } from "./story-generator-panel";
import { ChapterList } from "./chapter-list";
import { Button } from "@/components/ui/button";
import {
  PenLine,
  Sparkles,
  BookOpen,
  Settings2,
  Eye,
  Save,
  ChevronLeft,
} from "lucide-react";
import Link from "next/link";

type StudioTab = "write" | "generate" | "outline";

export function WriterStudio() {
  const [content, setContent] = useState<string>(
    "<p>The fog rolled in from the harbor just after midnight, swallowing the last lights of the fishing boats one by one. She stood at the window, watching the world disappear.</p>"
  );
  const [activeTab, setActiveTab] = useState<StudioTab>("write");
  const [storyTitle, setStoryTitle] = useState("Untitled Story");
  const [isSaving, setIsSaving] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
  };

  return (
    <div className="h-full flex flex-col -m-6">
      {/* Studio toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-[#0d0d14] flex-shrink-0">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="text-white/30 hover:text-white/60 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>

          <input
            value={storyTitle}
            onChange={(e) => setStoryTitle(e.target.value)}
            className="text-sm font-medium text-white/80 bg-transparent border-none outline-none hover:text-white focus:text-white placeholder-white/30 w-48"
            placeholder="Story title..."
          />

          <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-white/5 border border-white/8">
            {(
              [
                { id: "write", icon: PenLine, label: "Write" },
                { id: "generate", icon: Sparkles, label: "Generate" },
                { id: "outline", icon: BookOpen, label: "Outline" },
              ] as { id: StudioTab; icon: React.FC<{ className?: string }>; label: string }[]
            ).map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeTab === id
                    ? "bg-forge-500/20 text-forge-300 border border-forge-500/20"
                    : "text-white/40 hover:text-white/60"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-white/25">
            {wordCount.toLocaleString()} words
          </span>

          <Button
            variant="ghost"
            size="sm"
            className="text-white/40 hover:text-white/70"
            asChild
          >
            <Link href={`/reader/preview`}>
              <Eye className="w-3.5 h-3.5" />
              Preview
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="text-white/40 hover:text-white/70"
          >
            <Settings2 className="w-3.5 h-3.5" />
          </Button>

          <Button
            variant="forge"
            size="sm"
            onClick={handleSave}
            disabled={isSaving}
          >
            <Save className="w-3.5 h-3.5" />
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      {/* Studio body */}
      <div className="flex-1 flex overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === "write" && (
            <motion.div
              key="write"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex overflow-hidden"
            >
              {/* Chapter list */}
              <ChapterList />

              {/* Editor */}
              <div className="flex-1 overflow-hidden">
                <StoryEditor
                  content={content}
                  onChange={setContent}
                  onWordCountChange={setWordCount}
                />
              </div>

              {/* AI Panel */}
              <AIPanel
                content={content}
                onContentUpdate={(newText) =>
                  setContent((prev) => prev + newText)
                }
              />
            </motion.div>
          )}

          {activeTab === "generate" && (
            <motion.div
              key="generate"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 overflow-y-auto p-6"
            >
              <StoryGeneratorPanel
                onInsert={(outline) => {
                  const text = `<h1>${outline.title}</h1><p>${outline.premise}</p>`;
                  setContent(text);
                  setStoryTitle(outline.title);
                  setActiveTab("write");
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
