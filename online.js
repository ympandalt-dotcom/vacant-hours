// ---------- Multiplayer for the website ----------
// GitHub Pages can't run a server, so the game uses free public message servers (MQTT) in several places at once.
//  1. Everybody meets on those servers. The one that answers quickest carries the moves
//  2. In a private room the players' devices then connect straight to each other (WebRTC), with nothing in between. That is the quickest way there is
// On the public server the straight line is off unless both players turn it on in Settings, because it shows each other's internet address.
// Everything on the message servers is locked with a key made from the room code. The room code never leaves the device. Never send anything private.
const ONLINE_SERVERS=window.ONLINE_SERVERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt'];
const ONLINE_MAX=12;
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
 async function enter(url,room){const{channel,key}=await secrets(room),id=rnd(12),mine=channel+'/'+id,c=await dial(url,'nul'+rnd(16),mine),peers=new Map();let line=Promise.resolve(),slow=true,heard=null,cb=null,lost=null,latest=null,sent=null,sentAt=0,n=0,gone=false,soon=0;
  const tell=()=>{if(cb&&!soon)soon=setTimeout(()=>{soon=0;cb&&cb({peers:[{kind:'viewer',peer:id,sameTab:true},...[...peers].filter(([,p])=>p.d).map(([k,p])=>({kind:'viewer',peer:k,presence:p.d}))]})},25)};
  c.onMessage=async(topic,data)=>{const k=topic.slice(channel.length+1);if(k===id||!/^[a-z0-9]{12}$/.test(k))return;if(!data.length){if(peers.delete(k))tell();return}if(data.length>40000)return;
   try{const m=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.slice(12))));if(gone||!m)return;if(m.s){if(heard&&typeof m.s==='object')heard(m.s);return}if(typeof m.d!=='object'||!m.d||!(m.n>0)||data.length>12000||!peers.has(k)&&peers.size>=ONLINE_MAX+4)return;const p=peers.get(k)||{n:0};if(m.n<=p.n)return;p.n=m.n;p.d=m.d;p.at=Date.now();peers.set(k,p);tell()}catch(e){}};
  const seal=async o=>{const iv=crypto.getRandomValues(new Uint8Array(12)),x=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(o))));if(!gone)c.send(packet(0x30,[...str(mine),...iv,...x]))};
  // Only ever send the newest state: if the line is busy, wait for it instead of building a queue. Alone or idle, one message every 1.5 seconds is enough
  const flush=()=>{const now=Date.now();if(gone||!latest||c.busy()>2500||now-sentAt<(slow?1500:peers.size>4?60:29)||latest===sent)return;sent=latest;sentAt=now;seal({n:++n,d:latest}).catch(()=>{})};
  const pump=setInterval(()=>{const now=Date.now();for(const[k,p]of peers)if(now-p.at>9000){peers.delete(k);tell()}flush()},12);
  const stop=()=>{gone=true;clearInterval(pump);clearTimeout(soon);cb=null};c.onClose=()=>{const f=lost;stop();f&&f()};c.send(packet(0x82,[0,1,...str(channel+'/+'),0]));
  await new Promise(r=>setTimeout(r,500));if(gone)throw Error('closed');
  return{slow:v=>{if(slow&&!v)sentAt=0;slow=v;if(!v)flush()},send:o=>{line=line.then(()=>seal({s:o})).catch(()=>{})},listen:f=>{heard=f},count:()=>peers.size,presence:async d=>{latest=d;if(!slow)flush()},onPeers(f,l){cb=f;lost=l;tell()},async leave(){if(gone)return;c.send(packet(0x30,str(mine)));stop();c.onClose=()=>{};c.close()}}}
 return async(url,room)=>{for(let k=1;;k++){const g=await enter(url,room+(k>1?'-'+k:''));if(g.count()<ONLINE_MAX)return g;await g.leave();if(!room.startsWith('public')||k>=5)throw Object.assign(Error('full'),{code:'limit_reached'})}}})();

