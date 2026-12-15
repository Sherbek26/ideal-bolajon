-- Ideal Bolajon: Reels manbalari, ovqat rasmlari (2026-12-15)
-- Supabase SQL Editor'da bir marta ishga tushiriladi. Qayta ishga tushirsa ham xato bermaydi.

-- 1) Reels: xodimlar qo'shgan kanallar
create table if not exists public.reels_channels (
  id uuid primary key default gen_random_uuid(),
  channel text not null unique,           -- UC... kanal ID yoki @handle
  name text not null,
  lang text not null default 'uz' check (lang in ('uz','ru','en')),
  expect text,                            -- RSS sarlavhasida bo'lishi kerak bo'lgan so'z
  active boolean not null default true,
  added_by uuid references public.profiles(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now()
);
-- 2) Reels: alohida videoni qo'shish (pin) yoki yashirish (hide)
create table if not exists public.reels_videos (
  video_id text primary key,
  title text,
  channel text,
  lang text not null default 'uz' check (lang in ('uz','ru','en')),
  kind text not null check (kind in ('pin','hide')),
  added_by uuid references public.profiles(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now()
);
alter table public.reels_channels enable row level security;
alter table public.reels_videos enable row level security;
drop policy if exists "reels channels read" on public.reels_channels;
drop policy if exists "reels channels staff" on public.reels_channels;
drop policy if exists "reels videos read" on public.reels_videos;
drop policy if exists "reels videos staff" on public.reels_videos;
-- Ro'yxat ochiq (har kungi yig'uvchi skript ham o'qiydi); yozish faqat xodimlarga
create policy "reels channels read" on public.reels_channels for select to anon, authenticated using (true);
create policy "reels channels staff" on public.reels_channels for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "reels videos read" on public.reels_videos for select to anon, authenticated using (true);
create policy "reels videos staff" on public.reels_videos for all to authenticated using (public.is_staff()) with check (public.is_staff());
grant select on public.reels_channels, public.reels_videos to anon;
grant select, insert, update, delete on public.reels_channels, public.reels_videos to authenticated;

-- 3) Ovqat rasmlari
create table if not exists public.meal_photos (
  id uuid primary key default gen_random_uuid(),
  day date not null,
  meal text not null,
  path text not null unique,              -- storage: photos/meals/YYYY-MM-DD/....jpg
  caption text,
  created_by uuid references public.profiles(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now()
);
create index if not exists meal_photos_day on public.meal_photos(day);
alter table public.meal_photos enable row level security;
drop policy if exists "meal photos read" on public.meal_photos;
drop policy if exists "meal photos staff" on public.meal_photos;
create policy "meal photos read" on public.meal_photos for select to authenticated using (true);
create policy "meal photos staff" on public.meal_photos for all to authenticated using (public.is_staff()) with check (public.is_staff());
grant select, insert, update, delete on public.meal_photos to authenticated;

-- Ovqat rasmlari faylini tizimga kirgan har kim ko'ra oladi (bolalar rasmi emas)
drop policy if exists "meal files read" on storage.objects;
create policy "meal files read" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and name like 'meals/%');
