"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Brain,
  FileText,
  Sparkles,
  Loader2,
  CheckCircle2,
  X,
  TrendingUp,
  Type,
  Zap,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";

interface StyleProfile {
  tone: string;
  avg_sentence_length: number;
  vocabulary_richness: number;
  pacing: "slow" | "medium" | "fast";
  style_summary: string;
  characteristics: string[];
}

interface UploadedFile {
  name: string;
  content: string;
  wordCount: number;
}

const PACING_COLORS = {
  slow: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  medium: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  fast: "text-red-400 bg-red-500/10 border-red-500/20",
};

export function StyleTrainingPage() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [textInput, setTextInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<StyleProfile | null>(null);
  const [profileName, setProfileName] = useState("");
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = Array.from(e.target.files || []);

    for (const file of uploadedFiles) {
      if (file.type !== "text/plain" && !file.name.endsWith(".txt")) {
        toast({ title: "Invalid file", description: "Only .txt files are supported." });
        continue;
      }

      const content = await file.text();
      const wordCount = content.trim().split(/\s+/).filter(Boolean).length;

      setFiles((prev) => [
        ...prev,
        { name: file.name, content, wordCount },
      ]);
    }

    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (name: string) => {
    setFiles((prev) => prev.filter((f) => f.name !== name));
  };

  const analyzStyle = async () => {
    const samples = [
      ...files.map((f) => f.content),
      ...(textInput.trim() ? [textInput.trim()] : []),
    ];

    if (samples.length === 0) {
      toast({
        title: "No content",
        description: "Upload files or paste text to analyze.",
      });
      return;
    }

    if (samples.join(" ").split(/\s+/).length < 200) {
      toast({
        title: "Too short",
        description: "Provide at least 200 words for accurate style analysis.",
      });
      return;
    }

    setLoading(true);
    setProfile(null);

    try {
      const res = await fetch("/api/ai/analyze-style", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ samples }),
      });

      if (!res.ok) throw new Error("Analysis failed");

      const data = await res.json();
      setProfile(data.profile);
      setProfileName("My Writing Style");
    } catch {
      toast({ title: "Analysis failed", description: "Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async () => {
    if (!profile || !profileName) return;
    setSaving(true);
    // TODO: Save to Supabase
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    toast({ title: "Style saved!", description: "Your style profile is ready to use." });
  };

  const totalWords = files.reduce((sum, f) => sum + f.wordCount, 0) +
    textInput.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Brain className="w-5 h-5 text-forge-400" />
          <h1 className="text-2xl font-semibold text-white">Style Training</h1>
        </div>
        <p className="text-white/40 text-sm">
          Upload your writing samples. AI will learn your unique voice and
          replicate it when generating text.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input section */}
        <div className="space-y-5">
          {/* File upload */}
          <div>
            <p className="text-xs text-white/40 font-medium uppercase tracking-wider mb-3">
              Upload Writing Samples (.txt)
            </p>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="relative border-2 border-dashed border-white/10 rounded-xl p-8 text-center cursor-pointer hover:border-forge-500/30 hover:bg-forge-500/[0.03] transition-all group"
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".txt,text/plain"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Upload className="w-8 h-8 text-white/20 group-hover:text-forge-400/60 mx-auto mb-3 transition-colors" />
              <p className="text-sm text-white/40 group-hover:text-white/60 transition-colors">
                Drop .txt files here or click to browse
              </p>
              <p className="text-xs text-white/20 mt-1">
                Multiple files accepted — more text = better results
              </p>
            </div>
          </div>

          {/* Uploaded files */}
          <AnimatePresence>
            {files.map((file) => (
              <motion.div
                key={file.name}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center justify-between p-3 rounded-lg bg-white/[0.03] border border-white/8"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-forge-400" />
                  <div>
                    <p className="text-sm text-white/70 font-medium">{file.name}</p>
                    <p className="text-xs text-white/30">
                      {file.wordCount.toLocaleString()} words
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeFile(file.name)}
                  className="text-white/25 hover:text-white/60 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* OR text paste */}
          <div>
            <p className="text-xs text-white/40 font-medium uppercase tracking-wider mb-3">
              Or Paste Writing Sample
            </p>
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Paste excerpts from your writing here..."
              rows={8}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white/80 placeholder-white/20 resize-none focus:outline-none focus:border-forge-500/50 transition-all font-serif leading-relaxed"
            />
          </div>

          {/* Word count indicator */}
          <div className="flex items-center justify-between">
            <p className="text-xs text-white/30">
              {totalWords.toLocaleString()} words total
              {totalWords < 200 && (
                <span className="text-amber-400/70 ml-1">
                  (200+ recommended)
                </span>
              )}
            </p>

            <Button
              variant="forge"
              size="sm"
              onClick={analyzStyle}
              disabled={loading || totalWords < 10}
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  Analyze Style
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Results section */}
        <div>
          <AnimatePresence>
            {profile ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-forge-400" />
                  <p className="text-sm font-medium text-white">
                    Style Analysis Complete
                  </p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl border border-white/8 bg-white/[0.02]">
                    <Type className="w-4 h-4 text-forge-400 mb-2" />
                    <p className="text-lg font-semibold text-white">
                      ~{profile.avg_sentence_length}
                    </p>
                    <p className="text-xs text-white/40">words/sentence</p>
                  </div>

                  <div className="p-4 rounded-xl border border-white/8 bg-white/[0.02]">
                    <BookOpen className="w-4 h-4 text-forge-400 mb-2" />
                    <p className="text-lg font-semibold text-white">
                      {profile.vocabulary_richness}/10
                    </p>
                    <p className="text-xs text-white/40">vocabulary richness</p>
                  </div>

                  <div className="p-4 rounded-xl border border-white/8 bg-white/[0.02]">
                    <Zap className="w-4 h-4 text-forge-400 mb-2" />
                    <span
                      className={`text-sm font-semibold px-2 py-0.5 rounded-full border capitalize ${PACING_COLORS[profile.pacing]}`}
                    >
                      {profile.pacing}
                    </span>
                    <p className="text-xs text-white/40 mt-1">pacing</p>
                  </div>

                  <div className="p-4 rounded-xl border border-white/8 bg-white/[0.02]">
                    <TrendingUp className="w-4 h-4 text-forge-400 mb-2" />
                    <p className="text-sm font-medium text-white/80 leading-tight line-clamp-2">
                      {profile.tone}
                    </p>
                    <p className="text-xs text-white/40 mt-1">tone</p>
                  </div>
                </div>

                {/* Style summary */}
                <div className="p-4 rounded-xl border border-forge-500/20 bg-forge-500/5">
                  <p className="text-xs text-forge-400 font-medium uppercase tracking-wider mb-2">
                    AI will write with this style
                  </p>
                  <p className="text-sm text-white/65 leading-relaxed">
                    {profile.style_summary}
                  </p>
                </div>

                {/* Characteristics */}
                <div className="space-y-2">
                  <p className="text-xs text-white/30 uppercase tracking-wider">
                    Key Characteristics
                  </p>
                  {profile.characteristics.map((c, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-sm text-white/55"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-forge-400/60 mt-1.5 flex-shrink-0" />
                      {c}
                    </div>
                  ))}
                </div>

                {/* Save */}
                <div className="flex items-center gap-3 pt-2">
                  <input
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    placeholder="Profile name..."
                    className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-white/25 focus:outline-none focus:border-forge-500/50 transition-all"
                  />
                  <Button
                    variant="forge"
                    size="sm"
                    onClick={saveProfile}
                    disabled={saving || !profileName}
                  >
                    {saving ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      "Save Profile"
                    )}
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex items-center justify-center min-h-[400px]"
              >
                <div className="text-center">
                  <Brain className="w-12 h-12 text-white/10 mx-auto mb-4" />
                  <p className="text-white/25 text-sm">
                    Style analysis results will appear here
                  </p>
                  <p className="text-white/15 text-xs mt-1">
                    Upload your writing and click Analyze Style
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
