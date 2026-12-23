-- ============================================================================
-- Unseen Japan — Postgres schema (Supabase-ready)
-- ============================================================================
-- This mirrors the JSON store in src/lib/store.ts table-for-table, so the
-- app can move from the file store to a real database without changing the
-- API routes: only readStore/writeStore/updateStore need re-implementing.
--
-- Supabase use:
--   1. Create a project at supabase.com.
--   2. Open SQL Editor, paste this whole file, run it.
--   3. Copy the connection string from Project Settings -> Database
--      (use the pooled "Transaction" string for serverless/Vercel) and set
--      it as DATABASE_URL in the app environment.
--   4. Row Level Security is enabled below with NO public policies, so the
--      anon/public key cannot read or write these tables. Access them only
--      from the server (DATABASE_URL, or the Supabase service-role key —
--      never expose that key to the browser). Add explicit policies later
--      if/when real user accounts are introduced.
--
-- Plain Postgres: `psql "$DATABASE_URL" -f schema.sql` works as-is; the RLS
-- statements are standard Postgres and harmless outside Supabase.
--
-- Single-tenant note: the current site has one shared state (no accounts),
-- so rows carry a `user_key` defaulting to 'default'. When accounts arrive,
-- set user_key to the authenticated user id — no schema change needed.
-- ============================================================================

create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- Visited prefectures / countries (map + diary state)
-- ----------------------------------------------------------------------------
create table if not exists visited_prefectures (
  id          uuid primary key default gen_random_uuid(),
  user_key    text not null default 'default',
  prefecture  text not null,
  created_at  timestamptz not null default now(),
  unique (user_key, prefecture)
);

create table if not exists visited_countries (
  id          uuid primary key default gen_random_uuid(),
  user_key    text not null default 'default',
  country     text not null,
  created_at  timestamptz not null default now(),
  unique (user_key, country)
);

-- ----------------------------------------------------------------------------
-- Saved foods
-- ----------------------------------------------------------------------------
create table if not exists saved_foods (
  id          uuid primary key default gen_random_uuid(),
  user_key    text not null default 'default',
  food_id     text not null,
  created_at  timestamptz not null default now(),
  unique (user_key, food_id)
);

-- ----------------------------------------------------------------------------
-- Saved trips (planner). `plan` holds the full itinerary JSON from the UI.
-- ----------------------------------------------------------------------------
create table if not exists trips (
  id           uuid primary key default gen_random_uuid(),
  user_key     text not null default 'default',
  title        text not null,
  days         integer not null check (days between 1 and 365),
  travellers   integer not null check (travellers between 1 and 100),
  stops        text[] not null default '{}',
  budget_yen   bigint not null default 0 check (budget_yen >= 0),
  plan         jsonb,
  created_at   timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Quiz leaderboard scores
-- ----------------------------------------------------------------------------
create table if not exists quiz_scores (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  score       numeric not null check (score >= 0),
  total       numeric not null check (total > 0),
  game        text not null,
  created_at  timestamptz not null default now(),
  check (score <= total)
);

-- ----------------------------------------------------------------------------
-- Map-shop orders. `items` is [{id, title, qty, priceYen}, ...].
-- ----------------------------------------------------------------------------
create table if not exists orders (
  id          uuid primary key default gen_random_uuid(),
  items       jsonb not null,
  name        text not null,
  email       text not null,
  total_yen   bigint not null check (total_yen >= 0),
  status      text not null default 'received',
  created_at  timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Contact messages
-- ----------------------------------------------------------------------------
create table if not exists messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  message     text not null,
  read_at     timestamptz,
  created_at  timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Profile (one per user_key)
-- ----------------------------------------------------------------------------
create table if not exists profiles (
  id          uuid primary key default gen_random_uuid(),
  user_key    text not null unique default 'default',
  name        text not null,
  home_city   text not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Keep profiles.updated_at fresh.
create or replace function set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists profiles_set_updated_at on profiles;
create trigger profiles_set_updated_at
  before update on profiles
  for each row execute function set_updated_at();

-- ----------------------------------------------------------------------------
-- Indexes
-- ----------------------------------------------------------------------------
create index if not exists idx_visited_prefectures_user
  on visited_prefectures (user_key);
create index if not exists idx_visited_countries_user
  on visited_countries (user_key);
create index if not exists idx_saved_foods_user
  on saved_foods (user_key);
create index if not exists idx_trips_user_created
  on trips (user_key, created_at desc);
create index if not exists idx_quiz_scores_leaderboard
  on quiz_scores (score desc, created_at desc);
create index if not exists idx_quiz_scores_game
  on quiz_scores (game, score desc);
create index if not exists idx_orders_created
  on orders (created_at desc);
create index if not exists idx_orders_email
  on orders (email);
create index if not exists idx_messages_created
  on messages (created_at desc);

-- ----------------------------------------------------------------------------
-- Row Level Security: enabled, no public policies (server-side access only).
-- The service-role key / direct DATABASE_URL connection bypasses RLS.
-- ----------------------------------------------------------------------------
alter table visited_prefectures enable row level security;
alter table visited_countries   enable row level security;
alter table saved_foods         enable row level security;
alter table trips               enable row level security;
alter table quiz_scores         enable row level security;
alter table orders              enable row level security;
alter table messages            enable row level security;
alter table profiles            enable row level security;
