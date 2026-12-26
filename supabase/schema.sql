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


-- Administrator allow-list. Add a user's UUID here only after creating
-- and verifying that account in Supabase Authentication.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- An authenticated user can see only their own allow-list entry.
drop policy if exists "Admins can read their own access record" on public.admin_users;
create policy "Admins can read their own access record"
  on public.admin_users for select
  to authenticated
  using (auth.uid() = user_id);

-- Only allow-listed administrators may read application records.
drop policy if exists "Admins can view applications" on public.applications;
create policy "Admins can view applications"
  on public.applications for select
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = auth.uid()
    )
  );

-- Only allow-listed administrators may update application review status.
drop policy if exists "Admins can update applications" on public.applications;
create policy "Admins can update applications"
  on public.applications for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = auth.uid()
    )
  );

-- Do not create a public insert policy. The application API uses the
-- server-only service role key for submissions.
