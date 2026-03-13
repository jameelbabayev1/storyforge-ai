"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { StoryCard } from "./story-card";
import { Search, SlidersHorizontal, Filter } from "lucide-react";
import type { StoryGenre, MarketplaceFilters } from "@/types";

// Mock data — replace with Supabase query
const MOCK_STORIES = [
  {
    id: "1",
    title: "The Last Cartographer",
    author: "Elena Marsh",
    genre: "fantasy" as StoryGenre,
    price: 499,
    rating: 4.9,
    ratingCount: 128,
    wordCount: 12400,
    description:
      "In a world where maps hold magic, the last cartographer holds the power to rewrite reality itself.",
    immersive_scene: "forest" as const,
    status: "published" as const,
    is_premium: true,
    coverColor: "from-emerald-900 to-green-950",
  },
  {
    id: "2",
    title: "Void Protocol",
    author: "James Okafor",
    genre: "science_fiction" as StoryGenre,
    price: 399,
    rating: 4.8,
    ratingCount: 94,
    wordCount: 18200,
    description:
      "A lone engineer discovers a signal from outside the observable universe. The response is not friendly.",
    immersive_scene: "space" as const,
    status: "published" as const,
    is_premium: true,
    coverColor: "from-blue-900 to-indigo-950",
  },
  {
    id: "3",
    title: "Crimson Hours",
    author: "Sophia Chen",
    genre: "thriller" as StoryGenre,
    price: 599,
    rating: 4.7,
    ratingCount: 211,
    wordCount: 22000,
    description:
      "A forensic analyst receives crime scene photos — from murders that haven't happened yet.",
    immersive_scene: "night_city" as const,
    status: "published" as const,
    is_premium: true,
    coverColor: "from-rose-900 to-red-950",
  },
  {
    id: "4",
    title: "The Weight of Fog",
    author: "Marcus Adeyemi",
    genre: "literary_fiction" as StoryGenre,
    price: 0,
    rating: 4.6,
    ratingCount: 67,
    wordCount: 8900,
    description:
      "A meditation on memory and loss set against the backdrop of a dying fishing village.",
    immersive_scene: "rain" as const,
    status: "published" as const,
    is_premium: false,
    coverColor: "from-slate-800 to-slate-950",
  },
  {
    id: "5",
    title: "Whispering Bone",
    author: "Yuki Tanaka",
    genre: "horror" as StoryGenre,
    price: 299,
    rating: 4.9,
    ratingCount: 183,
    wordCount: 14700,
    description:
      "The house at the end of the lane has been empty for thirty years. Tonight, the lights are on.",
    immersive_scene: "horror" as const,
    status: "published" as const,
    is_premium: true,
    coverColor: "from-red-950 to-zinc-950",
  },
  {
    id: "6",
    title: "Coral and Ruin",
    author: "Amara Diallo",
    genre: "adventure" as StoryGenre,
    price: 0,
    rating: 4.5,
    ratingCount: 42,
    wordCount: 6200,
    description:
      "A marine archaeologist dives the ruins of a sunken city and finds it is not entirely empty.",
    immersive_scene: "ocean" as const,
    status: "published" as const,
    is_premium: false,
    coverColor: "from-cyan-900 to-blue-950",
  },
];

const GENRES: { value: string; label: string }[] = [
  { value: "all", label: "All Genres" },
  { value: "fantasy", label: "Fantasy" },
  { value: "science_fiction", label: "Sci-Fi" },
  { value: "mystery", label: "Mystery" },
  { value: "romance", label: "Romance" },
  { value: "thriller", label: "Thriller" },
  { value: "horror", label: "Horror" },
  { value: "literary_fiction", label: "Literary" },
  { value: "adventure", label: "Adventure" },
];

export function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [sortBy, setSortBy] = useState<MarketplaceFilters["sort_by"]>("popular");
  const [showFreeOnly, setShowFreeOnly] = useState(false);

  const filtered = MOCK_STORIES.filter((story) => {
    const matchesSearch =
      !search ||
      story.title.toLowerCase().includes(search.toLowerCase()) ||
      story.author.toLowerCase().includes(search.toLowerCase());
    const matchesGenre =
      selectedGenre === "all" || story.genre === selectedGenre;
    const matchesFree = !showFreeOnly || story.price === 0;
    return matchesSearch && matchesGenre && matchesFree;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-white">Marketplace</h1>
        <p className="text-white/40 text-sm mt-1">
          {filtered.length} stories available
        </p>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stories or authors..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-white/25 focus:outline-none focus:border-forge-500/50 transition-all"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as MarketplaceFilters["sort_by"])
            }
            className="px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white/70 focus:outline-none focus:border-forge-500/50 transition-all"
          >
            <option value="popular" className="bg-[#111118]">Most Popular</option>
            <option value="newest" className="bg-[#111118]">Newest</option>
            <option value="rating" className="bg-[#111118]">Top Rated</option>
            <option value="price_low" className="bg-[#111118]">Price: Low</option>
          </select>

          <button
            onClick={() => setShowFreeOnly((f) => !f)}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium border transition-all ${
              showFreeOnly
                ? "bg-forge-500/20 border-forge-500/30 text-forge-300"
                : "bg-white/5 border-white/10 text-white/50 hover:text-white/70"
            }`}
          >
            Free only
          </button>
        </div>
      </div>

      {/* Genre filter pills */}
      <div className="flex flex-wrap gap-2">
        {GENRES.map((g) => (
          <button
            key={g.value}
            onClick={() => setSelectedGenre(g.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              selectedGenre === g.value
                ? "bg-forge-500/20 border-forge-500/30 text-forge-300"
                : "bg-white/[0.03] border-white/8 text-white/40 hover:text-white/60 hover:bg-white/[0.06]"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Story grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((story, i) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
          >
            <StoryCard story={story} />
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-white/25">
          <p className="text-lg">No stories found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
