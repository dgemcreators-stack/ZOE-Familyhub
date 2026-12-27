-- ZOE FAMILY HUB shared logo settings
-- Run this once in Supabase SQL Editor.
create table if not exists public.brand_settings (
  id integer primary key default 1 check (id = 1),
  logo_url text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.brand_settings enable row level security;

drop policy if exists "Public can read shared brand settings" on public.brand_settings;
create policy "Public can read shared brand settings"
  on public.brand_settings for select to anon, authenticated using (true);

drop policy if exists "Admins can manage shared brand settings" on public.brand_settings;
create policy "Admins can manage shared brand settings"
  on public.brand_settings for all to authenticated
  using (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users where admin_users.user_id = auth.uid()));

insert into public.brand_settings (id, logo_url)
values (1, '')
on conflict (id) do nothing;


-- Directional logo positioning controls used by the admin dashboard.
alter table public.brand_settings
  add column if not exists logo_offset_x integer not null default 0,
  add column if not exists logo_offset_y integer not null default 0;


-- Adjustable shared logo scale (50% to 250%) from the admin branding studio.
alter table public.brand_settings
  add column if not exists logo_scale numeric(4,2) not null default 1.00;
