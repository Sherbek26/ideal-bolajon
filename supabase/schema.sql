-- Ideal Bolajon: baza sxemasi (Supabase / Postgres)
-- Kirish: email yo'q. Har bir xodim va ota-onaga rahbar login + parol beradi.
-- Ichkarida login "<login>@ideal-bolajon.local" ko'rinishidagi email sifatida saqlanadi.

create extension if not exists pgcrypto with schema extensions;

-- ===== Jadvallar =====
create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  age text,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  login text not null unique,
  full_name text not null,
  role text not null check (role in ('rahbar','tarbiyachi','ota-ona')),
  phone text,
  group_id uuid references public.groups(id) on delete set null, -- tarbiyachining guruhi
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.children (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  birth_date date,
  group_id uuid references public.groups(id) on delete set null,
  parent_id uuid references public.profiles(id) on delete set null,
  art text,
  created_at timestamptz not null default now()
);

create table if not exists public.attendance (
  child_id uuid references public.children(id) on delete cascade,
  day date not null default current_date,
  present boolean not null default true,
  primary key (child_id, day)
);

create table if not exists public.day_logs (
  child_id uuid references public.children(id) on delete cascade,
  day date not null default current_date,
  sleep text, meal text, mood text, note text,
  updated_by uuid references public.profiles(id) on delete set null,
  primary key (child_id, day)
);

