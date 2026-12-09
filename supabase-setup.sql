-- =====================================================================
--  GECC  ·  ตั้งค่าฐานข้อมูลกลาง (Supabase)
--  วิธีใช้: Supabase Dashboard → SQL Editor → New query → วางทั้งไฟล์นี้ → กด Run
--  รันซ้ำได้ ไม่เสียหาย (ใช้หลังสร้างบัญชีผู้ใช้เสร็จเพื่อผูกสิทธิ์อีกครั้งได้)
-- =====================================================================

-- ---------- 1) ผู้ใช้และสิทธิ์ ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,          -- รหัสที่ใช้ล็อกอิน เช่น BKK-004
  display_name text,
  role text not null check (role in ('staff','officer')),   -- staff = นายสถานี, officer = เจ้าหน้าที่
  station_code text                       -- รหัสสถานี 4 หลัก (เฉพาะ staff) เช่น 1001
);
alter table public.profiles enable row level security;

create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;
create or replace function public.my_station() returns text
language sql stable security definer set search_path = public as $$
  select station_code from public.profiles where id = auth.uid()
$$;
grant execute on function public.my_role() to authenticated;
grant execute on function public.my_station() to authenticated;

drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.my_role() = 'officer');

-- ---------- 2) รูปสถานี ----------
create table if not exists public.station_photos (
  id uuid primary key default gen_random_uuid(),
  station_code text not null,
  name text,
  path text not null,
  url text not null,
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now()
);
create index if not exists station_photos_station_idx on public.station_photos (station_code);
alter table public.station_photos enable row level security;
drop policy if exists station_photos_all on public.station_photos;
create policy station_photos_all on public.station_photos for all to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station())
  with check (public.my_role() = 'officer' or station_code = public.my_station());

-- ---------- 3) ผลการประเมินตนเอง + หลักฐาน ----------
create table if not exists public.audit_items (
  station_code text not null,
  crit int not null,
  item_no text not null,
  checked boolean not null default false,
  auto_checked boolean not null default false,
  note text not null default '',
  drive_link text not null default '',
  evidence_time text not null default '',
  sub_checks jsonb not null default '{}'::jsonb,
  updated_by uuid default auth.uid(),
  updated_at timestamptz not null default now(),
  primary key (station_code, crit, item_no)
);
alter table public.audit_items enable row level security;
drop policy if exists audit_items_all on public.audit_items;
create policy audit_items_all on public.audit_items for all to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station())
  with check (public.my_role() = 'officer' or station_code = public.my_station());

create table if not exists public.audit_images (
  id uuid primary key default gen_random_uuid(),
  station_code text not null,
  crit int not null,
  item_no text not null,
  name text,
  path text not null,
  url text not null,
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now()
);
create index if not exists audit_images_station_idx on public.audit_images (station_code);
alter table public.audit_images enable row level security;
drop policy if exists audit_images_all on public.audit_images;
create policy audit_images_all on public.audit_images for all to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station())
  with check (public.my_role() = 'officer' or station_code = public.my_station());

create table if not exists public.audit_meta (
  station_code text primary key,
  agency_idx int not null default 1,
  updated_at timestamptz not null default now()
);
alter table public.audit_meta enable row level security;
drop policy if exists audit_meta_all on public.audit_meta;
create policy audit_meta_all on public.audit_meta for all to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station())
  with check (public.my_role() = 'officer' or station_code = public.my_station());

-- ---------- 4) แชท ----------
create table if not exists public.chat_messages (
  id uuid primary key,
  station_code text not null,
  sender_role text not null check (sender_role in ('staff','officer','system')),
  text text not null check (char_length(text) <= 2000),
  sender_id uuid default auth.uid(),
  created_at timestamptz not null default now()
);
create index if not exists chat_messages_station_idx on public.chat_messages (station_code, created_at);
alter table public.chat_messages enable row level security;
drop policy if exists chat_messages_select on public.chat_messages;
create policy chat_messages_select on public.chat_messages for select to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station());
drop policy if exists chat_messages_insert on public.chat_messages;
create policy chat_messages_insert on public.chat_messages for insert to authenticated
  with check (
    (public.my_role() = 'officer' and sender_role = 'officer')
    or (public.my_role() = 'staff' and station_code = public.my_station() and sender_role in ('staff','system'))
  );

-- ใช้เฉพาะหน้า gecc-check.html (ลบข้อความทดสอบ)
drop policy if exists chat_messages_delete on public.chat_messages;
create policy chat_messages_delete on public.chat_messages for delete to authenticated
  using (public.my_role() = 'officer' and station_code = '__diag__');

create table if not exists public.chat_reads (
  station_code text not null,
  side text not null check (side in ('staff','officer')),
  read_at timestamptz not null default now(),
  primary key (station_code, side)
);
alter table public.chat_reads enable row level security;
drop policy if exists chat_reads_select on public.chat_reads;
create policy chat_reads_select on public.chat_reads for select to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station());
drop policy if exists chat_reads_insert on public.chat_reads;
create policy chat_reads_insert on public.chat_reads for insert to authenticated
  with check ((public.my_role() = 'officer' and side = 'officer')
           or (public.my_role() = 'staff' and station_code = public.my_station() and side = 'staff'));
drop policy if exists chat_reads_update on public.chat_reads;
create policy chat_reads_update on public.chat_reads for update to authenticated
  using ((public.my_role() = 'officer' and side = 'officer')
      or (public.my_role() = 'staff' and station_code = public.my_station() and side = 'staff'))
  with check ((public.my_role() = 'officer' and side = 'officer')
           or (public.my_role() = 'staff' and station_code = public.my_station() and side = 'staff'));

-- แชทแบบเรียลไทม์
do $$
begin
  begin alter publication supabase_realtime add table public.chat_messages; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.chat_reads;    exception when duplicate_object then null; end;
end $$;

-- ---------- 5) ที่เก็บรูปภาพ ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gecc-files', 'gecc-files', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists gecc_files_read on storage.objects;
create policy gecc_files_read on storage.objects for select using (bucket_id = 'gecc-files');
drop policy if exists gecc_files_insert on storage.objects;
create policy gecc_files_insert on storage.objects for insert to authenticated with check (bucket_id = 'gecc-files');
drop policy if exists gecc_files_delete on storage.objects;
create policy gecc_files_delete on storage.objects for delete to authenticated using (bucket_id = 'gecc-files');

-- ---------- 5.5) จัดการบัญชีผู้ใช้ของทุกสถานี (เจ้าหน้าที่สร้าง/รีเซ็ต/ลบบัญชีจากหน้า "ผู้ใช้" ได้เอง) ----------
create extension if not exists pgcrypto with schema extensions;
create unique index if not exists profiles_username_lower_idx on public.profiles (lower(username));

-- ทะเบียนรหัสผ่านปัจจุบัน: ให้เจ้าหน้าที่ดูและส่งออก Excel ได้ (เห็นได้เฉพาะเจ้าหน้าที่ — เขียนได้เฉพาะผ่านฟังก์ชันด้านล่าง)
create table if not exists public.account_passwords (
  user_id uuid primary key references auth.users(id) on delete cascade,
  password text not null,
  updated_by text not null default 'admin',   -- admin = เจ้าหน้าที่ตั้งให้, self = ผู้ใช้เปลี่ยนเอง
  updated_at timestamptz not null default now()
);
alter table public.account_passwords enable row level security;
drop policy if exists account_passwords_select on public.account_passwords;
create policy account_passwords_select on public.account_passwords for select to authenticated
  using (public.my_role() = 'officer');

create or replace function public._admin_create_one(p_username text, p_password text, p_display text, p_role text, p_station text)
returns uuid
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  v_id uuid := gen_random_uuid();
  v_user text := upper(btrim(p_username));
  v_email text := lower(regexp_replace(btrim(p_username), '\s+', '', 'g')) || '@gecc.app';
