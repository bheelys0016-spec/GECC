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

/* gecc-film: วิดีโอแนะนำบนหน้าภาพรวม (เฉพาะ dashboard, โหลดไฟล์ gecc-promo.js แยก, เล่นเมื่อเห็นบนจอ, ชี้เมาส์=หยุด) */
(function(){
function go(){
var host=document.querySelector('.page-head');
if(!host||!document.getElementById('k-total'))return;
try{if(localStorage.getItem('gecc-film')==='off')return}catch(e){}
function load(){var s=document.createElement('script');s.src='gecc-promo.js';s.onload=function(){try{window.GeccPromoVideo&&GeccPromoVideo.mount(host)}catch(e){}};document.head.appendChild(s)}
if('requestIdleCallback' in window)requestIdleCallback(load,{timeout:2500});else setTimeout(load,800);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){try{go()}catch(e){}});else{try{go()}catch(e){}}
})();

/* gecc-doors: ทรานซิชัน "ประตูชานชาลา" หลังล็อกอิน — หน้า login ปิดประตู แล้วหน้าปลายทางเปิดประตูออก (เฉพาะเมื่อเปิดอนิเมชัน) */
(function(){
var KEY='gecc-arrive',D=document,H=D.documentElement;
function rm(){try{return matchMedia('(prefers-reduced-motion:reduce)').matches||localStorage.getItem('gecc-motion')==='off'||/[?&]motion=off(&|$)/.test(location.search)}catch(e){return false}}
function css(){if(D.getElementById('gm-door'))return;var s=D.createElement('style');s.id='gm-door';s.textContent=".gd{position:fixed;inset:0;z-index:2147483640;overflow:hidden;font-family:\"Noto Sans Thai\",system-ui,sans-serif}.gd-l,.gd-r{position:absolute;top:0;bottom:0;width:50.2%;background:linear-gradient(180deg,#161A3A,#0d1030);will-change:transform}.gd-l{left:0;border-right:2px solid #FFB020;transform:translateX(-101%)}.gd-r{right:0;border-left:2px solid #FFB020;transform:translateX(101%)}.gd-l:after,.gd-r:after{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 58px,rgba(255,255,255,.035) 58px 60px)}.gd-w{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;opacity:0;color:#fff;padding:0 20px}.gd-w img{width:104px;max-width:30vw;filter:drop-shadow(0 10px 24px rgba(255,176,32,.45));transform:scale(.4) rotate(-14deg);opacity:0}.gd-t{font-size:clamp(20px,4.4vw,30px);font-weight:800}.gd-t em{font-style:normal;color:#FFB020}.gd-s{font:500 12.5px ui-monospace,monospace;letter-spacing:.22em;color:#B9BDD6}.gd-st{display:grid;gap:9px;margin-top:10px;text-align:left}.gd-st div{display:flex;align-items:center;gap:10px;font-size:15px;color:#C9CCE6;opacity:.35;transition:opacity .3s,color .3s}.gd-st b{width:20px;height:20px;border-radius:50%;border:2px solid rgba(255,255,255,.25);display:grid;place-items:center;font-size:12px;color:transparent;transition:all .3s;font-weight:700}.gd-st div.ok{opacity:1;color:#fff}.gd-st div.ok b{background:#34D399;border-color:#34D399;color:#06281d}.gd-pb{width:220px;max-width:70vw;height:4px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden;margin-top:12px}.gd-pb i{display:block;height:100%;width:0;background:linear-gradient(90deg,#FFB020,#ffd37a);transition:width .5s ease}.gd.dep .gd-l{animation:gd-in .7s cubic-bezier(.7,0,.2,1) forwards}.gd.dep .gd-r{animation:gd-in .7s cubic-bezier(.7,0,.2,1) forwards}.gd.dep .gd-w{animation:gd-fade .5s .6s ease forwards}.gd.dep .gd-w img{animation:gd-pop .8s .7s cubic-bezier(.2,1.5,.4,1) forwards}.gd.arr .gd-l,.gd.arr .gd-r{transform:none}.gd.arr .gd-w{opacity:1}.gd.arr .gd-w img{opacity:1;transform:none}.gd.arr.open .gd-l{animation:gd-lo .8s cubic-bezier(.7,0,.2,1) forwards}.gd.arr.open .gd-r{animation:gd-ro .8s cubic-bezier(.7,0,.2,1) forwards}.gd.arr.open .gd-w{animation:gd-fo .35s ease forwards}@keyframes gd-in{to{transform:none}}@keyframes gd-fade{to{opacity:1}}@keyframes gd-pop{to{opacity:1;transform:none}}@keyframes gd-lo{from{transform:none}to{transform:translateX(-101%)}}@keyframes gd-ro{from{transform:none}to{transform:translateX(101%)}}@keyframes gd-fo{from{opacity:1}to{opacity:0}}html.gx .page>*{animation:gd-up .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--gi,0)*70ms + .25s)}@keyframes gd-up{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}";D.head.appendChild(s)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function build(label,cls){css();var e=D.createElement('div');e.className='gd '+cls;e.id='gm-gd';e.setAttribute('aria-live','polite');
 e.innerHTML='<div class="gd-l"></div><div class="gd-r"></div><div class="gd-w"><img src="logo.png" alt=""><div class="gd-t">ยินดีต้อนรับ <em>'+esc(label)+'</em></div><div class="gd-s">SMART RAIL · GECC</div><div class="gd-st"><div><b>✓</b>ตรวจสอบสิทธิ์เรียบร้อย</div><div><b>✓</b>เตรียมหน้าทำงานของคุณ</div><div><b>✓</b>เข้าสู่ระบบ</div></div><div class="gd-pb"><i></i></div></div>';return e}
function depart(url,label){
 if(rm())return false;
 var e=build(label,'dep');D.body.appendChild(e);var st=e.querySelectorAll('.gd-st div'),pb=e.querySelector('.gd-pb i');
 [1000,1400,1800].forEach(function(t,i){setTimeout(function(){st[i].classList.add('ok');pb.style.width=((i+1)*33.4)+'%'},t)});
 setTimeout(function(){try{sessionStorage.setItem(KEY,JSON.stringify({t:Date.now(),l:label}))}catch(x){}window.location.href=url},2300);
 return true}
function arrive(){
 var raw=null;try{raw=sessionStorage.getItem(KEY);sessionStorage.removeItem(KEY)}catch(x){}
 var o=null;try{o=raw&&JSON.parse(raw)}catch(x){}
 if(!o||Date.now()-o.t>20000||rm()){H.classList.remove('gm-arr0');return}
 var e=build(o.l,'arr');e.querySelectorAll('.gd-st div').forEach(function(d){d.classList.add('ok')});e.querySelector('.gd-pb i').style.cssText='width:100%;transition:none';
 H.appendChild(e);H.classList.remove('gm-arr0');
 var done=false;function open(){if(done)return;done=true;
  var k=D.querySelectorAll('.page>*');for(var i=0;i<k.length&&i<9;i++)k[i].style.setProperty('--gi',i);
  H.classList.add('gx');e.classList.add('open');setTimeout(function(){e.remove()},1000);setTimeout(function(){H.classList.remove('gx')},2300)}
 if(D.readyState==='complete')setTimeout(open,250);else{addEventListener('load',function(){setTimeout(open,250)});setTimeout(open,1800)}}
window.GeccDoors={depart:depart};
try{arrive()}catch(x){H.classList.remove('gm-arr0')}
})();

/* gecc-navfit: เมนูบนไม่ซ้อนทับโลโก้/ชิปด้านขวา ไม่ว่าจอแคบ ฟอนต์กว้าง หรือซูมเบราว์เซอร์ — ไล่ลดขนาดทีละขั้น ขั้นสุดท้ายขึ้นบรรทัดใหม่ */
(function(){
var D=document,L=['gm-t1','gm-t2','gm-t3','gm-t4'],raf=0,st=0;
function inject(){if(D.getElementById('gm-navfit'))return;var s=D.createElement('style');s.id='gm-navfit';s.textContent=".topbar .brand,.topbar .user-chip,.topbar #gecc-db-wrap{flex:none}.topbar .nav-tabs{justify-content:safe center}@media (min-width:1001px){.topbar.gm-t1 .brand-label,.topbar.gm-t1 .user-chip .who{display:none!important}.topbar.gm-t2 .nav-tabs{gap:12px!important}.topbar.gm-t2 .nav-tab,.topbar.gm-t2 .nav-gbtn{font-size:13px!important}.topbar.gm-t3 .nav-tabs{gap:8px!important}.topbar.gm-t3 .nav-tab,.topbar.gm-t3 .nav-gbtn{font-size:12.5px!important}.topbar.gm-t3{padding-left:16px!important;padding-right:16px!important}.topbar.gm-t3 #gecc-db-chip{max-width:34px;overflow:hidden;white-space:nowrap;padding-left:9px!important;padding-right:9px!important}.topbar.gm-t4{flex-wrap:wrap!important;row-gap:10px}.topbar.gm-t4 .nav-tabs{order:3;width:100%;flex:none!important;justify-content:center}}";D.head.appendChild(s)}
function fit(){raf=0;var t=D.querySelector('.topbar'),n=t&&t.querySelector('.nav-tabs');if(!n)return;
 L.forEach(function(c){t.classList.remove(c)});
 if(innerWidth<=1000)return;
 for(var i=0;i<L.length;i++){if(n.scrollWidth<=n.clientWidth+1)break;t.classList.add(L[i])}}
function sched(){if(!raf)raf=requestAnimationFrame(fit)}
function go(){var t=D.querySelector('.topbar');if(!t)return;inject();fit();
 addEventListener('resize',sched);addEventListener('load',function(){sched();setTimeout(sched,500);setTimeout(sched,1800)});
 if(D.fonts&&D.fonts.ready)D.fonts.ready.then(sched);
 if(window.MutationObserver)new MutationObserver(function(){clearTimeout(st);st=setTimeout(sched,80)}).observe(t,{childList:true,subtree:true,characterData:true})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){try{go()}catch(e){}});else{try{go()}catch(e){}}
})();
/* gecc-3dlink: เพิ่มลิงก์หน้า "โลกรถไฟ 3 มิติ" ในเมนูบน เมนูลอย และช่องค้นหา โดยไม่ต้องแก้ทุกหน้า */
(function(){
function add(){
var H='gecc-3d.html',T='โลกรถไฟ 3 มิติ';
[['.topbar .nav-tabs','a.nav-tab'],['.quick-nav','a.qn-link']].forEach(function(x){var b=document.querySelector(x[0]);if(!b||b.querySelector('a[href="'+H+'"]'))return;
var r=b.querySelector(x[1]+'[href^="gecc-certificate.html"]')||b.querySelector(x[1]+'[href^="gecc-guide.html"]');if(!r)return;var a=document.createElement('a');a.className=x[1].slice(2);a.href=H;a.textContent=T;r.parentNode.insertBefore(a,r.nextSibling)});
try{if(typeof SEARCH_PAGES!=='undefined'&&!SEARCH_PAGES.some(function(p){return p.href===H}))SEARCH_PAGES.push({label:T,sub:'เดินตรวจสถานี ย้อนเวลา หอเกียรติยศ สมุดป๊อปอัป ป้ายพลิก บัตร',href:H,icon:'🚆',restricted:false})}catch(e){}
var P={'gecc-dashboard.html':['board','ป้ายพลิก 3 มิติ','.page-head'],'gecc-certificate.html':['card','บัตร 3 มิติ','.page-head'],'gecc-guide.html':['book','เปิดสมุดป๊อปอัป','.gd-hero-t']}[location.pathname.split('/').pop()],h=P&&document.querySelector(P[2]);
if(h&&!document.getElementById('gecc-3dbtn')){var l=document.createElement('a');l.id='gecc-3dbtn';l.href=H+'#'+P[0];l.textContent=P[1];l.style.cssText='display:inline-block;flex:none;background:#FFB020;color:#161A3A;font-weight:700;font-size:14px;line-height:1.3;padding:10px 16px;border-radius:10px;text-decoration:none;white-space:nowrap'+(P[0]==='book'?';margin-top:12px':'');var u=P[0]==='board'&&h.querySelector('.updated');if(u&&innerWidth<700){u.parentNode.style.flexDirection='column';u.parentNode.style.alignItems='flex-end'}(u?u.parentNode:h).appendChild(l)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){try{add()}catch(e){}});else{try{add()}catch(e){}}
})();
/* gecc-mobile: จัดหน้าบนมือถือ + แถบเมนูล่างแทนปุ่มลอย (มีผลเฉพาะจอกว้างไม่เกิน 760px) */
(function(){
if(window.__gm)return;window.__gm=1;
var CSS='@media(max-width:760px){'+
'.gc-list{bottom:calc(112px + env(safe-area-inset-bottom))!important;max-height:calc(100vh - 190px)!important}.gc-wins{bottom:calc(112px + env(safe-area-inset-bottom))!important}.gc-win{height:min(440px,calc(100vh - 190px));border-radius:12px!important}.gc-win.min{height:48px}#an .toast{bottom:124px!important}html.gm-kb #gm-bar{display:none!important}.quick-nav,.gc-launcher,.ai-char,.ai-hint{visibility:hidden!important;pointer-events:none!important}.ai-panel{bottom:calc(114px + env(safe-area-inset-bottom))!important;height:min(430px,calc(100vh - 190px))!important}'+
'.topbar .nav-tabs{display:none!important}body{padding-bottom:92px!important}'+
'.gmp-dashboard .page{display:flex!important;flex-direction:column;overflow-x:clip}.gmp-dashboard .page>*{min-width:0;order:5}.gmp-dashboard .page>.page-head{order:0}.page-head{margin-bottom:14px!important}'+
'.page-head h1{font-size:23px!important;line-height:1.35!important;margin:0!important}.page-head p{font-size:15px!important;line-height:1.55!important;margin:4px 0 0!important}'+
'html:not([data-theme=dark]) .page{--text-dim:#4B5072;--text-faint:#565B7C}'+
/* ภาพรวม */
'.gmp-dashboard .page>.kpi-row{order:1;display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;margin:0 0 14px!important}.gmp-dashboard .kpi-card{padding:13px 14px!important;min-width:0}.gmp-dashboard .kpi-card .label{font-size:14px!important;line-height:1.35!important;min-height:0!important}.gmp-dashboard .kpi-card .kic{display:none!important}.gmp-dashboard .kpi-card .value{font-size:34px!important;line-height:1.2!important;margin:2px 0 0!important}.gmp-dashboard .kpi-card .delta{font-size:14px!important;color:var(--text-dim)!important}.gmp-dashboard .kpi-card:first-child .delta{display:none}'+
'.gmp-dashboard .page>#dzx{order:2}.gmp-dashboard .page>#gm-film{order:3;margin-top:4px}.gmp-dashboard .page>.dz-source{order:4}.page-head:has(#dz-updated){display:block!important}#dz-updated{text-align:left!important;font-size:14px!important;margin-top:4px}.page-head>div:has(>#dz-updated){align-items:flex-start!important}.page-head #gecc-3dbtn{display:none!important}'+
'.dzx-bar{gap:10px!important;padding:12px!important}.dzx-bar .lb{display:none!important}.dzx-chips{flex:1 0 100%!important;overflow-x:auto!important;flex-wrap:nowrap!important;scrollbar-width:none}.dzx-chip{font-size:15px!important;min-height:44px;flex:none!important}.dzx-sel{width:100%;min-height:44px}'+
'#dzx small,#dzx .go,.dz-st,.dz-chip,.csat-strip .l,.csat-strip .n{font-size:14px!important}'+
/* รายสถานี */
'.page-head:has(.add-st-btn){display:grid!important;grid-template-columns:1fr auto;gap:0 12px;align-items:start}.page-head:has(.add-st-btn) h1{grid-column:1;grid-row:1}.page-head .add-st-btn{grid-column:2;grid-row:1;margin:0!important;padding:10px 14px!important;float:none!important;position:static!important}.page-head:has(.add-st-btn) p{grid-column:1/-1}.src-note{font-size:14px!important}'+
'.line-chips{flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none;-webkit-mask:linear-gradient(90deg,#000 88%,transparent)}.line-chips .chip{font-size:15px!important;min-height:44px;padding:8px 15px!important;flex:none}.line-chips .n{font-size:14px!important}.sb-k{display:none!important}.dir-count,.dir-item .line,.dir-item .line2,.dir-item .cls,.dir-item .lvb{font-size:14px!important}.dir-list{max-height:62vh!important}.dir-item .nm,.dir-item .name{font-size:17px!important}'+
/* ข้อร้องเรียน: ตารางเป็นการ์ด */
'.add-ticket-btn{background:#FFB020!important;color:#161A3A!important;width:100%;min-height:48px;font-size:16px!important;box-shadow:none!important;margin-top:12px!important}.page-head:has(.add-ticket-btn){display:block!important}.tk-scope{font-size:14px!important;margin:14px 0 0!important}'+
'.filters{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;gap:8px!important;scrollbar-width:none;margin:0 0 12px!important;padding:0!important;-webkit-mask:linear-gradient(90deg,#000 90%,transparent)}.filter-btn{white-space:nowrap!important;flex:none!important;font-size:15px!important;min-height:44px;padding:8px 16px!important;border-radius:22px!important}#gm-q{order:4;margin-bottom:12px}#gm-q input{width:100%!important;max-width:none!important;min-height:48px;font-size:16px!important;box-sizing:border-box}'+
'.table-block:has(#ticket-body){background:none!important;border:0!important;box-shadow:none!important;overflow:visible!important;padding:0!important}.table-block table:has(#ticket-body){display:block!important;min-width:0!important;width:100%!important}table:has(#ticket-body) thead{display:none}#ticket-body{display:grid!important;gap:12px}'+
'#ticket-body tr{display:grid!important;grid-template-columns:1fr auto;gap:4px 12px;background:var(--surface,#fff);border:1px solid var(--border,#e2e4ef);border-radius:14px;padding:15px 16px}#ticket-body td{display:block!important;border:0!important;padding:0!important;font-size:15.5px!important;line-height:1.5!important;white-space:normal!important}'+
'#ticket-body td:nth-child(2){grid-row:1;grid-column:1;font-weight:700;font-size:17.5px!important}#ticket-body td:nth-child(1){grid-row:1;grid-column:2;font-size:14px!important;padding-top:3px!important}#ticket-body td:nth-child(3){grid-row:2;grid-column:1;color:#A14A08;font-weight:600}#ticket-body td:nth-child(6){grid-row:2;grid-column:2;font-size:14px!important}#ticket-body td:nth-child(4){grid-row:3;grid-column:1/-1}#ticket-body td:nth-child(5){grid-row:4;grid-column:1/-1}#ticket-body td:nth-child(5):not(:has(img,a,button)){display:none!important}#ticket-body td:nth-child(7){grid-row:5;grid-column:1/-1;display:grid!important;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}#ticket-body td:nth-child(7)>*{width:100%!important;min-height:46px;font-size:15px!important;margin:0!important;border-radius:10px!important}'+
/* แถบล่าง */
'#gm-bar{display:grid!important}}'+
'@media print{#gm-bar,.gm-sh{display:none!important}}#gm-q{margin-bottom:12px}#gm-bar{display:none;position:fixed;left:0;right:0;bottom:0;z-index:900;grid-template-columns:repeat(5,1fr);align-items:end;background:#fff;color:#4B5072;border-top:1px solid #dfe2ee;padding:7px 4px calc(7px + env(safe-area-inset-bottom));font-family:inherit}#gm-bar a,#gm-bar button{font:inherit;font-size:13px;font-weight:600;line-height:1.3;color:inherit;background:none;border:0;padding:4px 0;min-height:50px;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;cursor:pointer;position:relative}#gm-bar svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#gm-bar .on{color:#161A3A}#gm-bar .on:before{content:"";position:absolute;top:-8px;width:34px;height:3px;border-radius:0 0 3px 3px;background:#FFB020}'+
'#gm-bar .hp img{width:58px;height:58px;border-radius:50%;object-fit:cover;object-position:50% 10%;background:#FFE3AC;border:3px solid #FFB020;margin-top:-34px;box-sizing:border-box}#gm-bar .bd[hidden]{display:none}#gm-bar .bd{position:absolute;top:-34px;left:calc(50% + 12px);min-width:21px;height:21px;border-radius:11px;background:#D3243F;color:#fff;font-size:13px;line-height:21px;text-align:center}'+
'.gm-sh{position:fixed;inset:0;z-index:950;background:rgba(16,18,44,.5);display:flex;align-items:flex-end}.gm-sh[hidden]{display:none}.gm-in{background:#fff;color:#161A3A;width:100%;max-height:82%;overflow:auto;border-radius:20px 20px 0 0;padding:18px 18px calc(22px + env(safe-area-inset-bottom));box-sizing:border-box}@media(prefers-reduced-motion:no-preference){.gm-in{animation:gmu .26s cubic-bezier(.2,.8,.2,1)}@keyframes gmu{from{transform:translateY(40%)}}}.gm-in h2{font-size:20px;margin:0 0 10px;display:flex;justify-content:space-between;align-items:center}.gm-in h2 button{font:inherit;font-size:15px;font-weight:600;border:0;background:#eceef6;color:inherit;border-radius:9px;padding:10px 16px}.gm-in h3{font-size:15px;color:#4B5072;margin:16px 0 6px}.gm-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.gm-g a{display:flex;align-items:center;min-height:48px;padding:6px 14px;border-radius:11px;background:#f2f3f9;color:inherit;text-decoration:none;font-size:16px;font-weight:600;line-height:1.35}.gm-g a.on{background:#161A3A;color:#fff}'+
'.gm-a{display:flex;align-items:center;gap:14px;width:100%;text-align:left;font:inherit;border:0;background:#f2f3f9;border-radius:14px;padding:13px 15px;margin-top:9px;color:inherit;min-height:74px}.gm-a img{width:50px;height:50px;border-radius:50%;object-fit:cover;object-position:50% 10%;background:#FFE3AC;flex:none}.gm-a b{display:block;font-size:17px}.gm-a span span{font-size:15px;color:#4B5072}.gm-a i{margin-left:auto;font-style:normal;background:#D3243F;color:#fff;border-radius:12px;padding:2px 10px;font-weight:700;font-size:14px}'+
'.gm-l{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}.gm-l button{font:inherit;font-size:16px;font-weight:600;min-height:48px;border:1.5px solid #a9aec9;border-radius:11px;background:none;color:inherit}html[data-theme=dark] #gm-bar{background:#171a38;color:#b9bedd;border-color:#2c3160}html[data-theme=dark] #gm-bar .on{color:#fff}html[data-theme=dark] .gm-in{background:#171a38;color:#f1f2fb}html[data-theme=dark] .gm-g a,html[data-theme=dark] .gm-a,html[data-theme=dark] .gm-in h2 button{background:#262b55}html[data-theme=dark] .gm-g a.on{background:#FFB020;color:#161A3A}html[data-theme=dark] .gm-in h3,html[data-theme=dark] .gm-a span span{color:#b9bedd}html[data-theme=dark] #ticket-body td:nth-child(3){color:#FFB65C}';
var I={h:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',s:'<path d="M6 17h12a2 2 0 0 0 2-2V6a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v9a2 2 0 0 0 2 2zM4 11h16M8 21l2-4M16 21l-2-4M8 14h.01M16 14h.01"/>',c:'<path d="M9 4h6v3H9zM15 5h3a1 1 0 0 1 1 1v14H5V6a1 1 0 0 1 1-1h3M9 14l2 2 4-4"/>',f:'<path d="M4 5h16v11H9l-5 4z"/>',m:'<path d="M4 6h16M4 12h16M4 18h16"/>'},sv=function(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>'};
/* o = {here, groups:[[หัวข้อ,[[ชื่อ,ลิงก์]…]]…], unread, img, ask(), chat(), go(ลิงก์)} */
window.GeccMobile={css:function(){document.documentElement.classList.add('gmp-'+(location.pathname.split('/').pop()||'').replace(/^gecc-|\.html.*$/g,''));var s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)},
layout:function(){var q=document.getElementById('tk-q'),f=document.getElementById('filters');if(q&&f){var d=document.createElement('div');d.id='gm-q';d.appendChild(q);f.parentNode.insertBefore(d,f);var sc=document.getElementById('tk-scope'),tb=document.querySelector('.table-block');if(sc&&tb)tb.after(sc)}var u=document.getElementById('dz-updated');if(u){var fx=function(){var r=u.querySelector('br');if(r&&innerWidth<=760)r.replaceWith(' ')};fx();new MutationObserver(fx).observe(u,{childList:true})}var n=document.querySelector('.page-head .src-note');if(n){n.style.order=9;document.querySelector('.page').appendChild(n)}},
bar:function(o,root){root=root||document.body;var b=document.createElement('nav');b.id='gm-bar';b.setAttribute('aria-label','เมนูหลัก');var all=[].concat.apply([],o.groups.map(function(g){return g[1]})),has=function(h){return all.some(function(x){return x[1]===h})},T=[['ภาพรวม','gecc-dashboard.html','h'],['สถานี','gecc-station.html','s'],0,['ตรวจ','gecc-audit.html','c'],['ร้องเรียน','gecc-feedback.html','f']].filter(function(t){return !t||has(t[1])});if(T.length>4)T.length=4;else if(T.indexOf(0)<2){T.splice(T.indexOf(0),1);T.splice(2,0,0)}
b.innerHTML=T.map(function(t){return t?'<a href="'+t[1]+'"'+(t[1]===o.here?' class="on" aria-current="page"':'')+'>'+sv(t[2])+t[0]+'</a>':'<button type="button" class="hp"><img src="'+o.img+'" alt="">'+'<span class="bd"'+(o.unread?'':' hidden')+'>'+(o.unread||'')+'</span>ช่วยเหลือ</button>'}).join('')+'<button type="button" class="mn">'+sv('m')+'เมนู</button>';root.appendChild(b);
var s=document.createElement('div');s.className='gm-sh';s.hidden=true;root.appendChild(s);var last;function sheet(t,h){last=document.activeElement;s.innerHTML='<div class="gm-in" role="dialog" aria-modal="true" aria-label="'+t+'"><h2>'+t+'<button type="button" class="x">ปิด</button></h2>'+h+'</div>';s.hidden=false;s.querySelector('.x').onclick=shut;s.querySelector('.x').focus()}function shut(){s.hidden=true;last&&last.focus()}s.onclick=function(e){if(e.target===s)shut();var a=e.target.closest('a');if(a&&o.go){e.preventDefault();shut();o.go(a.getAttribute('href'),a.textContent)}};s.onkeydown=function(e){if(e.key==='Escape')shut()};
b.onclick=function(e){var a=e.target.closest('a');if(a&&o.go){e.preventDefault();o.go(a.getAttribute('href'),a.textContent)}};
b.querySelector('.mn').onclick=function(){sheet('เมนู',o.groups.map(function(g){return (g[0]?'<h3>'+g[0]+'</h3>':'')+'<div class="gm-g">'+g[1].map(function(x){return '<a href="'+x[1]+'"'+(x[1]===o.here?' class="on"':'')+'>'+x[0]+'</a>'}).join('')+'</div>'}).join('')+(o.foot?'<div class="gm-l"><button type="button" class="f1">'+o.foot[0]()+'</button><button type="button" class="f2">ออกจากระบบ</button></div>':''));if(o.foot){s.querySelector('.f1').onclick=function(){o.foot[1]();this.textContent=o.foot[0]()};s.querySelector('.f2').onclick=function(){shut();o.foot[2]()}}};
b.querySelector('.hp').onclick=function(){sheet('ให้ช่วยเรื่องอะไร','<button type="button" class="gm-a k1"><img src="'+o.img+'" alt=""><span><b>ถามผู้ช่วย AI</b><span>วิธีใช้งานเว็บ ตอบทันที</span></span></button><button type="button" class="gm-a k2"><img src="'+(o.img2||o.img)+'" alt=""><span><b>แชทกับเจ้าหน้าที่ GECC</b><span>คุยกับคนจริง</span></span>'+(o.unread?'<i>'+o.unread+' ใหม่</i>':'')+'</button>');s.querySelector('.k1').onclick=function(){shut();o.ask()};s.querySelector('.k2').onclick=function(){shut();o.chat()}};
return {el:b,badge:function(n){o.unread=n;var d=b.querySelector('.bd');d.hidden=!n;d.textContent=n||'';b.querySelector('.hp').setAttribute('aria-label','ช่วยเหลือ'+(n?' มีข้อความใหม่ '+n:''))},sheet:s,remove:function(){b.remove();s.remove()}}}};

/* ติดตั้งเมื่อเป็นจอมือถือเท่านั้น จอคอมไม่ถูกแตะ */
var mq=matchMedia('(max-width:760px)'),done=0,cssIn=0;
function $1(q){return document.querySelector(q)}
function css(){if(!cssIn){cssIn=1;GeccMobile.css()}}
function groups(){var G=[],m=[],here=location.pathname.split('/').pop();function it(a){if(a.classList.contains('nav-restricted')||a.hidden||getComputedStyle(a).display==='none')return null;var c=a.cloneNode(true);[].forEach.call(c.querySelectorAll('.notif-badge'),function(x){x.remove()});return [c.textContent.trim(),a.getAttribute('href')]}
var N=$1('.topbar .nav-tabs');if(!N)return G;[].forEach.call(N.children,function(e){if(e.matches('a.nav-tab')){var x=it(e);if(x)m.push(x)}else if(e.classList.contains('nav-grp')){var L=[].map.call(e.querySelectorAll('a.nav-tab'),it).filter(Boolean),t=(e.querySelector('.nav-gbtn')||{}).textContent||'';if(!L.length)return;if(t.trim()==='ตรวจประเมิน')m=m.concat(L);else G.push([t.trim(),L])}});
[].forEach.call(document.querySelectorAll('.nav-menu a.nav-tab'),function(a){if(!N.contains(a)){var x=it(a);if(x&&!m.concat.apply(m,G.map(function(g){return g[1]})).some(function(y){return y[1]===x[1]}))m.push(x)}});return [['ใช้บ่อย',m]].concat(G)}
function setup(){if(done||!mq.matches||!$1('.topbar .nav-tabs'))return;done=1;try{GeccMobile.layout()}catch(e){}
var L=document.getElementById('gc-launcher'),un=function(){var b=document.getElementById('gc-badge'),l=document.getElementById('gc-launcher');return l&&l.classList.contains('gc-alert')&&b?b.textContent.trim():''},here=location.pathname.split('/').pop(),B;
function click(q){setTimeout(function(){var e=$1(q);if(e)e.click()},30)}
B=GeccMobile.bar({here:here,groups:groups(),unread:un(),img:'ai-a-happy.webp',img2:'mascot-b-body.webp',ask:function(){click('.ai-char')},chat:function(){click('#gc-launcher')},foot:[function(){return document.documentElement.getAttribute('data-theme')==='dark'?'โหมดกลางวัน':'โหมดกลางคืน'},function(){if(window.toggleTheme)toggleTheme()},function(){click('.topbar .logout, .topbar a[href^="index.html"], .qn-logout')}]});
/* ซ่อนแถบขณะพิมพ์ แป้นพิมพ์จะได้ไม่ดันแถบขึ้นมาบัง */
var tx=function(e){return e&&e.matches&&e.matches('textarea,input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=file]):not([type=range]):not([type=date])')};document.addEventListener('focusin',function(e){if(tx(e.target)&&mq.matches)document.documentElement.classList.add('gm-kb')});document.addEventListener('focusout',function(){setTimeout(function(){if(!tx(document.activeElement))document.documentElement.classList.remove('gm-kb')},120)});
if(L)new MutationObserver(function(){B.badge(un())}).observe(L,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']})}
function boot(){if(mq.matches){css();if(document.readyState==='complete')setup();else{document.addEventListener('DOMContentLoaded',function(){setTimeout(setup,0)});addEventListener('load',function(){setTimeout(setup,0)})}}}
if(!/(^|\/)(index\.html)?$|rate\.html$|gecc-(3d|presenter|check)\.html$/.test(location.pathname)){boot();(mq.addEventListener?mq.addEventListener.bind(mq,'change'):mq.addListener.bind(mq))(boot)}
})();
