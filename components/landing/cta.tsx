"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function LandingCTA() {
  return (
    <section className="py-32 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto text-center relative"
      >
        {/* Background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 rounded-full bg-forge-600/15 blur-[80px]" />
        </div>

        <div className="relative z-10 p-12 rounded-3xl border border-white/8 bg-white/[0.02]">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-forge-500/30 bg-forge-500/10 text-forge-300 text-xs font-medium mb-6">
            <Sparkles className="w-3 h-3" />
            Free to start — no credit card required
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Your story is
            <br />
            <span className="gradient-text">waiting to be written.</span>
          </h2>

          <p className="text-white/40 text-lg mb-10 max-w-xl mx-auto">
            Join thousands of writers crafting extraordinary stories with AI.
            Start your first chapter today.
          </p>

          <Button variant="forge" size="xl" asChild>
            <Link href="/signup">
              Start writing for free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