begin
  if v_user = '' then raise exception 'ต้องระบุรหัสผู้ใช้'; end if;
  if p_password is null or length(p_password) < 6 then raise exception 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร'; end if;
  if p_role not in ('staff', 'officer') then raise exception 'บทบาทไม่ถูกต้อง'; end if;
  if p_role = 'staff' and coalesce(btrim(p_station), '') = '' then raise exception 'ต้องระบุรหัสสถานี'; end if;
  if exists (select 1 from auth.users where email = v_email) then raise exception 'มีรหัสผู้ใช้นี้อยู่แล้ว'; end if;

  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change,
    email_change_token_current, phone_change, phone_change_token, reauthentication_token
  ) values (
    '00000000-0000-0000-0000-000000000000', v_id, 'authenticated', 'authenticated', v_email,
    crypt(p_password, gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}'::jsonb, '{}'::jsonb, now(), now(),
    '', '', '', '', '', '', '', ''
  );

  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), v_id, v_id::text,
          jsonb_build_object('sub', v_id::text, 'email', v_email, 'email_verified', true),
          'email', now(), now(), now());

  insert into public.profiles (id, username, display_name, role, station_code)
  values (v_id, v_user, nullif(btrim(p_display), ''), p_role, case when p_role = 'staff' then btrim(p_station) else null end);

  insert into public.account_passwords (user_id, password, updated_by) values (v_id, p_password, 'admin');

  return v_id;
end;
$$;

create or replace function public.admin_create_accounts(items jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  it jsonb;
  res jsonb := '[]'::jsonb;
begin
  if public.my_role() is distinct from 'officer' then raise exception 'เฉพาะเจ้าหน้าที่เท่านั้น'; end if;
  for it in select * from jsonb_array_elements(items) loop
    begin
      perform public._admin_create_one(it->>'username', it->>'password', it->>'display', it->>'role', it->>'station');
      res := res || jsonb_build_array(jsonb_build_object('username', it->>'username', 'ok', true));
    exception when others then
      res := res || jsonb_build_array(jsonb_build_object('username', it->>'username', 'ok', false, 'error', sqlerrm));
    end;
  end loop;
  return res;
end;
$$;

create or replace function public.admin_reset_password(p_user uuid, p_password text)
returns void
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
begin
  if public.my_role() is distinct from 'officer' then raise exception 'เฉพาะเจ้าหน้าที่เท่านั้น'; end if;
  if p_password is null or length(p_password) < 6 then raise exception 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร'; end if;
  update auth.users set encrypted_password = crypt(p_password, gen_salt('bf')), updated_at = now() where id = p_user;
  if not found then raise exception 'ไม่พบบัญชีนี้'; end if;
  insert into public.account_passwords (user_id, password, updated_by, updated_at) values (p_user, p_password, 'admin', now())
  on conflict (user_id) do update set password = excluded.password, updated_by = 'admin', updated_at = now();
end;
$$;

-- ผู้ใช้เปลี่ยนรหัสผ่านของตัวเอง (อัปเดตทั้งรหัสที่ใช้ล็อกอินและทะเบียนรหัสผ่านที่เจ้าหน้าที่เห็น)
create or replace function public.change_my_password(p_password text)
returns void
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
begin
  if auth.uid() is null then raise exception 'ยังไม่ได้ล็อกอิน'; end if;
  if p_password is null or length(p_password) < 6 then raise exception 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร'; end if;
  update auth.users set encrypted_password = crypt(p_password, gen_salt('bf')), updated_at = now() where id = auth.uid();
  insert into public.account_passwords (user_id, password, updated_by, updated_at) values (auth.uid(), p_password, 'self', now())
  on conflict (user_id) do update set password = excluded.password, updated_by = 'self', updated_at = now();
end;
$$;

-- ล้างรหัสผ่านที่เก็บไว้ทั้งหมด (เพื่อความเป็นส่วนตัว — หลังล้าง Excel จะไม่มีรหัสผ่านจนกว่าจะรีเซ็ตใหม่)
create or replace function public.admin_clear_passwords()
returns void
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
begin
  if public.my_role() is distinct from 'officer' then raise exception 'เฉพาะเจ้าหน้าที่เท่านั้น'; end if;
  delete from public.account_passwords;
end;
$$;

create or replace function public.admin_delete_account(p_user uuid)
returns void
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
begin
  if public.my_role() is distinct from 'officer' then raise exception 'เฉพาะเจ้าหน้าที่เท่านั้น'; end if;
  if p_user = auth.uid() then raise exception 'ลบบัญชีของตัวเองไม่ได้'; end if;
  delete from auth.users where id = p_user;
  if not found then raise exception 'ไม่พบบัญชีนี้'; end if;
end;
$$;

revoke all on function public._admin_create_one(text, text, text, text, text) from public, anon, authenticated;
revoke all on function public.admin_create_accounts(jsonb) from public, anon;
revoke all on function public.admin_reset_password(uuid, text) from public, anon;
revoke all on function public.admin_delete_account(uuid) from public, anon;
grant execute on function public.admin_create_accounts(jsonb) to authenticated;
grant execute on function public.admin_reset_password(uuid, text) to authenticated;
grant execute on function public.admin_delete_account(uuid) to authenticated;
revoke all on function public.change_my_password(text) from public, anon;
grant execute on function public.change_my_password(text) to authenticated;
revoke all on function public.admin_clear_passwords() from public, anon;
grant execute on function public.admin_clear_passwords() to authenticated;

-- ---------- 5.8) ประวัติการเข้าสู่ระบบ (ใครล็อกอิน เมื่อไหร่) ----------
create table if not exists public.login_events (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  username text,
  display_name text,
  role text,
  station_code text,
  user_agent text,
  logged_in_at timestamptz not null default now()
);
create index if not exists login_events_time_idx on public.login_events (logged_in_at desc);
alter table public.login_events enable row level security;
drop policy if exists login_events_select on public.login_events;
create policy login_events_select on public.login_events for select to authenticated
  using (public.my_role() = 'officer' or user_id = auth.uid());

-- เรียกจากหน้าเว็บทุกครั้งที่ล็อกอินสำเร็จ (บันทึกจากบัญชีที่ล็อกอินจริง ปลอมชื่อคนอื่นไม่ได้)
create or replace function public.log_login(p_agent text default null)
returns void
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
begin
  if auth.uid() is null then return; end if;
  insert into public.login_events (user_id, username, display_name, role, station_code, user_agent)
  select id, username, display_name, role, station_code, left(coalesce(p_agent, ''), 300) from public.profiles where id = auth.uid();
end;
$$;
revoke all on function public.log_login(text) from public, anon;
grant execute on function public.log_login(text) to authenticated;

-- ---------- 5.9) แจ้งเตือนสถานีที่ไม่มีการอัปเดตเกณฑ์เกิน 1 เดือน ----------
alter table public.profiles add column if not exists created_at timestamptz not null default now();

-- คืนรายชื่อสถานี (ที่มีบัญชีนายสถานี) ที่ไม่มีการอัปเดตผลประเมิน/รูปหลักฐานเกิน p_days วัน
-- เจ้าหน้าที่เห็นทุกสถานี นายสถานีเห็นเฉพาะสถานีของตัวเอง
-- สถานีที่ยังไม่เคยอัปเดตเลย นับเวลาจากวันที่เปิดบัญชี
create or replace function public.stale_stations(p_days int default 30)
returns table (station_code text, display_name text, last_update timestamptz, baseline timestamptz, days_idle int, never_updated boolean)
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  with acc as (
    select p.station_code as code, min(p.created_at) as since, min(p.display_name) as dname
    from public.profiles p
    where p.role = 'staff' and p.station_code is not null
      and (public.my_role() = 'officer' or p.station_code = public.my_station())
    group by p.station_code
  ),
  act as (
    select x.code, max(x.ts) as last_ts
    from (
      select i.station_code as code, i.updated_at as ts from public.audit_items i
      union all
      select g.station_code as code, g.created_at as ts from public.audit_images g
    ) x
    group by x.code
  )
  select a.code, a.dname, t.last_ts, a.since,
         floor(extract(epoch from (now() - coalesce(t.last_ts, a.since))) / 86400)::int,
         (t.last_ts is null)
  from acc a left join act t on t.code = a.code
  where coalesce(t.last_ts, a.since) < now() - make_interval(days => p_days)
  order by coalesce(t.last_ts, a.since) asc;
