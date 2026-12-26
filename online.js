// ---------- Multiplayer for the website ----------
// GitHub Pages can't run a server, and some internet connections block some services. So the game uses several free ways
// to reach other players at the same time. Two players only need one way in common, and the quickest one carries the moves:
//  1. byPeers: the first player hosts and the others connect to them with WebRTC. PeerJS only introduces them
//  2. byServer: public message servers (MQTT). Anyone can listen there, so everything is locked with a key made from the room code
// The room code never leaves the device. Never send anything private.
const ONLINE_SERVERS=window.ONLINE_SERVERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const ONLINE_MAX=12,ONLINE_SIGNAL=window.ONLINE_SIGNAL||'wss://0.peerjs.com/peerjs?key=peerjs&version=1.5.4';
const byPeers=(()=>{
 const enc=new TextEncoder,dec=new TextDecoder,rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>(v%36).toString(36)).join(''),wait=ms=>new Promise(r=>setTimeout(r,ms)),fail=(m,code)=>Object.assign(Error(m),{code});
 const turn={urls:['eu-0','us-0'].flatMap(s=>['','?transport=tcp'].map(t=>`turn:${s}.turn.peerjs.com:3478${t}`)),username:'peerjs',credential:'peerjsp'};
 // On the public server everything goes through a relay, so strangers never see each other's internet address
 const rtc=relay=>new RTCPeerConnection(window.ONLINE_ICE||(relay?{iceServers:[turn],iceTransportPolicy:'relay'}:{iceServers:[{urls:'stun:stun.l.google.com:19302'},turn]}));
 const kept=new Map(),secrets=room=>{if(!kept.has(room))kept.set(room,makeKeys(room));return kept.get(room)};
 async function makeKeys(room){const base=await crypto.subtle.importKey('raw',enc.encode('nul-'+room),'PBKDF2',false,['deriveBits','deriveKey']),kdf=s=>({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('nul-'+s),iterations:60000});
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
 // Sends locked messages in order, and adds the other side's addresses once its description is in
 const talk=(sec,pc,send)=>{let q=Promise.resolve(),ready=false;const pend=[],add=c=>pc.addIceCandidate(c).catch(()=>{});const t={out:(type,o)=>q=q.then(async()=>send(type,{x:await sec.lock(o)})).catch(()=>{}),take:c=>{if(ready)add(c);else if(pend.length<40)pend.push(c)},go(){ready=true;pend.splice(0).forEach(add)}};
  pc.onicecandidate=e=>{if(e.candidate&&e.candidate.candidate)t.out('CANDIDATE',{c:e.candidate.toJSON()})};return t};
 const say=(ch,o)=>{if(ch.readyState==='open'&&ch.bufferedAmount<60000)try{ch.send(JSON.stringify(o))}catch(e){}};
 const hear=e=>{if(typeof e.data!=='string'||e.data.length>60000)return null;try{const m=JSON.parse(e.data);return m&&typeof m==='object'?m:null}catch(x){return null}};
 // Call whoever holds a room. Resolves to {ch,pc,id}, 'gone' (nobody there) or 'full'
 async function call(sec,host){const id='nul4'+rnd(12),sig=await signal(id);if(!sig)return'gone';const pc=rtc(sec.relay),ch=pc.createDataChannel('g',{ordered:false,maxRetransmits:0}),T=talk(sec,pc,(t,p)=>sig.send(t,host,p));let answered=false,win=false;
  try{return await new Promise(async(ok,no)=>{const t=setTimeout(()=>answered?no(fail('no way through','no_path')):ok('gone'),14000);ch.onopen=()=>{clearTimeout(t);win=true;ok({ch,pc,id})};
    pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'){clearTimeout(t);no(fail('no way through','no_path'))}};
    sig.on=async m=>{if(m.src!==host)return;if(m.type==='EXPIRE'||m.type==='LEAVE'){if(!answered){clearTimeout(t);ok('gone')}return}if(m.type==='CANDIDATE'){try{T.take((await sec.open(m.payload.x)).c)}catch(e){}return}if(m.type==='ANSWER'&&!answered)try{const a=await sec.open(m.payload.x);if(a.full){clearTimeout(t);ok('full');return}answered=true;await pc.setRemoteDescription({type:'answer',sdp:a.sdp});T.go()}catch(e){}};
    try{const o=await pc.createOffer();T.out('OFFER',{sdp:o.sdp});await pc.setLocalDescription(o);setTimeout(()=>{if(!answered){clearTimeout(t);ok('gone')}},4500)}catch(e){clearTimeout(t);no(e)}})}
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
  const iv=setInterval(()=>{const now=Date.now();if(now-at>9000){s.end(true);return}if(s.latest&&(sent!==s.n&&now-sentAt>=(peers.size>5?70:25)||now-sentAt>1000)){sent=s.n;sentAt=now;say(link.ch,{n:s.n,d:s.latest})}},10);return s.api}
 function host(sec,sig,name,token,slot){const id='nul4'+rnd(12),peers=new Map(),links=new Map();let again=0,busy=false;
  const drop=k=>{const l=links.get(k);if(!l)return;links.delete(k);l.pc.close();if(peers.delete(k))s.tell()};
  const s=face(id,peers,{stop(){clearInterval(iv);clearInterval(probe);clearTimeout(again);document.removeEventListener('visibilitychange',hide);removeEventListener('pagehide',bye);for(const l of links.values())for(let k=0;k<3;k++)say(l.ch,{bye:1});sig&&sig.close();const L=[...links.values()];setTimeout(()=>L.forEach(l=>l.pc.close()),250)}});
  const bye=()=>s.end(true),hide=()=>{if(document.hidden)bye()};document.addEventListener('visibilitychange',hide);addEventListener('pagehide',bye);
  const early=new Map();async function offer(m){if(s.gone)return;if(m.type==='CANDIDATE'){try{const c=(await sec.open(m.payload.x)).c,l=links.get(m.src);if(l)l.T.take(c);else if(early.size<20)early.set(m.src,[...(early.get(m.src)||[]),c].slice(0,20))}catch(e){}return}if(m.type!=='OFFER'||!/^nul4[a-z0-9]{12}$/.test(m.src)||links.has(m.src))return;let o;try{o=await sec.open(m.payload.x)}catch(e){return}
   if(links.size>=ONLINE_MAX-1){sig&&sig.send('ANSWER',m.src,{x:await sec.lock({full:1})});return}
   const k=m.src,pc=rtc(sec.relay),l={pc,T:talk(sec,pc,(t,p)=>sig&&sig.send(t,k,p)),ch:{readyState:'new'},at:Date.now()+16000,seen:new Map(),t:0,full:0,n:0};links.set(k,l);for(const c of early.get(k)||[])l.T.take(c);early.delete(k);pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'||pc.connectionState==='closed')drop(k)};
   pc.ondatachannel=e=>{l.ch=e.channel;l.at=Date.now();l.ch.onclose=()=>drop(k);l.ch.onmessage=e=>{const m=hear(e);if(!m||links.get(k)!==l||e.data.length>12000)return;l.at=Date.now();if(m.bye){drop(k);return}if(!good(k,m.n,m.d)||m.n<=l.n)return;l.n=m.n;peers.set(k,{n:m.n,d:m.d});s.tell()}};
   try{await pc.setRemoteDescription({type:'offer',sdp:o.sdp});l.T.go();const a=await pc.createAnswer();l.T.out('ANSWER',{sdp:a.sdp});await pc.setLocalDescription(a)}catch(e){drop(k)}}
  // keep the room's name on the introduction server, so new players can find it
  const hold=()=>{sig.on=offer;sig.lost=()=>{sig=null;const go=async()=>{if(s.gone)return;try{const q=await signal(name,token);if(s.gone){q&&q.close();return}if(q){sig=q;hold();return}}catch(e){}again=setTimeout(go,4000)};again=setTimeout(go,800)}};hold();
  // a host that had to use a spare name moves back when the first one is free or answers again
  const probe=setInterval(async()=>{if(!slot||busy||s.gone)return;busy=true;try{for(let j=0;j<slot;j++){const q=await signal(sec.base+j);if(q){q.close();s.end(true);return}const c=await call(sec,sec.base+j);if(c&&c.ch){say(c.ch,{bye:1});c.pc.close();s.end(true);return}}}catch(e){}busy=false},30000);
  const iv=setInterval(()=>{const now=Date.now();for(const[k,l]of links)if(now-l.at>9000)drop(k);const ids=[id,...peers.keys()];
   for(const[k,l]of links){if(l.ch.readyState!=='open'||now-l.t<(links.size>5?70:25))continue;const all=now-l.full>1200;let out=[],size=0;const flush=()=>{say(l.ch,{l:ids,p:out});out=[];size=0};
    for(const[q,p]of[[id,{n:s.n,d:s.latest}],...peers]){if(q===k||!p.d||!all&&l.seen.get(q)===p.n)continue;l.seen.set(q,p.n);const z=JSON.stringify(p.d).length;if(size+z>14000&&out.length)flush();out.push([q,p.n,p.d]);size+=z}
    if(out.length||all){flush();l.t=now}if(all)l.full=now}},10);return s.api}
 async function enter(room){const sec=await secrets(room);for(let slot=0;slot<4;slot++)for(let go=0;go<2;go++){const name=sec.base+slot,token=rnd(12),sig=await signal(name,token);if(sig)return host(sec,sig,name,token,slot);
   const c=await call(sec,name);if(c==='full')throw fail('full','limit_reached');if(c!=='gone'){return guest(c)}if(go===0)await wait(250)}throw fail('nobody answered','no_path')}
 return async room=>{if(!window.RTCPeerConnection)throw fail('This browser has no WebRTC','no_server');for(let k=1;;k++)try{return await enter(room+(k>1?'-'+k:''))}catch(e){if(e.code!=='limit_reached'||!room.startsWith('public')||k>=5)throw e}}})();

