-- Migration: 0001_create_users_table
-- Creates the users table that mirrors Supabase auth users with extra metadata.

create extension if not exists "pgcrypto";

create table if not exists public.users (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.users enable row level security;

-- Users can only read/update their own row
create policy "Users can view own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id);

comment on table public.users is 'Application user profiles, linked to auth.users.';
