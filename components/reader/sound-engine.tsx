"use client";

import { useEffect, useRef } from "react";
import { Howl } from "howler";
import type { ImmersiveScene } from "@/types";

interface SoundEngineProps {
  scene: ImmersiveScene;
  muted: boolean;
  volume: number;
}

// Map scenes to CDN audio URLs (freely available ambient sounds)
const SCENE_SOUNDS: Partial<Record<ImmersiveScene, string[]>> = {
  forest: [
    "https://assets.mixkit.co/active_storage/sfx/212/212-preview.mp3",
  ],
  rain: [
    "https://assets.mixkit.co/active_storage/sfx/2515/2515-preview.mp3",
  ],
  ocean: [
    "https://assets.mixkit.co/active_storage/sfx/218/218-preview.mp3",
  ],
};

// Fallback: synthesized ambient using Web Audio API
function createAmbientOscillator(
  scene: ImmersiveScene,
  volume: number
): { stop: () => void } | null {
  if (typeof window === "undefined" || !window.AudioContext) return null;

  try {
    const ctx = new AudioContext();
    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(volume * 0.15, ctx.currentTime);
    gainNode.connect(ctx.destination);

    const oscillators: OscillatorNode[] = [];

    const sceneFrequencies: Record<string, number[]> = {
      forest: [60, 90, 120],
      rain: [200, 400, 600],
      space: [40, 55, 70],
      night_city: [80, 160, 220],
      horror: [30, 45, 67],
      ocean: [80, 100, 140],
      desert: [55, 80, 110],
      default: [60, 80, 100],
    };

    const freqs = sceneFrequencies[scene] || sceneFrequencies.default;

    freqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = scene === "horror" ? "sawtooth" : "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(0.02, ctx.currentTime);

      osc.connect(oscGain);
      oscGain.connect(gainNode);
      osc.start();
      oscillators.push(osc);
    });

    return {
      stop: () => {
        oscillators.forEach((o) => {
          try {
            o.stop();
          } catch {
            // already stopped
          }
        });
        ctx.close();
      },
    };
  } catch {
    return null;
  }
}

export function SoundEngine({ scene, muted, volume }: SoundEngineProps) {
  const howlRef = useRef<Howl | null>(null);
  const synthRef = useRef<{ stop: () => void } | null>(null);
  const currentSceneRef = useRef<ImmersiveScene | null>(null);

  useEffect(() => {
    // Clean up previous sound
    howlRef.current?.stop();
    howlRef.current?.unload();
    synthRef.current?.stop();
    howlRef.current = null;
    synthRef.current = null;

    if (muted) return;

    const urls = SCENE_SOUNDS[scene];

    if (urls && urls.length > 0) {
      const howl = new Howl({
        src: urls,
        loop: true,
        volume: volume,
        autoplay: true,
        html5: true,
        onloaderror: () => {
          // Fallback to synthesized ambient
          synthRef.current = createAmbientOscillator(scene, volume);
        },
      });
      howlRef.current = howl;
    } else {
      // Use synthesized ambient for scenes without audio files
      synthRef.current = createAmbientOscillator(scene, volume);
    }

    currentSceneRef.current = scene;

    return () => {
      howlRef.current?.stop();
      howlRef.current?.unload();
      synthRef.current?.stop();
    };
  }, [scene, muted]);

  // Update volume without restarting
  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.volume(muted ? 0 : volume);
    }
  }, [volume, muted]);

  return null;
}