create table if not exists public.health (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  measured_on date not null default current_date,
  height numeric, weight numeric, note text
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  sender_id uuid references public.profiles(id) on delete set null,
  body text not null check (length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid references public.profiles(id) on delete set null,
  type text not null,
  day date,
  note text,
  status text not null default 'pending' check (status in ('pending','accepted','rejected')),
  reply text,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text,
  tag text,
  group_id uuid references public.groups(id) on delete cascade, -- null = hamma uchun
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  path text not null,            -- storage: photos/<path>
  caption text,
  group_id uuid references public.groups(id) on delete set null,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.photo_children (
  photo_id uuid references public.photos(id) on delete cascade,
  child_id uuid references public.children(id) on delete cascade,
  primary key (photo_id, child_id)
);

create table if not exists public.menu (
  day date primary key,
  meals jsonb not null default '{}'::jsonb
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  month text not null,            -- '2026-12'
  amount bigint not null default 0,
  paid boolean not null default false,
  unique (child_id, month)
);

-- ===== Yordamchi funksiyalar =====
create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid() and active
$$;
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(public.my_role() in ('rahbar','tarbiyachi'), false)
$$;
create or replace function public.is_rahbar() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(public.my_role() = 'rahbar', false)
$$;
create or replace function public.is_my_child(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.children where id = c and parent_id = auth.uid())
$$;
create or replace function public.my_group_ids() returns setof uuid
language sql stable security definer set search_path = public as $$
  select group_id from public.children where parent_id = auth.uid() and group_id is not null
$$;

-- ===== RLS =====
do $$ declare t text; begin
  foreach t in array array['groups','profiles','children','attendance','day_logs','health','messages','requests','posts','photos','photo_children','menu','payments'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

-- groups, menu: hamma kirganlar o'qiydi, rahbar o'zgartiradi
create policy "groups read" on public.groups for select to authenticated using (true);
create policy "groups rahbar" on public.groups for all to authenticated using (public.is_rahbar()) with check (public.is_rahbar());
create policy "menu read" on public.menu for select to authenticated using (true);
create policy "menu staff" on public.menu for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- profiles: o'zini ko'radi; xodimlar hammani ko'radi; o'zgartirish faqat funksiyalar orqali
create policy "profiles self" on public.profiles for select to authenticated using (id = auth.uid() or public.is_staff());
create policy "profiles parent sees staff" on public.profiles for select to authenticated using (role in ('rahbar','tarbiyachi'));

-- children: ota-ona o'z bolasini, xodimlar hammasini; qo'shish/o'chirish rahbar
create policy "children read" on public.children for select to authenticated using (parent_id = auth.uid() or public.is_staff());
create policy "children rahbar" on public.children for all to authenticated using (public.is_rahbar()) with check (public.is_rahbar());

-- bolaga bog'liq jadvallar: ota-ona o'qiydi, xodimlar yozadi
create policy "attendance read" on public.attendance for select to authenticated using (public.is_my_child(child_id) or public.is_staff());
create policy "attendance staff" on public.attendance for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "day_logs read" on public.day_logs for select to authenticated using (public.is_my_child(child_id) or public.is_staff());
create policy "day_logs staff" on public.day_logs for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "health read" on public.health for select to authenticated using (public.is_my_child(child_id) or public.is_staff());
create policy "health staff" on public.health for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "payments read" on public.payments for select to authenticated using (public.is_my_child(child_id) or public.is_staff());
create policy "payments rahbar" on public.payments for all to authenticated using (public.is_rahbar()) with check (public.is_rahbar());

-- chat: ota-ona o'z bolasi bo'yicha, xodimlar hammasi
create policy "messages read" on public.messages for select to authenticated using (public.is_my_child(child_id) or public.is_staff());
create policy "messages write" on public.messages for insert to authenticated
  with check (sender_id = auth.uid() and (public.is_my_child(child_id) or public.is_staff()));

-- iltimoslar: ota-ona yuboradi, xodimlar javob beradi
create policy "requests read" on public.requests for select to authenticated using (public.is_my_child(child_id) or public.is_staff());
create policy "requests parent insert" on public.requests for insert to authenticated
  with check (parent_id = auth.uid() and public.is_my_child(child_id) and status = 'pending' and reply is null);
create policy "requests staff update" on public.requests for update to authenticated using (public.is_staff()) with check (public.is_staff());

-- e'lonlar: umumiy yoki o'z guruhi
create policy "posts read" on public.posts for select to authenticated
  using (public.is_staff() or group_id is null or group_id in (select public.my_group_ids()));
create policy "posts staff" on public.posts for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- suratlar: ota-ona o'z bolasi belgilangan yoki o'z guruhidagi suratlarni ko'radi
create policy "photos read" on public.photos for select to authenticated using (
  public.is_staff()
  or group_id in (select public.my_group_ids())
  or exists (select 1 from public.photo_children pc where pc.photo_id = photos.id and public.is_my_child(pc.child_id)));
create policy "photos staff" on public.photos for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "photo_children read" on public.photo_children for select to authenticated using (public.is_staff() or public.is_my_child(child_id));
create policy "photo_children staff" on public.photo_children for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- ===== Storage: yopiq "photos" papkasi =====
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "photos upload staff" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and public.is_staff());
create policy "photos delete staff" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and public.is_staff());
create policy "photos read allowed" on storage.objects for select to authenticated using (
  bucket_id = 'photos' and (public.is_staff() or exists (select 1 from public.photos p where p.path = storage.objects.name)));
-- (photos jadvalining o'z RLS'i ota-onaga faqat ruxsat etilgan suratlarni ko'rsatadi)

-- ===== Login va parol boshqaruvi (faqat rahbar) =====
create or replace function public._login_email(p_login text) returns text
language sql immutable as $$ select lower(trim(p_login)) || '@ideal-bolajon.local' $$;

create or replace function public.admin_create_user(p_login text, p_password text, p_full_name text, p_role text, p_phone text default null, p_group uuid default null)
returns uuid language plpgsql security definer set search_path = public, extensions, auth as $$
declare uid uuid := gen_random_uuid(); em text;
begin
  if not public.is_rahbar() then raise exception 'Faqat rahbar foydalanuvchi qo''sha oladi'; end if;
  if p_login !~ '^[a-z0-9._-]{3,32}$' then raise exception 'Login 3-32 ta kichik lotin harf, raqam, . _ - bo''lsin'; end if;
  if length(p_password) < 6 then raise exception 'Parol kamida 6 belgi bo''lsin'; end if;
  if p_role not in ('rahbar','tarbiyachi','ota-ona') then raise exception 'Noto''g''ri rol'; end if;
  if exists (select 1 from public.profiles where login = lower(p_login)) then raise exception 'Bu login band'; end if;
  em := public._login_email(p_login);
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
  values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', em, crypt(p_password, gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}', jsonb_build_object('login', lower(p_login)), now(), now(), '', '', '', '');
  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), uid, uid::text, jsonb_build_object('sub', uid::text, 'email', em, 'email_verified', true), 'email', now(), now(), now());
  insert into public.profiles (id, login, full_name, role, phone, group_id) values (uid, lower(p_login), p_full_name, p_role, p_phone, p_group);
  return uid;
