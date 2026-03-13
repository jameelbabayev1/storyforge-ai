"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen, Sparkles } from "lucide-react";

export function LandingNav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl"
    >
      <Link href="/" className="flex items-center gap-2.5 group">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-forge-500 to-violet-600 flex items-center justify-center shadow-lg shadow-forge-900/50">
          <BookOpen className="w-4 h-4 text-white" />
        </div>
        <span className="text-white font-semibold text-lg tracking-tight">
          StoryForge <span className="text-forge-400">AI</span>
        </span>
      </Link>

      <nav className="hidden md:flex items-center gap-8">
        {["Features", "Marketplace", "Pricing", "Blog"].map((item) => (
          <Link
            key={item}
            href={`/${item.toLowerCase()}`}
            className="text-sm text-white/60 hover:text-white transition-colors duration-200"
          >
            {item}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/login" className="text-white/70 hover:text-white">
            Sign in
          </Link>
        </Button>
        <Button variant="forge" size="sm" asChild>
          <Link href="/signup">
            <Sparkles className="w-3.5 h-3.5" />
            Start writing
          </Link>
        </Button>
      </div>
    </motion.header>
  );
}