// Straight lines between two players. The message servers only carry the introduction
function byLine(uid,say,got,tellGame,changed){const links=new Map(),tries=new Map(),early=new Map(),rtc=()=>new RTCPeerConnection(window.ONLINE_ICE||{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}]});
 const open=l=>l&&l.ch&&l.ch.readyState==='open';
 const drop=(k,l=links.get(k))=>{if(!l||links.get(k)!==l)return;links.delete(k);clearTimeout(l.late);try{l.pc.close()}catch(e){}const t=tries.get(k)||{n:0};tries.set(k,{n:t.n+1,at:Date.now()+[1500,6000,20000,60000][Math.min(3,t.n)]});changed()};
 const make=(k,id)=>{const pc=rtc(),l={pc,id,k,at:Date.now(),pend:[],ready:false};links.set(k,l);l.late=setTimeout(()=>{if(!open(l))drop(k,l)},15000);
  pc.onicecandidate=e=>{if(e.candidate&&e.candidate.candidate)say(k,{t:'c',id,c:e.candidate.toJSON()})};pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState))drop(k,l)};return l};
 const wire=(l,c)=>{if(c.label==='g'){l.ch=c;c.onopen=()=>{clearTimeout(l.late);l.at=Date.now();tries.delete(l.k);changed()}}else if(c.label==='r')l.rel=c;else return;c.onclose=()=>drop(l.k,l);
  c.onmessage=e=>{if(typeof e.data!=='string'||e.data.length>40000||links.get(l.k)!==l)return;l.at=Date.now();let m;try{m=JSON.parse(e.data)}catch(x){return}if(!m||typeof m!=='object')return;if(m._x){if(typeof m._x==='object')tellGame(l.k,m._x)}else if(m._u===l.k){l.d=m;got()}}};
 const flow=l=>{l.ready=true;l.pend.splice(0).forEach(c=>l.pc.addIceCandidate(c).catch(()=>{}))};
 return{
  // the player with the smaller name calls, the other one answers
  async call(k){const t=tries.get(k);if(links.has(k)||uid>k||links.size>=ONLINE_MAX||t&&Date.now()<t.at)return;const l=make(k,Math.random().toString(36).slice(2,10));wire(l,l.pc.createDataChannel('g',{ordered:false,maxRetransmits:0}));wire(l,l.pc.createDataChannel('r'));
   try{const o=await l.pc.createOffer();say(k,{t:'o',id:l.id,sdp:o.sdp});await l.pc.setLocalDescription(o)}catch(e){drop(k,l)}},
  async hear(k,m){let l=links.get(k);try{
    if(m.t==='o'&&typeof m.sdp==='string'&&uid>k){if(l){if(l.id===m.id)return;links.delete(k);l.pc.close()}if(links.size>=ONLINE_MAX)return;l=make(k,m.id);l.pc.ondatachannel=e=>wire(l,e.channel);await l.pc.setRemoteDescription({type:'offer',sdp:m.sdp});for(const c of early.get(m.id)||[])l.pend.push(c);early.clear();flow(l);const a=await l.pc.createAnswer();say(k,{t:'a',id:l.id,sdp:a.sdp});await l.pc.setLocalDescription(a)}
    else if(!l||l.id!==m.id){if(m.t==='c'&&m.c&&early.size<20){const e=early.get(m.id)||[];if(e.length<20)early.set(m.id,[...e,m.c])}return}else if(m.t==='a'&&!l.ready){await l.pc.setRemoteDescription({type:'answer',sdp:m.sdp});flow(l)}
    else if(m.t==='c'&&m.c){if(l.ready)l.pc.addIceCandidate(m.c).catch(()=>{});else if(l.pend.length<40)l.pend.push(m.c)}}catch(e){if(l)drop(k,l)}},
  send(d){const t=JSON.stringify(d);for(const l of links.values())if(open(l)&&l.ch.bufferedAmount<3000)try{l.ch.send(t)}catch(e){}},
  tell(k,o){const l=links.get(k);if(!l||!l.rel||l.rel.readyState!=='open'||l.rel.bufferedAmount>4e5)return false;try{l.rel.send(JSON.stringify({_x:o}));return true}catch(e){return false}},
  list:()=>[...links.values()].filter(l=>open(l)&&l.d).map(l=>({presence:l.d})),drop:k=>drop(k),keys:()=>[...links.keys()],
  tidy(){const now=Date.now();for(const[k,l]of links)if(open(l)&&now-l.at>5000)drop(k,l)},close(){for(const l of[...links.values()]){links.delete(l.k);l.pc.close()}}}}