$$;
revoke all on function public.stale_stations(int) from public, anon;
grant execute on function public.stale_stations(int) to authenticated;

-- ---------- 5.95) เวลาที่ติ๊กเกณฑ์ (ใช้คำนวณความเร็วและพยากรณ์) ----------
alter table public.audit_items add column if not exists checked_at timestamptz;

create or replace function public.audit_items_set_checked_at()
returns trigger
language plpgsql
as $$
declare
  v timestamptz;
begin
  if not new.checked then
    new.checked_at := null;
    return new;
  end if;
  v := now();
  if tg_op = 'UPDATE' then
    if old.checked then
      v := coalesce(old.checked_at, new.checked_at, old.updated_at, now());
    end if;
  end if;
  new.checked_at := v;
  return new;
end;
$$;

drop trigger if exists audit_items_checked_at on public.audit_items;
create trigger audit_items_checked_at before insert or update on public.audit_items
  for each row execute function public.audit_items_set_checked_at();

-- ข้อมูลที่ติ๊กไว้ก่อนหน้านี้: ใช้เวลาที่แก้ไขล่าสุดแทน
update public.audit_items set checked_at = updated_at where checked and checked_at is null;

-- ---------- 5.97) ปฏิทินนัดหมาย (เจ้าหน้าที่สร้าง/แก้ไข/ลบ — นายสถานีดูได้เฉพาะนัดหมายของสถานีตัวเอง) ----------
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null default 'other',        -- inspect, visit, training, meeting, deadline, other
  start_date date not null,
  end_date date not null,
  start_time text,
  end_time text,
  location text,
  note text,
  scope text not null default 'stations' check (scope in ('all', 'stations')),
  station_codes text[] not null default '{}',
  target_label text,
  created_by uuid default auth.uid(),
  created_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists appointments_start_idx on public.appointments (start_date);
alter table public.appointments enable row level security;
drop policy if exists appointments_select on public.appointments;
create policy appointments_select on public.appointments for select to authenticated
  using (public.my_role() = 'officer' or scope = 'all' or public.my_station() = any(station_codes));
drop policy if exists appointments_insert on public.appointments;
create policy appointments_insert on public.appointments for insert to authenticated
  with check (public.my_role() = 'officer');
drop policy if exists appointments_update on public.appointments;
create policy appointments_update on public.appointments for update to authenticated
  using (public.my_role() = 'officer') with check (public.my_role() = 'officer');
drop policy if exists appointments_delete on public.appointments;
create policy appointments_delete on public.appointments for delete to authenticated
  using (public.my_role() = 'officer');

-- ---------- 5.97) ปฏิทินนัดหมาย (เจ้าหน้าที่สร้าง/แก้ไข/ลบ — นายสถานีดูได้เฉพาะนัดหมายของสถานีตัวเอง) ----------
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null default 'other',        -- inspect, visit, training, meeting, deadline, other
  start_date date not null,
  end_date date not null,
  start_time text,
  end_time text,
  location text,
  note text,
  scope text not null default 'stations' check (scope in ('all', 'stations')),
  station_codes text[] not null default '{}',
  target_label text,
  created_by uuid default auth.uid(),
  created_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists appointments_start_idx on public.appointments (start_date);
alter table public.appointments enable row level security;
drop policy if exists appointments_select on public.appointments;
create policy appointments_select on public.appointments for select to authenticated
  using (public.my_role() = 'officer' or scope = 'all' or public.my_station() = any(station_codes));
drop policy if exists appointments_insert on public.appointments;
create policy appointments_insert on public.appointments for insert to authenticated
  with check (public.my_role() = 'officer');
drop policy if exists appointments_update on public.appointments;
create policy appointments_update on public.appointments for update to authenticated
  using (public.my_role() = 'officer') with check (public.my_role() = 'officer');
drop policy if exists appointments_delete on public.appointments;
create policy appointments_delete on public.appointments for delete to authenticated
  using (public.my_role() = 'officer');

-- ---------- 5.98) ข้อร้องเรียน + รูปหลักฐาน (เจ้าหน้าที่เห็นทุกสถานีและเปลี่ยนสถานะได้ — นายสถานีเห็นและแจ้งได้เฉพาะสถานีตัวเอง) ----------
create sequence if not exists public.complaint_no_seq start 1043;
create table if not exists public.complaints (
  id uuid primary key default gen_random_uuid(),
  ticket_no text unique,
  station_code text not null,
  type text not null,
  description text not null,
  status text not null default 'new' check (status in ('new', 'progress', 'done')),
  images jsonb not null default '[]'::jsonb,      -- [{name, path, url}] (ไฟล์อยู่ใน bucket gecc-files/complaints/...)
  created_by uuid default auth.uid(),
  created_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists complaints_station_idx on public.complaints (station_code);
create or replace function public.complaints_set_no() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.ticket_no is null then new.ticket_no := 'TK-' || nextval('public.complaint_no_seq'); end if;
  return new;
end $$;
drop trigger if exists complaints_set_no on public.complaints;
create trigger complaints_set_no before insert on public.complaints
  for each row execute function public.complaints_set_no();
alter table public.complaints enable row level security;
drop policy if exists complaints_select on public.complaints;
create policy complaints_select on public.complaints for select to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station());
drop policy if exists complaints_insert on public.complaints;
create policy complaints_insert on public.complaints for insert to authenticated
  with check (public.my_role() = 'officer' or station_code = public.my_station());
drop policy if exists complaints_update on public.complaints;
create policy complaints_update on public.complaints for update to authenticated
  using (public.my_role() = 'officer') with check (public.my_role() = 'officer');
drop policy if exists complaints_delete on public.complaints;
create policy complaints_delete on public.complaints for delete to authenticated
  using (public.my_role() = 'officer');

-- ---------- 6) ผูกบัญชีทดสอบกับสิทธิ์ ----------
-- ต้องสร้างผู้ใช้ใน Authentication → Users ก่อน (ดูคู่มือ) แล้วค่อยรันส่วนนี้ (หรือรันทั้งไฟล์ซ้ำ)
-- อีเมลของแต่ละบัญชี = รหัสผู้ใช้ (ตัวพิมพ์เล็ก) + @gecc.app   เช่น  bkk-004@gecc.app
insert into public.profiles (id, username, display_name, role, station_code)
select id, 'BKK-004', 'นายสถานีกรุงเทพ', 'staff', '1001' from auth.users where email = 'bkk-004@gecc.app'
on conflict (id) do update set username = excluded.username, display_name = excluded.display_name, role = excluded.role, station_code = excluded.station_code;

insert into public.profiles (id, username, display_name, role, station_code)
select id, 'G-10-458821', 'เจ้าหน้าที่ GECC (คณะกรรมการ)', 'officer', null from auth.users where email = 'g-10-458821@gecc.app'
on conflict (id) do update set username = excluded.username, display_name = excluded.display_name, role = excluded.role, station_code = excluded.station_code;

-- ตัวอย่างการเพิ่มสถานีอื่น (สร้างผู้ใช้ nma-022@gecc.app ใน Authentication ก่อน):
-- insert into public.profiles (id, username, display_name, role, station_code)
-- select id, 'NMA-022', 'นายสถานีนครราชสีมา', 'staff', '2114' from auth.users where email = 'nma-022@gecc.app'
-- on conflict (id) do update set username = excluded.username, display_name = excluded.display_name, role = excluded.role, station_code = excluded.station_code;


