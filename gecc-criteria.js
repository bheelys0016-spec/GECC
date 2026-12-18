/* ===================================================================
   GECC — กติการะดับคะแนน (ใช้ร่วมกันทุกหน้า)  · ตัวสร้างเกณฑ์ เฟส 1
   - ค่าเริ่มต้น = GECC 2570 (พื้นฐาน 240 / ก้าวหน้า 260 / เป็นเลิศ 280) ผลลัพธ์เหมือนเดิมทุกอย่าง
   - ถ้าเชื่อมฐานข้อมูลกลางและมีตาราง criteria_sets (ไฟล์ "ตัวสร้างเกณฑ์-เฟส1.sql")
     ระบบจะอ่านกติกาที่ "เปิดใช้งาน" มาเก็บไว้ในเครื่อง แล้วใช้ในการเปิดหน้าครั้งถัดไป
   - ไม่มีไฟล์นี้ หรือโหลดไม่สำเร็จ = ทุกหน้าใช้ค่าเดิมในตัวเอง (ไม่พัง)
   =================================================================== */
(function(){
'use strict';
if(window.GeccCriteria) return;
var KEY = 'gecc-criteria-active';
var DEFAULT = { version:'gecc2570-default', name:'GECC 2570', levels:[ { n:'ระดับพื้นฐาน', m:240 }, { n:'ระดับก้าวหน้า', m:260 }, { n:'ระดับเป็นเลิศ', m:280 } ] };

/* ตรวจความถูกต้องแบบเข้มงวด: ต้องมี 3 ระดับ ชื่อไม่ว่าง คะแนนเรียงน้อย→มากและไม่ซ้ำ */
function valid(r){
  if(!r || !Array.isArray(r.levels) || r.levels.length !== 3) return false;
  var prev = 0;
  for(var i = 0; i < 3; i++){
    var l = r.levels[i];
    if(!l || typeof l.n !== 'string' || !l.n.trim() || l.n.length > 40) return false;
    if(typeof l.m !== 'number' || !isFinite(l.m) || l.m <= prev || l.m > 1000) return false;
    prev = l.m;
  }
  return true;
}
var active = DEFAULT;
try{ var c = JSON.parse(localStorage.getItem(KEY) || 'null'); if(valid(c)) active = c; }catch(e){}

var API = {
  version: active.version, name: active.name,
  isDefault: function(){ return active === DEFAULT; },
  levels: function(){ return active.levels.map(function(l){ return { n:l.n, m:l.m }; }); },
  /* คะแนนขั้นต่ำของแต่ละระดับ [พื้นฐาน, ก้าวหน้า, เป็นเลิศ] */
  mins: function(){ return active.levels.map(function(l){ return l.m; }); },
  /* คะแนนขั้นต่ำของระดับต่ำสุด (เดิมคือ 240) */
  min: function(){ return active.levels[0].m; },
  /* ดัชนีระดับ: -1 = ยังไม่ถึง, 0 = พื้นฐาน, 1 = ก้าวหน้า, 2 = เป็นเลิศ  (eps = ค่าเผื่อทศนิยม) */
  idx: function(total, eps){
    eps = eps || 0; var L = active.levels;
    return total >= L[2].m - eps ? 2 : (total >= L[1].m - eps ? 1 : (total >= L[0].m - eps ? 0 : -1));
  },
  levelName: function(i){ return i >= 0 && i < 3 ? active.levels[i].n : ''; },
  /* ข้อความระดับ สำหรับหน้าตรวจประเมิน */
  label: function(total){
    var i = API.idx(total);
    return i >= 0 ? active.levels[i].n : 'ต่ำกว่า ' + active.levels[0].m + ' คะแนน';
  },
  /* อ่านกติกาที่ "เปิดใช้งาน" จากฐานข้อมูลกลาง → เก็บไว้ใช้ครั้งถัดไป (ไม่เปลี่ยนค่าของหน้าที่เปิดอยู่) */
  refresh: async function(){
    try{
      var D = window.GeccDB;
      if(!D || !D.enabled || !D.client) return false;
      try{ if(D.ready) await D.ready; }catch(e){}
      var r = await D.client.from('criteria_sets').select('id,name,rules').eq('status', 'active').order('published_at', { ascending:false }).limit(1);
      if(r.error || !r.data || !r.data.length) return false;
      var row = r.data[0], rules = row.rules;
      if(!valid(rules)){ return false; }
      localStorage.setItem(KEY, JSON.stringify({ version:String(row.id), name:row.name || 'GECC', levels:rules.levels }));
      return true;
    }catch(e){ return false; }
  }
};
window.GeccCriteria = API;
/* ดึงค่าล่าสุดแบบไม่รบกวนการเปิดหน้า */
window.addEventListener('load', function(){ setTimeout(function(){ API.refresh(); }, 1800); });
})();
