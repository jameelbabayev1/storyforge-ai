"use client";

import { motion } from "framer-motion";
import { Star, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const previewStories = [
  {
    title: "The Last Cartographer",
    author: "Elena Marsh",
    genre: "Fantasy",
    price: "$4.99",
    rating: 4.9,
    reviews: 128,
    scene: "forest",
    color: "from-emerald-900/60 to-green-900/40",
    accentColor: "emerald",
  },
  {
    title: "Void Protocol",
    author: "James Okafor",
    genre: "Sci-Fi",
    price: "$3.99",
    rating: 4.8,
    reviews: 94,
    scene: "space",
    color: "from-blue-900/60 to-indigo-900/40",
    accentColor: "blue",
  },
  {
    title: "Crimson Hours",
    author: "Sophia Chen",
    genre: "Thriller",
    price: "$5.99",
    rating: 4.7,
    reviews: 211,
    scene: "night_city",
    color: "from-rose-900/60 to-red-900/40",
    accentColor: "rose",
  },
];

export function LandingMarketplace() {
  return (
    <section className="py-32 px-4 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-forge-400 text-sm font-medium uppercase tracking-widest mb-3">
              Marketplace
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Discover stories.
              <br />
              <span className="text-white/40">Support writers.</span>
            </h2>
          </div>
          <Button variant="glass" size="sm" asChild className="hidden md:flex">
            <Link href="/marketplace">
              Browse all
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {previewStories.map((story, i) => (
            <motion.div
              key={story.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden border border-white/8 cursor-pointer hover:border-white/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40"
            >
              {/* Cover gradient */}
              <div className={`h-48 bg-gradient-to-br ${story.color} relative`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-white/20" />
                </div>
                {/* Scene label */}
                <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-black/40 backdrop-blur-sm text-xs text-white/60">
                  {story.scene.replace("_", " ")}
                </div>
                {/* Genre badge */}
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs text-white/80 font-medium border border-white/10">
                  {story.genre}
                </div>
              </div>

              {/* Info */}
              <div className="p-5 bg-[#111118]">
                <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-forge-300 transition-colors">
                  {story.title}
                </h3>
                <p className="text-white/40 text-sm mb-3">by {story.author}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-white/70 text-sm font-medium">
                      {story.rating}
                    </span>
                    <span className="text-white/30 text-xs">
                      ({story.reviews})
                    </span>
                  </div>
                  <span className="text-white font-semibold">{story.price}</span>
                </div>

                <button className="mt-4 w-full py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-forge-500/20 hover:border-forge-500/30 hover:text-forge-300 transition-all duration-200">
                  Preview story
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
