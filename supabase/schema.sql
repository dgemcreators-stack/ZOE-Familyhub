-- ZOE FAMILY HUB: admissions and contact storage
-- Safe to run again in the Supabase SQL Editor.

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

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  message text not null,
  status text not null default 'new'
    check (status in ('new', 'read', 'replied', 'closed')),
  created_at timestamptz not null default now()
);
alter table public.contact_enquiries enable row level security;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

drop policy if exists "Admins can read their own access record" on public.admin_users;
create policy "Admins can read their own access record"
  on public.admin_users for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Admins can view applications" on public.applications;
create policy "Admins can view applications"
  on public.applications for select to authenticated
  using (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()));

drop policy if exists "Admins can update applications" on public.applications;
create policy "Admins can update applications"
  on public.applications for update to authenticated
  using (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()));

drop policy if exists "Admins can view contact enquiries" on public.contact_enquiries;
create policy "Admins can view contact enquiries"
  on public.contact_enquiries for select to authenticated
  using (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()));

drop policy if exists "Admins can update contact enquiries" on public.contact_enquiries;
create policy "Admins can update contact enquiries"
  on public.contact_enquiries for update to authenticated
  using (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()));

-- Public visitors have no direct table access. Both forms submit through
-- server routes using a server-only Supabase secret key.
