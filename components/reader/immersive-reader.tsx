"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImmersiveScene } from "./immersive-scene";
import { SoundEngine } from "./sound-engine";
import { CinematicText } from "./cinematic-text";
import {
  X,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Settings,
  Maximize,
  Minimize,
} from "lucide-react";
import type { ImmersiveScene as ImmersiveSceneType } from "@/types";
import { cn } from "@/lib/utils";

interface ImmersiveReaderProps {
  title: string;
  author: string;
  content: string;
  scene?: ImmersiveSceneType;
  onClose?: () => void;
}

const SCENE_LABELS: Record<ImmersiveSceneType, string> = {
  forest: "Ancient Forest",
  rain: "Rainy Night",
  space: "Deep Space",
  night_city: "Night City",
  horror: "Dark Horror",
  ocean: "Open Ocean",
  desert: "Desert Wind",
  default: "Ambient",
};

export function ImmersiveReader({
  title,
  author,
  content,
  scene = "forest",
  onClose,
}: ImmersiveReaderProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [currentScene, setCurrentScene] = useState<ImmersiveSceneType>(scene);
  const [showControls, setShowControls] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [fontSize, setFontSize] = useState(20);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const controlsTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-hide controls
  const resetControlsTimer = useCallback(() => {
    setShowControls(true);
    if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current);
    controlsTimerRef.current = setTimeout(() => {
      if (!showSettings) setShowControls(false);
    }, 3000);
  }, [showSettings]);

  useEffect(() => {
    resetControlsTimer();
    return () => {
      if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current);
    };
  }, [resetControlsTimer]);

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const scenes: ImmersiveSceneType[] = [
    "forest",
    "rain",
    "space",
    "night_city",
    "horror",
    "ocean",
    "desert",
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black overflow-hidden"
      onMouseMove={resetControlsTimer}
      onClick={resetControlsTimer}
    >
      {/* Three.js 3D background */}
      <ImmersiveScene scene={currentScene} />

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70 pointer-events-none" />

      {/* Sound engine (headless) */}
      <SoundEngine
        scene={currentScene}
        muted={isMuted}
        volume={volume}
      />

      {/* Top bar */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-8 py-6"
          >
            <div>
              <p className="text-white/80 font-serif text-lg font-medium">
                {title}
              </p>
              <p className="text-white/40 text-sm">by {author}</p>
            </div>

            <div className="flex items-center gap-3">
              {/* Sound toggle */}
              <button
                onClick={() => setIsMuted((m) => !m)}
                className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              {/* Settings */}
              <button
                onClick={() => setShowSettings((s) => !s)}
                className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all"
              >
                <Settings className="w-4 h-4" />
              </button>

              {/* Fullscreen */}
              <button
                onClick={toggleFullscreen}
                className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all"
              >
                {isFullscreen ? (
                  <Minimize className="w-4 h-4" />
                ) : (
                  <Maximize className="w-4 h-4" />
                )}
              </button>

              {/* Close */}
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute top-20 right-6 z-20 w-72 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 p-5 space-y-5"
          >
            {/* Scene selector */}
            <div>
              <p className="text-xs text-white/40 font-medium uppercase tracking-wider mb-3">
                Scene
              </p>
              <div className="grid grid-cols-2 gap-2">
                {scenes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setCurrentScene(s)}
                    className={cn(
                      "px-3 py-2 rounded-lg text-xs font-medium transition-all",
                      currentScene === s
                        ? "bg-white/20 text-white border border-white/30"
                        : "bg-white/5 text-white/50 border border-white/10 hover:bg-white/10"
                    )}
                  >
                    {SCENE_LABELS[s]}
                  </button>
                ))}
              </div>
            </div>

            {/* Volume */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-white/40 font-medium uppercase tracking-wider">
                  Volume
                </p>
                <span className="text-xs text-white/50">
                  {Math.round(volume * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full accent-white/60"
              />
            </div>

            {/* Font size */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-white/40 font-medium uppercase tracking-wider">
                  Text Size
                </p>
                <span className="text-xs text-white/50">{fontSize}px</span>
              </div>
              <input
                type="range"
                min={16}
                max={28}
                step={1}
                value={fontSize}
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                className="w-full accent-white/60"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main reading area */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full max-w-2xl px-8 py-24 overflow-y-auto h-full">
          <CinematicText content={content} fontSize={fontSize} />
        </div>
      </div>

      {/* Scene label */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 backdrop-blur-sm border border-white/10"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse" />
            <span className="text-xs text-white/50 font-medium">
              {SCENE_LABELS[currentScene]}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
