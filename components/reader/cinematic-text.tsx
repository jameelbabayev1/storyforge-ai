"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CinematicTextProps {
  content: string;
  fontSize?: number;
}

function parseContentToParagraphs(html: string): string[] {
  // Strip HTML tags and split into paragraphs
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text
    .split(/(?<=[.!?])\s+/)
    .filter((s) => s.length > 10)
    .reduce<string[]>((acc, sentence, i) => {
      const paraIndex = Math.floor(i / 3);
      if (!acc[paraIndex]) acc[paraIndex] = "";
      acc[paraIndex] += (acc[paraIndex] ? " " : "") + sentence;
      return acc;
    }, []);
}

interface AnimatedParagraphProps {
  text: string;
  fontSize: number;
  onVisible: () => void;
}

function AnimatedParagraph({ text, fontSize, onVisible }: AnimatedParagraphProps) {
  const ref = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onVisible();
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [onVisible]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mb-8"
    >
      <p
        className="text-white/80 font-serif leading-[1.9] tracking-wide"
        style={{ fontSize: `${fontSize}px` }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: i * 0.025,
              duration: 0.4,
            }}
          >
            {word}{" "}
          </motion.span>
        ))}
      </p>
    </motion.div>
  );
}

export function CinematicText({
  content,
  fontSize = 20,
}: CinematicTextProps) {
  const paragraphs = parseContentToParagraphs(content);
  const [readingProgress, setReadingProgress] = useState(0);

  return (
    <div className="relative">
      {/* Reading progress */}
      <div className="fixed top-0 left-0 right-0 h-0.5 bg-white/5 z-20">
        <motion.div
          className="h-full bg-gradient-to-r from-white/30 to-white/60"
          style={{ width: `${readingProgress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Chapter title */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="text-center mb-16 mt-4"
      >
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent mx-auto mb-8" />
      </motion.div>

      {/* Paragraphs with cinematic word-by-word reveal */}
      <div className="space-y-2">
        {paragraphs.map((para, i) => (
          <AnimatedParagraph
            key={i}
            text={para}
            fontSize={fontSize}
            onVisible={() => {
              const progress = ((i + 1) / paragraphs.length) * 100;
              setReadingProgress(Math.max(readingProgress, progress));
            }}
          />
        ))}
      </div>

      {/* End of content */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="text-center mt-20 mb-10"
      >
        <div className="w-px h-16 bg-gradient-to-b from-white/20 via-white/10 to-transparent mx-auto mb-6" />
        <p className="text-white/20 text-sm font-serif italic">
          — End of chapter —
        </p>
      </motion.div>
    </div>
  );
}
