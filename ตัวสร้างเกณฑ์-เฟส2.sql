-- =====================================================================
--  GECC · ตัวสร้างเกณฑ์ประเมิน — เฟส 2: ฟังก์ชันเผยแพร่ชุดเกณฑ์ (ทำทีเดียวทั้งหมด)
--  วิธีใช้: Supabase Dashboard → SQL Editor → New query → วางทั้งไฟล์ → Run
--  ต้องรัน "ตัวสร้างเกณฑ์-เฟส1.sql" มาก่อน · รันซ้ำได้ ไม่เสียหาย
--
--  ทำอะไร
--   • สร้างฟังก์ชัน publish_criteria_set(p_id) — เปลี่ยนชุดที่ใช้งานอยู่เป็น "เก็บถาวร"
--     และเปิดใช้งานชุดที่เลือก ในขั้นตอนเดียว (ถ้าพลาดกลางทางจะย้อนกลับทั้งหมด
--     ไม่เหลือสภาพ "ไม่มีชุดใช้งาน" หรือ "มี 2 ชุดพร้อมกัน")
--   • ตรวจที่ฝั่งฐานข้อมูลอีกชั้น: เฉพาะเจ้าหน้าที่ (ไม่ใช่ผู้บริหารแบบอ่านอย่างเดียว),
--     ระดับคะแนนต้อง 3 ระดับ เรียงน้อย→มาก ไม่เกิน 300, ชื่อไม่ว่าง ≤ 40 ตัวอักษร
--   • ไม่แตะข้อมูลการตรวจประเมินใด ๆ
--
--  ไม่รันไฟล์นี้ก็ใช้งานได้: หน้า "ตัวสร้างเกณฑ์" จะใช้วิธีสำรอง (อัปเดต 2 ขั้นตอน)
--  แต่แนะนำให้รัน เพราะปลอดภัยกว่า
-- =====================================================================

create or replace function public.publish_criteria_set(p_id uuid) returns void
language plpgsql security definer set search_path = public as $f$
declare
  t public.criteria_sets;
  lv jsonb;
  prev numeric := 0;
  i int;
  v numeric;
  nm text;
  ro boolean := false;
begin
  if public.my_role() is distinct from 'officer' then
    raise exception 'เฉพาะเจ้าหน้าที่เท่านั้นที่เผยแพร่ชุดเกณฑ์ได้' using errcode = '42501';
  end if;
  if to_regprocedure('public.my_readonly()') is not null then
    execute 'select public.my_readonly()' into ro;
    if coalesce(ro, false) then
      raise exception 'บัญชีผู้บริหาร (ดูอย่างเดียว) เผยแพร่ไม่ได้' using errcode = '42501';
    end if;
  end if;

  select * into t from public.criteria_sets where id = p_id for update;
  if not found then
    raise exception 'ไม่พบชุดเกณฑ์นี้' using errcode = 'P0002';
  end if;
  if t.status = 'active' then
    return;  -- ใช้งานอยู่แล้ว
  end if;

  lv := t.rules -> 'levels';
  if lv is null or jsonb_typeof(lv) <> 'array' or jsonb_array_length(lv) <> 3 then
    raise exception 'ระดับคะแนนต้องมี 3 ระดับ' using errcode = '22023';
  end if;
  for i in 0..2 loop
    nm := lv -> i ->> 'n';
    if nm is null or btrim(nm) = '' or char_length(nm) > 40 then
      raise exception 'ชื่อระดับที่ % ไม่ถูกต้อง', i + 1 using errcode = '22023';
    end if;
    if jsonb_typeof(lv -> i -> 'm') <> 'number' then
      raise exception 'คะแนนขั้นต่ำระดับที่ % ไม่ใช่ตัวเลข', i + 1 using errcode = '22023';
    end if;
    v := (lv -> i ->> 'm')::numeric;
    if v <= prev or v > 300 then
      raise exception 'คะแนนขั้นต่ำต้องเรียงน้อย→มาก ไม่ซ้ำ และไม่เกิน 300 (ระดับที่ %)', i + 1 using errcode = '22023';
    end if;
    prev := v;
  end loop;
  if length(t.rules::text) > 150000 then
    raise exception 'ข้อมูลชุดเกณฑ์ใหญ่เกินไป' using errcode = '22023';
  end if;

  update public.criteria_sets set status = 'archived' where status = 'active' and id <> p_id;
  update public.criteria_sets set status = 'active' where id = p_id;
end $f$;

revoke all on function public.publish_criteria_set(uuid) from public;
revoke all on function public.publish_criteria_set(uuid) from anon;
grant execute on function public.publish_criteria_set(uuid) to authenticated;

-- ---------- ตรวจผล ----------
-- select name, status, published_at from public.criteria_sets order by created_at;

-- ---------- ย้อนกลับ (ถ้าไม่ต้องการ) ----------
-- drop function if exists public.publish_criteria_set(uuid);
-- (หน้าตัวสร้างเกณฑ์จะใช้วิธีสำรองเอง)
