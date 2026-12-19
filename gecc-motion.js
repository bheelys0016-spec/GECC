/* gecc-motion.js — อนิเมชั่นกลางของระบบ (ใส่ทุกหน้า, ไม่ต้องแก้โค้ดเดิมของหน้า)
   · ทำงานเฉพาะเมื่อเครื่องไม่ได้ตั้ง "ลดการเคลื่อนไหว" (prefers-reduced-motion) และไม่ใช่โหมดพิมพ์
   · ไม่เปลี่ยนสีธีม ไม่แตะข้อมูล/ฐานข้อมูล · ถ้าไฟล์นี้หายหรือพัง หน้าเดิมทำงานตามปกติ
   สิ่งที่ทำ: เฟดเปิด/ปิดหน้า · การ์ดลอยขึ้น+ยกเมื่อชี้ · ตัวเลขนับขึ้น · วงแหวน/แถบเติม · โครงเทาระหว่างรอข้อมูล
              · ติ๊กแล้วเด้ง · รถไฟวิ่งบนแถบความคืบหน้า (หน้าตรวจประเมิน) · แสงบนป้ายผ่านเกณฑ์ · ดอกไม้ไฟเมื่อผ่านเกณฑ์ */
(function(){
'use strict';
if(window.GeccMotion) return;
var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches:false };
function RM(){ return !!mq.matches; }
window.GeccMotion = { enabled:function(){ return !RM(); } };

var CSS = '@media screen and (prefers-reduced-motion:no-preference){'
+ '@keyframes gm-fade{from{opacity:0}to{opacity:1}}'
+ '@keyframes gm-shim{to{background-position:-200% 0}}'
+ '@keyframes gm-pop{0%{transform:scale(.55)}60%{transform:scale(1.35)}100%{transform:scale(1)}}'
+ '@keyframes gm-ring{from{box-shadow:0 0 0 0 rgba(255,176,32,.75)}to{box-shadow:0 0 0 13px rgba(255,176,32,0)}}'
+ '@keyframes gm-shine{to{left:130%}}'
+ '@keyframes gm-bob{from{transform:translateY(0)}to{transform:translateY(-1.5px)}}'
+ 'html{animation:gm-fade .4s ease backwards}'
+ 'html.gm-out{opacity:0;transition:opacity .15s ease}'
+ 'html .gm-pre{opacity:0;transform:translateY(14px)}'
+ 'html .gm-in{opacity:1;transform:none;transition:opacity .5s ease,transform .55s cubic-bezier(.2,.7,.2,1);transition-delay:var(--gd,0ms)}'
+ 'button:not(:disabled):active{transform:scale(.97)}'
+ '.gm-sk{color:transparent!important;border-radius:8px;background:linear-gradient(90deg,rgba(128,132,170,.16) 25%,rgba(128,132,170,.32) 50%,rgba(128,132,170,.16) 75%);background-size:200% 100%;animation:gm-shim 1.2s linear infinite}'
+ '.gm-sk *{color:transparent!important}'
+ '.gm-popit{animation:gm-pop .4s ease,gm-ring .65s ease-out}'
+ '.progress-strip .bar{position:relative;overflow:visible}'
+ '.progress-strip .bar-fill{transition:width .8s cubic-bezier(.3,.7,.2,1)}'
+ '.gm-train{position:absolute;top:-14px;width:30px;height:17px;margin-left:-15px;pointer-events:none;transition:left .8s cubic-bezier(.3,.7,.2,1);filter:drop-shadow(0 2px 2px rgba(22,26,58,.25))}'
+ '.gm-train.run svg{animation:gm-bob .3s ease-in-out infinite alternate}'
+ '.status-pill.good{position:relative;overflow:hidden}'
+ '.status-pill.good::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.65),transparent);transform:skewX(-18deg);animation:gm-shine 1.1s ease .5s 1 both;pointer-events:none}'
+ '#gm-toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,24px);background:#161A3A;color:#FFB020;padding:11px 22px;border-radius:30px;font-weight:600;font-size:14px;box-shadow:0 10px 30px rgba(0,0,0,.28);opacity:0;transition:opacity .35s,transform .45s cubic-bezier(.3,1.5,.4,1);z-index:9999;pointer-events:none}'
+ '#gm-toast.show{opacity:1;transform:translate(-50%,0)}'
+ '#gm-cf{position:fixed;inset:0;pointer-events:none;z-index:9998}'
+ '}'
+ '@media screen and (prefers-reduced-motion:no-preference) and (hover:hover){'
+ '.kpi-card,.ex-card,.ex-k,.sumbox{transition:transform .25s cubic-bezier(.2,.7,.2,1),box-shadow .25s}'
+ '.kpi-card:hover,.ex-card:hover,.ex-k:hover,.sumbox:hover{transform:translateY(-3px);box-shadow:0 10px 26px rgba(22,26,58,.14)}'
+ '}';
var st = document.createElement('style'); st.id = 'gm-css'; st.textContent = CSS;
(document.head || document.documentElement).appendChild(st);

function boot(){
if(RM()) return;
var CARDS = '.kpi-card,.ex-card,.ex-k,.sumbox,.sc-card,.table-block,.chart-block,.card:not(.empty):not(.no-print)';
var COUNT = '.kpi-card .value,.ex-k b,.bigr b,.b3 div b,#progress-pct';
var RING = '.bigr svg circle:last-of-type';
var BARS = '.b3 u';

/* ---------- เมื่อองค์ประกอบเข้าจอ ---------- */
var vis = typeof IntersectionObserver === 'function' ? new IntersectionObserver(function(es){
  es.forEach(function(e){ if(e.isIntersecting){ vis.unobserve(e.target); var f = e.target._gmv; e.target._gmv = null; if(f) f(); } });
}, { threshold:.12 }) : null;
function whenVisible(el, fn){
  var done = false; function run(){ if(done) return; done = true; fn(); }
  if(!vis){ run(); return; }
  el._gmv = run; vis.observe(el); setTimeout(run, 4000);
}

/* ---------- การ์ดลอยขึ้น ---------- */
var batchAt = 0, batchN = 0;
function rise(el){
  if(el._gmr) return; el._gmr = 1;
  if(el.closest && el.closest('.no-gm')) return;
  el.classList.add('gm-pre');
  whenVisible(el, function(){
    var now = Date.now(); if(now - batchAt > 250){ batchAt = now; batchN = 0; }
    el.style.setProperty('--gd', Math.min(batchN++, 8) * 70 + 'ms');
    el.classList.add('gm-in');
    setTimeout(function(){ el.classList.remove('gm-pre', 'gm-in'); el.style.removeProperty('--gd'); }, 1300);
  });
}

/* ---------- ตัวเลขนับขึ้น ---------- */
var NUM = /^(\s*)(-?\d[\d,]*(?:\.\d+)?)(\s*%|\s*\/\s*\d+(?:\.\d+)?)?(\s*)$/;
function valueNode(el){ for(var n = el.firstChild; n; n = n.nextSibling){ if(n.nodeType === 3 && n.nodeValue.trim()) return n; } return null; }
function fmt(x, dec, comma){ var s = x.toFixed(dec); if(comma){ var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.'); } return s; }
function countEl(el){
  var n = valueNode(el); if(!n) return;
  var txt = n.nodeValue;
  if(txt === n._gmw || txt === n._gmt) return;                    /* ค่าที่เราเขียนเอง/ค่าเดิม */
  var m = NUM.exec(txt);
  if(!m){
    if(/^[\s\u2013\u2014\-\u2026.]*$|กำลังโหลด/.test(txt) && el.children.length <= 1) el.classList.add('gm-sk');
    return;
  }
  el.classList.remove('gm-sk');
  var raw = m[2], v = parseFloat(raw.replace(/,/g, '')), dec = (raw.split('.')[1] || '').length, comma = raw.indexOf(',') > -1;
  n._gmt = txt; n._gmA = 1;
  var from = n._gmv0 != null ? n._gmv0 : 0, first = n._gmv0 == null; n._gmv0 = v;
  if(from === v){ n._gmA = 0; return; }
  function put(x){ var s = m[1] + fmt(x, dec, comma) + (m[3] || '') + m[4]; n._gmw = s; n.nodeValue = s; }
  if(first) put(0);
  var run = function(){
    var t0 = 0, dur = first ? 1100 : 600;
    (function step(ts){
      if(!t0) t0 = ts; var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      put(from + (v - from) * e);
      if(p < 1) requestAnimationFrame(step); else { put(v); n._gmA = 0; }
    })(performance.now());
  };
  if(first) whenVisible(el, run); else run();
}

/* ---------- วงแหวน / แถบเติม ---------- */
function ring(c){
  if(c._gmr) return; c._gmr = 1;
  var da = c.getAttribute('stroke-dasharray'); if(!da) return;
  var parts = da.split(/[\s,]+/); if(parts.length < 2) return;
  c.style.strokeDasharray = '0 ' + parts[1];
  void c.getBoundingClientRect(); c.style.transition = 'stroke-dasharray 1.3s cubic-bezier(.2,.7,.2,1) .15s';
  whenVisible(c, function(){ requestAnimationFrame(function(){ c.style.strokeDasharray = da.replace(/[\s,]+/, ' '); }); });
}
function bar(u){
  if(u._gmr) return; u._gmr = 1;
  var w = u.style.width; if(!w) return;
  u.style.width = '0%'; void u.offsetWidth; u.style.transition = 'width 1.2s cubic-bezier(.2,.7,.2,1) .25s';
  whenVisible(u, function(){ requestAnimationFrame(function(){ u.style.width = w; }); });
}

/* ---------- สแกน ---------- */
function scan(root){
  root = root || document;
  var q = function(sel, fn){ var l = root.querySelectorAll ? root.querySelectorAll(sel) : []; for(var i = 0; i < l.length; i++) fn(l[i]); if(root.matches && root.matches(sel)) fn(root); };
  q(CARDS, rise); q(COUNT, countEl); q(RING, ring); q(BARS, bar);
}
var pend = false, queue = [];
function schedule(){ if(pend) return; pend = true; setTimeout(function(){ pend = false; var r = queue; queue = []; if(r.indexOf(document) > -1){ scan(document); return; } r.forEach(function(x){ if(document.contains(x)) scan(x); }); }, 60); }
var mo = new MutationObserver(function(recs){
  for(var i = 0; i < recs.length; i++){
    var r = recs[i];
    if(r.type === 'characterData'){ if(r.target._gmA) continue; var pe = r.target.parentElement; if(pe) queue.push(pe.closest ? (pe.closest(COUNT) || pe) : pe); }
    else if(r.type === 'childList'){ for(var j = 0; j < r.addedNodes.length; j++){ var a = r.addedNodes[j]; if(a.nodeType === 1 && a.id !== 'gm-toast' && a.id !== 'gm-cf') queue.push(a); else if(a.nodeType === 3 && r.target.nodeType === 1) queue.push(r.target); } }
  }
  if(queue.length) schedule();
});
scan(document);
mo.observe(document.body, { childList:true, subtree:true, characterData:true });

/* ---------- เฟดตอนเปลี่ยนหน้า ---------- */
document.addEventListener('click', function(e){
  if(e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  var a = e.target.closest ? e.target.closest('a[href]') : null; if(!a) return;
  if(a.target && a.target !== '_self') return; if(a.hasAttribute('download')) return;
  var h = a.getAttribute('href'); if(!h || h.charAt(0) === '#' || /^(mailto|tel|javascript):/i.test(h)) return;
  var u; try{ u = new URL(a.href, location.href); }catch(x){ return; }
  if(u.origin !== location.origin && location.protocol !== 'file:') return;
  if(u.pathname === location.pathname && u.search === location.search) return;
  e.preventDefault(); document.documentElement.classList.add('gm-out');
  setTimeout(function(){ location.href = a.href; }, 140);
}, false);
addEventListener('pageshow', function(e){ if(e.persisted) document.documentElement.classList.remove('gm-out'); });

/* ---------- ติ๊กแล้วเด้ง ---------- */
var lastAct = 0;
['click', 'change', 'input', 'keydown'].forEach(function(t){ document.addEventListener(t, function(){ lastAct = Date.now(); }, true); });
document.addEventListener('click', function(e){
  var t = e.target; if(!t || t.type !== 'checkbox' || !t.closest) return;
  var item = t.closest('.item'); if(!item || !item.parentNode) return;
  var idx = Array.prototype.indexOf.call(document.querySelectorAll('.item'), item);
  function pop(el){ if(!el) return; el.classList.remove('gm-popit'); void el.offsetWidth; el.classList.add('gm-popit'); setTimeout(function(){ el.classList.remove('gm-popit'); }, 750); }
  var shown = null;   /* หน้าอาจวาดรายการใหม่หลังติ๊ก จึงตามหาช่องเดิมตามลำดับและเล่นซ้ำบนช่องใหม่ */
  [50, 220, 450].forEach(function(ms){ setTimeout(function(){
    var cb = document.contains(t) ? t : (function(){ var it = document.querySelectorAll('.item')[idx]; return it && it.querySelector('input[type=checkbox]'); })();
    if(cb && cb.checked && cb !== shown){ shown = cb; pop(cb); }
  }, ms); });
}, true);

/* ---------- รถไฟบนแถบความคืบหน้า (หน้าตรวจประเมิน) ---------- */
var fill = document.getElementById('progress-fill');
if(fill && fill.parentNode && /(^|\s)bar(\s|$)/.test(fill.parentNode.className)){
  var tr = document.createElement('div'); tr.className = 'gm-train';
  tr.innerHTML = '<svg viewBox="0 0 30 17"><rect x="1" y="2" width="27" height="10" rx="3.5" fill="#161A3A"/><rect x="17" y="4" width="8" height="5" rx="1.5" fill="#FFB020"/><rect x="4" y="4" width="4" height="5" rx="1" fill="#FFB020"/><rect x="10" y="4" width="4" height="5" rx="1" fill="#FFB020"/><circle cx="8" cy="14" r="2.2" fill="#FFB020"/><circle cx="21" cy="14" r="2.2" fill="#FFB020"/></svg>';
  fill.parentNode.appendChild(tr);
  var tt; var place = function(){ var w = parseFloat(fill.style.width) || 0; tr.style.left = Math.max(2, Math.min(100, w)) + '%'; tr.classList.add('run'); clearTimeout(tt); tt = setTimeout(function(){ tr.classList.remove('run'); }, 900); };
  new MutationObserver(place).observe(fill, { attributes:true, attributeFilter:['style'] }); place();
}

/* ---------- ผ่านเกณฑ์ → ดอกไม้ไฟ (เฉพาะตอนผู้ใช้เพิ่งติ๊กจนผ่าน) ---------- */
var s70 = document.getElementById('score70');
if(s70){
  var prev = null;
  new MutationObserver(function(){
    var bs = s70.querySelectorAll('b'), lv = bs.length ? bs[bs.length - 1].textContent : '';
    var pass = /ระดับ/.test(lv) && !/ยังไม่ผ่าน|ต่ำกว่า/.test(lv);
    if(prev === false && pass && Date.now() - lastAct < 4000) celebrate('สถานีผ่านเกณฑ์แล้ว — ยินดีด้วย');
    prev = pass;
  }).observe(s70, { childList:true, subtree:true, characterData:true });
}

/* ---------- ฉลอง ---------- */
function toast(msg){
  var t = document.getElementById('gm-toast');
  if(!t){ t = document.createElement('div'); t.id = 'gm-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; void t.offsetWidth; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(function(){ t.classList.remove('show'); }, 3200);
}
var parts = [], raf = 0, cv, cx;
function celebrate(msg){
  toast(msg);
  if(!cv){ cv = document.createElement('canvas'); cv.id = 'gm-cf'; document.body.appendChild(cv); cx = cv.getContext('2d'); }
  cv.width = innerWidth; cv.height = innerHeight;
  var cl = ['#FFB020', '#ffc95e', '#161A3A', '#10B981', '#3aa0ff', '#f43f5e'];
  for(var i = 0; i < 110; i++) parts.push({ x:innerWidth / 2, y:innerHeight * .6, vx:(Math.random() - .5) * 14, vy:-Math.random() * 13 - 4, r:Math.random() * 6 + 3, c:cl[i % cl.length], rot:Math.random() * 6, vr:(Math.random() - .5) * .4, life:0 });
  if(!raf) raf = requestAnimationFrame(tick);
}
function tick(){
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(function(p){ p.life++; p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; return p.life < 130 && p.y < cv.height + 20; });
  parts.forEach(function(p){ cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.globalAlpha = Math.min(1, (130 - p.life) / 30); cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 3, p.r, p.r * .6); cx.restore(); });
  if(parts.length) raf = requestAnimationFrame(tick); else { raf = 0; cx.clearRect(0, 0, cv.width, cv.height); }
}
window.GeccMotion.celebrate = celebrate;
}

if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ try{ boot(); }catch(e){ if(window.console) console.warn('gecc-motion', e); } });
else { try{ boot(); }catch(e){ if(window.console) console.warn('gecc-motion', e); } }
})();