-- ---------- 7) หน้านวัตกรรมรายสถานี (innovation_pages) ----------
-- เนื้อหาหน้า "นวัตกรรม" ของแต่ละสถานี (บล็อก กราฟ ข้อความ รูป) เก็บเป็น jsonb 1 แถวต่อสถานี
-- เจ้าหน้าที่ดู/แก้ไขได้ทุกสถานี, นายสถานีดู/แก้ไขได้เฉพาะสถานีของตัวเอง (รูปเก็บใน bucket gecc-files/innovation/...)
create table if not exists public.innovation_pages (
  station_code text primary key,
  content jsonb not null default '{}'::jsonb,
  updated_by uuid,
  updated_by_name text,
  updated_at timestamptz not null default now()
);
alter table public.innovation_pages enable row level security;
drop policy if exists innovation_select on public.innovation_pages;
create policy innovation_select on public.innovation_pages for select to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station());
drop policy if exists innovation_insert on public.innovation_pages;
create policy innovation_insert on public.innovation_pages for insert to authenticated
  with check (public.my_role() = 'officer' or station_code = public.my_station());
drop policy if exists innovation_update on public.innovation_pages;
create policy innovation_update on public.innovation_pages for update to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station())
  with check (public.my_role() = 'officer' or station_code = public.my_station());
drop policy if exists innovation_delete on public.innovation_pages;
create policy innovation_delete on public.innovation_pages for delete to authenticated
  using (public.my_role() = 'officer');


-- ---------- 8) สถานีที่เจ้าหน้าที่เพิ่มเอง (custom_stations) ----------
-- ใช้กับปุ่ม "＋ เพิ่มสถานี" ในหน้ารายสถานี: ทุกคนที่ล็อกอินอ่านได้, เฉพาะเจ้าหน้าที่เพิ่ม/แก้ไข/ลบได้
create table if not exists public.custom_stations (
  code text primary key,
  data jsonb not null default '{}'::jsonb,
  created_by uuid,
  updated_at timestamptz not null default now()
);
alter table public.custom_stations enable row level security;
drop policy if exists custom_stations_select on public.custom_stations;
create policy custom_stations_select on public.custom_stations for select to authenticated using (true);
drop policy if exists custom_stations_insert on public.custom_stations;
create policy custom_stations_insert on public.custom_stations for insert to authenticated with check (public.my_role() = 'officer');
drop policy if exists custom_stations_update on public.custom_stations;
create policy custom_stations_update on public.custom_stations for update to authenticated
  using (public.my_role() = 'officer') with check (public.my_role() = 'officer');
drop policy if exists custom_stations_delete on public.custom_stations;
create policy custom_stations_delete on public.custom_stations for delete to authenticated using (public.my_role() = 'officer');


-- ---------- 9) ความพึงพอใจของผู้ใช้บริการ (satisfaction_ratings) ----------
-- ผู้โดยสารสแกน QR → หน้า rate.html (ไม่ต้องล็อกอิน) บันทึกคะแนน 1–5 ของสถานีนั้น
-- anon: เพิ่มได้อย่างเดียว (อ่าน/แก้/ลบไม่ได้) | เจ้าหน้าที่: อ่านทุกสถานี | นายสถานี: อ่านเฉพาะสถานีตัวเอง
create table if not exists public.satisfaction_ratings (
  id uuid primary key default gen_random_uuid(),
  station_code text not null check (station_code ~ '^[0-9]{4}$'),
  score smallint not null check (score between 1 and 5),
  comment text check (comment is null or char_length(comment) <= 300),
  created_at timestamptz not null default now()
);
create index if not exists satisfaction_ratings_idx on public.satisfaction_ratings (station_code, created_at desc);
alter table public.satisfaction_ratings enable row level security;
grant insert on public.satisfaction_ratings to anon, authenticated;
grant select, delete on public.satisfaction_ratings to authenticated;
drop policy if exists sat_insert on public.satisfaction_ratings;
create policy sat_insert on public.satisfaction_ratings for insert to anon, authenticated
  with check (station_code ~ '^[0-9]{4}$' and score between 1 and 5);
drop policy if exists sat_select on public.satisfaction_ratings;
create policy sat_select on public.satisfaction_ratings for select to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station());
drop policy if exists sat_delete on public.satisfaction_ratings;
create policy sat_delete on public.satisfaction_ratings for delete to authenticated
  using (public.my_role() = 'officer');


-- ---------- 10) แผนงาน (plans) ----------
-- แผนภูมิแกนต์ของแต่ละสถานี (owner_code = รหัสสถานี 4 หลัก) และแผนของเจ้าหน้าที่ส่วนกลาง (owner_code = 'HQ')
-- นายสถานี: ดู/สร้าง/แก้ไข/ลบ เฉพาะแผนของสถานีตัวเอง | เจ้าหน้าที่: ดูได้ทุกแผน, สร้าง/แก้ไข/ลบ เฉพาะแผน HQ
create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  owner_code text not null check (owner_code ~ '^([0-9]{4}|HQ)$'),
  title text not null default 'แผนงาน' check (char_length(title) <= 200),
  content jsonb not null default '{}'::jsonb,
  created_by uuid,
  created_by_name text,
  updated_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists plans_owner_idx on public.plans (owner_code);
alter table public.plans enable row level security;
drop policy if exists plans_select on public.plans;
create policy plans_select on public.plans for select to authenticated
  using (public.my_role() = 'officer' or owner_code = public.my_station());
drop policy if exists plans_insert on public.plans;
create policy plans_insert on public.plans for insert to authenticated
  with check ((public.my_role() = 'officer' and owner_code = 'HQ') or (public.my_role() = 'staff' and owner_code = public.my_station()));
drop policy if exists plans_update on public.plans;
create policy plans_update on public.plans for update to authenticated
  using ((public.my_role() = 'officer' and owner_code = 'HQ') or (public.my_role() = 'staff' and owner_code = public.my_station()))
  with check ((public.my_role() = 'officer' and owner_code = 'HQ') or (public.my_role() = 'staff' and owner_code = public.my_station()));
drop policy if exists plans_delete on public.plans;
create policy plans_delete on public.plans for delete to authenticated
  using ((public.my_role() = 'officer' and owner_code = 'HQ') or (public.my_role() = 'staff' and owner_code = public.my_station()));


-- ---------- 11) เจ้าหน้าที่เฉพาะสาย (line-scoped officers) ----------
-- สาย: 0=เหนือ 1=ตะวันออกเฉียงเหนือ 2=ตะวันออก 3=ใต้ 4=แม่กลอง
-- profiles.lines = null  -> เจ้าหน้าที่ดูแลทุกสาย (ค่าเดิมของบัญชีเดิมทั้งหมด)
-- profiles.lines = {0,3} -> เห็นเฉพาะสถานีที่อยู่ในสายเหนือหรือสายใต้ (สถานีที่คร่อมหลายสายนับด้วย)
alter table public.profiles add column if not exists lines int[];

create table if not exists public.station_lines (
  code text primary key,
  lines int[] not null default '{}'
);
alter table public.station_lines enable row level security;
drop policy if exists station_lines_select on public.station_lines;
create policy station_lines_select on public.station_lines for select to authenticated using (true);

