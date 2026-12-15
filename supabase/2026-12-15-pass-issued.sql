-- 2026-12-15: parol berilmagan akkauntlar belgisi (ro'yxatni baza orqali joylash uchun)
do $m$ begin
  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'profiles' and column_name = 'pass_issued') then
    alter table public.profiles add column pass_issued boolean not null default false;
    update public.profiles set pass_issued = true; -- avval yaratilganlar o'z parolini biladi
  end if;
end $m$;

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
  insert into public.profiles (id, login, full_name, role, phone, group_id, pass_issued) values (uid, lower(p_login), p_full_name, p_role, p_phone, p_group, true);
  return uid;
end $$;

create or replace function public.admin_set_password(p_user uuid, p_password text)
returns void language plpgsql security definer set search_path = public, extensions, auth as $$
begin
  if not public.is_rahbar() then raise exception 'Faqat rahbar parolni yangilay oladi'; end if;
  if length(p_password) < 6 then raise exception 'Parol kamida 6 belgi bo''lsin'; end if;
  update auth.users set encrypted_password = crypt(p_password, gen_salt('bf')), updated_at = now() where id = p_user;
  update public.profiles set pass_issued = true where id = p_user;
  delete from auth.sessions where user_id = p_user; -- eski qurilmalardan chiqaradi
end $$;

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
  insert into public.profiles (id, login, full_name, role, pass_issued) values (uid, lower(p_login), p_full_name, 'rahbar', true);
  return uid;
end $$;
