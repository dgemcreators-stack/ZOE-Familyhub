-- ZOE FAMILY HUB CMS extension
-- Run this entire file once in Supabase SQL Editor.
create table if not exists public.hub_posts (
  id uuid primary key default gen_random_uuid(),
  placement text not null check (placement in ('homepage','institution')),
  institution_key text check (institution_key in ('zesolam','fellowship','ministry')),
  title text not null default '',
  body text not null default '',
  image_url text not null default '',
  status text not null default 'draft' check (status in ('draft','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint hub_posts_scope_check check (
    (placement='homepage' and institution_key is null) or
    (placement='institution' and institution_key is not null)
  )
);
create index if not exists hub_posts_public_idx on public.hub_posts(placement,institution_key,status,created_at desc);
alter table public.hub_posts enable row level security;
drop policy if exists "Public can read published hub posts" on public.hub_posts;
create policy "Public can read published hub posts" on public.hub_posts for select to anon,authenticated using (status='published');
drop policy if exists "Admins can manage hub posts" on public.hub_posts;
create policy "Admins can manage hub posts" on public.hub_posts for all to authenticated using (exists(select 1 from public.admin_users where admin_users.user_id=auth.uid())) with check (exists(select 1 from public.admin_users where admin_users.user_id=auth.uid()));

create table if not exists public.lecturers (
  id uuid primary key default gen_random_uuid(),
  institution_key text not null check (institution_key in ('zesolam','fellowship','ministry')),
  full_name text not null,
  role_title text not null default '',
  bio text not null default '',
  image_url text not null default '',
  sort_order integer not null default 0,
  status text not null default 'published' check (status in ('draft','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.lecturers enable row level security;
drop policy if exists "Public can read published lecturers" on public.lecturers;
create policy "Public can read published lecturers" on public.lecturers for select to anon,authenticated using (status='published');
drop policy if exists "Admins can manage lecturers" on public.lecturers;
create policy "Admins can manage lecturers" on public.lecturers for all to authenticated using (exists(select 1 from public.admin_users where admin_users.user_id=auth.uid())) with check (exists(select 1 from public.admin_users where admin_users.user_id=auth.uid()));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('hub-media','hub-media',true,8388608,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=true,file_size_limit=8388608,allowed_mime_types=array['image/jpeg','image/png','image/webp'];
drop policy if exists "Public can view hub media" on storage.objects;
create policy "Public can view hub media" on storage.objects for select to public using (bucket_id='hub-media');
drop policy if exists "Admins can upload hub media" on storage.objects;
create policy "Admins can upload hub media" on storage.objects for insert to authenticated with check (bucket_id='hub-media' and exists(select 1 from public.admin_users where admin_users.user_id=auth.uid()));
