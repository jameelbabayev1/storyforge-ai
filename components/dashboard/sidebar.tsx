"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  BookOpen,
  LayoutDashboard,
  PenLine,
  ShoppingBag,
  Library,
  Brain,
  Settings,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/studio", icon: PenLine, label: "Writer Studio" },
  { href: "/marketplace", icon: ShoppingBag, label: "Marketplace" },
  { href: "/reader", icon: Library, label: "My Library" },
  { href: "/style", icon: Brain, label: "Style Training" },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 flex flex-col border-r border-white/5 bg-[#0d0d14]">
      {/* Logo */}
      <div className="flex items-center gap-2.5 p-5 border-b border-white/5">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-forge-500 to-violet-600 flex items-center justify-center">
          <BookOpen className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-white font-semibold text-sm">
          StoryForge <span className="text-forge-400">AI</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname.startsWith(href) && href !== "/dashboard"
            ? pathname.startsWith(href)
            : pathname === href;

          return (
            <Link key={href} href={href}>
              <motion.div
                whileHover={{ x: 2 }}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors duration-150 group",
                  active
                    ? "bg-forge-500/15 text-forge-300 border border-forge-500/20"
                    : "text-white/40 hover:text-white/70 hover:bg-white/5"
                )}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
                {active && (
                  <ChevronRight className="w-3 h-3 ml-auto text-forge-400" />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Settings & user */}
      <div className="p-3 border-t border-white/5">
        <Link href="/settings">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/40 hover:text-white/70 hover:bg-white/5 transition-colors">
            <Settings className="w-4 h-4" />
            Settings
          </div>
        </Link>
        <div className="mt-2 flex items-center gap-3 px-3 py-2.5">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-forge-500 to-violet-600 flex items-center justify-center text-xs text-white font-semibold flex-shrink-0">
            U
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-white/60 font-medium truncate">
              Writer
            </p>
            <p className="text-xs text-white/25 truncate">Free plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
