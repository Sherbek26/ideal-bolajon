-- 2026-12-18: shikoyat va takliflar (faqat rahbar ko'radi), ovqat rasmlariga guruh, iltimos javobi vaqti
-- Supabase SQL editorida bir marta ishga tushiriladi. Qayta ishga tushirsa ham zarar qilmaydi.

-- 1) Shikoyat, taklif va rahmatlar: ota-ona yozadi, faqat rahbar o'qiydi
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  child_id uuid references public.children(id) on delete set null,
  kind text not null check (kind in ('Taklif','Shikoyat','Rahmat')),
  body text not null check (length(body) between 1 and 2000),
  seen boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists feedback_created on public.feedback(created_at desc);
alter table public.feedback enable row level security;
drop policy if exists "feedback insert own" on public.feedback;
drop policy if exists "feedback rahbar read" on public.feedback;
drop policy if exists "feedback rahbar update" on public.feedback;
drop policy if exists "feedback rahbar delete" on public.feedback;
create policy "feedback insert own" on public.feedback for insert to authenticated
  with check (parent_id = auth.uid() and (child_id is null or public.is_my_child(child_id)));
create policy "feedback rahbar read" on public.feedback for select to authenticated using (public.is_rahbar());
create policy "feedback rahbar update" on public.feedback for update to authenticated using (public.is_rahbar()) with check (public.is_rahbar());
create policy "feedback rahbar delete" on public.feedback for delete to authenticated using (public.is_rahbar());
grant select, insert, update, delete on public.feedback to authenticated;

-- 2) Ovqat rasmlari qaysi guruh uchun (null = hamma guruhlar)
alter table public.meal_photos add column if not exists group_id uuid references public.groups(id) on delete set null;
drop policy if exists "meal photos read" on public.meal_photos;
create policy "meal photos read" on public.meal_photos for select to authenticated
  using (public.is_staff() or group_id is null or group_id in (select public.my_group_ids()));

-- 3) Iltimosga javob berilgan vaqt (bildirishnomalar uchun)
alter table public.requests add column if not exists answered_at timestamptz;
create or replace function public.requests_answered() returns trigger
language plpgsql as $$
begin
  if new.status is distinct from old.status and new.status <> 'pending' then new.answered_at := now(); end if;
  return new;
end $$;
drop trigger if exists requests_answered on public.requests;
create trigger requests_answered before update on public.requests for each row execute function public.requests_answered();
