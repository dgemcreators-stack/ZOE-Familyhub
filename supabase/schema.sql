-- ZOE FAMILY HUB: admissions storage
-- Run this script in the Supabase SQL Editor for your project.

create extension if not exists pgcrypto;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default (
    'ZES-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10))
  ),
  institution text not null,
  full_name text not null,
  email text not null,
  phone text not null,
  country text not null,
  city text,
  education text,
  motivation text not null,
  status text not null default 'received'
    check (status in ('received', 'reviewing', 'contacted', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

alter table public.applications enable row level security;

-- No public read/update/delete policies are created.
-- The server API uses the Supabase service role key, which must remain server-side.
-- Never expose SUPABASE_SERVICE_ROLE_KEY in a NEXT_PUBLIC_ variable.