insert into public.station_lines (code, lines) values ('1001','{0,2}'),('1004','{0}'),('1007','{0,3}'),('1000','{0}'),('1011','{0}'),('1015','{0}'),('1017','{0}'),('1021','{0}'),('1022','{0}'),('1024','{0}'),('1026','{0}'),('1028','{0}'),('1029','{0}'),('1031','{0}'),('1032','{0}'),('1033','{0}'),('1035','{0}'),('1036','{0,1}'),('1037','{0}'),('1039','{0}'),('1041','{0}'),('1045','{0}'),('1047','{0}'),('1048','{0}'),('1050','{0}'),('1051','{0}'),('1053','{0}'),('1055','{0}'),('1056','{0}'),('1058','{0}'),('1061','{0}'),('1063','{0}'),('1066','{0}'),('1067','{0}'),('1069','{0}'),('1070','{0}'),('1072','{0}'),('1074','{0}'),('1076','{0}'),('1079','{0}'),('1082','{0}'),('1083','{0}'),('1226','{0}'),('1084','{0}'),('1086','{0}'),('1088','{0}'),('1091','{0}'),('1093','{0}'),('1095','{0}'),('1097','{0}'),('1099','{0}'),('1101','{0}'),('1103','{0}'),('1105','{0}'),('1107','{0}'),('1109','{0}'),('1111','{0}'),('1112','{0}'),('1114','{0}'),('1116','{0}'),('1118','{0}'),('1119','{0}'),('1121','{0}'),('1122','{0}'),('1125','{0}'),('1127','{0}'),('1130','{0}'),('1131','{0}'),('1134','{0}'),('1136','{0}'),('1137','{0}'),('1144','{0}'),('1146','{0}'),('1148','{0}'),('1150','{0}'),('1151','{0}'),('1154','{0}'),('1157','{0}'),('1160','{0}'),('1164','{0}'),('1165','{0}'),('1167','{0}'),('1172','{0}'),('1176','{0}'),('1180','{0}'),('1182','{0}'),('1184','{0}'),('1187','{0}'),('1189','{0}'),('1192','{0}'),('1193','{0}'),('1196','{0}'),('1198','{0}'),('1201','{0}'),('1204','{0}'),('1206','{0}'),('1208','{0}'),('1212','{0}'),('1216','{0}'),('1218','{0}') on conflict (code) do update set lines = excluded.lines;
insert into public.station_lines (code, lines) values ('1220','{0}'),('1222','{0}'),('1139','{0}'),('1143','{0}'),('2001','{1}'),('2002','{1}'),('2004','{1}'),('2005','{1}'),('2007','{1}'),('2009','{1}'),('2011','{1,2}'),('2082','{1}'),('2083','{1}'),('2084','{1}'),('2086','{1}'),('2088','{1}'),('2089','{1}'),('2091','{1}'),('2093','{1}'),('2095','{1}'),('2096','{1}'),('2097','{1}'),('2100','{1}'),('2101','{1}'),('2102','{1}'),('2103','{1}'),('2105','{1}'),('2107','{1}'),('2109','{1}'),('2111','{1}'),('2113','{1}'),('2114','{1}'),('2115','{1}'),('2211','{1}'),('2213','{1}'),('2215','{1}'),('2217','{1}'),('2220','{1}'),('2222','{1}'),('2224','{1}'),('2227','{1}'),('2229','{1}'),('2231','{1}'),('2233','{1}'),('2234','{1}'),('2236','{1}'),('2239','{1}'),('2243','{1}'),('2244','{1}'),('2246','{1}'),('2248','{1}'),('2250','{1}'),('2252','{1}'),('2254','{1}'),('2256','{1}'),('2258','{1}'),('2261','{1}'),('2264','{1}'),('2267','{1}'),('2270','{1}'),('2273','{1}'),('2277','{1}'),('2279','{1}'),('2281','{1}'),('2285','{1}'),('2288','{1}'),('2290','{1}'),('2117','{1}'),('2120','{1}'),('2121','{1}'),('2122','{1}'),('2124','{1}'),('2126','{1}'),('2128','{1}'),('2129','{1}'),('2131','{1}'),('2133','{1}'),('2136','{1}'),('2139','{1}'),('2142','{1}'),('2144','{1}'),('2149','{1}'),('2152','{1}'),('2156','{1}'),('2160','{1}'),('2163','{1}'),('2166','{1}'),('2170','{1}'),('2172','{1}'),('2174','{1}'),('2177','{1}'),('2181','{1}'),('2183','{1}'),('2186','{1}'),('2188','{1}'),('2190','{1}'),('2194','{1}'),('2195','{1}'),('2201','{1}'),('2207','{1}') on conflict (code) do update set lines = excluded.lines;
insert into public.station_lines (code, lines) values ('2209','{1}'),('2012','{1}'),('2017','{1}'),('2020','{1}'),('2024','{1}'),('2026','{1}'),('2033','{1}'),('2038','{1}'),('2042','{1}'),('2045','{1}'),('2049','{1}'),('2052','{1}'),('2057','{1}'),('2062','{1}'),('2066','{1}'),('2072','{1}'),('2076','{1}'),('3001','{2}'),('3009','{2}'),('3010','{2}'),('3012','{2}'),('3014','{2}'),('3015','{2}'),('3017','{2}'),('3019','{2}'),('3021','{2}'),('3023','{2}'),('3055','{2}'),('3057','{2}'),('3059','{2}'),('3061','{2}'),('3064','{2}'),('3066','{2}'),('3068','{2}'),('3070','{2}'),('3072','{2}'),('3075','{2}'),('3078','{2}'),('3083','{2}'),('3087','{2}'),('3094','{2}'),('3100','{2}'),('3130','{2}'),('3118','{2}'),('3120','{2}'),('3121','{2}'),('3122','{2}'),('3026','{2}'),('3029','{2}'),('3032','{2}'),('3034','{2}'),('3036','{2}'),('3039','{2}'),('3041','{2}'),('3043','{2}'),('3045','{2}'),('3047','{2}'),('3048','{2}'),('3049','{2}'),('3110','{2}'),('3115','{2}'),('3002','{2}'),('4005','{3}'),('4004','{3}'),('4002','{3}'),('4008','{3}'),('4009','{3}'),('4010','{3}'),('4012','{3}'),('4013','{3}'),('4014','{3}'),('4015','{3}'),('4016','{3}'),('4018','{3}'),('4019','{3}'),('4020','{3}'),('4079','{3}'),('4081','{3}'),('4082','{3}'),('4083','{3}'),('4085','{3}'),('4087','{3}'),('4089','{3}'),('4090','{3}'),('4091','{3}'),('4093','{3}'),('4095','{3}'),('4097','{3}'),('4098','{3}'),('4099','{3}'),('4101','{3}'),('4104','{3}'),('4105','{3}'),('4107','{3}'),('4108','{3}'),('4111','{3}'),('4114','{3}'),('4115','{3}'),('4118','{3}'),('4119','{3}') on conflict (code) do update set lines = excluded.lines;
insert into public.station_lines (code, lines) values ('4120','{3}'),('4121','{3}'),('4123','{3}'),('4124','{3}'),('4126','{3}'),('4128','{3}'),('4130','{3}'),('4133','{3}'),('4135','{3}'),('4138','{3}'),('4140','{3}'),('4142','{3}'),('4146','{3}'),('4149','{3}'),('4153','{3}'),('4158','{3}'),('4161','{3}'),('4163','{3}'),('4165','{3}'),('4167','{3}'),('4169','{3}'),('4172','{3}'),('4175','{3}'),('4178','{3}'),('4179','{3}'),('4181','{3}'),('4182','{3}'),('4184','{3}'),('4186','{3}'),('4187','{3}'),('4189','{3}'),('4191','{3}'),('4194','{3}'),('4196','{3}'),('4199','{3}'),('4201','{3}'),('4203','{3}'),('4205','{3}'),('4208','{3}'),('4210','{3}'),('4212','{3}'),('4213','{3}'),('4215','{3}'),('4218','{3}'),('4221','{3}'),('4224','{3}'),('4226','{3}'),('4227','{3}'),('4229','{3}'),('4239','{3}'),('4241','{3}'),('4245','{3}'),('4247','{3}'),('4249','{3}'),('4250','{3}'),('4253','{3}'),('4255','{3}'),('4257','{3}'),('4258','{3}'),('4259','{3}'),('4261','{3}'),('4262','{3}'),('4264','{3}'),('4266','{3}'),('4268','{3}'),('4269','{3}'),('4270','{3}'),('4295','{3}'),('4297','{3}'),('4299','{3}'),('4300','{3}'),('4310','{3}'),('4312','{3}'),('4315','{3}'),('4317','{3}'),('4318','{3}'),('4319','{3}'),('4321','{3}'),('4325','{3}'),('4328','{3}'),('4330','{3}'),('4331','{3}'),('4334','{3}'),('4336','{3}'),('4338','{3}'),('4340','{3}'),('4342','{3}'),('4344','{3}'),('4345','{3}'),('4347','{3}'),('4377','{3}'),('4381','{3}'),('4384','{3}'),('4386','{3}'),('4388','{3}'),('4391','{3}'),('4393','{3}'),('4395','{3}'),('4397','{3}'),('4437','{3}') on conflict (code) do update set lines = excluded.lines;
insert into public.station_lines (code, lines) values ('4399','{3}'),('4400','{3}'),('4402','{3}'),('4405','{3}'),('4408','{3}'),('4409','{3}'),('4411','{3}'),('4414','{3}'),('4416','{3}'),('4419','{3}'),('4421','{3}'),('4423','{3}'),('4424','{3}'),('4427','{3}'),('4428','{3}'),('4432','{3}'),('4368','{3}'),('4373','{3}'),('4374','{3}'),('4042','{3}'),('4044','{3}'),('4045','{3}'),('4048','{3}'),('4051','{3}'),('4057','{3}'),('4063','{3}'),('4069','{3}'),('4073','{3}'),('4077','{3}'),('4238','{3}'),('4272','{3}'),('4281','{3}'),('4289','{3}'),('4294','{3}'),('4302','{3}'),('4303','{3}'),('4308','{3}'),('5001','{4}'),('5003','{4}'),('5008','{4}'),('5012','{4}'),('5018','{4}'),('5019','{4}'),('5032','{4}') on conflict (code) do update set lines = excluded.lines;

