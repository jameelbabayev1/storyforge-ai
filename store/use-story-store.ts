import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Story, StyleProfile } from "@/types";

interface StoryDraft {
  id: string;
  title: string;
  content: string;
  genre: string;
  scene: string;
  updatedAt: number;
}

interface StoryStore {
  // Active draft
  activeDraft: StoryDraft | null;
  setActiveDraft: (draft: Partial<StoryDraft>) => void;
  clearDraft: () => void;

  // Style profiles
  styleProfiles: StyleProfile[];
  activeStyleProfileId: string | null;
  setActiveStyleProfile: (id: string | null) => void;
  addStyleProfile: (profile: StyleProfile) => void;

  // Recent stories
  recentStoryIds: string[];
  addRecentStory: (id: string) => void;

  // Immersive reader state
  immersiveActive: boolean;
  setImmersiveActive: (active: boolean) => void;

  // Sound preferences
  soundEnabled: boolean;
  soundVolume: number;
  setSoundEnabled: (enabled: boolean) => void;
  setSoundVolume: (volume: number) => void;
}

export const useStoryStore = create<StoryStore>()(
  persist(
    (set) => ({
      activeDraft: null,
      setActiveDraft: (draft) =>
        set((state) => ({
          activeDraft: {
            id: state.activeDraft?.id || Date.now().toString(),
            title: "Untitled",
            content: "",
            genre: "fantasy",
            scene: "forest",
            updatedAt: Date.now(),
            ...state.activeDraft,
            ...draft,
          },
        })),
      clearDraft: () => set({ activeDraft: null }),

      styleProfiles: [],
      activeStyleProfileId: null,
      setActiveStyleProfile: (id) => set({ activeStyleProfileId: id }),
      addStyleProfile: (profile) =>
        set((state) => ({
          styleProfiles: [
            ...state.styleProfiles.filter((p) => p.id !== profile.id),
            profile,
          ],
        })),

      recentStoryIds: [],
      addRecentStory: (id) =>
        set((state) => ({
          recentStoryIds: [id, ...state.recentStoryIds.filter((s) => s !== id)].slice(0, 10),
        })),

      immersiveActive: false,
      setImmersiveActive: (active) => set({ immersiveActive: active }),

      soundEnabled: true,
      soundVolume: 0.4,
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      setSoundVolume: (volume) => set({ soundVolume: volume }),
    }),
    {
      name: "storyforge-store",
      partialize: (state) => ({
        activeStyleProfileId: state.activeStyleProfileId,
        styleProfiles: state.styleProfiles,
        recentStoryIds: state.recentStoryIds,
        soundEnabled: state.soundEnabled,
        soundVolume: state.soundVolume,
      }),
    }
  )
);
