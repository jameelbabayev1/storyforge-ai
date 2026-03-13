export interface User {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  username: string | null;
  bio: string | null;
  role: "reader" | "writer" | "admin";
  created_at: string;
  stripe_customer_id: string | null;
}

export interface Story {
  id: string;
  title: string;
  description: string | null;
  content: string;
  cover_image_url: string | null;
  author_id: string;
  author?: User;
  genre: StoryGenre;
  tags: string[];
  status: "draft" | "published" | "archived";
  is_premium: boolean;
  price: number;
  word_count: number;
  read_count: number;
  rating: number;
  rating_count: number;
  immersive_scene: ImmersiveScene;
  style_profile_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Chapter {
  id: string;
  story_id: string;
  title: string;
  content: string;
  order: number;
  word_count: number;
  created_at: string;
  updated_at: string;
}

export interface StyleProfile {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  avg_sentence_length: number;
  tone: string;
  vocabulary_richness: number;
  pacing: "slow" | "medium" | "fast";
  embedding: number[] | null;
  sample_texts: string[];
  created_at: string;
}

export interface Purchase {
  id: string;
  user_id: string;
  story_id: string;
  amount: number;
  currency: string;
  stripe_payment_intent_id: string;
  status: "pending" | "completed" | "refunded";
  created_at: string;
}

export type StoryGenre =
  | "fantasy"
  | "science_fiction"
  | "mystery"
  | "romance"
  | "thriller"
  | "horror"
  | "literary_fiction"
  | "adventure"
  | "historical"
  | "dystopian";

export type ImmersiveScene =
  | "forest"
  | "rain"
  | "space"
  | "night_city"
  | "horror"
  | "ocean"
  | "desert"
  | "default";

export interface StoryOutline {
  title: string;
  premise: string;
  chapters: {
    number: number;
    title: string;
    summary: string;
    key_events: string[];
  }[];
  main_conflict: string;
  ending_ideas: string[];
  themes: string[];
}

export interface AIGenerateRequest {
  genre: StoryGenre;
  theme: string;
  protagonist: string;
  setting: string;
  tone?: string;
  style_profile_id?: string;
}

export interface AIContinueRequest {
  content: string;
  style_profile_id?: string;
  genre?: StoryGenre;
}

export interface AICharacterRequest {
  story_context: string;
  genre?: StoryGenre;
}

export interface SoundPack {
  id: ImmersiveScene;
  name: string;
  description: string;
  tracks: SoundTrack[];
  price: number;
  is_free: boolean;
}

export interface SoundTrack {
  id: string;
  name: string;
  url: string;
  loop: boolean;
  volume: number;
}

export interface MarketplaceFilters {
  genre?: StoryGenre;
  sort_by: "newest" | "popular" | "rating" | "price_low" | "price_high";
  is_free?: boolean;
  search?: string;
}
