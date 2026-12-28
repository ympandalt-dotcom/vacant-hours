// Keeps a copy of the whole website on the device, so the game opens and plays with no internet.
// Bump V together with the ?v= numbers in index.html whenever a file changes.
const V=61,CACHE='nul-'+V,FONTS='nul-fonts';
const FILES=['./', 'index.html', 'app.webmanifest', 'icon-180.png', 'icon-512.png', 'style.css?v=61', 'fork.js?v=61', 'data.js?v=61', 'math.js?v=61', 'levels.js?v=61', 'hotel2.js?v=61', 'town.js?v=61', 'mall.js?v=61', 'backrooms.js?v=61', 'lower.js?v=61', 'studio.js?v=61', 'festive3.js?v=61', 'festive2.js?v=61', 'portal.js?v=61', 'sound.js?v=61', 'caroler.js?v=61', 'models.js?v=61', 'nutcracker.js?v=61', 'giant.js?v=61', 'monsters.js?v=61', 'power.js?v=61', 'avatar.js?v=61', 'rig.js?v=61', 'emotes.js?v=61', 'ragdoll.js?v=61', 'shadows.js?v=61', 'online.js?v=61', 'spawn.js?v=61', 'game.js?v=61', 'save.js?v=61', 'offline.js?v=61', 'bell_kill.mp3', 'bell_run.mp3', 'bell_task.mp3', 'bell_walk.mp3', 'car_kill.mp3', 'car_music.mp3', 'car_step.mp3', 'scare_deep.mp3', 'scare_machine.mp3', 'scare_scream.mp3', 'scare_wood.mp3', 'still_cry1.mp3', 'still_cry2.mp3', 'still_cry3.mp3', 'still_cry4.mp3', 'still_cry5.mp3', 'still_kill.mp3', 'still_run.mp3', 'still_walk.mp3', 'rolling_giant.glb'];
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
