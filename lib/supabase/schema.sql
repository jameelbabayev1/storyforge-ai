-- StoryForge AI — Supabase Database Schema
-- Run this in your Supabase SQL editor

-- Enable pgvector for embeddings (style matching ML)
create extension if not exists vector;

-- Users table (extends Supabase auth.users)
create table if not exists public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  username text unique,
  bio text,
  role text not null default 'reader' check (role in ('reader', 'writer', 'admin')),
  stripe_customer_id text unique,
  ai_interactions integer default 0,  -- ML: track usage for adaptation
  preferred_genres text[] default '{}',
  reading_speed integer default 200,  -- words/min, updated by ML
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Stories table
create table if not exists public.stories (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  content text not null default '',
  cover_image_url text,
  author_id uuid references public.users(id) on delete cascade not null,
  genre text not null check (genre in (
    'fantasy', 'science_fiction', 'mystery', 'romance', 'thriller',
    'horror', 'literary_fiction', 'adventure', 'historical', 'dystopian'
  )),
  tags text[] default '{}',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  is_premium boolean default false,
  price integer default 0,  -- in cents
  word_count integer default 0,
  read_count integer default 0,
  rating numeric(3,2) default 0,
  rating_count integer default 0,
  immersive_scene text default 'default',
  style_profile_id uuid,
  -- ML: story embedding for recommendations
  content_embedding vector(1536),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Chapters table
create table if not exists public.chapters (
  id uuid default gen_random_uuid() primary key,
  story_id uuid references public.stories(id) on delete cascade not null,
  title text not null,
  content text not null default '',
  "order" integer not null,
  word_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(story_id, "order")
);

-- Style profiles table (with vector embedding for ML matching)
create table if not exists public.style_profiles (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  name text not null,
  description text,
  avg_sentence_length numeric(5,2) default 15,
  tone text not null default 'neutral',
  vocabulary_richness numeric(3,1) default 5.0,
  pacing text not null default 'medium' check (pacing in ('slow', 'medium', 'fast')),
  style_summary text,
  characteristics text[] default '{}',
  -- ML: embedding vector for cosine similarity matching
  embedding vector(1536),
  sample_texts text[] default '{}',
  -- ML: quality score based on user feedback
  quality_score numeric(3,2) default 0.5,
  use_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Purchases table
create table if not exists public.purchases (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  story_id uuid references public.stories(id) on delete cascade not null,
  amount integer not null,
  currency text not null default 'usd',
  stripe_payment_intent_id text unique not null,
  status text not null default 'pending' check (status in ('pending', 'completed', 'refunded')),
  created_at timestamptz default now(),
  unique(user_id, story_id)
);

-- Story ratings
create table if not exists public.story_ratings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  story_id uuid references public.stories(id) on delete cascade not null,
  rating integer not null check (rating between 1 and 5),
  review text,
  created_at timestamptz default now(),
  unique(user_id, story_id)
);

-- ML: AI interaction logs for writer adaptation
create table if not exists public.ai_interactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  story_id uuid references public.stories(id) on delete set null,
  action_type text not null check (action_type in (
    'continue_story', 'generate_outline', 'create_character', 'plot_idea',
    'style_analyze', 'style_generate'
  )),
  prompt_tokens integer,
  completion_tokens integer,
  style_profile_id uuid references public.style_profiles(id) on delete set null,
  -- ML: user rating of AI output (for RLHF-style improvement)
  user_rating integer check (user_rating between 1 and 5),
  was_inserted boolean default false,  -- did user insert AI text into story?
  created_at timestamptz default now()
);

-- ML: User reading behavior for personalization
create table if not exists public.reading_sessions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  story_id uuid references public.stories(id) on delete cascade not null,
  scene_used text,
  duration_seconds integer,
  words_read integer,
  completion_percentage numeric(5,2),
  -- ML: engagement signals
  paused_count integer default 0,
  replayed_sections integer default 0,
  created_at timestamptz default now()
);

