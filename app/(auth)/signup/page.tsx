"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen, Loader2, Sparkles } from "lucide-react";

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<"writer" | "reader">("writer");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Supabase auth signup
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-forge-500 to-violet-600 flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-semibold text-lg">
            StoryForge <span className="text-forge-400">AI</span>
          </span>
        </div>

        <div className="p-8 rounded-2xl border border-white/8 bg-white/[0.02]">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-forge-400" />
            <h1 className="text-xl font-semibold text-white">
              Start for free
            </h1>
          </div>
          <p className="text-white/40 text-sm mb-6">No credit card required</p>

          {/* Role toggle */}
          <div className="flex gap-2 mb-6">
            {(["writer", "reader"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-all capitalize ${
                  role === r
                    ? "bg-forge-500/20 border-forge-500/30 text-forge-300"
                    : "bg-white/5 border-white/10 text-white/40 hover:text-white/60"
                }`}
              >
                I am a {r}
              </button>
            ))}
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            {[
              { key: "name", label: "Full name", type: "text", placeholder: "Your name" },
              { key: "email", label: "Email", type: "email", placeholder: "you@example.com" },
              { key: "password", label: "Password", type: "password", placeholder: "••••••••" },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key}>
                <label className="text-xs text-white/40 font-medium block mb-1.5">
                  {label}
                </label>
                <input
                  type={type}
                  value={form[key as keyof typeof form]}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, [key]: e.target.value }))
                  }
                  required
                  placeholder={placeholder}
                  className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:border-forge-500/50 transition-all"
                />
              </div>
            ))}

            <Button
              variant="forge"
              size="sm"
              type="submit"
              disabled={loading}
              className="w-full"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Create account"
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-white/30 mt-5">
            Already have an account?{" "}
            <Link href="/login" className="text-forge-400 hover:text-forge-300">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
