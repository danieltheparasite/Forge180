-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null,
  squad text not null default 'public',
  xp int not null default 0,
  level int not null default 1,
  streak int not null default 0,
  best_streak int not null default 0,
  days_cleared int not null default 0,
  lc_solved int not null default 0,
  updated_at timestamptz not null default now()
);
create unique index if not exists profiles_username_key on public.profiles (lower(username));
create index if not exists profiles_squad_idx on public.profiles (squad, xp desc);

create table if not exists public.user_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.user_state enable row level security;

drop policy if exists "profiles readable by signed-in users" on public.profiles;
create policy "profiles readable by signed-in users" on public.profiles for select to authenticated using (true);
drop policy if exists "insert own profile" on public.profiles;
create policy "insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists "update own profile" on public.profiles;
create policy "update own profile" on public.profiles for update to authenticated using (auth.uid() = id);

drop policy if exists "own state select" on public.user_state;
create policy "own state select" on public.user_state for select to authenticated using (auth.uid() = user_id);
drop policy if exists "own state insert" on public.user_state;
create policy "own state insert" on public.user_state for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "own state update" on public.user_state;
create policy "own state update" on public.user_state for update to authenticated using (auth.uid() = user_id);

-- ---- operator profiles & the public wall (safe to re-run) ----
alter table public.profiles add column if not exists avatar jsonb;
alter table public.profiles add column if not exists thumb text;
alter table public.profiles add column if not exists title text;
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists relics int not null default 0;
alter table public.profiles add column if not exists is_public boolean not null default true;

-- Anyone (even signed out) can view operators who chose to be public. Private ones stay squad-only.
drop policy if exists "public operators readable by anyone" on public.profiles;
create policy "public operators readable by anyone" on public.profiles for select to anon using (is_public);
