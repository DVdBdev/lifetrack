-- Migration: 0002_create_categories_table
-- Creates the categories table to hold different logging categories.

create type public.category_type as enum (
  'food',
  'workout',
  'work',
  'gaming',
  'walking',
  'jogging',
  'intimacy',
  'relationship',
  'restaurant',
  'shift',
  'coding',
  'selfcare',
  'other'
);

create table if not exists public.categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text,
  type        public.category_type not null,
  created_at  timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.categories enable row level security;

-- Categories are readable by anyone (public reference data)
create policy "Categories are publicly readable"
  on public.categories for select
  using (true);

-- Seed default categories
insert into public.categories (name, description, type) values
  ('Breakfast',            'Morning meal',                              'food'),
  ('Lunch',                'Midday meal',                               'food'),
  ('Dinner',               'Evening meal',                              'food'),
  ('Snack',                'Small snack between meals',                 'food'),
  ('Workout',              'General gym or strength workout',           'workout'),
  ('Jogging',              'Running session',                           'jogging'),
  ('Walking',              'Casual or deliberate walk',                 'walking'),
  ('Work',                 'Office or remote work session',             'work'),
  ('BASF Shift',           'BASF factory shift',                       'shift'),
  ('Restaurant Visit',     'Eating out at a restaurant',               'restaurant'),
  ('Gaming Session',       'Video gaming',                              'gaming'),
  ('Coding Project',       'Personal coding / side project',           'coding'),
  ('Quality Time',         'Quality time with girlfriend',              'relationship'),
  ('Intimacy',             'Intimate time with partner',                'intimacy'),
  ('Self-Care',            'Self-care routine (skincare, grooming…)',   'selfcare'),
  ('Other',                'Anything that does not fit elsewhere',      'other')
on conflict do nothing;

comment on table public.categories is 'Reference categories for all log entries.';