const byServer=(()=>{
 const enc=new TextEncoder,dec=new TextDecoder,rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>(v%36).toString(36)).join('');
 const str=s=>{const b=typeof s==='string'?enc.encode(s):s;return[b.length>>8,b.length&255,...b]};
 const packet=(type,body)=>{let n=body.length;const h=[type];do{let b=n%128;n=n/128|0;if(n)b|=128;h.push(b)}while(n);const o=new Uint8Array(h.length+body.length);o.set(h);o.set(body,h.length);return o};
 // the room code never leaves the device: it only makes the channel name and the key
 const kept=new Map(),secrets=room=>{if(!kept.has(room))kept.set(room,makeKeys(room));return kept.get(room)};
 async function makeKeys(room){const base=await crypto.subtle.importKey('raw',enc.encode('nul-'+room),'PBKDF2',false,['deriveBits','deriveKey']),kdf=s=>({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('nul-'+s),iterations:60000});
  const id=new Uint8Array(await crypto.subtle.deriveBits(kdf('channel'),base,96));return{channel:'nul3/'+Array.from(id,v=>v.toString(16).padStart(2,'0')).join(''),key:await crypto.subtle.deriveKey(kdf('key'),base,{name:'AES-GCM',length:128},false,['encrypt','decrypt'])}}
 // an address may carry a name and password: wss://name:password@server
 function dial(url,first,will){const au=/^(wss?:\/\/)([^:@/]+):([^@/]+)@(.+)$/.exec(url);if(au)url=au[1]+au[4];return new Promise((ok,no)=>{let ws,buf=new Uint8Array(0),up=false;const c={onMessage(){},onClose(){},send:p=>{if(ws.readyState===1)ws.send(p)},busy:()=>ws.bufferedAmount,close(){up=false;clearInterval(c.ping);try{c.send(packet(0xE0,[]));ws.close()}catch(e){}}};
  const timer=setTimeout(()=>{try{ws.close()}catch(e){}no(Error('slow'))},25000),die=()=>{clearTimeout(timer);clearInterval(c.ping);if(up){up=false;c.onClose()}else no(Error('closed'))};
  try{ws=new WebSocket(url,'mqtt')}catch(e){clearTimeout(timer);no(e);return}
  ws.binaryType='arraybuffer';ws.onclose=die;ws.onerror=()=>{};ws.onopen=()=>ws.send(packet(0x10,[...str('MQTT'),4,au?0xC6:0x06,0,40,...str(first),...str(will),0,0,...(au?[...str(au[2]),...str(au[3])]:[])]));
  ws.onmessage=e=>{const a=new Uint8Array(e.data),n=new Uint8Array(buf.length+a.length);n.set(buf);n.set(a,buf.length);buf=n;
   for(;;){let i=1,len=0,m=1,b;do{if(i>=buf.length||i>4)return;b=buf[i++];len+=(b&127)*m;m*=128}while(b&128);if(buf.length<i+len)return;const type=buf[0]>>4,p=buf.slice(i,i+len);buf=buf.slice(i+len);
    if(type===2){clearTimeout(timer);if(p[1]){no(Error('refused'));ws.close();return}up=true;c.ping=setInterval(()=>c.send(packet(0xC0,[])),20000);ok(c)}
    else if(type===3){const t=p[0]<<8|p[1];c.onMessage(dec.decode(p.slice(2,2+t)),p.slice(2+t))}}}})}
 async function enter(url,room){const{channel,key}=await secrets(room),id=rnd(12),mine=channel+'/'+id,c=await dial(url,'nul'+rnd(16),mine),peers=new Map();let slow=true,cb=null,lost=null,latest=null,sent='',sentAt=0,n=0,gone=false,soon=0;
  const tell=()=>{if(cb&&!soon)soon=setTimeout(()=>{soon=0;cb&&cb({peers:[{kind:'viewer',peer:id,sameTab:true},...[...peers].filter(([,p])=>p.d).map(([k,p])=>({kind:'viewer',peer:k,presence:p.d}))]})},25)};
  c.onMessage=async(topic,data)=>{const k=topic.slice(channel.length+1);if(k===id||!/^[a-z0-9]{12}$/.test(k))return;if(!data.length){if(peers.delete(k))tell();return}if(data.length>9000||!peers.has(k)&&peers.size>=ONLINE_MAX+4)return;
   try{const m=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.slice(12))));if(gone||!m||typeof m.d!=='object'||!m.d||!(m.n>0))return;const p=peers.get(k)||{n:0};if(m.n<=p.n)return;p.n=m.n;p.d=m.d;p.at=Date.now();peers.set(k,p);tell()}catch(e){}};
  const pump=setInterval(async()=>{const now=Date.now();for(const[k,p]of peers)if(now-p.at>9000){peers.delete(k);tell()}
   if(!latest||c.busy()>30000||slow&&now-sentAt<1500)return;const s=JSON.stringify({...latest,hb:0});if(s===sent&&now-sentAt<1200)return;sent=s;sentAt=now;
   try{const iv=crypto.getRandomValues(new Uint8Array(12)),x=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify({n:++n,d:latest}))));if(!gone)c.send(packet(0x30,[...str(mine),...iv,...x]))}catch(e){}},90);
  const stop=()=>{gone=true;clearInterval(pump);clearTimeout(soon);cb=null};c.onClose=()=>{const f=lost;stop();f&&f()};c.send(packet(0x82,[0,1,...str(channel+'/+'),0]));
  await new Promise(r=>setTimeout(r,500));if(gone)throw Error('closed');
  return{slow:v=>{slow=v},count:()=>peers.size,presence:async d=>{latest=d},onPeers(f,l){cb=f;lost=l;tell()},async leave(){if(gone)return;c.send(packet(0x30,str(mine)));stop();c.onClose=()=>{};c.close()}}}
 return async(url,room)=>{for(let k=1;;k++){const g=await enter(url,room+(k>1?'-'+k:''));if(g.count()<ONLINE_MAX)return g;await g.leave();if(!room.startsWith('public')||k>=5)throw Object.assign(Error('full'),{code:'limit_reached'})}}})();

