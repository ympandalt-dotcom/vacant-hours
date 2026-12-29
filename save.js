// ---------- Save data ----------
// Progress is saved by itself all the time: in localStorage, with a second copy in the browser's database in case the first is cleared.
// Settings can also write it to a file or a code, to move it to another device. Nothing is sent anywhere.
const boxDB=()=>new Promise((ok,no)=>{const q=indexedDB.open('not-unseen-avatar',1);q.onupgradeneeded=()=>q.result.createObjectStore('a');q.onsuccess=()=>ok(q.result);q.onerror=no});
async function boxPut(k,v){try{const d=await boxDB();await new Promise((ok,no)=>{const t=d.transaction('a','readwrite');t.objectStore('a').put(v,k);t.oncomplete=ok;t.onerror=t.onabort=no});d.close();return true}catch(e){return false}}
async function boxGet(k){try{const d=await boxDB();return await new Promise((ok,no)=>{const q=d.transaction('a').objectStore('a').get(k);q.onsuccess=()=>{ok(q.result);d.close()};q.onerror=no})}catch(e){return undefined}}
let savedAt=0,copyT=0,copyKept=false;
// called after every save. The second copy is written at most every few seconds
function saveCopy(ok){if(ok)savedAt=Date.now();if(copyT)return;copyT=setTimeout(async()=>{copyT=0;if(await boxPut('save',{at:Date.now(),sv:JSON.parse(JSON.stringify(sv))}))savedAt=Date.now()},2500);
 if(!copyKept){copyKept=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}}}
// only lets through what the game itself would have written
function saveClean(o){if(!o||typeof o!=='object'||Array.isArray(o))throw'bad';const n={},num=(k,a,b)=>{if(Number.isFinite(o[k]))n[k]=clamp(+o[k],a,b)},pic=v=>typeof v==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v)&&v.length<2e5;
 n.got={};for(const k in o.got||{})if(Object.hasOwn(DEF,k)&&o.got[k])n.got[k]=pic(o.got[k])?o.got[k]:1;n.pics=Array.isArray(o.pics)?o.pics.filter(pic).slice(-24):[];
 num('tok',0,1e6);num('spk',0,1);num('slots',4,8);num('sens',.3,2.5);num('vol',0,1);num('q',.5,1);for(const k of['calm','skip','direct','scares','shadow','flick'])if(typeof o[k]==='boolean')n[k]=o[k];
 if(typeof o.name==='string')n.name=clean(o.name,16)||'Player';if(Object.hasOwn(COATS,o.coat))n.coat=o.coat;if(o.rb===''||RB.ok(o.rb))n.rb=o.rb;for(const k of['em','slot'])if(Array.isArray(o[k]))n[k]=o[k].filter(e=>EMOTES.includes(e));
 const l=o.last;if(Array.isArray(l)&&Object.hasOwn(build,l[0])&&[1,2,3].every(i=>Number.isFinite(l[i])))n.last=[l[0],+l[1],+l[2],+l[3]];if(o.hh&&o.hh.t>=0&&o.hh.t<=2400)n.hh={t:+o.hh.t,head:0};return n}
function saveUse(o){const n=saveClean(o);for(const k of['em','slot','last'])if(!(k in n))delete sv[k];Object.assign(sv,n);save();hud();contShow();push();if(typeof meShow==='function')meShow()}
const saveText=small=>{const o={...sv};delete o.code;delete o.rbp;if(small){o.pics=[];o.got=Object.fromEntries(Object.keys(sv.got).map(k=>[k,1]))}return JSON.stringify({game:'not-unseen-liminality',v:1,sv:o})};
const b64u=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))),u64b=s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)));
function saveRead(t){t=t.trim();const o=JSON.parse(t[0]==='{'?t:u64b(t.replace(/^NUL1-/,'').replace(/\s+/g,'')));if(o.game!=='not-unseen-liminality')throw'bad';saveUse(o.sv)}
const ago=()=>{if(!savedAt)return'Not saved yet';const s=(Date.now()-savedAt)/1000|0;return`Saved ${s<5?'just now':s<60?s+' seconds ago':(s/60|0)+' min ago'}`};
const saveRows=()=>`<h3>Save data</h3><div class="row"><span></span><span>Your progress saves by itself<small id="sd-msg">${ago()}, on this device</small></span><button class="act" id="sd-now">Save now</button></div>
 <div class="row rbx"><span>Backup file<small>${WEB?'Everything, with your photos':'Files are made on the website version. Here, use the code'}</small></span>${WEB?'<button class="act" id="sd-file">Make file</button>':''}<label class="act" for="sd-in">Load file</label><input type="file" id="sd-in" class="off" accept=".json,application/json"></div>
 <div class="row rbx"><span>Backup code<small>Everything except photos</small></span><button class="act" id="sd-copy">Copy code</button><input type="text" id="sd-code" placeholder="Paste a code here" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="act" id="sd-use">Load code</button></div>`;
{const msg=t=>{const m=$('sd-msg');if(m)m.textContent=t},load=t=>{try{saveRead(t);draw('settings');msg('Loaded. Everything is back')}catch(e){msg('That is not a save from this game')}};
$('in').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='sd-now'){remember();save();msg(ago()+', on this device')}
 if(b.id==='sd-file'){const f=new File([saveText()],'not-unseen-save.json',{type:'application/json'});try{if(navigator.maxTouchPoints>1&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});msg('Backup made');return}}catch(x){if(x&&x.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);msg('Backup file made. If nothing appeared, use the code instead')}
 if(b.id==='sd-copy'){const c='NUL1-'+b64u(saveText(1)),i=$('sd-code');i.value=c;i.select();try{await navigator.clipboard.writeText(c);msg('Code copied. Keep it somewhere safe')}catch(x){msg('Copy the code from the box')}}
 if(b.id==='sd-use'&&$('sd-code').value)load($('sd-code').value)});
$('in').addEventListener('change',e=>{if(e.target.id==='sd-in'&&e.target.files[0]){const f=e.target.files[0];if(f.size>2e7)return msg('That file is too big');f.text().then(load)}})}
// if the first copy is gone, bring back the second
async function saveRescue(){let has=false;try{has=!!localStorage.getItem(KEY)}catch(e){}if(has)return;const c=await boxGet('save');if(c&&c.sv&&mode==='menu')try{saveUse(c.sv)}catch(e){}}
window.addEventListener('load',saveRescue);window.addEventListener('pagehide',()=>{try{remember();save()}catch(e){}});document.addEventListener('visibilitychange',()=>{if(document.hidden)try{remember();save()}catch(e){}});
