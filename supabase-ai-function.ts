// Supabase Edge Function: "gecc-ai"  — ให้ผู้ช่วย AI (ตัวละครหญิงมุมขวาล่าง) ตอบด้วย Claude จริง
// ติดตั้ง:  supabase functions deploy gecc-ai --no-verify-jwt
//           supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
// แล้วใส่ URL (https://<project>.supabase.co/functions/v1/gecc-ai) ที่ aiEndpoint ใน gecc-config.js
// หมายเหตุ: ห้ามใส่ API key ในไฟล์ html — ต้องอยู่ในฟังก์ชันนี้เท่านั้น
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type, authorization, apikey', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const { question, role, page, context } = await req.json();
    if (!question || String(question).length > 300) return new Response(JSON.stringify({ error: 'bad question' }), { status: 400, headers: CORS });
    const sys = 'คุณคือผู้ช่วยประจำระบบ Smart Rail GECC (ระบบประเมินมาตรฐานศูนย์ราชการสะดวกของสถานีรถไฟ รฟท.) ตอบเป็นภาษาไทยสุภาพ กระชับ (ไม่เกิน 6 บรรทัด) ' +
      'ตอบเฉพาะวิธีใช้ระบบตามข้อมูลอ้างอิงที่ให้ ถ้าข้อมูลไม่พอให้บอกว่าไม่แน่ใจและแนะนำติดต่อเจ้าหน้าที่ GECC อย่าเดาตัวเลขหรือข้อมูลของสถานี ' +
      'ผู้ใช้เป็น' + (role === 'auditor' ? 'เจ้าหน้าที่/คณะกรรมการ' : 'นายสถานี (เห็นเฉพาะสถานีตัวเอง)') + ' อยู่หน้า ' + page;
    const ref = (Array.isArray(context) ? context : []).slice(0, 3).join('\n---\n').slice(0, 4000);
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': Deno.env.get('ANTHROPIC_API_KEY') ?? '', 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: 'claude-haiku-4-5', max_tokens: 500, system: sys, messages: [{ role: 'user', content: 'ข้อมูลอ้างอิง:\n' + ref + '\n\nคำถาม: ' + question }] }),
    });
    const j = await r.json();
    const answer = j?.content?.[0]?.text ?? '';
    return new Response(JSON.stringify({ answer }), { headers: { ...CORS, 'content-type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500, headers: CORS });
  }
});
