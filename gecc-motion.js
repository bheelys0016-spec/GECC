/* gecc-motion.js — อนิเมชั่นกลางของระบบ (ใส่ทุกหน้า, ไม่ต้องแก้โค้ดเดิมของหน้า)
   · ทำงานเฉพาะเมื่อเครื่องไม่ได้ตั้ง "ลดการเคลื่อนไหว" (prefers-reduced-motion) และไม่ใช่โหมดพิมพ์
   · ไม่เปลี่ยนสีธีม ไม่แตะข้อมูล/ฐานข้อมูล · ถ้าไฟล์นี้หายหรือพัง หน้าเดิมทำงานตามปกติ
   สิ่งที่ทำ: เฟดเปิด/ปิดหน้า · การ์ดลอยขึ้น+ยกเมื่อชี้ · ตัวเลขนับขึ้น · วงแหวน/แถบเติม · โครงเทาระหว่างรอข้อมูล
              · ติ๊กแล้วเด้ง · รถไฟวิ่งบนแถบความคืบหน้า (หน้าตรวจประเมิน) · แสงบนป้ายผ่านเกณฑ์ · ดอกไม้ไฟเมื่อผ่านเกณฑ์ */
(function(){
'use strict';
/* โหมดมืดแบบใหม่: CSS ภาพนิ่งล้วน (ไม่มีสคริปต์/อนิเมชั่น/เบลอ) มีผลเฉพาะ html[data-theme="dark"] — ลบบล็อกนี้ทิ้งได้ถ้าไม่ต้องการ */
try{ if(!document.getElementById('gm-dark')){ var dk = document.createElement('style'); dk.id = 'gm-dark'; dk.textContent = ''
+ 'html[data-theme="dark"]:root{color-scheme:dark;\n'
+ '  --page-bg:#0B0D1C;--surface:#171B3B;--surface-alt:#1E2348;\n'
+ '  --border:rgba(255,255,255,.085);--divider:rgba(255,255,255,.06);--input-border:rgba(255,255,255,.14);\n'
+ '  --text-strong:#ECEAF6;--text-dim:#A9ACC8;--text-faint:#8E92B2}\n'
+ 'html[data-theme="dark"] body{background:radial-gradient(900px 460px at 12% -120px,rgba(88,98,214,.26),transparent 70%),radial-gradient(700px 400px at 100% 0,rgba(255,176,32,.06),transparent 70%),var(--page-bg);background-repeat:no-repeat}\n'
+ 'html[data-theme="dark"] :is(.kpi-card,.dz-panel,.directory,.profile,.sc-card,.dzx-c,.ex-card,.ex-k,.sumbox,.card,.table-block,.chart-block){\n'
+ '  background-image:linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,0) 60%);\n'
+ '  border-color:var(--border);\n'
+ '  box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 1px 2px rgba(0,0,0,.35)}\n'
+ 'html[data-theme="dark"] .topbar{box-shadow:0 1px 0 rgba(255,176,32,.14)}\n'
+ 'html[data-theme="dark"] :is(.add-st-btn,.btn-primary){box-shadow:0 0 0 1px rgba(255,176,32,.35),0 8px 22px -10px rgba(255,176,32,.55)}\n'
+ 'html[data-theme="dark"] .dir-item.active{background:rgba(255,176,32,.13);box-shadow:inset 3px 0 0 #FFB020}\n'
+ 'html[data-theme="dark"] .dir-item{border-color:var(--divider)}\n'
+ 'html[data-theme="dark"] .status-pill{background:rgba(52,211,153,.12);color:#6EE7B7;border:1px solid rgba(52,211,153,.3)}\n'
+ 'html[data-theme="dark"] .lvb{background:rgba(255,176,32,.12);color:#FFC24D;border-color:rgba(255,176,32,.4)}\n'
+ 'html[data-theme="dark"] :is(input,select,textarea){background-color:rgba(255,255,255,.05);border-color:var(--input-border);color:var(--text-strong)}\n'
+ 'html[data-theme="dark"] *{scrollbar-color:rgba(255,255,255,.2) transparent}\n'
; (document.head || document.documentElement).appendChild(dk); } }catch(e){}
/* ไอคอนเส้นแทนอีโมจิ (เฉพาะจุดแสดงผลล้วน ไม่แตะปุ่ม/ช่องกรอก) + การ์ดตัวเลขหน้าแดชบอร์ด — ภาพนิ่ง ไม่มีอนิเมชั่น · ลบบล็อกนี้ทิ้งได้ */
(function(){
try{
var P = {
'🛠':'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7V21h3.3l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
'📅':'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
'🔎':'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
'🔍':'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
'✅':'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
'🔔':'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
'💾':'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
'📷':'<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
'🖼':'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>'
};
var KP = ['<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 21l2-4M16 21l-2-4"/>', P['✅'], '<path d="M12 4 3 19h18z"/><path d="M12 10v4M12 17v.1"/>', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'];
var KC = ['#8F95FF', '#34D399', '#FBBF24', '#A9ACC8'];
function svg(p){ return '<svg class="ei" viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
var RE = /(🛠|📅|🔎|🔍|✅|🔔|💾|📷|🖼)\uFE0F?/;
var SEL = '.qn-link,.gp-h,.search-trigger,.search-icon,.sb-ic,.ic,.es-i,.photo-empty,.dz-source,.src-note,.cl-banner,.ag-h,.ag-li b,.when,.rv-sub';
function one(el){
  if(!el || !RE.test(el.textContent || '')) return;
  var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, ls = [];
  while((n = w.nextNode())){ var pe = n.parentElement; if(pe && RE.test(n.nodeValue) && !pe.closest('script,style,svg,textarea,select,option,input,[contenteditable],.no-ei')) ls.push(n); }
  ls.forEach(function(t){
    var m = RE.exec(t.nodeValue); if(!m) return;
    var sp = document.createElement('span'); sp.className = 'ei-w'; sp.innerHTML = svg(P[m[1]]);
    var a = t.nodeValue.slice(0, m.index), b = t.nodeValue.slice(m.index + m[0].length), par = t.parentNode;
    if(a) par.insertBefore(document.createTextNode(a), t); par.insertBefore(sp, t); if(b) par.insertBefore(document.createTextNode(b), t); par.removeChild(t);
    if(RE.test(b)) one(par);
  });
}
function sweep(root){
  if(!root || root.nodeType !== 1) return;
  if(root.matches && root.matches(SEL)) one(root);
  var l = root.querySelectorAll ? root.querySelectorAll(SEL) : []; for(var i = 0; i < l.length; i++) one(l[i]);
  var up = root.closest ? root.closest(SEL) : null; if(up) one(up);
}
var pend = [], tm = 0;
function flush(){ tm = 0; var q = pend; pend = []; for(var i = 0; i < q.length; i++) sweep(q[i]); }
function kpi(){
  if(!document.getElementById('k-total')) return;
  document.documentElement.classList.add('gm-dash');
  var ks = document.querySelectorAll('.kpi-card');
  if(ks.length !== 4) return;
  ks.forEach(function(k, i){ var l = k.querySelector('.label'); if(l && !l.querySelector('.kic')) l.insertAdjacentHTML('afterbegin', '<span class="kic" style="color:' + KC[i] + '">' + svg(KP[i]) + '</span>'); });
}
function go(){
  var st = document.createElement('style'); st.id = 'gm-ui';
  st.textContent = '.ei{vertical-align:-.17em;flex:none}.ei-w{display:inline-flex;align-items:center}'
  + '.dzx-c .ic{color:#FFB020;font-size:20px}.dzx-c.bad .ic{color:#FF7A8A}'
  + '.sb-ic .ei,.photo-empty .ei{width:1.6em;height:1.6em;opacity:.8}'
  + 'html.gm-dash .kpi-card .label{display:flex;align-items:center;gap:8px}'
  + 'html.gm-dash .kpi-card .kic{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;background:rgba(127,127,160,.14);flex:none}'
  + 'html.gm-dash .kpi-card .value{font-size:44px!important;line-height:1.05;letter-spacing:-.02em;margin-top:6px}'
  + '@media (max-width:640px){html.gm-dash .kpi-card .value{font-size:34px!important}}'
  + 'html.gm-dash .dz-bar{height:10px!important;border-radius:99px!important;overflow:hidden}'
  + 'html.gm-dash .dz-bar i.pass{background:linear-gradient(90deg,#10B981,#34D399)!important}'
  + 'html.gm-dash .dz-bar i.fail{background:linear-gradient(90deg,#F59E0B,#FBBF24)!important}';
  document.head.appendChild(st);
  sweep(document.body); kpi();
  if(window.MutationObserver) new MutationObserver(function(ms){
    for(var i = 0; i < ms.length; i++){ var a = ms[i].addedNodes; for(var j = 0; j < a.length; j++){ var nd = a[j]; if(nd.nodeType === 3) nd = nd.parentElement; if(nd && nd.nodeType === 1) pend.push(nd); } }
    if(pend.length && !tm) tm = setTimeout(function(){ flush(); kpi(); }, 90);
  }).observe(document.body, { childList:true, subtree:true });
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
}catch(e){ if(window.console) console.warn('gecc-ui', e); }
})();
if(window.GeccMotion) return;
var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches:false };
/* โหมด: full (เต็ม) · lite (ประหยัดเครื่อง) · off (ปิด) — ตรวจเครื่องอัตโนมัติ หรือบังคับด้วย ?motion=lite หรือ localStorage 'gecc-motion' */
var MODE = 'full';
try{
  var qm = /[?&]motion=(full|lite|off)/.exec(location.search), sv = null;
  try{ sv = localStorage.getItem('gecc-motion'); }catch(e){}
  var nv = navigator, cn = nv.connection || {};
  var weak = (nv.deviceMemory && nv.deviceMemory <= 2) || (nv.hardwareConcurrency && nv.hardwareConcurrency <= 2) || cn.saveData || /(^|-)2g$/.test(cn.effectiveType || '');
  MODE = qm ? qm[1] : (sv === 'full' || sv === 'lite' || sv === 'off') ? sv : 'lite';
}catch(e){}
var LITE = MODE === 'lite';
function RM(){ return !!mq.matches || MODE === 'off'; }
window.GeccMotion = { enabled:function(){ return !RM(); }, mode:MODE };
if(MODE === 'off') return;
var XVT = false;   /* เปลี่ยนหน้าข้ามไฟล์แบบต่อเนื่อง (เบราว์เซอร์รุ่นใหม่) */
var rt = document.documentElement; if(LITE) rt.classList.add('gm-lite'); if(XVT) rt.classList.add('gm-xvt');

var CSS = '@media screen and (prefers-reduced-motion:no-preference){'
+ '@keyframes gm-fade{from{opacity:0}to{opacity:1}}'
+ '@keyframes gm-shim{to{background-position:-200% 0}}'
+ '@keyframes gm-pop{0%{transform:scale(.55)}60%{transform:scale(1.35)}100%{transform:scale(1)}}'
+ '@keyframes gm-ring{from{box-shadow:0 0 0 0 rgba(255,176,32,.75)}to{box-shadow:0 0 0 13px rgba(255,176,32,0)}}'
+ '@keyframes gm-shine{to{left:130%}}'
+ '@keyframes gm-bob{from{transform:translateY(0)}to{transform:translateY(-1.5px)}}'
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
+ 'html.gm-vt::view-transition-old(root),html.gm-vt::view-transition-new(root){animation:none;mix-blend-mode:normal}'
+ 'html .gm-odo,html .gm-odo .dg,html .gm-odo .col,html .gm-odo .ch{font-size:inherit!important;font-family:inherit!important;font-weight:inherit!important;color:inherit!important;letter-spacing:inherit}'
+ '.gm-odo{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:bottom;font-variant-numeric:tabular-nums}'
+ '.gm-odo .dg{display:inline-block;height:1.2em;overflow:hidden}'
+ '.gm-odo .col{display:block;transition:transform 1.3s cubic-bezier(.2,.8,.2,1);transition-delay:var(--dl,0ms)}'
+ '.gm-odo .col i{display:block;height:1.2em;line-height:1.2em;font-style:normal}'
+ '.gm-odo .ch{display:inline-block;height:1.2em;line-height:1.2em}'
+ 'html .topbar{transition:padding .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}'
+ 'html .topbar.gm-sm{padding-top:8px!important;padding-bottom:8px!important;box-shadow:0 6px 22px rgba(0,0,0,.22)}'
+ '#gm-sprog{position:fixed;top:0;left:0;height:3px;width:100%;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,#FFB020,#ffc95e);z-index:10000;pointer-events:none}'
+ '.gm-tl{position:relative}.gm-tl>button,.gm-tl>.rv-tab,.gm-tl>.cb-tab{position:relative;z-index:1}'
+ '.gm-ind{position:absolute;left:0;top:0;pointer-events:none;background:var(--amber,#FFB020);z-index:0;transition:transform .42s cubic-bezier(.2,.8,.2,1),width .42s cubic-bezier(.2,.8,.2,1),height .42s cubic-bezier(.2,.8,.2,1)}'
+ '.gm-ind.pill{border-radius:22px}'
+ '.gm-tl .cb-tab.on{border-bottom-color:transparent!important}'
+ '.gm-tl .rv-tab[aria-selected="true"]{background:transparent!important;border-color:transparent!important}'
+ '.gm-wipe{animation:gm-wipe 1.3s cubic-bezier(.4,.1,.2,1) both}'
+ '@keyframes gm-wipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}'
+ '@keyframes gm-spring{from{opacity:0;transform:scale(.84) translateY(22px)}to{opacity:1;transform:none}}'
+ '.search-overlay.open .search-modal,.search-overlay.show .search-modal,.search-overlay.on .search-modal{animation:gm-spring .45s cubic-bezier(.34,1.56,.64,1)}'
+ '.gm-lvl{position:fixed;inset:0;z-index:9997;display:grid;place-items:center;background:rgba(14,17,40,.74);backdrop-filter:blur(4px);opacity:0;transition:opacity .3s}'
+ '.gm-lvl.show{opacity:1}'
+ '.gm-lc{position:relative;width:min(380px,92vw);text-align:center;background:linear-gradient(#fffdf6,#fff3d6);border-radius:24px;padding:26px 22px 24px;color:#161A3A;transform:translateY(26px) scale(.92);transition:transform .5s cubic-bezier(.2,.8,.2,1)}'
+ '.gm-lvl.show .gm-lc{transform:none}'
+ '.gm-br{position:relative;width:160px;height:160px;margin:0 auto}.gm-br svg.rg{transform:rotate(-90deg)}'
+ '.gm-br circle{fill:none;stroke-width:11;stroke-linecap:round}.gm-br .bg{stroke:#f1e3bd}.gm-br .fg{stroke:#FFB020;stroke-dasharray:408;stroke-dashoffset:408;transition:stroke-dashoffset 1.5s cubic-bezier(.2,.8,.2,1) .3s}'
+ '.gm-lvl.show .gm-br .fg{stroke-dashoffset:0}'
+ '.gm-md{position:absolute;inset:0;display:grid;place-items:center;perspective:500px}.gm-md svg{width:88px;height:88px;opacity:0;transform:rotateY(540deg) scale(.1)}'
+ '.gm-lvl.show .gm-md svg{animation:gm-medal 1.2s cubic-bezier(.2,.9,.3,1.15) 1.3s forwards}'
+ '@keyframes gm-medal{0%{opacity:0;transform:rotateY(540deg) scale(.1)}60%{opacity:1}100%{opacity:1;transform:rotateY(0) scale(1)}}'
+ '.gm-lc h3{margin:14px 0 2px;font-size:21px;opacity:0;transform:translateY(12px)}.gm-lc p{margin:0;color:#7a6a3a;opacity:0;transform:translateY(12px)}'
+ '.gm-lvl.show .gm-lc h3{animation:gm-up .6s ease 2.2s forwards}.gm-lvl.show .gm-lc p{animation:gm-up .6s ease 2.4s forwards}'
+ '@keyframes gm-up{to{opacity:1;transform:none}}'
+ '.gm-lc button{margin-top:16px;border:0;background:#FFB020;color:#161A3A;font:inherit;font-weight:700;padding:8px 22px;border-radius:10px;cursor:pointer}'
+ '}'
+ '@media screen and (prefers-reduced-motion:no-preference){'
+ '}'
+ '@media screen and (prefers-reduced-motion:no-preference) and (hover:hover){'
+ '.kpi-card,.ex-card,.ex-k,.sumbox{transition:transform .25s cubic-bezier(.2,.7,.2,1),box-shadow .25s}'
+ '.kpi-card:hover,.ex-card:hover,.ex-k:hover,.sumbox:hover{transform:translateY(-3px);box-shadow:0 10px 26px rgba(22,26,58,.14)}'

+ '@keyframes gm-puff{0%{opacity:0;transform:translate(0,0) scale(.5)}30%{opacity:.5}100%{opacity:0;transform:translate(14px,-26px) scale(1.5)}}'
+ '@keyframes gm-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}'
+ '.gm-em{display:block;width:150px;max-width:60%;height:auto;margin:0 auto 8px;color:inherit;overflow:visible}'
+ '.dir-empty .gm-em{width:110px}'
+ '.gm-em .wt{animation:gm-bob 2.4s ease-in-out infinite}'
+ '.gm-em .pf{transform-box:fill-box;transform-origin:center;animation:gm-puff 2.6s ease-out infinite;opacity:0}'
+ '.gm-em .pf:nth-of-type(2){animation-delay:.85s}.gm-em .pf:nth-of-type(3){animation-delay:1.7s}'
+ '.gm-gl{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .25s;background:radial-gradient(220px circle at var(--mx,50%) var(--my,50%),rgba(255,176,32,.13),transparent 62%)}'
+ '.gm-gl::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:radial-gradient(150px circle at var(--mx,50%) var(--my,50%),rgba(255,176,32,.95),transparent 70%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}'
+ '.gm-tl-on>.gm-gl{opacity:1}'
+ '.gm-sky{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1}'
+ '.gm-orb{position:absolute;width:46px;height:46px;border-radius:50%;transition:left 1.2s cubic-bezier(.2,.8,.2,1),top 1.2s cubic-bezier(.2,.8,.2,1),background .8s,box-shadow .8s;opacity:.95}'
+ '.gm-st{position:absolute;inset:0;opacity:0;transition:opacity 1s}.gm-night .gm-st{opacity:1}'
+ '.gm-st i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;animation:gm-tw 3.2s ease-in-out infinite}'
+ '@keyframes gm-tw{0%,100%{opacity:.25}50%{opacity:1}}'
+ '.gm-au i{position:absolute;width:460px;height:460px;border-radius:50%;opacity:.5;animation:gm-dr 22s ease-in-out infinite alternate;will-change:transform}'
+ '@keyframes gm-dr{from{transform:translate(0,0) scale(1)}to{transform:translate(60px,-40px) scale(1.18)}}'
+ '.gm-au i:nth-child(1){left:-120px;top:-100px;background:radial-gradient(circle,var(--a1) 0,transparent 66%)}'
+ '.gm-au i:nth-child(2){right:-160px;top:30%;background:radial-gradient(circle,var(--a2) 0,transparent 66%);animation-duration:27s;animation-delay:-8s}'
+ '.gm-au i:nth-child(3){left:20%;bottom:-220px;background:radial-gradient(circle,var(--a3) 0,transparent 66%);animation-duration:31s;animation-delay:-14s}'
+ '.gm-day{--a1:rgba(255,176,32,.20);--a2:rgba(255,120,120,.14);--a3:rgba(96,165,250,.16)}'
+ '.gm-night{--a1:rgba(99,102,241,.26);--a2:rgba(45,212,191,.16);--a3:rgba(255,176,32,.12)}'
+ '.gm-tk{position:fixed;inset:0;z-index:9996;display:grid;place-items:center;pointer-events:none;background:rgba(14,17,40,0);transition:background .3s}'
+ '.gm-tk.show{background:rgba(14,17,40,.38)}'
+ '.gm-tkw{position:relative;width:min(340px,86vw);height:132px;transform:translateY(24px) scale(.92);opacity:0;transition:transform .45s cubic-bezier(.2,1.2,.3,1),opacity .3s}'
+ '.gm-tk.show .gm-tkw{transform:none;opacity:1}'
+ '.gm-tk.out .gm-tkw{transform:translateY(-18px) scale(.96);opacity:0;transition:transform .35s,opacity .3s}'
+ '.gm-tkp{position:absolute;top:0;height:100%;background:linear-gradient(135deg,#FFE3A3,#FFB020);color:#161A3A;box-shadow:0 14px 34px rgba(0,0,0,.35);padding:14px 16px;box-sizing:border-box;font-family:inherit;overflow:hidden}'
+ '.gm-tkl{left:0;width:68%;border-radius:12px 0 0 12px}'
+ '.gm-tkr{right:0;width:32%;border-radius:0 12px 12px 0;border-left:2px dashed rgba(22,26,58,.35);display:grid;place-items:center;text-align:center;font-weight:800;font-size:13px}'
+ '.gm-tkl b{display:block;font-size:17px;margin-top:2px}.gm-tkl small{display:block;font-size:12px;opacity:.75;margin-top:4px}.gm-tkl em{font-style:normal;font-size:11px;letter-spacing:.14em;opacity:.65;font-family:"JetBrains Mono",monospace}'
+ '.gm-tkp::before,.gm-tkp::after{content:"";position:absolute;width:16px;height:16px;border-radius:50%;background:rgba(14,17,40,.9);top:50%;margin-top:-8px}'
+ '.gm-tkl::before{left:-8px}.gm-tkr::after{right:-8px}'
+ '.gm-tkl::after{right:-8px;opacity:0;transition:opacity .2s .1s}.gm-tkr::before{left:-8px;opacity:0;transition:opacity .2s .1s}'
+ '.gm-tk.tear .gm-tkl::after,.gm-tk.tear .gm-tkr::before{opacity:1}'
+ '.gm-hol{position:absolute;left:16px;bottom:12px;display:flex;gap:6px}.gm-hol i{width:9px;height:9px;border-radius:50%;background:rgba(14,17,40,.85);transform:scale(0);transition:transform .25s cubic-bezier(.3,1.7,.4,1)}'
+ '.gm-hol i.on{transform:scale(1)}'
+ '.gm-tk.tear .gm-tkl{transform:translate(-14px,6px) rotate(-5deg);transition:transform .55s cubic-bezier(.3,1.4,.4,1)}'
+ '.gm-tk.tear .gm-tkr{transform:translate(16px,-4px) rotate(6deg);transition:transform .55s cubic-bezier(.3,1.4,.4,1)}'
+ '.gm-tkr span{display:block;transform:rotate(-8deg);border:2px solid #047857;color:#047857;border-radius:6px;padding:2px 7px;opacity:0;transform:scale(1.6) rotate(-8deg);transition:transform .35s cubic-bezier(.3,1.5,.4,1) .35s,opacity .2s .35s}'
+ '.gm-tk.tear .gm-tkr span{opacity:1;transform:scale(1) rotate(-8deg)}'
+ '.gm-tk.lite .gm-tkl,.gm-tk.lite .gm-tkr{transform:none!important}'
+ '}';
var st = document.createElement('style'); st.id = 'gm-css'; st.textContent = CSS;
(document.head || document.documentElement).appendChild(st);

function boot(){
if(RM()) return;
var CARDS = '.kpi-card,.ex-card,.ex-k,.sumbox,.sc-card,.table-block,.chart-block,.card:not(.empty):not(.no-print)';
var COUNT = '.kpi-card .value,.ex-k b,.bigr b,.b3 div b,#progress-pct';
var ODO = '.kpi-card .value,.ex-k b,.bigr b';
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
  if(LITE || el._gmr) return; el._gmr = 1;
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
  if(el._gmo && el.querySelector('.gm-odo')) return;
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
  if(!LITE && n._gmv0 == null && el.matches(ODO) && !el.querySelector('.gm-odo')){ odoize(el, n, m, v, dec, comma); return; }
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


/* ---------- ตัวเลขแบบลูกกลิ้ง ---------- */
function odoize(el, n, m, v, dec, comma){
  var str = fmt(v, dec, comma), sp = document.createElement('span');
  sp.className = 'gm-odo'; sp.setAttribute('role', 'text'); sp.setAttribute('aria-label', str + (m[3] || ''));
  var cols = [];
  str.split('').forEach(function(c, i){
    if(/\d/.test(c)){
      var d = document.createElement('span'); d.className = 'dg'; var col = document.createElement('span'); col.className = 'col'; col.style.setProperty('--dl', i * 70 + 'ms');
      for(var k = 0; k < 10; k++){ var it = document.createElement('i'); it.textContent = k; col.appendChild(it); }
      d.appendChild(col); sp.appendChild(d); cols.push([col, +c]);
    } else { var h = document.createElement('span'); h.className = 'ch'; h.textContent = c; sp.appendChild(h); }
  });
  n.parentNode.insertBefore(sp, n);
  n.nodeValue = (m[3] || '') + (m[4] || '');                       /* คงส่วนต่อท้าย เช่น /100 ไว้เป็นข้อความ */
  el._gmo = 1;
  whenVisible(el, function(){ requestAnimationFrame(function(){ cols.forEach(function(p){ p[0].style.transform = 'translateY(-' + p[1] * 1.2 + 'em)'; }); }); });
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
  q('[role=tablist]', tabsInit); q('.ex-card svg polyline,#fc-chart svg polyline,.fc-chart svg polyline', drawLine); q('#ex-mp', wipe);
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
  return;   /* เปลี่ยนหน้าทันที ไม่หน่วงเวลา */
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
    if(prev === false && pass && Date.now() - lastAct < 4000) celebrate('ผ่านเกณฑ์ ' + lv.trim(), /^\d/.test((bs[0] && bs[0].textContent) || '') ? 'คะแนนรวม ' + bs[0].textContent + ' / 300' : 'ยินดีด้วย');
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
var MEDAL = '<svg viewBox="0 0 100 100"><defs><linearGradient id="gmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#ff9d1c"/></linearGradient></defs><path d="M30 4h14l6 24H32zM70 4H56l-6 24h18z" fill="#161A3A"/><circle cx="50" cy="60" r="32" fill="url(#gmg)" stroke="#161A3A" stroke-width="4"/><path d="M50 40l6.2 12.6 13.8 2-10 9.8 2.4 13.8L50 71.6 37.6 78.2 40 64.4l-10-9.8 13.8-2z" fill="#161A3A"/></svg>';
function celebrate(msg, sub){
  var old = document.getElementById('gm-lvl'); if(old) old.remove();
  var o = document.createElement('div'); o.id = 'gm-lvl'; o.className = 'gm-lvl'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'สถานีผ่านเกณฑ์');
  o.innerHTML = '<div class="gm-lc"><div class="gm-br"><svg class="rg" viewBox="0 0 150 150" width="160" height="160"><circle class="bg" cx="75" cy="75" r="65"/><circle class="fg" cx="75" cy="75" r="65"/></svg><div class="gm-md">' + MEDAL + '</div></div><h3></h3><p></p><button type="button">เยี่ยมมาก</button></div>';
  o.querySelector('h3').textContent = msg || 'สถานีผ่านเกณฑ์แล้ว'; o.querySelector('p').textContent = sub || 'ยินดีด้วย';
  document.body.appendChild(o);
  var close = function(){ o.classList.remove('show'); setTimeout(function(){ o.remove(); }, 320); document.removeEventListener('keydown', esc); };
  var esc = function(e){ if(e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc);
  o.querySelector('button').onclick = close; o.onclick = function(e){ if(e.target === o) close(); };
  void o.offsetWidth; requestAnimationFrame(function(){ o.classList.add('show'); });
  setTimeout(close, 8000);
  if(LITE) return;
  setTimeout(function(){
    if(!document.getElementById('gm-lvl')) return;
    if(!cv){ cv = document.createElement('canvas'); cv.id = 'gm-cf'; document.body.appendChild(cv); cx = cv.getContext('2d'); }
    cv.style.zIndex = 10001; cv.width = innerWidth; cv.height = innerHeight;
    var cl = ['#FFB020', '#ffc95e', '#ffffff', '#10B981', '#3aa0ff', '#f43f5e'];
    for(var i = 0; i < 110; i++) parts.push({ x:innerWidth / 2, y:innerHeight * .55, vx:(Math.random() - .5) * 14, vy:-Math.random() * 13 - 4, r:Math.random() * 6 + 3, c:cl[i % cl.length], rot:Math.random() * 6, vr:(Math.random() - .5) * .4, life:0 });
    if(!raf) raf = requestAnimationFrame(tick);
  }, 1700);
}
function tick(){
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(function(p){ p.life++; p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; return p.life < 130 && p.y < cv.height + 20; });
  parts.forEach(function(p){ cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.globalAlpha = Math.min(1, (130 - p.life) / 30); cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 3, p.r, p.r * .6); cx.restore(); });
  if(parts.length) raf = requestAnimationFrame(tick); else { raf = 0; cx.clearRect(0, 0, cv.width, cv.height); }
}

/* ---------- แท็บ: เส้น/แถบเลื่อนตามไปหาแท็บที่เลือก ---------- */
function tabsInit(list){
  if(list._gmt) return; list._gmt = 1; list.classList.add('gm-tl');
  var pill = list.classList.contains('rv-tabs'), pend2 = 0;
  function place(first){
    var act = list.querySelector('.on,[aria-selected="true"],.active'); var ind = list._gmi;
    if(!act || act.parentNode !== list){ if(ind) ind.style.opacity = 0; return; }
    var fresh = !ind || !list.contains(ind);
    if(fresh){ ind = list._gmi = document.createElement('span'); ind.className = 'gm-ind' + (pill ? ' pill' : ''); list.insertBefore(ind, list.firstChild); }
    var L = list.getBoundingClientRect(), B = act.getBoundingClientRect(), x = B.left - L.left, y = pill ? B.top - L.top : B.bottom - L.top - 2, w = B.width, h = pill ? B.height : 2;
    if(fresh){
      var l = list._gml; ind.style.transition = 'none';
      var p = l || { x:x, y:y, w:w, h:h }; ind.style.width = p.w + 'px'; ind.style.height = p.h + 'px'; ind.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px)'; void ind.offsetWidth; ind.style.transition = '';
    }
    ind.style.opacity = 1; ind.style.width = w + 'px'; ind.style.height = h + 'px'; ind.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    list._gml = { x:x, y:y, w:w, h:h };
  }
  function later(){ if(pend2) return; pend2 = 1; requestAnimationFrame(function(){ pend2 = 0; place(); }); }
  new MutationObserver(later).observe(list, { attributes:true, subtree:true, childList:true, attributeFilter:['class', 'aria-selected'] });
  addEventListener('resize', later); place();
}
/* ---------- เส้นกราฟวาดเอง ---------- */
function drawLine(pl){
  if(pl._gmr || pl.getAttribute('stroke-dasharray') || pl.getAttribute('fill') !== 'none') return; pl._gmr = 1;
  pl.setAttribute('pathLength', '1'); pl.style.strokeDasharray = '1'; pl.style.strokeDashoffset = '1'; void pl.getBoundingClientRect();
  pl.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(.4,.1,.2,1)';
  whenVisible(pl, function(){ requestAnimationFrame(function(){ pl.style.strokeDashoffset = '0'; setTimeout(function(){ pl.style.strokeDasharray = ''; pl.style.strokeDashoffset = ''; pl.style.transition = ''; }, 1800); }); });
}
function wipe(svg){ if(svg._gmr) return; svg._gmr = 1; whenVisible(svg, function(){ svg.classList.add('gm-wipe'); setTimeout(function(){ svg.classList.remove('gm-wipe'); }, 1500); }); }

/* ---------- แถบหัวย่อเล็กเมื่อเลื่อนลง + เส้นความคืบหน้าการเลื่อน ---------- */
var tb = document.querySelector('.topbar'), sprog = null, tk = 0;
if(tb){
  if(!LITE){ sprog = document.createElement('div'); sprog.id = 'gm-sprog'; document.body.appendChild(sprog); }
  var onS = function(){ if(tk) return; tk = requestAnimationFrame(function(){ tk = 0;
    var y = window.pageYOffset, h = document.documentElement.scrollHeight - innerHeight;
    tb.classList.toggle('gm-sm', y > 60);
    if(sprog) sprog.style.transform = 'scaleX(' + (h > innerHeight * .5 ? Math.min(1, y / h) : 0) + ')'; }); };
  addEventListener('scroll', onS, { passive:true }); onS();
}

/* ---------- รายชื่อสถานีสลับตำแหน่งลื่น (FLIP) ---------- */
var dl = document.getElementById('dir-list');
if(dl && !LITE && dl.animate){
  var pos = {}, snapT = 0;
  var snap = function(){ pos = {}; var it = dl.querySelectorAll('.dir-item[data-sid]'); for(var i = 0; i < it.length && i < 90; i++) pos[it[i].getAttribute('data-sid')] = it[i].offsetTop; };
  snap();
  new MutationObserver(function(){
    var it = dl.querySelectorAll('.dir-item[data-sid]'), had = Object.keys(pos).length > 0;
    for(var i = 0; i < it.length && i < 90; i++){
      var el = it[i], k = el.getAttribute('data-sid'), old = pos[k];
      if(old == null){ if(had) el.animate([{ opacity:0, transform:'translateY(8px)' }, { opacity:1, transform:'none' }], { duration:350, easing:'cubic-bezier(.2,.8,.2,1)' }); continue; }
      var dy = old - el.offsetTop;
      if(dy && Math.abs(dy) < 1200) el.animate([{ transform:'translateY(' + dy + 'px)' }, { transform:'none' }], { duration:520, easing:'cubic-bezier(.2,.8,.2,1)' });
    }
    clearTimeout(snapT); snapT = setTimeout(snap, 0); snap();
  }).observe(dl, { childList:true });
}

/* ---------- เกียรติบัตร: สะเทือนเบาๆ เมื่อเลือกสถานีใหม่ ---------- */
var certEl = document.getElementById('cert');
if(certEl && certEl.animate){
  new MutationObserver(function(){ if(Date.now() - lastAct > 1500) return;
    certEl.animate([{ transform:'translateY(-10px)', opacity:.4 }, { transform:'translateY(3px)', opacity:1, offset:.55 }, { transform:'translateY(-1px)', offset:.8 }, { transform:'none' }], { duration:520, easing:'ease-out' });
  }).observe(certEl, { childList:true });
}


/* ================= v4: เอฟเฟกต์เมาส์ · ฉากฟ้ากลางวัน/กลางคืน · หน้าว่าง · ตั๋วส่งผล ================= */
var FINE = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;

/* ---------- 7) การ์ดเอียงตามเมาส์ + ขอบเรืองแสงตามเมาส์ (เฉพาะเมาส์จริง, ไม่ใช้ในโหมดประหยัด) ---------- */
if(FINE && !LITE){
  var TILT = '.kpi-card,.ex-k,.sumbox', tcur = null, traf = 0, tev = null;
  function tdo(){
    traf = 0; var el = tcur, e = tev; if(!el || !e) return;
    var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', (px * 100) + '%'); el.style.setProperty('--my', (py * 100) + '%');
    el.style.transform = 'perspective(800px) rotateX(' + ((.5 - py) * 7).toFixed(2) + 'deg) rotateY(' + ((px - .5) * 9).toFixed(2) + 'deg) translateY(-3px)';
  }
  function tend(el){ if(!el) return; el.classList.remove('gm-tl-on'); el.style.transform = ''; }
  document.addEventListener('pointermove', function(e){
    if(e.pointerType && e.pointerType !== 'mouse') return;
    var el = e.target && e.target.closest ? e.target.closest(TILT) : null;
    if(el !== tcur){ tend(tcur); tcur = el;
      if(el){ if(getComputedStyle(el).position === 'static') el.style.position = 'relative';
        if(!el.querySelector(':scope>.gm-gl')){ var g = document.createElement('i'); g.className = 'gm-gl'; g.setAttribute('aria-hidden', 'true'); el.appendChild(g); }
        el.classList.add('gm-tl-on'); } }
    if(el){ tev = e; if(!traf) traf = requestAnimationFrame(tdo); }
  }, { passive:true });
  document.addEventListener('pointerout', function(e){ if(!e.relatedTarget){ tend(tcur); tcur = null; } }, true);
  /* ปุ่มเข้าสู่ระบบ: ดึงเข้าหาเมาส์เบาๆ (ระยะใกล้ๆ เท่านั้น) */
  var lb = document.getElementById('submit-btn');
  if(lb){ lb.style.transition = 'transform .25s cubic-bezier(.2,.8,.2,1)';
    document.addEventListener('pointermove', function(e){
      var r = lb.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      lb.style.transform = Math.hypot(dx, dy) < 90 ? 'translate(' + (dx * .12).toFixed(1) + 'px,' + (dy * .2).toFixed(1) + 'px)' : '';
    }, { passive:true }); }
}

/* ---------- 8 + 10) ฉากหลังหน้าเข้าสู่ระบบ: ดวงอาทิตย์/ดวงจันทร์ตามเวลาจริง + หมอกสีไล่เฉด ---------- */
var scn = document.querySelector('body > .stage > .scene');
if(scn && !scn.querySelector('.gm-sky')){
  var sky = document.createElement('div'); sky.className = 'gm-sky'; sky.setAttribute('aria-hidden', 'true');
  var orb = document.createElement('i'); orb.className = 'gm-orb';
  var stars = document.createElement('div'); stars.className = 'gm-st';
  for(var si = 0; si < 26; si++){ var sx = document.createElement('i'); sx.style.left = (Math.random() * 100) + '%'; sx.style.top = (Math.random() * 62) + '%'; sx.style.animationDelay = (Math.random() * 3) + 's'; if(LITE) sx.style.animation = 'none'; stars.appendChild(sx); }
  sky.appendChild(stars);
  if(!LITE){ var au = document.createElement('div'); au.className = 'gm-au'; au.innerHTML = '<i></i><i></i><i></i>'; sky.appendChild(au); }
  sky.appendChild(orb); scn.insertBefore(sky, scn.firstChild);
  function skyNow(){
    var d = new Date(), h = d.getHours() + d.getMinutes() / 60;
    var dark = rt.getAttribute('data-theme') === 'dark';
    var night = dark || h >= 18.5 || h < 5.5;
    var prog = night ? (dark && h >= 5.5 && h < 18.5 ? .5 : (((h >= 18.5 ? h - 18.5 : h + 5.5)) / 11)) : (h - 5.5) / 13;
    scn.classList.toggle('gm-night', night); scn.classList.toggle('gm-day', !night); rt.classList.toggle('gm-night', night);
    orb.style.left = (60 + prog * 30) + '%'; orb.style.top = (27 - Math.sin(prog * Math.PI) * 20) + '%';
    orb.style.background = night ? '#EEF0FF' : '#FFD66B';
    orb.style.boxShadow = night ? '0 0 32px 8px rgba(220,225,255,.35)' : '0 0 54px 16px rgba(255,200,80,.45)';
  }
  skyNow(); setInterval(skyNow, 300000);
  try{ new MutationObserver(skyNow).observe(rt, { attributes:true, attributeFilter:['data-theme'] }); }catch(e){}
}

/* ---------- 9) หน้าว่าง: รถไฟจอดรอพร้อมไอน้ำ ---------- */
var EMPTY = '.rv-empty,.pl-empty,.ex-empty,.sat-empty,.empty-state,.dir-empty';
var EMSVG = '<svg class="gm-em" viewBox="0 0 220 90" aria-hidden="true" focusable="false"><g stroke="currentColor" opacity=".3"><line x1="0" y1="80" x2="220" y2="80" stroke-width="3"/><line x1="0" y1="86" x2="220" y2="86" stroke-width="1.5"/></g>'
  + '<g class="wt"><rect x="20" y="40" width="108" height="32" rx="7" fill="#2c3270"/><rect x="34" y="47" width="16" height="12" rx="2" fill="#FFB020"/><rect x="58" y="47" width="16" height="12" rx="2" fill="#FFB020"/><rect x="82" y="47" width="16" height="12" rx="2" fill="#FFB020" opacity=".7"/>'
  + '<rect x="128" y="46" width="34" height="26" rx="5" fill="#FFB020"/><rect x="136" y="51" width="12" height="9" rx="2" fill="#161A3A"/><circle cx="42" cy="74" r="5" fill="#161A3A"/><circle cx="104" cy="74" r="5" fill="#161A3A"/><circle cx="144" cy="74" r="5" fill="#161A3A"/>'
  + '<circle class="pf" cx="152" cy="38" r="7" fill="currentColor" opacity=".35"/><circle class="pf" cx="152" cy="38" r="7" fill="currentColor" opacity=".35"/><circle class="pf" cx="152" cy="38" r="7" fill="currentColor" opacity=".35"/></g></svg>';
function emptyize(el){
  if(el._gme) return;
  var t = (el.textContent || '').trim(); if(!t || /กำลังโหลด/.test(t)) return;
  if(el.querySelector(':scope>.gm-em') || el.closest('.no-gm')) return;
  el._gme = 1; el.insertAdjacentHTML('afterbegin', EMSVG);
}
function scanEmpty(root){
  if(!root || !root.querySelectorAll) return;
  if(root.matches && root.matches(EMPTY)) emptyize(root);
  var l = root.querySelectorAll(EMPTY); for(var i = 0; i < l.length; i++) emptyize(l[i]);
}
scanEmpty(document);
try{ new MutationObserver(function(ms){
  for(var i = 0; i < ms.length; i++){ var a = ms[i].addedNodes; for(var j = 0; j < a.length; j++) if(a[j].nodeType === 1) scanEmpty(a[j]); }
}).observe(document.body, { childList:true, subtree:true }); }catch(e){}

/* ---------- 6) ตั๋วโดยสาร: เจาะรูแล้วฉีกตามรอยปรุ เมื่อส่งผลประเมิน/ตรวจรับรอง ---------- */
function ticket(kind){
  var old = document.getElementById('gm-tk'); if(old) old.remove();
  var d = new Date(), pad = function(n){ return n < 10 ? '0' + n : '' + n; };
  var no = String(d.getFullYear() % 100) + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes());
  var ttl = kind === 'approved' ? 'ตรวจรับรองแล้ว' : 'ส่งผลประเมินแล้ว';
  var el = document.createElement('div'); el.id = 'gm-tk'; el.className = 'gm-tk' + (LITE ? ' lite' : ''); el.setAttribute('role', 'status');
  el.innerHTML = '<div class="gm-tkw"><div class="gm-tkp gm-tkl"><em>SMART RAIL · GECC</em><b>' + ttl + '</b><small>เลขที่ ' + no + ' · ' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + (d.getFullYear() + 543) + '</small><div class="gm-hol"><i></i><i></i><i></i><i></i><i></i></div></div><div class="gm-tkp gm-tkr"><span>ผ่าน ✓</span></div></div>';
  document.body.appendChild(el);
  var hs = el.querySelectorAll('.gm-hol i'), T = [];
  function at(fn, ms){ T.push(setTimeout(fn, ms)); }
  requestAnimationFrame(function(){ el.classList.add('show'); });
  if(LITE){ for(var i = 0; i < hs.length; i++) hs[i].classList.add('on'); at(function(){ el.classList.add('tear'); }, 200); }
  else { for(var k = 0; k < hs.length; k++) (function(n){ at(function(){ hs[n].classList.add('on'); }, 450 + n * 160); })(k); at(function(){ el.classList.add('tear'); }, 450 + hs.length * 160 + 250); }
  at(function(){ el.classList.add('out'); }, LITE ? 2200 : 3600); at(function(){ el.remove(); }, LITE ? 2600 : 4000);
}
window.addEventListener('gecc-ai', function(e){
  var t = e && e.detail && e.detail.type;
  if(t === 'submitted' || t === 'approved') ticket(t);
});
window.GeccMotion.ticket = ticket;

window.GeccMotion.celebrate = celebrate;
}

if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ try{ boot(); }catch(e){ if(window.console) console.warn('gecc-motion', e); } });
else { try{ boot(); }catch(e){ if(window.console) console.warn('gecc-motion', e); } }
})();

