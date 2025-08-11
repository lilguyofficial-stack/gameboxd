-- Supabase SQL: create tables
create extension if not exists "pgcrypto";
create extension if not exists "uuid-ossp";

create table public.games (
  id uuid default uuid_generate_v4() primary key,
  slug text unique not null,
  title text not null,
  year int,
  platforms text[],
  genres text[],
  summary text,
  cover_url text,
  avg_rating numeric default 0,
  reviews_count int default 0,
  inserted_at timestamptz default now()
);

create table public.reviews (
  id uuid default uuid_generate_v4() primary key,
  game_id uuid references public.games(id) on delete cascade,
  user_id uuid references auth.users(id),
  score int not null,
  body text,
  inserted_at timestamptz default now()
);

create table public.profiles (
  id uuid references auth.users(id) primary key,
  username text unique,
  display_name text,
  avatar_url text,
  bio text,
  inserted_at timestamptz default now()
);

create table public.follows (
  follower uuid references auth.users(id),
  following uuid references auth.users(id),
  inserted_at timestamptz default now(),
  primary key (follower, following)
);
