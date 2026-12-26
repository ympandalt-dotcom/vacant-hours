// ---------- Multiplayer for the website ----------
// GitHub Pages can't run a server. So the first player in a room becomes its host and the others connect to that player
// with WebRTC, the same thing video calls use. The free PeerJS cloud server only introduces players to each other.
// If the host leaves, the others meet again and one of them becomes the new host.
// The room code never leaves the device: it only makes the room's hidden address and the key that locks the introductions.
const ONLINE_MAX=12,ONLINE_SIGNAL=window.ONLINE_SIGNAL||'wss://0.peerjs.com/peerjs?key=peerjs&version=1.5.4';
const online=(()=>{
 const enc=new TextEncoder,dec=new TextDecoder,rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>(v%36).toString(36)).join(''),wait=ms=>new Promise(r=>setTimeout(r,ms)),fail=(m,code)=>Object.assign(Error(m),{code});
 const turn={urls:['eu-0','us-0'].flatMap(s=>['','?transport=tcp'].map(t=>`turn:${s}.turn.peerjs.com:3478${t}`)),username:'peerjs',credential:'peerjsp'};
 // On the public server everything goes through a relay, so strangers never see each other's internet address
 const rtc=relay=>new RTCPeerConnection(window.ONLINE_ICE||(relay?{iceServers:[turn],iceTransportPolicy:'relay'}:{iceServers:[{urls:'stun:stun.l.google.com:19302'},turn]}));
 async function secrets(room){const base=await crypto.subtle.importKey('raw',enc.encode('nul-'+room),'PBKDF2',false,['deriveBits','deriveKey']),kdf=s=>({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('nul-'+s),iterations:60000});
  const id=new Uint8Array(await crypto.subtle.deriveBits(kdf('channel'),base,96)),key=await crypto.subtle.deriveKey(kdf('key'),base,{name:'AES-GCM',length:128},false,['encrypt','decrypt']);
  return{base:'nul4'+Array.from(id,v=>v.toString(16).padStart(2,'0')).join(''),relay:room.startsWith('public'),
   async lock(o){const iv=crypto.getRandomValues(new Uint8Array(12)),x=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(o))));return btoa(String.fromCharCode(...iv,...x))},
   async open(s){const b=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))))}}}
 // A line to the introduction server under a chosen name. Resolves to null if somebody already has that name
 function signal(id,token=rnd(12)){return new Promise((ok,no)=>{let ws,up=false,beat;const c={on(){},lost(){},send:(type,dst,payload)=>{if(ws.readyState===1)ws.send(JSON.stringify({type,dst,payload}))},close(){up=null;clearInterval(beat);try{ws.close()}catch(e){}}};
  const t=setTimeout(()=>{no(fail('The introduction server did not answer','no_server'));c.close()},9000);
  try{ws=new WebSocket(`${ONLINE_SIGNAL}&id=${id}&token=${token}`)}catch(e){clearTimeout(t);no(fail('blocked','no_server'));return}
  ws.onclose=()=>{clearTimeout(t);clearInterval(beat);if(up){up=false;c.lost()}else if(up===false)no(fail('The introduction server hung up','no_server'))};
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.type==='OPEN'){clearTimeout(t);up=true;beat=setInterval(()=>ws.readyState===1&&ws.send('{"type":"HEARTBEAT"}'),5000);ok(c)}else if(m.type==='ID-TAKEN'){clearTimeout(t);up=null;ok(null)}else if(m.type==='ERROR'){clearTimeout(t);no(fail('refused','no_server'))}else c.on(m)}})}
 const gathered=pc=>new Promise(r=>{if(pc.iceGatheringState==='complete')return r();const t=setTimeout(r,3500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}})});
 const say=(ch,o)=>{if(ch.readyState==='open'&&ch.bufferedAmount<60000)try{ch.send(JSON.stringify(o))}catch(e){}};
 const hear=e=>{if(typeof e.data!=='string'||e.data.length>60000)return null;try{const m=JSON.parse(e.data);return m&&typeof m==='object'?m:null}catch(x){return null}};
 // Call whoever holds a room. Resolves to {ch,pc,id}, 'gone' (nobody there) or 'full'
 async function call(sec,host){const id='nul4'+rnd(12),sig=await signal(id);if(!sig)return'gone';const pc=rtc(sec.relay),ch=pc.createDataChannel('g',{ordered:false,maxRetransmits:1});let answered=false,win=false;
  try{return await new Promise(async(ok,no)=>{const t=setTimeout(()=>answered?no(fail('no way through','no_path')):ok('gone'),20000);ch.onopen=()=>{clearTimeout(t);win=true;ok({ch,pc,id})};
    pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'){clearTimeout(t);no(fail('no way through','no_path'))}};
    sig.on=async m=>{if(m.src!==host)return;if(m.type==='EXPIRE'||m.type==='LEAVE'){if(!answered){clearTimeout(t);ok('gone')}return}if(m.type==='ANSWER'&&!answered)try{const a=await sec.open(m.payload.x);if(a.full){clearTimeout(t);ok('full');return}answered=true;await pc.setRemoteDescription({type:'answer',sdp:a.sdp})}catch(e){}};
    try{await pc.setLocalDescription(await pc.createOffer());await gathered(pc);sig.send('OFFER',host,{x:await sec.lock({sdp:pc.localDescription.sdp})});setTimeout(()=>{if(!answered){clearTimeout(t);ok('gone')}},9000)}catch(e){clearTimeout(t);no(e)}})}
  finally{sig.close();if(!win)pc.close()}}
 // What the game sees: the same functions as Claude's own rooms
 function face(id,peers,x){let cb=null,lost=null,soon=0,gone=false;const s={id,peers,latest:null,n:0,get gone(){return gone},
   tell(){if(cb&&!soon)soon=setTimeout(()=>{soon=0;cb&&cb({peers:[{kind:'viewer',peer:id,sameTab:true},...[...peers].filter(([,p])=>p.d).map(([k,p])=>({kind:'viewer',peer:k,presence:p.d}))]})},20)},
   end(tellGame){if(gone)return;gone=true;clearTimeout(soon);cb=null;x.stop();if(tellGame&&lost)lost()},
   api:{count:()=>peers.size,presence:async d=>{s.latest=d;s.n++},onPeers(f,l){cb=f;lost=l;s.tell()},async leave(){s.end(false)}}};return s}
 const good=(k,n,d)=>typeof k==='string'&&/^nul4[a-z0-9]{12}$/.test(k)&&n>0&&d&&typeof d==='object';
 function guest(link){const peers=new Map();let at=Date.now(),sent=-1,sentAt=0;const s=face(link.id,peers,{stop(){clearInterval(iv);removeEventListener('pagehide',bye);say(link.ch,{bye:1});setTimeout(()=>link.pc.close(),150)}});const bye=()=>s.end(true);addEventListener('pagehide',bye);
  link.ch.onmessage=e=>{const m=hear(e);if(!m)return;at=Date.now();if(m.bye){s.end(true);return}let ch=false;for(const q of Array.isArray(m.p)?m.p.slice(0,20):[]){if(!Array.isArray(q)||!good(...q)||q[0]===s.id)continue;const p=peers.get(q[0])||{n:0};if(q[1]<=p.n)continue;p.n=q[1];p.d=q[2];peers.set(q[0],p);ch=true}
   if(Array.isArray(m.l))for(const k of peers.keys())if(!m.l.includes(k)){peers.delete(k);ch=true}if(ch)s.tell()};
  link.ch.onclose=()=>s.end(true);
  const iv=setInterval(()=>{const now=Date.now();if(now-at>9000){s.end(true);return}if(s.latest&&(sent!==s.n&&now-sentAt>=100||now-sentAt>1200)){sent=s.n;sentAt=now;say(link.ch,{n:s.n,d:s.latest})}},50);return s.api}
 function host(sec,sig,name,token,slot){const id='nul4'+rnd(12),peers=new Map(),links=new Map();let again=0,busy=false;
  const drop=k=>{const l=links.get(k);if(!l)return;links.delete(k);l.pc.close();if(peers.delete(k))s.tell()};
  const s=face(id,peers,{stop(){clearInterval(iv);clearInterval(probe);clearTimeout(again);document.removeEventListener('visibilitychange',hide);removeEventListener('pagehide',bye);for(const l of links.values())for(let k=0;k<3;k++)say(l.ch,{bye:1});sig&&sig.close();const L=[...links.values()];setTimeout(()=>L.forEach(l=>l.pc.close()),250)}});
  const bye=()=>s.end(true),hide=()=>{if(document.hidden)bye()};document.addEventListener('visibilitychange',hide);addEventListener('pagehide',bye);
  async function offer(m){if(s.gone||m.type!=='OFFER'||!/^nul4[a-z0-9]{12}$/.test(m.src)||links.has(m.src))return;let o;try{o=await sec.open(m.payload.x)}catch(e){return}
   if(links.size>=ONLINE_MAX-1){sig&&sig.send('ANSWER',m.src,{x:await sec.lock({full:1})});return}
   const k=m.src,pc=rtc(sec.relay),l={pc,ch:{readyState:'new'},at:Date.now()+16000,seen:new Map(),t:0,full:0,n:0};links.set(k,l);pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'||pc.connectionState==='closed')drop(k)};
   pc.ondatachannel=e=>{l.ch=e.channel;l.at=Date.now();l.ch.onclose=()=>drop(k);l.ch.onmessage=e=>{const m=hear(e);if(!m||links.get(k)!==l||e.data.length>12000)return;l.at=Date.now();if(m.bye){drop(k);return}if(!good(k,m.n,m.d)||m.n<=l.n)return;l.n=m.n;peers.set(k,{n:m.n,d:m.d});s.tell()}};
   try{await pc.setRemoteDescription({type:'offer',sdp:o.sdp});await pc.setLocalDescription(await pc.createAnswer());await gathered(pc);sig&&sig.send('ANSWER',k,{x:await sec.lock({sdp:pc.localDescription.sdp})})}catch(e){drop(k)}}
  // keep the room's name on the introduction server, so new players can find it
  const hold=()=>{sig.on=offer;sig.lost=()=>{sig=null;const go=async()=>{if(s.gone)return;try{const q=await signal(name,token);if(s.gone){q&&q.close();return}if(q){sig=q;hold();return}}catch(e){}again=setTimeout(go,4000)};again=setTimeout(go,800)}};hold();
  // a host that had to use a spare name moves back when the first one is free or answers again
  const probe=setInterval(async()=>{if(!slot||busy||s.gone)return;busy=true;try{for(let j=0;j<slot;j++){const q=await signal(sec.base+j);if(q){q.close();s.end(true);return}const c=await call(sec,sec.base+j);if(c&&c.ch){say(c.ch,{bye:1});c.pc.close();s.end(true);return}}}catch(e){}busy=false},30000);
  const iv=setInterval(()=>{const now=Date.now();for(const[k,l]of links)if(now-l.at>9000)drop(k);const ids=[id,...peers.keys()];
   for(const[k,l]of links){if(l.ch.readyState!=='open'||now-l.t<100)continue;const all=now-l.full>1200;let out=[],size=0;const flush=()=>{say(l.ch,{l:ids,p:out});out=[];size=0};
    for(const[q,p]of[[id,{n:s.n,d:s.latest}],...peers]){if(q===k||!p.d||!all&&l.seen.get(q)===p.n)continue;l.seen.set(q,p.n);const z=JSON.stringify(p.d).length;if(size+z>14000&&out.length)flush();out.push([q,p.n,p.d]);size+=z}
    if(out.length||all)flush();l.t=now;if(all)l.full=now}},50);return s.api}
 async function enter(room){const sec=await secrets(room);for(let slot=0;slot<4;slot++)for(let go=0;go<2;go++){const name=sec.base+slot,token=rnd(12),sig=await signal(name,token);if(sig)return host(sec,sig,name,token,slot);
   const c=await call(sec,name);if(c==='full')throw fail('full','limit_reached');if(c!=='gone'){await wait(60);return guest(c)}if(go===0)await wait(500)}throw fail('nobody answered','no_path')}
 return{enter,async join(room){if(!window.RTCPeerConnection)throw fail('This browser has no WebRTC','no_server');for(let k=1;;k++)try{return await enter(room+(k>1?'-'+k:''))}catch(e){if(e.code!=='limit_reached'||!room.startsWith('public')||k>=5)throw e}}}})();
