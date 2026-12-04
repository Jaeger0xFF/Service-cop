(()=>{
const K='evq',q=()=>{try{return JSON.parse(localStorage.getItem(K)||'[]')}catch(e){return[]}},sv=a=>localStorage.setItem(K,JSON.stringify(a.slice(-300)));
let bz=0,secs=0;
async function flush(){if(bz)return;bz=1;try{const{data:{session}}=await sb.auth.getSession();if(session){let a=q();while(a.length){const e=a[0],{error}=await sb.rpc('log_event',{p_kind:e.k,p_type:e.t||null,p_wo:e.w||null,p_secs:e.s==null?null:e.s,p_at:e.at});if(error)break;a.shift();sv(a)}}}catch(e){}bz=0}
const ev=(k,t,w,s)=>{const a=q();a.push({k,t,w,s,at:new Date().toISOString()});sv(a);flush()};
const ping=async o=>{try{const{data:{session}}=await sb.auth.getSession();if(session)await sb.rpc('ping',{p_open:!!o})}catch(e){}};
if(Date.now()-(+localStorage.getItem('lastOpenEv')||0)>1200000){localStorage.setItem('lastOpenEv',Date.now());ev('open')}
ping(true);
setInterval(()=>{if(!document.hidden)ping(false);flush()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){ping(false);flush()}});
addEventListener('online',flush);
setInterval(()=>{if(inForm&&!document.hidden){secs++;if(draftId&&secs%5==0)localStorage.setItem('secs_'+draftId,secs)}},1000);
const F=window.form;window.form=function(n,dr){secs=dr?+localStorage.getItem('secs_'+dr.id)||0:0;return F.apply(this,arguments)};
const SD=window.saveDraft;window.saveDraft=async function(){const ok=await SD.apply(this,arguments);if(ok&&draftId&&!localStorage.getItem('cs_'+draftId)){localStorage.setItem('cs_'+draftId,1);ev('cop_start',TY.id,v.work_order)}return ok};
const H=window.home;window.home=function(n){if(typeof n=='string'&&n.startsWith('Saved on this phone')){ev('cop_complete',TY.id,v.work_order,secs);if(draftId){localStorage.removeItem('secs_'+draftId);localStorage.removeItem('cs_'+draftId)}}return H.apply(this,arguments)};
const S=window.start;window.start=async function(){const r=await S.apply(this,arguments);ping(true);flush();return r};
})();
