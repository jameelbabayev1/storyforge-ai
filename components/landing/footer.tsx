import Link from "next/link";
import { BookOpen } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="border-t border-white/5 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-forge-500 to-violet-600 flex items-center justify-center">
              <BookOpen className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-white/80 font-semibold">
              StoryForge <span className="text-forge-400">AI</span>
            </span>
          </div>

          <div className="grid grid-cols-3 gap-8 text-sm">
            {[
              {
                title: "Product",
                links: ["Features", "Marketplace", "Pricing", "Changelog"],
              },
              {
                title: "Company",
                links: ["About", "Blog", "Careers", "Press"],
              },
              {
                title: "Legal",
                links: ["Privacy", "Terms", "Cookies"],
              },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-white/20 font-medium mb-3 uppercase tracking-widest text-xs">
                  {col.title}
                </p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link
                        href="#"
                        className="text-white/40 hover:text-white/70 transition-colors"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-white/20">
          <p>© 2025 StoryForge AI. All rights reserved.</p>
          <p>Built with Claude AI</p>
        </div>
      </div>
    </footer>
  );
}
