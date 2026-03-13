export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          username: string | null;
          bio: string | null;
          role: "reader" | "writer" | "admin";
          stripe_customer_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["users"]["Row"], "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["users"]["Insert"]>;
      };
      stories: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          content: string;
          cover_image_url: string | null;
          author_id: string;
          genre: string;
          tags: string[];
          status: "draft" | "published" | "archived";
          is_premium: boolean;
          price: number;
          word_count: number;
          read_count: number;
          rating: number;
          rating_count: number;
          immersive_scene: string;
          style_profile_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["stories"]["Row"],
          "created_at" | "updated_at" | "read_count" | "rating" | "rating_count"
        >;
        Update: Partial<Database["public"]["Tables"]["stories"]["Insert"]>;
      };
      chapters: {
        Row: {
          id: string;
          story_id: string;
          title: string;
          content: string;
          order: number;
          word_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["chapters"]["Row"], "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["chapters"]["Insert"]>;
      };
      style_profiles: {
        Row: {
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
        };
        Insert: Omit<Database["public"]["Tables"]["style_profiles"]["Row"], "created_at">;
        Update: Partial<Database["public"]["Tables"]["style_profiles"]["Insert"]>;
      };
      purchases: {
        Row: {
          id: string;
          user_id: string;
          story_id: string;
          amount: number;
          currency: string;
          stripe_payment_intent_id: string;
          status: "pending" | "completed" | "refunded";
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["purchases"]["Row"], "created_at">;
        Update: Partial<Database["public"]["Tables"]["purchases"]["Insert"]>;
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}
