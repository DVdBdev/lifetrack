-- ==========================================================================
-- Did I Do My 30 Minutes? — Supabase Schema
-- Run this in your Supabase SQL Editor (Dashboard → SQL Editor → New query)
-- ==========================================================================

-- 1. Create the habit_logs table
create table if not exists public.habit_logs (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  date          date not null,
  completed     boolean not null,
  activity_type text check (
    activity_type in ('gym','walk','study','cleaning','stretching','focused_work','other')
  ),
  skip_reason   text check (
    skip_reason in ('too_tired','no_time','didnt_feel_like_it','other')
  ),
  note          text check (char_length(note) <= 280),
  created_at    timestamptz not null default now(),

  -- One row per user per calendar day
  unique (user_id, date)
);

-- 2. Indexes for fast per-user queries
create index if not exists habit_logs_user_id_idx on public.habit_logs (user_id);
create index if not exists habit_logs_user_date_idx on public.habit_logs (user_id, date desc);

-- 3. Row Level Security — users can only see and modify their own rows
alter table public.habit_logs enable row level security;

create policy "Users can select own logs"
  on public.habit_logs for select
  using (auth.uid() = user_id);

create policy "Users can insert own logs"
  on public.habit_logs for insert
  with check (auth.uid() = user_id);

create policy "Users can update own logs"
  on public.habit_logs for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own logs"
  on public.habit_logs for delete
  using (auth.uid() = user_id);
