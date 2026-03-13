"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, BookOpen, Headphones } from "lucide-react";

const floatingWords = [
  { text: "Fantasy", x: "8%", y: "25%", delay: 0 },
  { text: "Thriller", x: "85%", y: "20%", delay: 0.3 },
  { text: "Romance", x: "12%", y: "70%", delay: 0.6 },
  { text: "Sci-Fi", x: "80%", y: "65%", delay: 0.9 },
  { text: "Mystery", x: "50%", y: "88%", delay: 1.2 },
];

export function LandingHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-forge-600/10 blur-[120px] animate-slow-pulse" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/8 blur-[100px]" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-600/8 blur-[100px]" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating genre labels */}
      {floatingWords.map((word, i) => (
        <motion.div
          key={word.text}
          className="absolute hidden lg:block px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs text-white/40 font-medium"
          style={{ left: word.x, top: word.y }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: word.delay + 1.2, duration: 0.6 }}
        >
          {word.text}
        </motion.div>
      ))}

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-forge-500/30 bg-forge-500/10 text-forge-300 text-sm font-medium mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Powered by Claude AI
          <span className="w-1 h-1 rounded-full bg-forge-400" />
          Now in Beta
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6"
        >
          <span className="text-white">Write worlds.</span>
          <br />
          <span className="gradient-text">Experience them.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          The AI-powered platform where writers craft extraordinary stories
          and readers experience immersive, cinematic worlds with ambient sound
          and 3D environments.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button variant="forge" size="xl" asChild>
            <Link href="/signup">
              Start writing for free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button variant="glass" size="xl" asChild>
            <Link href="/marketplace">
              <Play className="w-4 h-4 fill-white" />
              Watch demo
            </Link>
          </Button>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/30"
        >
          {[
            { icon: Sparkles, label: "AI Writing Assistant" },
            { icon: BookOpen, label: "Immersive Reader" },
            { icon: Headphones, label: "Ambient Soundscapes" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="w-4 h-4 text-forge-400" />
              {label}
            </div>
          ))}
        </motion.div>

        {/* Hero preview card */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50"
        >
          <div className="bg-[#111118] p-1">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-md bg-white/5 text-xs text-white/30 font-mono">
                  storyforge.ai/studio
                </div>
              </div>
            </div>

            {/* Mock editor UI */}
            <div className="grid grid-cols-5 divide-x divide-white/5 h-64">
              {/* Sidebar */}
              <div className="col-span-1 p-4 space-y-2">
                <div className="h-2 w-16 bg-white/10 rounded" />
                <div className="h-2 w-12 bg-white/5 rounded mt-3" />
                <div className="h-2 w-14 bg-white/5 rounded" />
                <div className="h-2 w-10 bg-forge-500/30 rounded" />
                <div className="h-2 w-12 bg-white/5 rounded" />
              </div>

              {/* Editor */}
              <div className="col-span-3 p-6 space-y-3">
                <div className="h-4 w-2/3 bg-white/15 rounded" />
                <div className="h-2 w-full bg-white/8 rounded" />
                <div className="h-2 w-5/6 bg-white/8 rounded" />
                <div className="h-2 w-full bg-white/8 rounded" />
                <div className="h-2 w-4/5 bg-white/8 rounded" />
                <div className="mt-4 h-2 w-full bg-white/5 rounded" />
                <div className="h-2 w-3/4 bg-white/5 rounded" />
                {/* AI generated indicator */}
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-forge-400 animate-pulse" />
                  <div className="h-2 w-32 bg-forge-500/20 rounded" />
                </div>
              </div>

              {/* AI panel */}
              <div className="col-span-1 p-4 bg-forge-950/30 space-y-2">
                <div className="h-2 w-12 bg-forge-400/40 rounded" />
                <div className="mt-3 space-y-1.5">
                  {["Continue story", "Plot idea", "Character"].map((t) => (
                    <div
                      key={t}
                      className="h-7 rounded-md bg-forge-500/20 border border-forge-500/20 flex items-center px-2"
                    >
                      <div className="h-1.5 w-16 bg-forge-400/40 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
