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


-- Publishing tools: announcements and editable website content.
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.announcements enable row level security;
drop policy if exists "Public can read published announcements" on public.announcements;
create policy "Public can read published announcements" on public.announcements for select to anon, authenticated using (status = 'published');
drop policy if exists "Admins can manage announcements" on public.announcements;
create policy "Admins can manage announcements" on public.announcements for all to authenticated using (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid())) with check (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()));

create table if not exists public.website_content (
  content_key text primary key,
  title text not null,
  body text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.website_content enable row level security;
drop policy if exists "Public can read website content" on public.website_content;
create policy "Public can read website content" on public.website_content for select to anon, authenticated using (true);
drop policy if exists "Admins can manage website content" on public.website_content;
create policy "Admins can manage website content" on public.website_content for all to authenticated using (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid())) with check (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()));

insert into public.website_content (content_key, title, body) values
('homepage_intro', 'Homepage introduction', 'A Centre for Learning, Spiritual Growth, Family Development and Purposeful Living.'),
('about_intro', 'About ZOE Family Hub', 'ZOE FAMILY HUB brings together learning, spiritual growth and family development.'),
('zesolam_intro', 'School of Love and Marriage introduction', 'ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE')
on conflict (content_key) do nothing;
