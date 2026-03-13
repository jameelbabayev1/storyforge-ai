"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Wand2,
  UserPlus,
  Map,
  Loader2,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";

interface AIPanelProps {
  content: string;
  onContentUpdate: (text: string) => void;
}

type AIAction = "continue" | "plot" | "character" | null;

export function AIPanel({ content, onContentUpdate }: AIPanelProps) {
  const [loading, setLoading] = useState<AIAction>(null);
  const [lastResult, setLastResult] = useState<string>("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedText, setStreamedText] = useState("");

  const runAI = async (action: AIAction) => {
    if (!action || loading) return;
    setLoading(action);
    setStreamedText("");
    setLastResult("");
    setIsStreaming(true);

    try {
      const endpoint =
        action === "continue"
          ? "/api/ai/continue"
          : action === "plot"
          ? "/api/ai/generate"
          : "/api/ai/character";

      const body =
        action === "continue"
          ? { content }
          : action === "plot"
          ? { type: "plot", context: content }
          : { type: "character", context: content };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("AI request failed");

      // Stream response
      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let full = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");
          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.text) {
                  full += data.text;
                  setStreamedText(full);
                }
              } catch {
                // skip
              }
            }
          }
        }
      }

      setLastResult(full);
      setIsStreaming(false);
    } catch (err) {
      toast({ title: "AI Error", description: "Failed to generate content. Please try again." });
      setIsStreaming(false);
    } finally {
      setLoading(null);
    }
  };

  const insertIntoEditor = () => {
    if (lastResult) {
      onContentUpdate(`<p>${lastResult}</p>`);
      setLastResult("");
      setStreamedText("");
      toast({ title: "Inserted!", description: "AI content added to your story." });
    }
  };

  const actions = [
    {
      id: "continue" as AIAction,
      icon: Sparkles,
      label: "Continue story",
      description: "Expand the narrative",
      color: "forge",
    },
    {
      id: "plot" as AIAction,
      icon: Map,
      label: "Plot idea",
      description: "Generate a twist",
      color: "violet",
    },
    {
      id: "character" as AIAction,
      icon: UserPlus,
      label: "Create character",
      description: "New character profile",
      color: "blue",
    },
  ];

  return (
    <div className="w-72 border-l border-white/5 bg-[#0d0d14] flex flex-col overflow-hidden">
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Wand2 className="w-4 h-4 text-forge-400" />
          <h3 className="text-sm font-medium text-white">AI Assistant</h3>
        </div>
        <p className="text-xs text-white/30 mt-1">
          Powered by Claude — your creative co-pilot
        </p>
      </div>

      {/* Action buttons */}
      <div className="p-3 space-y-2">
        {actions.map(({ id, icon: Icon, label, description }) => (
          <motion.button
            key={id}
            onClick={() => runAI(id)}
            disabled={loading !== null}
            whileHover={{ scale: loading ? 1 : 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full flex items-center gap-3 p-3 rounded-lg border border-white/8 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/15 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-forge-500/15 border border-forge-500/20 flex items-center justify-center flex-shrink-0">
              {loading === id ? (
                <Loader2 className="w-3.5 h-3.5 text-forge-400 animate-spin" />
              ) : (
                <Icon className="w-3.5 h-3.5 text-forge-400" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white/80 font-medium group-hover:text-white transition-colors">
                {label}
              </p>
              <p className="text-xs text-white/30">{description}</p>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/40 transition-colors" />
          </motion.button>
        ))}
      </div>

      {/* Result preview */}
      <AnimatePresence>
        {(isStreaming || lastResult) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex-1 flex flex-col overflow-hidden border-t border-white/5"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5">
              <div className="flex items-center gap-2">
                {isStreaming && (
                  <div className="w-2 h-2 rounded-full bg-forge-400 animate-pulse" />
                )}
                <span className="text-xs text-white/40 font-medium">
                  {isStreaming ? "Generating..." : "AI Result"}
                </span>
              </div>
              {!isStreaming && lastResult && (
                <button
                  onClick={() => {
                    setLastResult("");
                    setStreamedText("");
                  }}
                  className="text-white/25 hover:text-white/50"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <p className="text-xs text-white/60 leading-relaxed font-serif whitespace-pre-wrap">
                {streamedText || lastResult}
                {isStreaming && (
                  <span className="inline-block w-0.5 h-3.5 bg-forge-400 ml-0.5 animate-pulse" />
                )}
              </p>
            </div>

            {!isStreaming && lastResult && (
              <div className="p-3 border-t border-white/5">
                <Button
                  variant="forge"
                  size="sm"
                  onClick={insertIntoEditor}
                  className="w-full"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Insert into story
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