// Runs all the ways side by side and shows the game one list of players
const online={async join(room){
 const uid='u'+Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>(v%36).toString(36)).join(''),ways=[{name:'PeerJS',go:()=>byPeers(room)},...ONLINE_SERVERS.map(u=>({name:new URL(u).hostname,go:()=>byServer(u,room)}))];
 const best=new Map(),clockIn=new Map();let cb=null,lost=null,latest=null,n=0,gone=false,down=0,soon=0;for(const w of ways)w.seen=new Map();
 const tell=()=>{if(cb&&!soon)soon=setTimeout(()=>{soon=0;cb&&cb({peers:[{kind:'viewer',peer:uid,sameTab:true},...[...best].map(([k,p])=>({kind:'viewer',peer:k,presence:p.d}))]})},15)};
 const tidy=()=>{let ch=false;for(const k of best.keys())if(!ways.some(w=>w.seen.has(k))){best.delete(k);clockIn.delete(k);ch=true}if(ch)tell()};
 const hear=(w,peers)=>{const now=Date.now(),live=new Set();for(const q of peers){if(q.sameTab)continue;const d=q.presence,k=d&&d._u;if(typeof k!=='string'||!/^u[a-z0-9]{12}$/.test(k)||k===uid||!(d._i>0))continue;live.add(k);const o=w.seen.get(k);if(!o||o.i!==d._i)w.seen.set(k,{i:d._i,at:now});const b=best.get(k);if(!b||d._i>b.i){
    // Line up the two clocks. d._t: when they sent this, on their clock. d._e[uid]: our last time stamp they had, and how long they held it.
    // The quickest round trip gives the best match. d._sent: the moment they sent this, on our clock
    const c=clockIn.get(k)||{rt:1e9},pn=performance.now(),e=d._e&&d._e[uid],t=+d._t;if(t>0){c.rt+=.05;if(Array.isArray(e)){const rt=pn-e[0]-e[1];if(rt>=0&&rt<3000&&rt<=c.rt){c.rt=rt;const o=t+rt/2-pn;c.off=c.off===undefined||Math.abs(o-c.off)>40?o:c.off+(o-c.off)*.5}}c.t=t;c.at=pn}clockIn.set(k,c);if(c.off!==undefined)d._sent=t-c.off;else delete d._sent;best.set(k,{i:d._i,d});tell()}}
  for(const k of w.seen.keys())if(!live.has(k))w.seen.delete(k);tidy()};
 // a slow way only idles, unless somebody can be reached by nothing better
 const clock=setInterval(()=>{const now=Date.now();ways.forEach((w,i)=>{if(w.g&&w.g.slow)w.g.slow(![...w.seen].some(([k,s])=>now-s.at<5000&&!ways.slice(0,i).some(v=>v.seen.has(k)&&now-v.seen.get(k).at<4000)))});
  if(ways.some(w=>w.g))down=0;else if(!document.hidden&&(down=down||now)&&now-down>12000&&lost){const f=lost;stop();f()}},400);
 const stop=()=>{if(gone)return;gone=true;cb=null;clearInterval(clock);clearTimeout(soon);for(const w of ways)if(w.g)w.g.leave().catch(()=>{})};
 let first,tried=0;const ready=new Promise((ok,no)=>{first={ok,no}});
 for(const w of ways)(async()=>{let told=false;while(!gone){if(document.hidden&&told){await new Promise(r=>setTimeout(r,500));continue}let rest=15000;
   try{const g=await w.go();if(gone){g.leave();return}w.g=g;if(latest)g.presence(latest);first.ok();told=true;rest=600;await new Promise(r=>g.onPeers(c=>hear(w,c.peers),r));w.g=null;w.seen.clear();tidy()}
   catch(e){w.err=e;if(!told){told=true;if(++tried===ways.length)first.no(ways.map(v=>v.err).find(e=>e&&e.code==='limit_reached')||e)}}if(!gone)await new Promise(r=>setTimeout(r,rest+Math.random()*400))}})();
 try{await ready}catch(e){stop();throw e}
 return{presence:async d=>{const pn=performance.now(),_e={};for(const[k,c]of clockIn)if(c.t&&pn-c.at<3000)_e[k]=[c.t,Math.round(pn-c.at)];latest={...d,_u:uid,_i:++n,_t:Math.round(pn),_e};for(const w of ways)if(w.g)w.g.presence(latest)},onPeers(f,l){cb=f;lost=l;tell()},async leave(){stop()},paths:()=>ways.map(w=>[w.name,!!w.g,w.seen.size,w.err&&w.err.message||''])}}};
