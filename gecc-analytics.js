/* gecc-analytics.js — ข้อมูลร่วมของหน้า เปรียบเทียบสถานี / สรุปรายเดือน / สถานีก้าวหน้า / เกียรติบัตร
   อ่านอย่างเดียว (ไม่เขียนอะไรลงฐานข้อมูล) · คำนวณคะแนนย้อนหลังด้วยวิธีเดียวกับหน้า "พยากรณ์"
   คือดูจากวันที่ติ๊กรายการประเมิน (checked_at) — รายการที่ยกเลิกติ๊กภายหลังจะไม่ปรากฏในอดีต */
(function(){
if(window.GeccAn) return;
var ISS = [8, 3, 6, 6, 7, 4, 9, 8, 4, 5];
var RES = { '1.1':[3, 5, 10], '1.2':[3, 5, 10], '1.3':[2, 5, 8, 10], '1.4':[2, 5, 8, 10], '2.1':[3, 3, 3, 3, 3], '2.2':[4, 8, 12, 15], '3':[3, 3, 3, 3, 3, 3, 3, 3, 3, 3] };
function resPts(key, s){ var d = RES[key], t = 0; if(!d || !s) return 0; d.forEach(function(p, i){ if(s[String(i)]) t += p; }); return t; }
function weigh(crit, no, s){
  var o = { c1:0, q21:0, q22:0, res:0 };
  if(crit === 11){ var n = parseInt(no, 10); if(!(n >= 1 && n <= 15)) return null; o.c1 = 1; }
  else if(crit === 12){ var p = String(no).split('.'), gi = parseInt(p[0], 10), ni = parseInt(p[1], 10); if(!(gi >= 1 && gi <= 10) || !(ni >= 1 && ni <= ISS[gi - 1])) return null; o.q21 = 10 / ISS[gi - 1]; }
  else if(crit === 13){ var m = parseInt(no, 10); if(no === 'L') return o; if(!(m >= 1 && m <= 10)) return null; o.q22 = 10; }
  else if(crit === 14){ if(!RES[no]) return null; o.res = resPts(no, s); }
  else return null;
  return o;
}
function r1(x){ return Math.round(x * 10) / 10; }
function role(){
  var me = window.GeccDB && window.GeccDB.me; if(me) return me.role === 'staff' ? 'staff' : 'officer';
  var r = ''; try{ r = localStorage.getItem('gecc-role') || ''; }catch(e){}
  return r === 'staff' ? 'staff' : (r ? 'officer' : '');
}
function F(){ return window.GeccFlow; }
async function ready(){ var f = F(); if(!f) throw new Error('ไม่พบไฟล์ gecc-flow.js'); try{ await f.ready(); }catch(e){} return f; }
function stRows(f){
  return f.stations().map(function(r){ return { code:r[0], name:r[1], abbr:r[2], abbrEn:r[3], cls:r[4], lines:r[5] || [], items:[] }; });
}
/* โหลดผลประเมินทั้งหมด + งานแก้ไข + การส่งผล (ใช้ในหน้าเปรียบเทียบ/สรุปรายเดือน/ก้าวหน้า) */
async function load(){
  var f = await ready(), map = {}, mode = 'local', DB = (window.GeccDB && window.GeccDB.enabled) ? window.GeccDB : null, now = Date.now();
  function add(code, crit, no, t, s){ var w = weigh(crit, no, s); if(!w) return; w.t = t; (map[code] = map[code] || []).push(w); }
  if(DB){
    await DB.ready; mode = 'db'; var rows;
    try{ rows = await DB.loadAllAuditHistory(true); }catch(e){ rows = await DB.loadAllAuditHistory(false); }
    rows.forEach(function(r){ if(!r.checked) return; var t = Date.parse(r.checked_at || r.updated_at); if(isNaN(t)) t = now; add(r.station_code, parseInt(r.crit, 10), r.item_no, t, r.sub_checks); });
  }else{
    for(var i = 0; i < localStorage.length; i++){
      var k = localStorage.key(i);
      if(k !== 'gecc-audit-state' && k.indexOf('gecc-audit-state:') !== 0) continue;
      var code = k === 'gecc-audit-state' ? '1001' : k.split(':')[1];
      if(k === 'gecc-audit-state' && localStorage.getItem('gecc-audit-state:1001')) continue;
      var st = {}; try{ st = JSON.parse(localStorage.getItem(k) || '{}'); }catch(e){}
      var touch = Date.parse(localStorage.getItem('gecc-audit-touch:' + code) || ''); if(isNaN(touch)) touch = now;
      Object.keys(st).forEach(function(key){ if(key === '__meta' || !st[key] || !st[key].checked) return; var p = key.split('_'); add(code, parseInt(p[0], 10), p[1], touch, st[key].subChecks); });
    }
  }
  var sts = stRows(f); sts.forEach(function(s){ s.items = (map[s.code] || []).sort(function(a, b){ return a.t - b.t; }); });
  var acts = [], subs = [], rounds = [];
  try{ acts = await f.listActions(); }catch(e){} try{ subs = await f.listSubs(); }catch(e){} try{ rounds = await f.listRounds(); }catch(e){}
  return { mode:mode, now:now, sts:sts, acts:acts, subs:subs, rounds:rounds, F:f };
}
/* เฉพาะการส่งผล/รอบ (ใช้ในหน้าเกียรติบัตร — ไม่ต้องดึงผลประเมินทุกข้อ) */
async function loadLite(){
  var f = await ready(), subs = [], rounds = [];
  try{ subs = await f.listSubs(); }catch(e){} try{ rounds = await f.listRounds(); }catch(e){}
  return { subs:subs, rounds:rounds, sts:stRows(f), F:f };
}
/* สถานะของสถานี ณ เวลา t */
function at(st, t){
  var c1 = 0, q21 = 0, q22 = 0, res = 0, n = 0, it;
  for(var i = 0; i < st.items.length; i++){ it = st.items[i]; if(it.t > t) break; n++; c1 += it.c1; q21 += it.q21; q22 += it.q22; res += it.res; }
  q21 = r1(Math.min(100, q21)); q22 = r1(Math.min(100, q22)); res = r1(Math.min(100, res));
  var total = r1(q21 + q22 + res), gate = c1 >= 15;
  var level = !gate ? -1 : (window.GeccCriteria ? GeccCriteria.idx(total) : (total >= 280 ? 2 : (total >= 260 ? 1 : (total >= 240 ? 0 : -1))));
  return { c1:c1, q21:q21, q22:q22, res:res, total:total, level:level, started:n > 0, pass:level >= 0, n:n };
}
/* off 0 = ตอนนี้, 1 = สิ้นเดือนที่แล้ว, 2 = สิ้นเดือนก่อนหน้านั้น ... */
function monthEnd(off){ if(off <= 0) return Date.now(); var d = new Date(); return new Date(d.getFullYear(), d.getMonth() - off + 1, 1).getTime() - 1; }
function mlabel(off, short){ var d = new Date(); d = new Date(d.getFullYear(), d.getMonth() - off, 1); try{ return d.toLocaleString('th-TH', { month:short ? 'short' : 'long', year:short ? '2-digit' : 'numeric' }); }catch(e){ return (d.getMonth() + 1) + '/' + d.getFullYear(); } }
function thDate(ms){ try{ return new Date(ms).toLocaleString('th-TH', { timeZone:'Asia/Bangkok', day:'numeric', month:'long', year:'numeric' }); }catch(e){ return new Date(ms).toISOString().slice(0, 10); } }
function lvName(l){ return l < 0 ? 'ยังไม่ผ่าน' : ['พื้นฐาน', 'ก้าวหน้า', 'เป็นเลิศ'][l]; }
function stFull(n){ n = String(n || ''); return n.indexOf('สถานี') === 0 ? n : 'สถานี' + n; }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]; }); }
/* ปิดหน้าสำหรับนายสถานี (ใช้กับหน้าที่เห็นหลายสถานี) */
function lockStaff(host, title){
  host.innerHTML = '<div class="card empty"><b>' + esc(title) + '</b><br>หน้านี้ใช้ได้เฉพาะเจ้าหน้าที่และผู้บริหาร นายสถานีดูข้อมูลของสถานีตัวเองได้ที่หน้า "รายสถานี"<br><br><a class="btn pri" href="gecc-station.html">ไปหน้ารายสถานี</a></div>';
}
window.GeccAn = { load:load, loadLite:loadLite, at:at, monthEnd:monthEnd, mlabel:mlabel, thDate:thDate, lvName:lvName, stFull:stFull, esc:esc, role:role, lockStaff:lockStaff, r1:r1 };
})();
