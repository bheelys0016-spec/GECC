// ===================================================================
//  GECC — ค่าเชื่อมต่อฐานข้อมูลกลาง (Supabase)
//  ปล่อยว่างไว้ = ระบบทำงานแบบเก็บข้อมูลในเบราว์เซอร์เครื่องนี้ (เหมือนเดิม)
//  ใส่ค่าทั้ง 2 ช่อง = ทุกเครื่องใช้ข้อมูลชุดเดียวกัน
//  ดูวิธีหาค่าได้ในไฟล์ "คู่มือติดตั้งฐานข้อมูลกลาง.md"
// ===================================================================
window.GECC_CONFIG = {
  supabaseUrl: 'https://wolmzbffnhuujlsmjkxw.supabase.co',   // เช่น 'https://abcdefghijkl.supabase.co'
  aiEndpoint: '',    // (ไม่บังคับ) URL ของ Edge Function ผู้ช่วย AI — ว่างไว้ = ตอบจากคู่มือในระบบ (ดู supabase-ai-function.ts)
  supabaseKey: 'sb_publishable_jr0fJ0Z8PH2qaL8CfPwA7Q_C3ALK0LE'    // ค่า "anon public" (ยาวๆ ขึ้นต้น eyJ... หรือ sb_publishable_...) ห้ามใช้ service_role
};