-- Sound pack purchases
create table if not exists public.sound_pack_purchases (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  pack_id text not null,
  amount integer not null,
  stripe_payment_intent_id text unique not null,
  created_at timestamptz default now(),
  unique(user_id, pack_id)
);

-- Story bookmarks
create table if not exists public.bookmarks (
  user_id uuid references public.users(id) on delete cascade,
  story_id uuid references public.stories(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, story_id)
);

-- Indexes for performance
create index if not exists stories_author_idx on public.stories(author_id);
create index if not exists stories_genre_idx on public.stories(genre);
create index if not exists stories_status_idx on public.stories(status);
create index if not exists chapters_story_idx on public.chapters(story_id);
create index if not exists purchases_user_idx on public.purchases(user_id);
create index if not exists ai_interactions_user_idx on public.ai_interactions(user_id);
create index if not exists reading_sessions_user_idx on public.reading_sessions(user_id);

-- ML: Vector similarity index for style matching (HNSW for fast ANN search)
create index if not exists style_profiles_embedding_idx
  on public.style_profiles using hnsw (embedding vector_cosine_ops);

create index if not exists stories_embedding_idx
  on public.stories using hnsw (content_embedding vector_cosine_ops);

-- Row Level Security
alter table public.users enable row level security;
alter table public.stories enable row level security;
alter table public.chapters enable row level security;
alter table public.style_profiles enable row level security;
alter table public.purchases enable row level security;
alter table public.ai_interactions enable row level security;
alter table public.reading_sessions enable row level security;
alter table public.bookmarks enable row level security;

-- RLS Policies
create policy "Users can read own profile" on public.users
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.users
  for update using (auth.uid() = id);

create policy "Published stories are public" on public.stories
  for select using (status = 'published' or author_id = auth.uid());

create policy "Authors manage own stories" on public.stories
  for all using (author_id = auth.uid());

create policy "Authors manage own chapters" on public.chapters
  for all using (
    story_id in (select id from public.stories where author_id = auth.uid())
  );

create policy "Users manage own style profiles" on public.style_profiles
  for all using (user_id = auth.uid());

create policy "Users see own purchases" on public.purchases
  for select using (user_id = auth.uid());

create policy "Users log own AI interactions" on public.ai_interactions
  for all using (user_id = auth.uid());

create policy "Users manage own reading sessions" on public.reading_sessions
  for all using (user_id = auth.uid());

create policy "Users manage own bookmarks" on public.bookmarks
  for all using (user_id = auth.uid());

-- ML function: find similar style profiles using cosine similarity
create or replace function match_style_profiles(
  query_embedding vector(1536),
  user_id_filter uuid,
  match_count int default 5
)
returns table (
  id uuid,
  name text,
  style_summary text,
  similarity float
)
language sql stable as $$
  select
    sp.id,
    sp.name,
    sp.style_summary,
    1 - (sp.embedding <=> query_embedding) as similarity
  from public.style_profiles sp
  where sp.user_id = user_id_filter
    and sp.embedding is not null
  order by sp.embedding <=> query_embedding
  limit match_count;
$$;

-- ML function: recommend stories based on content similarity
create or replace function recommend_stories(
  user_id_input uuid,
  match_count int default 10
)
returns table (
  story_id uuid,
  title text,
  similarity float
)
language sql stable as $$
  with user_preferences as (
    -- Build preference vector from user's reading history
    select avg(s.content_embedding) as pref_embedding
    from public.reading_sessions rs
    join public.stories s on s.id = rs.story_id
    where rs.user_id = user_id_input
      and rs.completion_percentage > 50
      and s.content_embedding is not null
  )
  select
    s.id as story_id,
    s.title,
    1 - (s.content_embedding <=> up.pref_embedding) as similarity
  from public.stories s, user_preferences up
  where s.status = 'published'
    and s.content_embedding is not null
    and up.pref_embedding is not null
  order by s.content_embedding <=> up.pref_embedding
  limit match_count;
$$;
