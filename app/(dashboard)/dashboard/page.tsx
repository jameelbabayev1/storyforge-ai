import { BookOpen, PenLine, Star, TrendingUp, Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const stats = [
  { label: "Stories written", value: "3", icon: BookOpen, change: "+1 this week" },
  { label: "Words written", value: "12.4k", icon: PenLine, change: "+2.1k today" },
  { label: "Reader rating", value: "4.8", icon: Star, change: "12 reviews" },
  { label: "Story views", value: "248", icon: TrendingUp, change: "+18% this month" },
];

const recentStories = [
  {
    id: "1",
    title: "The Glass Kingdom",
    genre: "Fantasy",
    wordCount: 4200,
    status: "draft",
    updatedAt: "2 hours ago",
  },
  {
    id: "2",
    title: "Silent Protocol",
    genre: "Sci-Fi",
    wordCount: 6800,
    status: "published",
    updatedAt: "Yesterday",
  },
  {
    id: "3",
    title: "Midnight Archives",
    genre: "Mystery",
    wordCount: 1400,
    status: "draft",
    updatedAt: "3 days ago",
  },
];

export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Good evening, Writer</h1>
          <p className="text-white/40 text-sm mt-1">
            You have 2 stories in progress. Keep the momentum going.
          </p>
        </div>
        <Button variant="forge" size="sm" asChild>
          <Link href="/studio">
            <Plus className="w-4 h-4" />
            New story
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, change }) => (
          <div
            key={label}
            className="p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <Icon className="w-4 h-4 text-forge-400" />
            </div>
            <p className="text-2xl font-semibold text-white">{value}</p>
            <p className="text-xs text-white/40 mt-1">{label}</p>
            <p className="text-xs text-forge-400/70 mt-0.5">{change}</p>
          </div>
        ))}
      </div>

      {/* Recent stories */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-medium">Recent Stories</h2>
          <Button variant="ghost" size="sm" asChild className="text-white/40 hover:text-white">
            <Link href="/studio">
              View all
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </div>

        <div className="space-y-2">
          {recentStories.map((story) => (
            <div
              key={story.id}
              className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-lg bg-forge-500/15 border border-forge-500/20 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-forge-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium group-hover:text-forge-300 transition-colors">
                    {story.title}
                  </p>
                  <p className="text-white/30 text-xs">
                    {story.genre} · {story.wordCount.toLocaleString()} words
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    story.status === "published"
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                      : "bg-amber-500/15 text-amber-400 border border-amber-500/20"
                  }`}
                >
                  {story.status}
                </span>
                <span className="text-white/25 text-xs">{story.updatedAt}</span>
                <Link
                  href={`/studio?story=${story.id}`}
                  className="text-white/30 hover:text-forge-400 transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: "Generate Story Outline",
            description: "Build a complete 5-chapter outline with AI",
            href: "/studio?tab=generate",
            color: "forge",
          },
          {
            title: "Browse Marketplace",
            description: "Discover stories from talented writers",
            href: "/marketplace",
            color: "violet",
          },
          {
            title: "Train Your Style",
            description: "Upload samples to teach AI your voice",
            href: "/style",
            color: "blue",
          },
        ].map((action) => (
          <Link key={action.title} href={action.href}>
            <div className="p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all cursor-pointer group h-full">
              <h3 className="text-white text-sm font-medium mb-1 group-hover:text-forge-300 transition-colors">
                {action.title}
              </h3>
              <p className="text-white/35 text-xs leading-relaxed">
                {action.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
