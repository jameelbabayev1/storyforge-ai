"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, BookOpen, Eye, ShoppingCart, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, estimateReadingTime } from "@/lib/utils";
import type { StoryGenre, ImmersiveScene } from "@/types";

interface StoryCardProps {
  story: {
    id: string;
    title: string;
    author: string;
    genre: StoryGenre;
    price: number;
    rating: number;
    ratingCount: number;
    wordCount: number;
    description: string;
    immersive_scene: ImmersiveScene;
    is_premium: boolean;
    coverColor: string;
  };
}

const GENRE_LABELS: Record<string, string> = {
  fantasy: "Fantasy",
  science_fiction: "Sci-Fi",
  mystery: "Mystery",
  romance: "Romance",
  thriller: "Thriller",
  horror: "Horror",
  literary_fiction: "Literary",
  adventure: "Adventure",
  historical: "Historical",
  dystopian: "Dystopian",
};

export function StoryCard({ story }: StoryCardProps) {
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handlePurchase = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storyId: story.id }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error("Checkout failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group rounded-2xl overflow-hidden border border-white/8 bg-[#0d0d14] hover:border-white/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/50 flex flex-col">
      {/* Cover */}
      <div className={`h-44 bg-gradient-to-br ${story.coverColor} relative flex-shrink-0`}>
        {/* Background icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <BookOpen className="w-14 h-14 text-white/8" />
        </div>

        {/* Genre badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-xs font-medium text-white/80 border border-white/10">
            {GENRE_LABELS[story.genre] || story.genre}
          </span>
        </div>

        {/* Lock for premium */}
        {story.is_premium && (
          <div className="absolute top-3 right-3">
            <div className="w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/10">
              <Lock className="w-3 h-3 text-white/60" />
            </div>
          </div>
        )}

        {/* Immersive scene indicator */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/30 backdrop-blur-sm">
          <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span className="text-xs text-white/40">
            {story.immersive_scene.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex-1">
          <h3 className="text-white font-semibold text-base mb-0.5 group-hover:text-forge-200 transition-colors line-clamp-1">
            {story.title}
          </h3>
          <p className="text-white/40 text-xs mb-3">by {story.author}</p>

          <p className="text-white/50 text-xs leading-relaxed line-clamp-2 mb-4">
            {story.description}
          </p>

          <div className="flex items-center gap-3 text-xs text-white/35 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-white/60 font-medium">{story.rating}</span>
              <span>({story.ratingCount})</span>
            </div>
            <span>·</span>
            <span>{estimateReadingTime(story.wordCount)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-white/40 hover:text-white/70 text-xs px-3"
            onClick={() => setShowPreview(true)}
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </Button>

          <Button
            variant={story.is_premium ? "forge" : "outline"}
            size="sm"
            className={`flex-1 text-xs ${!story.is_premium ? "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10" : ""}`}
            onClick={story.is_premium ? handlePurchase : undefined}
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : story.is_premium ? (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                {formatPrice(story.price)}
              </>
            ) : (
              "Read free"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