end $$;

create or replace function public.admin_set_password(p_user uuid, p_password text)
returns void language plpgsql security definer set search_path = public, extensions, auth as $$
begin
  if not public.is_rahbar() then raise exception 'Faqat rahbar parolni yangilay oladi'; end if;
  if length(p_password) < 6 then raise exception 'Parol kamida 6 belgi bo''lsin'; end if;
  update auth.users set encrypted_password = crypt(p_password, gen_salt('bf')), updated_at = now() where id = p_user;
  delete from auth.sessions where user_id = p_user; -- eski qurilmalardan chiqaradi
end $$;

create or replace function public.admin_update_user(p_user uuid, p_full_name text, p_phone text, p_group uuid, p_active boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_rahbar() then raise exception 'Faqat rahbar'; end if;
  if p_user = auth.uid() and not p_active then raise exception 'O''zingizni o''chira olmaysiz'; end if;
  update public.profiles set full_name = p_full_name, phone = p_phone, group_id = p_group, active = p_active where id = p_user;
  if not p_active then delete from auth.sessions where user_id = p_user; end if;
end $$;

create or replace function public.admin_delete_user(p_user uuid)
returns void language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_rahbar() then raise exception 'Faqat rahbar'; end if;
  if p_user = auth.uid() then raise exception 'O''zingizni o''chira olmaysiz'; end if;
  delete from auth.users where id = p_user; -- profiles cascade bilan o'chadi
end $$;

-- Birinchi rahbar: faqat hali birorta rahbar bo'lmaganda ishlaydi (kirmasdan chaqiriladi)
create or replace function public.bootstrap_rahbar(p_login text, p_password text, p_full_name text)
returns uuid language plpgsql security definer set search_path = public, extensions, auth as $$
declare uid uuid := gen_random_uuid(); em text;
begin
  if exists (select 1 from public.profiles where role = 'rahbar') then raise exception 'Rahbar allaqachon bor'; end if;
  if p_login !~ '^[a-z0-9._-]{3,32}$' then raise exception 'Login 3-32 ta kichik lotin harf, raqam, . _ - bo''lsin'; end if;
  if length(p_password) < 8 then raise exception 'Rahbar paroli kamida 8 belgi bo''lsin'; end if;
  em := public._login_email(p_login);
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
  values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', em, crypt(p_password, gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}', jsonb_build_object('login', lower(p_login)), now(), now(), '', '', '', '');
  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), uid, uid::text, jsonb_build_object('sub', uid::text, 'email', em, 'email_verified', true), 'email', now(), now(), now());
  insert into public.profiles (id, login, full_name, role) values (uid, lower(p_login), p_full_name, 'rahbar');
  return uid;
end $$;
create or replace function public.needs_bootstrap() returns boolean
language sql stable security definer set search_path = public as $$
  select not exists (select 1 from public.profiles where role = 'rahbar')
$$;

revoke all on function public.admin_create_user, public.admin_set_password, public.admin_update_user, public.admin_delete_user from public, anon;
grant execute on function public.admin_create_user, public.admin_set_password, public.admin_update_user, public.admin_delete_user to authenticated;
grant execute on function public.bootstrap_rahbar, public.needs_bootstrap to anon, authenticated;

-- ===== Ruxsatlar (yangi jadvallar avtomatik ochilmaydi) =====
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on function public.my_role, public.is_staff, public.is_rahbar, public.is_my_child, public.my_group_ids to authenticated;
