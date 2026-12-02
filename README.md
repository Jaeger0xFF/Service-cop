# Service-cop<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Service COP</title>
<style>
:root{--bg:#f4f6f9;--cd:#fff;--tx:#1b2430;--mu:#667085;--ac:#1f4e8c;--bd:#d5dbe3;--ok:#1a7f4b;--er:#c0392b;color-scheme:light}
@media(prefers-color-scheme:dark){:root{--bg:#12161c;--cd:#1b222b;--tx:#e8edf3;--mu:#9aa6b5;--ac:#6ea8ff;--bd:#2d3744;--ok:#4cc38a;--er:#ff7b6b;color-scheme:dark}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font:16px/1.4 -apple-system,Segoe UI,Roboto,Arial,sans-serif}
header{position:sticky;top:0;z-index:5;background:var(--ac);color:#fff;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;display:flex;gap:10px;align-items:center}
header b{flex:1;font-size:18px}header span{font-size:13px}header button{background:rgba(255,255,255,.2);color:#fff;border:0;border-radius:8px;padding:6px 10px}
main{max-width:640px;margin:0 auto;padding:12px 12px calc(96px + env(safe-area-inset-bottom,0px))}
.pg[hidden]{display:none}.pg>h1,.sn{font-size:22px;margin:4px 2px 12px;text-transform:capitalize}.sn{margin-top:14px}
nav{position:fixed;left:0;right:0;bottom:0;z-index:6;display:flex;justify-content:space-between;align-items:center;padding:8px 14px calc(8px + env(safe-area-inset-bottom,0px));background:var(--cd);border-top:1px solid var(--bd)}
nav button{width:70px;height:48px;border:0;border-radius:12px;background:var(--ac);color:#fff;font-size:28px}nav span{font-size:14px;color:var(--mu)}
section{background:var(--cd);border:1px solid var(--bd);border-radius:12px;padding:14px;margin-bottom:12px}
h2{font-size:15px;margin:0 0 6px;color:var(--ac);text-transform:uppercase;letter-spacing:.04em}
.f{margin:10px 0}.f[hidden]{display:none}.f>label{display:block;font-weight:600;font-size:14px;margin-bottom:4px}
input[type=text],input[type=number],input[type=email],input[type=password],select,textarea{width:100%;padding:11px;border:1px solid var(--bd);border-radius:8px;background:var(--bg);color:var(--tx);font:inherit}
.yn{display:flex;gap:8px}.yn label{flex:1}.yn input{display:none}.yn span{display:block;text-align:center;padding:10px;border:1px solid var(--bd);border-radius:8px;background:var(--bg)}.yn input:checked+span{background:var(--ac);color:#fff;border-color:var(--ac)}
.chk{display:flex;flex-wrap:wrap;gap:8px}.chk label{display:flex;gap:6px;border:1px solid var(--bd);border-radius:8px;padding:8px 12px;text-transform:capitalize}
.f img{display:block;max-width:100%;max-height:130px;border-radius:6px;margin-top:6px}.f.bad{outline:2px solid var(--er);outline-offset:4px;border-radius:6px}
.btn{width:100%;padding:13px;border:0;border-radius:10px;background:var(--ac);color:#fff;font-size:17px;font-weight:600;margin-top:6px}.btn.s{background:var(--bg);color:var(--tx);border:1px solid var(--bd);font-size:15px;padding:10px}.btn:disabled{opacity:.5}
canvas{width:100%;height:140px;border:1px solid var(--bd);border-radius:8px;background:#fff;touch-action:none}
.m{padding:10px;border-radius:8px;margin:8px 0;font-size:14px}.m.e{background:rgba(192,57,43,.14);color:var(--er)}.m.g{background:rgba(26,127,75,.14);color:var(--ok)}.n{color:var(--mu);font-size:13px}
</style></head><body>
<header><b>Service COP</b><span id="q"></span><button id="out" hidden>Sign out</button></header>
<main id="app"></main>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>
<script>
const sb=supabase.createClient('https://vlbxppkedzhtemfzfbwi.supabase.co','sb_publishable_ehgyV4wSUNTIugyHTnSYYQ_afeTzvUl');
const $=s=>document.querySelector(s),app=$('#app');
// ---- offline queue (IndexedDB) ----
const dbp=new Promise((ok,no)=>{const r=indexedDB.open('cop',1);r.onupgradeneeded=()=>r.result.createObjectStore('q',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(m,f)=>{const d=await dbp;return new Promise((ok,no)=>{const t=d.transaction('q',m),o=f(t.objectStore('q'));t.oncomplete=()=>ok(o.result);t.onerror=()=>no(t.error)})};
const qAll=()=>tx('readonly',s=>s.getAll()),qPut=r=>tx('readwrite',s=>s.put(r)),qDel=i=>tx('readwrite',s=>s.delete(i));
// ---- form definition: [key,label,type,required,options,showWhen,longLabel] ----
const SECT=['alpha','beta','gamma','delta','epsilon','zeta'],cap=s=>s[0].toUpperCase()+s.slice(1);
const T=(k,l)=>[k,l,'t',1],YN=(k,l)=>[k,l,'yn',1],PH=(k,l,r=1,sh)=>[k,l,'p',r,0,sh];
const SF=[['sector_overall','Sector overall'],['rru_weatherproofing','RRU weatherproofing'],['antenna_weatherproofing','Antenna weatherproofing'],['rru_lights','RRU lights'],['rru_serial','RRU serial number'],['rru_grounding','RRU grounding'],['rru_overall','RRU overall'],['new_rru_serial','New RRU serial number']];
const PG=[
['Job info',[['Job info',[T('site_id','Site ID'),T('customer_site_name','Site name'),T('work_order','Work order #'),T('inspection_technician','Technician name')]],['Sector',[['sectors','Which sector are you working on?','m',1,SECT]]]]],
['Site photos',[['Before work',[PH('glamour_photo','Site glamour shot'),PH('site_fccnum_photo','FCC site signage'),PH('shelter_signage_photo','Shelter door signage'),PH('rbs_cabinet_condition_photo','Cabinet condition'),PH('log_book_entry_photo','Log book entry'),PH('bb_link_lights_before_photo','BB link lights (before)')]]],'p2'],
['',[],'p3'],
['Work performed',[['Work performed',[YN('work_completed','Work completed?'),['resolution_type','Resolution type','s',1,['Hardware','Software','Access / site issue','Other']],YN('crane_lift_present','Crane lift present?'),['additional_site_count','Additional sites worked this visit','n',0],YN('return_visit_needed','Return visit needed?'),['return_visit_reason','Why is a return visit needed?','a',1,0,v=>v.return_visit_needed=='yes']]],
['After work',[PH('bb_link_lights_after_photo','BB link lights (after)'),YN('shelter_cabinet_locked','Cabinet door locked?'),PH('shelter_cabinet_locked_photo','Photo: cabinet door locked',1,v=>v.shelter_cabinet_locked=='yes'),PH('compound_cleaned_photo1','Cleaned compound (1)'),PH('compound_cleaned_photo2','Cleaned compound (2)',0),YN('compound_gate_locked','Gate locked?'),PH('compound_gate_locked_photo','Photo: gate locked',1,v=>v.compound_gate_locked=='yes')]]]],
];
let FM={},v,p,gps,sig,xn,pg=0,sgInit=0;
const show=k=>!FM[k][5]||FM[k][5](v);
function fld(f){const[k,l,t,r,o]=f,d=document.createElement('div');d.className='f';d.dataset.k=k;let h=`<label>${l}${r?' *':''}</label>`;
if(t=='t')h+=`<input name="${k}" type="text" autocomplete="off">`;
if(t=='n')h+=`<input name="${k}" type="number" min="0" inputmode="numeric">`;
if(t=='a')h+=`<textarea name="${k}"></textarea>`;
if(t=='s')h+=`<select name="${k}"><option value="">Select…</option>${o.map(x=>`<option>${x}</option>`).join('')}</select>`;
if(t=='yn')h+=`<div class="yn">${['yes','no'].map(x=>`<label><input type="radio" name="${k}" value="${x}"><span>${x=='yes'?'Yes':'No'}</span></label>`).join('')}</div>`;
if(t=='m')h+=`<div class="chk">${o.map(x=>`<label><input type="checkbox" name="${k}" value="${x}"> ${x}</label>`).join('')}</div>`;
if(t=='p')h+=`<input type="file" name="${k}" accept="image/*" capture="environment"><img hidden alt="">`;
d.innerHTML=h;return d}
const refresh=()=>document.querySelectorAll('.f').forEach(d=>{const f=FM[d.dataset.k];if(f)d.hidden=f[5]?!f[5](v):false});
function shrink(f){return new Promise(ok=>{const i=new Image();i.onload=()=>{const s=Math.min(1,1400/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);c.toBlob(b=>ok(b||f),'image/jpeg',.8)};i.onerror=()=>ok(f);i.src=URL.createObjectURL(f)})}
// ---- screens ----
function login(msg){$('#out').hidden=true;app.innerHTML=`<section><h2>Sign in</h2><div class="f"><label>Email</label><input id="em" type="email" autocomplete="username"></div><div class="f"><label>Password</label><input id="pw" type="password" autocomplete="current-password"></div><div id="le" class="m e" ${msg?'':'hidden'}>${msg||''}</div><button class="btn" id="lg">Sign in</button></section>`;
$('#lg').onclick=async()=>{const{error}=await sb.auth.signInWithPassword({email:$('#em').value.trim(),password:$('#pw').value});if(error){$('#le').hidden=false;$('#le').textContent=error.message}else start()}}
function showPage(n){pg=n;document.querySelectorAll('.pg').forEach((d,i)=>d.hidden=i!=n);$('#pn').textContent='Page '+(n+1)+' of 4';$('#bk').style.visibility=n?'visible':'hidden';$('#fw').style.visibility=n<3?'visible':'hidden';$('#er').hidden=true;if(n==3)initSig();window.scrollTo(0,0)}
function initSig(){const cv=$('#sg');if(sgInit||!cv)return;sgInit=1;const r=cv.getBoundingClientRect();cv.width=r.width;cv.height=r.height;const cx=cv.getContext('2d');cx.lineWidth=2.5;cx.lineCap='round'}
function syncSectors(){const sel=v.sectors||[],box=$('#s3');
SECT.forEach(s=>{const id='sb_'+s,ex=document.getElementById(id);
if(sel.includes(s)&&!ex){const b=document.createElement('div');b.id=id;b.innerHTML=`<h1 class="sn">${s}</h1>`;const sc=document.createElement('section');
SF.forEach(([k,l])=>{const x=[`${s}_${k}_photo`,l,'p',k=='new_rru_serial'?0:1,0,0,cap(s)+' '+l];FM[x[0]]=x;sc.append(fld(x))});b.append(sc);box.append(b)}
else if(!sel.includes(s)&&ex){ex.querySelectorAll('.f').forEach(d=>{delete FM[d.dataset.k];delete p[d.dataset.k]});ex.remove()}});
SECT.forEach(s=>{const e=document.getElementById('sb_'+s);if(e)box.append(e)});$('#s3n').hidden=sel.length>0}
function form(note){v={};p={};gps=null;sig=false;xn=0;FM={};pg=0;sgInit=0;$('#out').hidden=false;app.innerHTML='';
const f=document.createElement('form');f.noValidate=true;
const sec=t=>{const s=document.createElement('section');if(t)s.innerHTML=`<h2>${t}</h2>`;return s};
const extra=pre=>{const s=sec('Additional photos');s.insertAdjacentHTML('beforeend','<div class="ex"></div><button type="button" class="btn s">+ Add photo</button>');
s.lastChild.onclick=()=>{xn++;const x=[`${pre}_${xn}`,`Extra photo ${xn}`,'p',0];FM[x[0]]=x;s.querySelector('.ex').append(fld(x))};return s};
f.insertAdjacentHTML('afterbegin','<div id="er" class="m e" hidden></div>');
PG.forEach(([t,ss,ex],i)=>{const d=document.createElement('div');d.className='pg';d.dataset.i=i;d.hidden=i>0;if(t)d.innerHTML=`<h1>${t}</h1>`;
ss.forEach(([st,fs])=>{const s=sec(st);if(st=='Job info')s.insertAdjacentHTML('beforeend','<div class="f"><label>Location</label><button type="button" class="btn s" id="gps">Capture GPS</button><div class="n" id="go">Not captured</div></div>');
fs.forEach(x=>{FM[x[0]]=x;s.append(fld(x))});d.append(s)});
if(i==2)d.insertAdjacentHTML('beforeend','<div id="s3"><p class="n" id="s3n">Pick a sector on page 1 first.</p></div>');
if(ex)d.append(extra(ex));
if(i==3){const s=sec('Close-out');const x=['tech_notes','Technician notes','a',0];FM[x[0]]=x;s.append(fld(x));
s.insertAdjacentHTML('beforeend','<div class="f"><label>Technician signature *</label><canvas id="sg"></canvas><button type="button" class="btn s" id="cl">Clear signature</button></div>');d.append(s);d.insertAdjacentHTML('beforeend','<button class="btn" id="go2">Save COP</button>')}
f.append(d)});
f.insertAdjacentHTML('beforeend','<nav><button type="button" id="bk" aria-label="Back">←</button><span id="pn"></span><button type="button" id="fw" aria-label="Next">→</button></nav>');
app.append(f);if(note)app.insertAdjacentHTML('afterbegin',`<div class="m g">${note}</div>`);
f.onchange=async e=>{const t=e.target;if(t.type=='file'){const x=t.files[0];if(!x)return;p[t.name]=await shrink(x);const im=t.nextElementSibling;im.src=URL.createObjectURL(p[t.name]);im.hidden=false;return}
if(t.type=='checkbox'){v[t.name]=[...f.querySelectorAll(`[name=${t.name}]:checked`)].map(c=>c.value);if(t.name=='sectors')syncSectors()}else v[t.name]=t.value;refresh()};
f.oninput=e=>{if(e.target.type=='text'||e.target.type=='number'||e.target.tagName=='TEXTAREA')v[e.target.name]=e.target.value};
$('#bk').onclick=()=>showPage(pg-1);$('#fw').onclick=()=>showPage(pg+1);
$('#gps').onclick=()=>{$('#go').textContent='Locating…';navigator.geolocation?navigator.geolocation.getCurrentPosition(q=>{gps={lat:q.coords.latitude,lon:q.coords.longitude};$('#go').textContent=gps.lat.toFixed(5)+', '+gps.lon.toFixed(5)},()=>$('#go').textContent='GPS unavailable. You can still save.',{enableHighAccuracy:true,timeout:15000}):0};
const cv=$('#sg'),cx=cv.getContext('2d');let dn=0;
const pt=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
cv.onpointerdown=e=>{dn=1;sig=true;cx.beginPath();cx.moveTo(...pt(e));cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(dn){cx.lineTo(...pt(e));cx.stroke()}};cv.onpointerup=()=>dn=0;
$('#cl').onclick=()=>{cx.clearRect(0,0,cv.width,cv.height);sig=false};
f.onsubmit=async e=>{e.preventDefault();const er=$('#er'),miss=[];let first=-1;
document.querySelectorAll('.f').forEach(d=>d.classList.remove('bad'));
for(const k in FM){const x=FM[k];if(!x[3]||!show(k))continue;const ok=x[2]=='p'?p[k]:x[2]=='m'?(v[k]||[]).length:v[k];
if(!ok){const el=f.querySelector(`.f[data-k="${k}"]`);el.classList.add('bad');miss.push(x[6]||x[1]);const i=+el.closest('.pg').dataset.i;if(first<0||i<first)first=i}}
if(!sig){miss.push('Signature');if(first<0)first=3}
if(miss.length){showPage(first);er.hidden=false;er.textContent='Still needed: '+miss.join(', ');return}
$('#go2').disabled=true;
const data={survey_type:'service_cop',visit_at:new Date().toISOString(),gps},ph={};
for(const k in FM){if(!show(k))continue;if(FM[k][2]=='p'){if(p[k])ph[k]=p[k]}else if(v[k]!==undefined)data[k]=v[k]}
ph.tech_signature=await new Promise(o=>cv.toBlob(o,'image/png'));
await qPut({id:crypto.randomUUID(),data,photos:ph,saved:Date.now()});
form('Saved on this phone. It uploads automatically when you have signal.');sync()};
showPage(0)}
// ---- sync ----
let busy=0,lastErr='';
async function sync(){if(busy)return;busy=1;try{const{data:{session}}=await sb.auth.getSession();if(!session){busy=0;return}
for(const r of await qAll()){try{const ph={};
for(const[k,b]of Object.entries(r.photos)){const path=`${session.user.id}/${r.id}/${k}.${k=='tech_signature'?'png':'jpg'}`;
const{error}=await sb.storage.from('cop-photos').upload(path,b,{contentType:b.type});
if(error&&!(error.statusCode=='409'||/already exists/i.test(error.message)))throw Object.assign(new Error('photo '+k+' ('+Math.round(b.size/1024)+' KB): '+error.message),{});ph[k]=path}
const{error}=await sb.from('cops').insert({client_id:r.id,data:{...r.data,photos:ph}});
if(error&&error.code!='23505')throw new Error('saving record: '+error.message);await qDel(r.id);lastErr=''}catch(e){lastErr=(e.message||String(e))+(navigator.onLine?'':' (phone is offline)');break}}}catch(e){lastErr=e.message}busy=0;status()}
async function status(){const n=(await qAll()).length;$('#q').textContent=n?`${n} waiting to upload${lastErr?' ⚠':''}`:'All uploaded';$('#q').title=lastErr}
$('#q').onclick=()=>{sync();if(lastErr)alert(lastErr)};
$('#out').onclick=async()=>{await sb.auth.signOut();login()};
async function start(){const{data:{session}}=await sb.auth.getSession();if(session){form();sync()}else login();status()}
addEventListener('online',sync);setInterval(sync,60000);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
start();
</script></body></html>
