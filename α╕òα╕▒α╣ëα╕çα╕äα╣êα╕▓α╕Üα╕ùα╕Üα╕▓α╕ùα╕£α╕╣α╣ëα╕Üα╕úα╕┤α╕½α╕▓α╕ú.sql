-- ตั้งค่าบทบาทผู้บริหาร (ดูอย่างเดียว) — รันไฟล์นี้ใน Supabase > SQL Editor หนึ่งครั้ง
-- รันซ้ำได้ปลอดภัย ไม่ลบข้อมูลเดิม · ต้องเคยรัน supabase-setup.sql ส่วนหลักมาก่อน (ต้องมีฟังก์ชัน my_role / my_lines)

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
