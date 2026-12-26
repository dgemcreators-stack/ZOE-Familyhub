-- ZOE FAMILY HUB: institution directory for the admin Programmes workspace
-- Run once in Supabase SQL Editor. Safe to run again.

create table if not exists public.institutions (
  id uuid primary key default gen_random_uuid(),
  institution_key text not null unique check (institution_key in ('zesolam', 'fellowship', 'ministry')),
  name text not null,
  description text not null default '',
  status text not null default 'coming_soon' check (status in ('active', 'coming_soon')),
  sort_order integer not null unique check (sort_order between 1 and 3),
  updated_at timestamptz not null default now()
);

alter table public.institutions enable row level security;

drop policy if exists "Public can read institutions" on public.institutions;
create policy "Public can read institutions"
  on public.institutions for select to anon, authenticated using (true);

drop policy if exists "Admins can manage institutions" on public.institutions;
create policy "Admins can manage institutions"
  on public.institutions for all to authenticated
  using (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()));

insert into public.institutions (institution_key, name, description, status, sort_order)
values
  ('zesolam', 'ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE', 'Primary active institution. Admissions interest form is available.', 'active', 1),
  ('fellowship', 'ZOE EXPERIENCE FELLOWSHIP', 'Institution page prepared; public launch remains pending.', 'coming_soon', 2),
  ('ministry', 'ZOE EXPERIENCE SCHOOL OF MINISTRY', 'Institution page prepared; public launch remains pending.', 'coming_soon', 3)
on conflict (institution_key) do update set
  name = excluded.name,
  sort_order = excluded.sort_order;
