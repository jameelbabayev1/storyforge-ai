"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  BookOpen,
  Headphones,
  ShoppingBag,
  Brain,
  Layers,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Writing Assistant",
    description:
      "Continue your story, generate plot ideas, and create compelling characters with Claude AI — the world's most capable writing model.",
    color: "from-forge-500 to-violet-600",
    glow: "forge-500",
  },
  {
    icon: BookOpen,
    title: "Immersive Reader",
    description:
      "Experience stories through cinematic 3D environments, ambient soundscapes, and slow text reveal animations — like reading inside a film.",
    color: "from-blue-500 to-cyan-600",
    glow: "blue-500",
  },
  {
    icon: Headphones,
    title: "Ambient Sound Engine",
    description:
      "Forest rain, deep space silence, horror ambience — each story scene pairs with dynamic audio that adapts to the narrative mood.",
    color: "from-emerald-500 to-teal-600",
    glow: "emerald-500",
  },
  {
    icon: ShoppingBag,
    title: "Story Marketplace",
    description:
      "Publish your stories and earn. Browse and purchase premium works. Full Stripe integration for seamless creator monetization.",
    color: "from-orange-500 to-amber-600",
    glow: "orange-500",
  },
  {
    icon: Brain,
    title: "Style Training",
    description:
      "Upload your writing samples and the AI learns your voice — sentence length, vocabulary, pacing, and tone — to write just like you.",
    color: "from-pink-500 to-rose-600",
    glow: "pink-500",
  },
  {
    icon: Layers,
    title: "Story Engine",
    description:
      "Input genre, theme, protagonist, and setting. Get a full 5-chapter outline, conflict arc, and ending ideas — ready to expand.",
    color: "from-indigo-500 to-purple-600",
    glow: "indigo-500",
  },
];

export function LandingFeatures() {
  return (
    <section className="py-32 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-forge-400 text-sm font-medium uppercase tracking-widest mb-4">
            Everything you need
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Built for the next generation
            <br />
            <span className="text-white/40">of storytelling</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            From first word to immersive experience — StoryForge handles every
            part of the creative journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 cursor-default"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div
                  className={`absolute top-0 left-6 w-24 h-px bg-gradient-to-r ${feature.color}`}
                />
              </div>

              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}
              >
                <feature.icon className="w-5 h-5 text-white" />
              </div>

              <h3 className="text-white font-semibold text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