// Runs all the ways side by side and shows the game one list of players
const online={async join(room){
 const uid='u'+Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>(v%36).toString(36)).join(''),open=room.startsWith('public'),straight=()=>!!window.RTCPeerConnection&&(!open||!!sv.direct);
 const servers=ONLINE_SERVERS.map(u=>({name:new URL(u).hostname,lat:1e3,seen:new Map(),go:()=>byServer(u,room)})),line={name:'Straight line',seen:new Map(),lat:0},ways=[line,...servers];
 const best=new Map(),clockIn=new Map();let cb=null,lost=null,latest=null,n=0,gone=false,down=0,soon=0,onTell=null;
 const tell=()=>{if(cb&&!soon)soon=setTimeout(()=>{soon=0;cb&&cb({peers:[{kind:'viewer',peer:uid,sameTab:true},...[...best].map(([k,p])=>({kind:'viewer',peer:k,presence:p.d}))]})},4)};
 const tidy=()=>{let ch=false;for(const k of best.keys())if(!ways.some(w=>w.seen.has(k))){best.delete(k);clockIn.delete(k);L2.drop(k);ch=true}if(ch)tell()};
 const hear=(w,peers)=>{const now=Date.now(),live=new Set();for(const q of peers){if(q.sameTab)continue;const d=q.presence,k=d&&d._u;if(typeof k!=='string'||!/^u[a-z0-9]{12}$/.test(k)||k===uid||!(d._i>0))continue;live.add(k);const o=w.seen.get(k),fresh=!o||o.i<d._i;if(fresh)w.seen.set(k,{i:d._i,at:now});
   const c=clockIn.get(k)||{rt:1e9},pn=performance.now(),e=d._e&&d._e[uid],t=+d._t;
   if(fresh&&c.off!==undefined&&t>0){const l=clamp(pn-(t-c.off),0,3000);w.lat=w.lat>=1e3?l:w.lat+(l-w.lat)*.15}
   const b=best.get(k);if(!b||d._i>b.i){
    // Line up the two clocks. d._t: when they sent this, on their clock. d._e[uid]: our last time stamp they had, and how long they held it.
    // The quickest round trip gives the best match. d._sent: the moment they sent this, on our clock
    if(t>0){c.rt+=.05;if(Array.isArray(e)){const rt=pn-e[0]-e[1];if(rt>=0&&rt<3000){c.ms=c.ms===undefined?rt:c.ms+(rt-c.ms)*.1;if(rt<=c.rt){c.rt=rt;const o=t+rt/2-pn;c.off=c.off===undefined||Math.abs(o-c.off)>40?o:c.off+(o-c.off)*.5}}}c.t=t;c.at=pn}clockIn.set(k,c);if(c.off!==undefined)d._sent=t-c.off;else delete d._sent;best.set(k,{i:d._i,d});tell()}}
  for(const k of w.seen.keys())if(!live.has(k))w.seen.delete(k);tidy()};
 // The quickest server works at full speed for everybody who has no straight line. The others only idle, ready to take over
 const pick=()=>{const now=Date.now(),on=servers.filter(w=>w.g).sort((a,b)=>a.lat+(a.main?-12:0)-b.lat-(b.main?-12:0)),need=new Set([...best.keys()].filter(k=>{const s=line.seen.get(k);return!s||now-s.at>1200}));for(const w of on){let use=false;for(const k of[...need]){const s=w.seen.get(k);if(s&&now-s.at<4500){use=true;need.delete(k)}}w.main=use;w.g.slow(!use)}};
 const send=(k,o)=>{const m={...o,to:k,from:uid},l=servers.filter(w=>w.g&&w.seen.has(k)).sort((a,b)=>a.lat-b.lat);if(l[0])l[0].g.send(m);return!!l[0]};
 const L2=byLine(uid,(k,o)=>send(k,{w:o}),()=>hear(line,L2.list()),(k,o)=>onTell&&onTell(k,o),()=>{hear(line,L2.list());pick()});
 const letter=m=>{if(m.to!==uid||typeof m.from!=='string'||!best.has(m.from))return;if(m.w){if(straight()&&typeof m.w==='object')L2.hear(m.from,m.w)}else if(onTell)onTell(m.from,m)};
 const clock=setInterval(()=>{const now=Date.now();L2.tidy();if(straight()){for(const[k,p]of best)if(p.d._k===1)L2.call(k)}else for(const k of L2.keys())L2.drop(k);pick();
  if(ways.some(w=>w.g)||L2.list().length)down=0;else if(!document.hidden&&(down=down||now)&&now-down>12000&&lost){const f=lost;stop();f()}},300);
 const stop=()=>{if(gone)return;gone=true;cb=null;clearInterval(clock);clearTimeout(soon);L2.close();for(const w of servers)if(w.g)w.g.leave().catch(()=>{})};
 let first,tried=0;const ready=new Promise((ok,no)=>{first={ok,no}});
 for(const w of servers)(async()=>{let told=false;while(!gone){if(document.hidden&&told){await new Promise(r=>setTimeout(r,500));continue}let rest=15000;
   try{const g=await w.go();if(gone){g.leave();return}w.g=g;g.listen(letter);if(latest)g.presence(latest);first.ok();told=true;rest=600;await new Promise(r=>g.onPeers(c=>hear(w,c.peers),r));w.g=null;w.lat=1e3;w.seen.clear();tidy();pick()}
   catch(e){w.err=e;if(!told){told=true;if(++tried===servers.length)first.no(servers.map(v=>v.err).find(e=>e&&e.code==='limit_reached')||e)}}if(!gone)await new Promise(r=>setTimeout(r,rest+Math.random()*400))}})();
 try{await ready}catch(e){stop();throw e}
 return{presence:async d=>{const pn=performance.now(),_e={};for(const[k,c]of clockIn)if(c.t&&pn-c.at<3000)_e[k]=[c.t,Math.round(pn-c.at)];latest={...d,_u:uid,_i:++n,_t:Math.round(pn),_e,_k:straight()?1:0};L2.send(latest);for(const w of servers)if(w.g)w.g.presence(latest)},onPeers(f,l){cb=f;lost=l;tell()},async leave(){stop()},
  // bigger things (3D avatars), to one player
  tell:(k,o)=>L2.tell(k,o)||send(k,o),onTell(f){onTell=f},
  info:k=>{const c=clockIn.get(k),s=line.seen.get(k);return{line:!!s&&Date.now()-s.at<1500,ms:c&&c.ms!==undefined?Math.round(c.ms):null}},
  paths:()=>ways.map(w=>[w.name,w===line?L2.list().length>0:!!w.g,w.seen.size,Math.round(w.lat),w.main?1:0,w.err&&w.err.message||''])}}};
