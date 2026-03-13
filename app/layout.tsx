import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "StoryForge AI — Write & Experience Stories",
    template: "%s | StoryForge AI",
  },
  description:
    "The AI-powered platform where writers craft extraordinary stories and readers experience immersive worlds. Create, publish, and explore narratives like never before.",
  keywords: ["AI writing", "story generator", "immersive reading", "creative writing", "AI author"],
  authors: [{ name: "StoryForge AI" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://storyforge.ai",
    title: "StoryForge AI — Write & Experience Stories",
    description: "The AI-powered platform for writers and readers.",
    siteName: "StoryForge AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "StoryForge AI",
    description: "The AI-powered platform for writers and readers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