/* gecc-promo: แถบโปรโมตหน้าภาพรวม (เฉพาะหน้า dashboard, เบา, ซ่อนถาวรได้) */
(function(){
function go(){
if(!document.getElementById('k-total')||!document.querySelector('.page-head'))return;
var st=document.createElement('style');st.id='gm-promo';st.textContent=".gpm{contain:layout paint;position:relative;margin:4px 0 18px;height:190px;border-radius:22px;overflow:hidden;color:#fff;font-family:\"Noto Sans Thai\",system-ui,sans-serif;background:linear-gradient(120deg,#161A3A 0%,#1f2757 55%,#2a2f6b 100%);border:1px solid rgba(255,255,255,.09);box-shadow:0 10px 30px rgba(0,0,0,.25);isolation:isolate}.gpm:before{content:\"\";position:absolute;inset:0;background:radial-gradient(420px 220px at 88% 10%,rgba(255,176,32,.20),transparent 70%),radial-gradient(380px 200px at 6% 110%,rgba(88,98,214,.35),transparent 70%);z-index:-1}.gpm-sc{position:absolute;inset:0;padding:40px 34px 28px;display:flex;flex-direction:column;justify-content:center;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .5s ease,transform .5s ease,visibility 0s .5s}.gpm-sc.on{opacity:1;visibility:visible;transform:none;transition:opacity .5s ease,transform .5s ease}.gpm-k{font:600 11.5px ui-monospace,monospace;letter-spacing:.14em;color:#FFB020;margin-bottom:8px}.gpm-h{font-size:28px;font-weight:800;line-height:1.25;margin:0}.gpm-h em{font-style:normal;color:#FFB020}.gpm-p{margin:8px 0 0;font-size:14.5px;color:#C9CCE6;max-width:520px;line-height:1.55}.gpm-rail{position:absolute;left:0;right:0;bottom:26px;height:10px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.18) 0 3px,transparent 3px 16px);opacity:.8}.gpm-rail:before{content:\"\";position:absolute;left:0;right:0;top:3px;height:3px;background:#8F95FF;border-radius:2px;opacity:.7}.gpm-train{position:absolute;bottom:34px;left:0;width:150px;transform:translateX(-200px)}.gpm-sc.on .gpm-train{animation:gpmtr 3.6s cubic-bezier(.2,.7,.25,1) forwards}@keyframes gpmtr{from{transform:translateX(-200px)}to{transform:translateX(calc(var(--w,900px) - 230px))}}.gpm-big{font-size:64px;font-weight:800;line-height:1;color:#FFB020;font-variant-numeric:tabular-nums}.gpm-row{display:flex;align-items:flex-end;gap:22px;flex-wrap:wrap}.gpm-lines{display:flex;gap:7px;margin-top:12px}.gpm-lines i{width:34px;height:7px;border-radius:4px;background:rgba(255,255,255,.2);transform:scaleX(0);transform-origin:left}.gpm-sc.on .gpm-lines i{animation:gpmln .5s ease forwards}.gpm-lines i:nth-child(1){animation-delay:.2s!important;background:#FFB020}.gpm-lines i:nth-child(2){animation-delay:.35s!important;background:#8F95FF}.gpm-lines i:nth-child(3){animation-delay:.5s!important;background:#34D399}.gpm-lines i:nth-child(4){animation-delay:.65s!important;background:#F472B6}.gpm-lines i:nth-child(5){animation-delay:.8s!important;background:#60A5FA}@keyframes gpmln{to{transform:scaleX(1)}}.gpm-ck{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}.gpm-ck li{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600;opacity:0;transform:translateX(-12px)}.gpm-sc.on .gpm-ck li{animation:gpmin .45s ease forwards}.gpm-ck li:nth-child(2){animation-delay:.6s!important}.gpm-ck li:nth-child(3){animation-delay:1.2s!important}.gpm-ck b{width:22px;height:22px;border-radius:50%;background:#34D399;color:#0b2a1f;display:grid;place-items:center;font-size:14px;flex:none}@keyframes gpmin{to{opacity:1;transform:none}}.gpm-bdg{position:absolute;right:34px;top:50%;transform:translateY(-50%) scale(.8);opacity:0;text-align:center;border:2px solid #FFB020;border-radius:18px;padding:12px 20px;background:rgba(255,176,32,.08)}.gpm-bdg b{display:block;font-size:34px;color:#FFB020;line-height:1.1}.gpm-bdg span{font-size:12.5px;color:#C9CCE6}.gpm-sc.on .gpm-bdg{animation:gpmbd .5s 1.8s cubic-bezier(.3,1.5,.5,1) forwards}@keyframes gpmbd{to{opacity:1;transform:translateY(-50%) scale(1)}}.gpm-mas{position:absolute;right:26px;bottom:18px;height:140px;width:auto;transform:translateY(40px);opacity:0}.gpm-sc.on .gpm-mas{animation:gpmmas .6s .15s ease-out forwards}@keyframes gpmmas{to{transform:none;opacity:1}}.gpm-prog{position:absolute;left:34px;right:34px;bottom:10px;display:flex;gap:6px}.gpm-prog button{flex:1;height:4px!important;min-height:0!important;min-width:0!important;margin:0!important;padding:0!important;border:0;padding:0;border-radius:3px;background:rgba(255,255,255,.18);cursor:pointer;overflow:hidden;position:relative}.gpm-prog button i{position:absolute;inset:0;background:#FFB020;transform:scaleX(0);transform-origin:left}.gpm-prog button.done i{transform:scaleX(1)}.gpm-prog button.cur i{animation:gpmfill var(--d,4.4s) linear forwards}.gpm.paused .gpm-prog button.cur i,.gpm.scr *{animation-play-state:paused!important}@keyframes gpmfill{to{transform:scaleX(1)}}.gpm-v{position:absolute;right:44px;top:8px;height:26px;min-height:0!important;padding:0 12px!important;border:1px solid rgba(255,176,32,.55);border-radius:999px;background:rgba(255,176,32,.14);color:#FFB020;font:700 12px inherit;font-family:inherit;cursor:pointer;z-index:2}.gpm-v:hover{background:rgba(255,176,32,.28)}.gpm-x{min-height:0!important;min-width:0!important;padding:0!important;position:absolute;right:10px;top:8px;border:0;background:rgba(255,255,255,.08);color:#C9CCE6;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:15px;line-height:1}.gpm-x:hover{background:rgba(255,255,255,.18)}@media (max-width:700px){.gpm{height:184px}.gpm-train{display:none}.gpm-h{font-size:19px!important}.gpm-ck{gap:6px;margin-top:6px}.gpm-sc{justify-content:flex-start!important;padding-top:34px!important}.gpm-tag{display:none}.gpm-row{flex-wrap:nowrap;align-items:center;gap:14px}.gpm-row .gpm-h{font-size:18px!important}.gpm-lines i{width:26px}.gpm-ck li{font-size:14px}.gpm-sc{padding:26px 20px 26px}.gpm-h{font-size:22px}.gpm-p{font-size:13px}.gpm-big{font-size:48px}.gpm-mas{height:96px;right:6px;bottom:16px}.gpm-sc .gpm-p{max-width:62%}.gpm-bdg{display:none}.gpm-train{width:110px}.gpm-prog{left:20px;right:20px}}@media (prefers-reduced-motion:reduce){.gpm *{animation:none!important;transition:none!important}.gpm-train{display:none}.gpm-lines i{transform:none}.gpm-ck li,.gpm-bdg,.gpm-mas{opacity:1;transform:none}.gpm-bdg{transform:translateY(-50%)}}";document.head.appendChild(st);
(function(){
var D=document,IMG={h:'ai-h-wink.webp'};
try{if(localStorage.getItem('gecc-promo')==='off')return}catch(e){}
var host=D.querySelector('.page-head');if(!host||!D.getElementById('k-total'))return;
var TRAIN='<svg class="gpm-train" viewBox="0 0 150 56" aria-hidden="true"><rect x="2" y="6" width="104" height="38" rx="12" fill="#FFB020"/><rect x="10" y="13" width="26" height="15" rx="4" fill="#161A3A"/><rect x="42" y="13" width="26" height="15" rx="4" fill="#161A3A"/><rect x="74" y="13" width="26" height="15" rx="4" fill="#161A3A"/><rect x="2" y="32" width="104" height="4" fill="#161A3A" opacity=".35"/><path d="M108 12h20a14 14 0 0 1 14 14v18H108z" fill="#FFC857"/><path d="M116 17h14a8 8 0 0 1 8 8v4h-22z" fill="#161A3A"/><circle cx="140" cy="38" r="3" fill="#FFF3C4"/><circle cx="24" cy="48" r="6" fill="#161A3A"/><circle cx="58" cy="48" r="6" fill="#161A3A"/><circle cx="92" cy="48" r="6" fill="#161A3A"/><circle cx="124" cy="48" r="6" fill="#161A3A"/></svg>';
var sc=[
 '<div class="gpm-k">SMART RAIL · GECC</div><h2 class="gpm-h">ทุกสถานีรถไฟ<br>ตรวจมาตรฐาน<em>ศูนย์ราชการสะดวก</em>ได้ในที่เดียว</h2><div class="gpm-rail"></div>'+TRAIN,
 '<div class="gpm-k">ครอบคลุมทั่วประเทศ</div><div class="gpm-row"><div><span class="gpm-big" data-n="444">0</span></div><div><h2 class="gpm-h" style="font-size:24px">สถานีในระบบ</h2><div class="gpm-lines"><i></i><i></i><i></i><i></i><i></i></div></div></div><p class="gpm-p">แยกตามสายการเดินรถ ดูภาพรวมและรายสถานีได้ทันที</p>',
 '<div class="gpm-k">จากการประเมินสู่การแก้ไข</div><ul class="gpm-ck"><li><b>✓</b>ประเมินตนเองตามเกณฑ์ GECC 2570</li><li><b>✓</b>ติดตามงานแก้ไขจนปิดงาน</li><li><b>✓</b>ออกรายงานได้ทันที</li></ul><div class="gpm-bdg"><b>300</b><span>คะแนนเต็ม</span></div>',
 '<div class="gpm-k">พร้อมใช้งาน</div><h2 class="gpm-h">Smart Rail<br><em>GECC Platform</em></h2><p class="gpm-p">ระบบกลางสำหรับเจ้าหน้าที่สถานีและผู้บริหาร</p><img class="gpm-mas" alt="" src="'+(IMG.h||'')+'">'
];
var R=D.createElement('section');R.className='gpm';R.setAttribute('aria-label','แนะนำระบบ');
R.innerHTML=sc.map(function(h,i){return '<div class="gpm-sc'+(i?'':' on')+'">'+h+'</div>'}).join('')+'<div class="gpm-prog">'+sc.map(function(_,i){return '<button type="button" aria-label="ฉากที่ '+(i+1)+'"><i></i></button>'}).join('')+'</div><button class="gpm-v" type="button">▶ ดูวิดีโอแนะนำ</button><button class="gpm-x" type="button" aria-label="ซ่อนแถบนี้">×</button>';
host.parentNode.insertBefore(R,host.nextSibling);
var S=R.querySelectorAll('.gpm-sc'),P=R.querySelectorAll('.gpm-prog button'),cur=-1,tm=0,vis=true,hov=false,DUR=4400,left=DUR,t0=0;
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function w(){R.style.setProperty('--w',R.offsetWidth+'px')}w();addEventListener('resize',w);
function count(el){var n=+el.dataset.n,st=performance.now();(function f(t){var k=Math.min(1,(t-st)/1100);k=1-Math.pow(1-k,3);el.textContent=Math.round(n*k);if(k<1&&R.querySelector('.gpm-sc.on')===el.closest('.gpm-sc'))requestAnimationFrame(f)})(st)}
function show(i){cur=i;S.forEach(function(s,k){s.classList.remove('on');if(k===i){void s.offsetWidth;s.classList.add('on')}});
 P.forEach(function(b,k){b.className=k<i?'done':'';if(k===i){void b.offsetWidth;b.className='cur'}});
 var c=S[i].querySelector('[data-n]');if(c)count(c);left=DUR;t0=performance.now();schedule()}
function schedule(){clearTimeout(tm);if(RM||!vis||hov)return;tm=setTimeout(function(){show((cur+1)%S.length)},left)}
function pause(){if(!tm)return;clearTimeout(tm);tm=0;left-=performance.now()-t0;R.classList.add('paused')}
function resume(){R.classList.remove('paused');t0=performance.now();schedule()}
R.addEventListener('mouseenter',function(){hov=true;pause()});R.addEventListener('mouseleave',function(){hov=false;if(vis)resume()});
P.forEach(function(b,k){b.onclick=function(){show(k)}});
R.querySelector('.gpm-v').onclick=function(){if(window.GeccPromoVideo){GeccPromoVideo.open();return}var s=D.createElement('script');s.src='gecc-promo.js';s.onload=function(){window.GeccPromoVideo&&GeccPromoVideo.open()};D.head.appendChild(s)};
R.querySelector('.gpm-x').onclick=function(){R.remove();clearTimeout(tm);try{localStorage.setItem('gecc-promo','off')}catch(e){}};
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!hov)resume();else pause()},{threshold:.2}).observe(R);
D.addEventListener('visibilitychange',function(){if(D.hidden){vis=false;pause()}else{vis=true;if(!hov)resume()}});
var sct=0;addEventListener('scroll',function(){R.classList.add('scr');clearTimeout(sct);sct=setTimeout(function(){R.classList.remove('scr')},160)},{passive:true});
if(RM){P.forEach(function(b){b.style.display='none'})}
show(0);
})();

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){try{go()}catch(e){}});else{try{go()}catch(e){}}
})();