create or replace function public.my_lines() returns int[]
language sql stable security definer set search_path = public as $$
  select lines from public.profiles where id = auth.uid()
$$;
grant execute on function public.my_lines() to authenticated;

-- สถานีนี้อยู่ในสายของสถานี (รวมสถานีที่เจ้าหน้าที่เพิ่มเองใน custom_stations)
create or replace function public.station_in_lines(p_code text, p_lines int[]) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(
    (select l.lines && p_lines from public.station_lines l where l.code = p_code),
    (select exists (select 1 from jsonb_array_elements_text(coalesce(c.data->'lines','[]'::jsonb)) e where e::int = any(p_lines))
       from public.custom_stations c where c.code = p_code),
    false)
$$;
grant execute on function public.station_in_lines(text, int[]) to authenticated;

-- เจ้าหน้าที่ที่ดูแลสถานีนี้ได้หรือไม่ (ทุกสาย หรือสายตรงกับสถานี)
create or replace function public.officer_sees(p_code text) returns boolean
language sql stable security definer set search_path = public as $$
  select public.my_role() = 'officer'
     and (public.my_lines() is null or public.station_in_lines(p_code, public.my_lines()))
$$;
grant execute on function public.officer_sees(text) to authenticated;

create or replace function public.is_all_lines_officer() returns boolean
language sql stable security definer set search_path = public as $$
  select public.my_role() = 'officer' and public.my_lines() is null
$$;
grant execute on function public.is_all_lines_officer() to authenticated;

-- โปรไฟล์: เจ้าหน้าที่ทุกสายเห็นทุกคน, เจ้าหน้าที่เฉพาะสายเห็นเจ้าหน้าที่ทุกคน + นายสถานีในสายตัวเอง,
-- นายสถานีเห็นตัวเอง + เจ้าหน้าที่ทุกสาย + เจ้าหน้าที่ที่ดูแลสายของสถานีตน (ใช้แสดงรายชื่อผู้ติดต่อในแชท)
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select to authenticated using (
  id = auth.uid()
  or (public.my_role() = 'officer' and (role = 'officer' or public.officer_sees(station_code)))
  or (public.my_role() = 'staff' and role = 'officer'
      and (lines is null or public.station_in_lines(public.my_station(), lines)))
);

