// Keeps a copy of the whole website on the device, so the game opens and plays with no internet.
// Bump V together with the ?v= numbers in index.html whenever a file changes.
const V=72,CACHE='nul-'+V,FONTS='nul-fonts';
const FILES=['./', 'index.html', 'app.webmanifest', 'icon-180.png', 'icon-512.png', 'style.css?v=72', 'fork.js?v=72', 'data.js?v=72', 'math.js?v=72', 'sight.js?v=72', 'levels.js?v=72', 'hotel2.js?v=72', 'town.js?v=72', 'mall.js?v=72', 'backrooms.js?v=72', 'lower.js?v=72', 'depths.js?v=72', 'studio.js?v=72', 'slides.js?v=72', 'store.js?v=72', 'festive3.js?v=72', 'festive2.js?v=72', 'portal.js?v=72', 'sound.js?v=72', 'caroler.js?v=72', 'models.js?v=72', 'sign.js?v=72', 'bacterium.js?v=72', 'nutcracker.js?v=72', 'captain.js?v=72', 'furniture.js?v=72', 'giant.js?v=72', 'monsters.js?v=72', 'bactlife.js?v=72', 'deaths.js?v=72', 'power.js?v=72', 'avatar.js?v=72', 'rig.js?v=72', 'emotes.js?v=72', 'ragdoll.js?v=72', 'shadows.js?v=72', 'share.js?v=72', 'online.js?v=72', 'spawn.js?v=72', 'game.js?v=72', 'save.js?v=72', 'offline.js?v=72', 'bell_kill.mp3', 'bell_run.mp3', 'bell_task.mp3', 'bell_walk.mp3', 'car_kill.mp3', 'car_music.mp3', 'car_step.mp3', 'scare_deep.mp3', 'scare_machine.mp3', 'scare_scream.mp3', 'scare_wood.mp3', 'still_cry1.mp3', 'still_cry2.mp3', 'still_cry3.mp3', 'still_cry4.mp3', 'still_cry5.mp3', 'still_kill.mp3', 'still_run.mp3', 'still_walk.mp3', 'bact_step1.mp3', 'bact_step2.mp3', 'bact_run.mp3', 'bact_call.mp3', 'bact_cry1.mp3', 'bact_cry2.mp3', 'bact_cry3.mp3', 'bact_cry4.mp3', 'bact_kill.mp3', 'emote_mates.mp3', 'rolling_giant.glb'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nul-')&&n!==CACHE&&n!==FONTS).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// The page itself: newest from the internet, but never wait more than 3 seconds when there is a saved copy
async function page(req){const c=await caches.open(CACHE),old=await c.match(req,{ignoreSearch:true})||await c.match('index.html');
 const net=fetch(req).then(r=>{if(!r.ok&&old)throw 0;return r});
 if(!old)return net;return Promise.race([net,new Promise((ok,no)=>setTimeout(no,3000))]).catch(()=>old)}
async function font(req){const c=await caches.open(FONTS),old=await c.match(req);if(old)return old;const r=await fetch(req);if(r.ok||r.type==='opaque')c.put(req,r.clone());return r}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')return e.respondWith(font(q));
 if(u.origin!==location.origin)return; // multiplayer and avatar look-ups always need the real internet
 if(q.mode==='navigate')return e.respondWith(page(q));
 e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
