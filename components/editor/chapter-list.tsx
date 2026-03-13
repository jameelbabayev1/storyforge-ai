"use client";

import { useState } from "react";
import { Plus, BookOpen, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Chapter {
  id: string;
  title: string;
  wordCount: number;
  active: boolean;
}

export function ChapterList() {
  const [chapters, setChapters] = useState<Chapter[]>([
    { id: "1", title: "Chapter 1: The Beginning", wordCount: 1240, active: true },
    { id: "2", title: "Chapter 2: Into the Dark", wordCount: 890, active: false },
  ]);

  const addChapter = () => {
    const num = chapters.length + 1;
    setChapters((prev) => [
      ...prev.map((c) => ({ ...c, active: false })),
      {
        id: Date.now().toString(),
        title: `Chapter ${num}: Untitled`,
        wordCount: 0,
        active: true,
      },
    ]);
  };

  return (
    <div className="w-52 border-r border-white/5 bg-[#0d0d14] flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <span className="text-xs text-white/40 font-medium uppercase tracking-wider">
          Chapters
        </span>
        <button
          onClick={addChapter}
          className="w-5 h-5 rounded flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/5 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {chapters.map((ch) => (
          <button
            key={ch.id}
            onClick={() =>
              setChapters((prev) =>
                prev.map((c) => ({ ...c, active: c.id === ch.id }))
              )
            }
            className={cn(
              "w-full flex items-start gap-2.5 p-2.5 rounded-lg text-left transition-all group",
              ch.active
                ? "bg-forge-500/10 border border-forge-500/20"
                : "hover:bg-white/5"
            )}
          >
            <BookOpen
              className={cn(
                "w-3.5 h-3.5 mt-0.5 flex-shrink-0",
                ch.active ? "text-forge-400" : "text-white/25"
              )}
            />
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  "text-xs font-medium leading-tight truncate",
                  ch.active ? "text-forge-300" : "text-white/50"
                )}
              >
                {ch.title}
              </p>
              <p className="text-xs text-white/20 mt-0.5">
                {ch.wordCount.toLocaleString()}w
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