-- ---- นโยบายรายสถานี: เปลี่ยน "officer เห็นทั้งหมด" เป็น officer_sees(station_code) ----
drop policy if exists station_photos_all on public.station_photos;
create policy station_photos_all on public.station_photos for all to authenticated
  using (public.officer_sees(station_code) or station_code = public.my_station())
  with check (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists audit_items_all on public.audit_items;
create policy audit_items_all on public.audit_items for all to authenticated
  using (public.officer_sees(station_code) or station_code = public.my_station())
  with check (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists audit_images_all on public.audit_images;
create policy audit_images_all on public.audit_images for all to authenticated
  using (public.officer_sees(station_code) or station_code = public.my_station())
  with check (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists audit_meta_all on public.audit_meta;
create policy audit_meta_all on public.audit_meta for all to authenticated
  using (public.officer_sees(station_code) or station_code = public.my_station())
  with check (public.officer_sees(station_code) or station_code = public.my_station());

drop policy if exists chat_messages_select on public.chat_messages;
create policy chat_messages_select on public.chat_messages for select to authenticated
  using (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists chat_messages_insert on public.chat_messages;
create policy chat_messages_insert on public.chat_messages for insert to authenticated
  with check (
    (public.officer_sees(station_code) and sender_role = 'officer')
    or (public.my_role() = 'staff' and station_code = public.my_station() and sender_role in ('staff','system'))
  );
drop policy if exists chat_reads_select on public.chat_reads;
create policy chat_reads_select on public.chat_reads for select to authenticated
  using (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists chat_reads_insert on public.chat_reads;
create policy chat_reads_insert on public.chat_reads for insert to authenticated
  with check ((public.officer_sees(station_code) and side = 'officer')
           or (public.my_role() = 'staff' and station_code = public.my_station() and side = 'staff'));
drop policy if exists chat_reads_update on public.chat_reads;
create policy chat_reads_update on public.chat_reads for update to authenticated
  using ((public.officer_sees(station_code) and side = 'officer')
      or (public.my_role() = 'staff' and station_code = public.my_station() and side = 'staff'))
  with check ((public.officer_sees(station_code) and side = 'officer')
           or (public.my_role() = 'staff' and station_code = public.my_station() and side = 'staff'));

drop policy if exists complaints_select on public.complaints;
create policy complaints_select on public.complaints for select to authenticated
  using (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists complaints_insert on public.complaints;
create policy complaints_insert on public.complaints for insert to authenticated
  with check (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists complaints_update on public.complaints;
create policy complaints_update on public.complaints for update to authenticated
  using (public.officer_sees(station_code)) with check (public.officer_sees(station_code));
drop policy if exists complaints_delete on public.complaints;
create policy complaints_delete on public.complaints for delete to authenticated
  using (public.officer_sees(station_code));

drop policy if exists innovation_select on public.innovation_pages;
create policy innovation_select on public.innovation_pages for select to authenticated
  using (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists innovation_insert on public.innovation_pages;
create policy innovation_insert on public.innovation_pages for insert to authenticated
  with check (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists innovation_update on public.innovation_pages;
create policy innovation_update on public.innovation_pages for update to authenticated
  using (public.officer_sees(station_code) or station_code = public.my_station())
  with check (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists innovation_delete on public.innovation_pages;
create policy innovation_delete on public.innovation_pages for delete to authenticated
  using (public.officer_sees(station_code));

drop policy if exists sat_select on public.satisfaction_ratings;
create policy sat_select on public.satisfaction_ratings for select to authenticated
  using (public.officer_sees(station_code) or station_code = public.my_station());
drop policy if exists sat_delete on public.satisfaction_ratings;
create policy sat_delete on public.satisfaction_ratings for delete to authenticated
  using (public.officer_sees(station_code));

-- แผนงาน: เจ้าหน้าที่เห็นแผนของสถานีในสายตัวเอง + แผนส่วนกลาง (HQ)
drop policy if exists plans_select on public.plans;
create policy plans_select on public.plans for select to authenticated
  using ((public.my_role() = 'officer' and (owner_code = 'HQ' or public.officer_sees(owner_code))) or owner_code = public.my_station());

-- สถานีที่เจ้าหน้าที่เพิ่มเอง: เฉพาะเจ้าหน้าที่ทุกสายเพิ่ม/แก้/ลบได้
drop policy if exists custom_stations_insert on public.custom_stations;
create policy custom_stations_insert on public.custom_stations for insert to authenticated with check (public.is_all_lines_officer());
drop policy if exists custom_stations_update on public.custom_stations;
create policy custom_stations_update on public.custom_stations for update to authenticated
  using (public.is_all_lines_officer()) with check (public.is_all_lines_officer());
drop policy if exists custom_stations_delete on public.custom_stations;
create policy custom_stations_delete on public.custom_stations for delete to authenticated using (public.is_all_lines_officer());

-- รหัสผ่านที่เก็บไว้ดู: เฉพาะเจ้าหน้าที่ทุกสาย
drop policy if exists account_passwords_select on public.account_passwords;
create policy account_passwords_select on public.account_passwords for select to authenticated
  using (public.is_all_lines_officer());

-- ---- สร้างบัญชี: เพิ่มพารามิเตอร์ p_lines (null = ทุกสาย) ----
drop function if exists public._admin_create_one(text, text, text, text, text);
create or replace function public._admin_create_one(p_username text, p_password text, p_display text, p_role text, p_station text, p_lines int[] default null)
returns uuid
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  v_id uuid := gen_random_uuid();
  v_user text := upper(btrim(p_username));
  v_email text := lower(regexp_replace(btrim(p_username), '\s+', '', 'g')) || '@gecc.app';
  v_lines int[] := case when p_role = 'officer' and p_lines is not null and cardinality(p_lines) > 0 and cardinality(p_lines) < 5 then p_lines else null end;
begin
  if v_user = '' then raise exception 'ต้องระบุรหัสผู้ใช้'; end if;
  if p_password is null or length(p_password) < 6 then raise exception 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร'; end if;
  if p_role not in ('staff', 'officer') then raise exception 'บทบาทไม่ถูกต้อง'; end if;
  if p_role = 'staff' and coalesce(btrim(p_station), '') = '' then raise exception 'ต้องระบุรหัสสถานี'; end if;
  if v_lines is not null and exists (select 1 from unnest(v_lines) x where x < 0 or x > 4) then raise exception 'รหัสสายไม่ถูกต้อง'; end if;
  if exists (select 1 from auth.users where email = v_email) then raise exception 'มีรหัสผู้ใช้นี้อยู่แล้ว'; end if;

  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change,
    email_change_token_current, phone_change, phone_change_token, reauthentication_token
  ) values (
    '00000000-0000-0000-0000-000000000000', v_id, 'authenticated', 'authenticated', v_email,
    crypt(p_password, gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}'::jsonb, '{}'::jsonb, now(), now(),
    '', '', '', '', '', '', '', ''
  );

  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), v_id, v_id::text,
          jsonb_build_object('sub', v_id::text, 'email', v_email, 'email_verified', true),
          'email', now(), now(), now());

  insert into public.profiles (id, username, display_name, role, station_code, lines)
  values (v_id, v_user, nullif(btrim(p_display), ''), p_role, case when p_role = 'staff' then btrim(p_station) else null end, v_lines);

  insert into public.account_passwords (user_id, password, updated_by) values (v_id, p_password, 'admin');
  return v_id;
end;
$$;

create or replace function public.admin_create_accounts(items jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  it jsonb;
  res jsonb := '[]'::jsonb;
  v_lines int[];
begin
  -- เฉพาะเจ้าหน้าที่ทุกสายจัดการบัญชีได้ (เจ้าหน้าที่เฉพาะสายสร้าง/แก้บัญชีไม่ได้)
  if not public.is_all_lines_officer() then raise exception 'เฉพาะเจ้าหน้าที่ที่ดูแลทุกสายเท่านั้น'; end if;
  for it in select * from jsonb_array_elements(items) loop
    begin
      v_lines := null;
      if jsonb_typeof(it->'lines') = 'array' and jsonb_array_length(it->'lines') > 0 then
        select array_agg(x::int order by x::int) into v_lines from jsonb_array_elements_text(it->'lines') x;
      end if;
      perform public._admin_create_one(it->>'username', it->>'password', it->>'display', it->>'role', it->>'station', v_lines);
      res := res || jsonb_build_array(jsonb_build_object('username', it->>'username', 'ok', true));
    exception when others then
      res := res || jsonb_build_array(jsonb_build_object('username', it->>'username', 'ok', false, 'error', sqlerrm));
    end;
  end loop;
  return res;
end;
$$;
revoke all on function public.admin_create_accounts(jsonb) from public, anon;
grant execute on function public.admin_create_accounts(jsonb) to authenticated;

-- แก้สายที่ดูแลของเจ้าหน้าที่ (p_lines = null หรือ {} -> ทุกสาย)
create or replace function public.admin_set_officer_lines(p_user uuid, p_lines int[])
returns void
language plpgsql
security definer
set search_path = public
as $$
declare v_lines int[] := case when p_lines is not null and cardinality(p_lines) > 0 and cardinality(p_lines) < 5 then p_lines else null end;
begin
  if not public.is_all_lines_officer() then raise exception 'เฉพาะเจ้าหน้าที่ที่ดูแลทุกสายเท่านั้น'; end if;
  if v_lines is not null and exists (select 1 from unnest(v_lines) x where x < 0 or x > 4) then raise exception 'รหัสสายไม่ถูกต้อง'; end if;
  update public.profiles set lines = v_lines where id = p_user and role = 'officer';
  if not found then raise exception 'ไม่พบบัญชีเจ้าหน้าที่'; end if;
end;
$$;
revoke all on function public.admin_set_officer_lines(uuid, int[]) from public, anon;
grant execute on function public.admin_set_officer_lines(uuid, int[]) to authenticated;

-- รีเซ็ตรหัส / ลบบัญชี / ล้างรหัสที่เก็บไว้: เฉพาะเจ้าหน้าที่ทุกสาย
do $do$
declare f text;
begin
  for f in select pg_get_functiondef('public.admin_reset_password(uuid,text)'::regprocedure)
           union all select pg_get_functiondef('public.admin_delete_account(uuid)'::regprocedure)
           union all select pg_get_functiondef('public.admin_clear_passwords()'::regprocedure)
  loop
    execute replace(f, 'if public.my_role() is distinct from ''officer'' then', 'if not public.is_all_lines_officer() then');
  end loop;
end
$do$;

-- สถานีที่ไม่อัปเดต: เจ้าหน้าที่เห็นเฉพาะสถานีในสายตัวเอง
create or replace function public.stale_stations(p_days int default 30)
returns table (station_code text, display_name text, last_update timestamptz, baseline timestamptz, days_idle int, never_updated boolean)
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  with acc as (
    select p.station_code as code, min(p.created_at) as since, min(p.display_name) as dname
    from public.profiles p
    where p.role = 'staff' and p.station_code is not null
      and (public.officer_sees(p.station_code) or p.station_code = public.my_station())
    group by p.station_code
  ),
  act as (
    select x.code, max(x.ts) as last_ts
    from (
      select i.station_code as code, i.updated_at as ts from public.audit_items i
      union all
      select g.station_code as code, g.created_at as ts from public.audit_images g
    ) x
    group by x.code
  )
  select a.code, a.dname, t.last_ts, a.since,
         floor(extract(epoch from (now() - coalesce(t.last_ts, a.since))) / 86400)::int,
         (t.last_ts is null)
  from acc a left join act t on t.code = a.code
  where coalesce(t.last_ts, a.since) < now() - make_interval(days => p_days)
  order by coalesce(t.last_ts, a.since) asc;
$$;
revoke all on function public.stale_stations(int) from public, anon;
grant execute on function public.stale_stations(int) to authenticated;

-- ---------- 5.98) ระบบส่งผลประเมิน/ตรวจรับรอง · รอบและกำหนดส่ง · งานแก้ไข (รันซ้ำได้ ไม่กระทบข้อมูลเดิม) ----------
-- รอบประเมิน: เจ้าหน้าที่สร้าง/แก้/ลบ, ทุกคนอ่านได้
create table if not exists public.flow_rounds (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  due_date date not null,
  note text,
  closed boolean not null default false,
  created_by_name text,
  created_at timestamptz not null default now()
);
alter table public.flow_rounds enable row level security;
drop policy if exists flow_rounds_select on public.flow_rounds;
create policy flow_rounds_select on public.flow_rounds for select to authenticated using (true);
drop policy if exists flow_rounds_write on public.flow_rounds;
create policy flow_rounds_write on public.flow_rounds for all to authenticated
  using (public.my_role() = 'officer') with check (public.my_role() = 'officer');

-- การส่งผลประเมิน: 1 สถานี / 1 รอบ / 1 แถว
create table if not exists public.flow_submissions (
  id uuid primary key default gen_random_uuid(),
  round_id uuid not null references public.flow_rounds(id) on delete cascade,
  station_code text not null,
  status text not null default 'submitted' check (status in ('submitted', 'approved', 'returned')),
  score numeric,
  level int,
  passed boolean not null default false,
  submitted_at timestamptz,
  submitted_by_name text,
  reviewed_at timestamptz,
  reviewed_by_name text,
  review_note text,
  resubmits int not null default 0,
  unique (round_id, station_code)
);
alter table public.flow_submissions enable row level security;
drop policy if exists flow_sub_select on public.flow_submissions;
create policy flow_sub_select on public.flow_submissions for select to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station());
-- นายสถานีส่ง/ส่งซ้ำได้เฉพาะสถานีตัวเอง และตั้งได้แค่สถานะ "submitted" (รับรอง/ส่งกลับ ทำได้เฉพาะเจ้าหน้าที่)
drop policy if exists flow_sub_insert on public.flow_submissions;
create policy flow_sub_insert on public.flow_submissions for insert to authenticated
  with check (public.my_role() = 'officer' or (station_code = public.my_station() and status = 'submitted'));
drop policy if exists flow_sub_update on public.flow_submissions;
create policy flow_sub_update on public.flow_submissions for update to authenticated
  using (public.my_role() = 'officer' or (station_code = public.my_station() and status in ('returned', 'submitted')))
  with check (public.my_role() = 'officer' or (station_code = public.my_station() and status = 'submitted'));
drop policy if exists flow_sub_delete on public.flow_submissions;
create policy flow_sub_delete on public.flow_submissions for delete to authenticated
  using (public.my_role() = 'officer');

-- งานแก้ไขหลังตรวจ: เจ้าหน้าที่สร้าง, นายสถานีอัปเดตสถานะ/แนบรูปของสถานีตัวเอง
create table if not exists public.flow_actions (
  id uuid primary key default gen_random_uuid(),
  station_code text not null,
  round_id uuid references public.flow_rounds(id) on delete set null,
  item_key text not null,
  item_label text,
  reason text,
  owner text,
  due_date date,
  status text not null default 'open' check (status in ('open', 'doing', 'done', 'verified')),
  photo text,
  done_note text,
  created_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  verified_at timestamptz
);
create index if not exists flow_actions_station_idx on public.flow_actions (station_code);
alter table public.flow_actions enable row level security;
drop policy if exists flow_act_select on public.flow_actions;
create policy flow_act_select on public.flow_actions for select to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station());
drop policy if exists flow_act_insert on public.flow_actions;
create policy flow_act_insert on public.flow_actions for insert to authenticated
  with check (public.my_role() = 'officer');
drop policy if exists flow_act_update on public.flow_actions;
create policy flow_act_update on public.flow_actions for update to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station())
  with check (public.my_role() = 'officer' or (station_code = public.my_station() and status <> 'verified'));
drop policy if exists flow_act_delete on public.flow_actions;
create policy flow_act_delete on public.flow_actions for delete to authenticated
  using (public.my_role() = 'officer');

-- ---------- 5.99) ส่วนเพิ่มเติม: เตือนนัดหมายตามเวลา · ประวัติคะแนน · บทบาทผู้บริหาร (ดูอย่างเดียว) — รันซ้ำได้ ----------
-- (ก) เตือนนัดหมายล่วงหน้ากี่วัน / เวลาใด (ค่าว่าง = ใช้ค่าเดิมของระบบ: เตือนก่อน 7 วัน)
alter table public.appointments add column if not exists remind_days int;
alter table public.appointments add column if not exists remind_time text;

-- (ข) ประวัติการส่ง/ตรวจ (เก็บทุกครั้ง ไม่ถูกเขียนทับ) ใช้ดูคะแนนก่อน-หลังแก้ไข
create table if not exists public.flow_history (
  id uuid primary key default gen_random_uuid(),
  round_id uuid references public.flow_rounds(id) on delete cascade,
  station_code text not null,
  event text not null check (event in ('submitted', 'approved', 'returned')),
  score numeric,
  level int,
  passed boolean,
  by_name text,
  at timestamptz not null default now()
);
create index if not exists flow_history_idx on public.flow_history (station_code, round_id, at);
alter table public.flow_history enable row level security;
drop policy if exists flow_hist_select on public.flow_history;
create policy flow_hist_select on public.flow_history for select to authenticated
  using (public.my_role() = 'officer' or station_code = public.my_station());
drop policy if exists flow_hist_insert on public.flow_history;
create policy flow_hist_insert on public.flow_history for insert to authenticated
  with check (public.my_role() = 'officer' or (station_code = public.my_station() and event = 'submitted'));

-- (ค) บทบาทผู้บริหาร = เจ้าหน้าที่ที่ถูกตั้งเป็น "ดูอย่างเดียว" (profiles.readonly)
alter table public.profiles add column if not exists readonly boolean not null default false;
create or replace function public.my_readonly() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select readonly from public.profiles where id = auth.uid()), false)
$$;
grant execute on function public.my_readonly() to authenticated;
-- ผู้บริหารจัดการบัญชีไม่ได้ (สร้าง/รีเซ็ต/ลบ/แก้สาย)
create or replace function public.is_all_lines_officer() returns boolean
language sql stable security definer set search_path = public as $$
  select public.my_role() = 'officer' and public.my_lines() is null and not public.my_readonly()
$$;
grant execute on function public.is_all_lines_officer() to authenticated;
-- ตั้ง/ยกเลิกบทบาทผู้บริหาร: เฉพาะเจ้าหน้าที่ที่ดูแลทุกสาย
create or replace function public.admin_set_readonly(p_user uuid, p_readonly boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_all_lines_officer() then raise exception 'เฉพาะเจ้าหน้าที่ที่ดูแลทุกสายเท่านั้น'; end if;
  if p_user = auth.uid() then raise exception 'ไม่สามารถเปลี่ยนสิทธิ์ของบัญชีตัวเองได้'; end if;
  update public.profiles set readonly = coalesce(p_readonly, false) where id = p_user and role = 'officer';
  if not found then raise exception 'ไม่พบบัญชีเจ้าหน้าที่'; end if;
end;
$$;
revoke all on function public.admin_set_readonly(uuid, boolean) from public, anon;
grant execute on function public.admin_set_readonly(uuid, boolean) to authenticated;
-- กันเขียนข้อมูลระดับฐานข้อมูล: ผู้บริหาร (readonly) เพิ่ม/แก้/ลบไม่ได้ในทุกตาราง (policy แบบ restrictive)
do $do$
declare t text;
begin
  for t in select c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
           where n.nspname = 'public' and c.relkind = 'r' and c.relrowsecurity
             and c.relname not in ('profiles', 'account_passwords', 'login_events', 'chat_reads', 'satisfaction_ratings')
  loop
    execute format('drop policy if exists no_write_readonly_ins on public.%I', t);
    execute format('create policy no_write_readonly_ins on public.%I as restrictive for insert to authenticated with check (not public.my_readonly())', t);
    execute format('drop policy if exists no_write_readonly_upd on public.%I', t);
    execute format('create policy no_write_readonly_upd on public.%I as restrictive for update to authenticated using (not public.my_readonly())', t);
    execute format('drop policy if exists no_write_readonly_del on public.%I', t);
    execute format('create policy no_write_readonly_del on public.%I as restrictive for delete to authenticated using (not public.my_readonly())', t);
  end loop;
end
$do$;
