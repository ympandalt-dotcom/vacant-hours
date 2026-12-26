// ---------- Multiplayer for the website ----------
// GitHub Pages can't run a server, so players find each other through a free public message server (MQTT over a web socket).
// Anyone could listen on it, so everything is scrambled with a key made from the room code. Never send anything private.
// Want your own server? Put its wss:// address first in this list. Everybody has to use the same list.
const ONLINE_SERVERS=window.ONLINE_SERVERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt'];
const ONLINE_MAX=12;
const online=(()=>{
 const enc=new TextEncoder,dec=new TextDecoder,rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>(v%36).toString(36)).join('');
 const str=s=>{const b=typeof s==='string'?enc.encode(s):s;return[b.length>>8,b.length&255,...b]};
 const packet=(type,body)=>{let n=body.length;const h=[type];do{let b=n%128;n=n/128|0;if(n)b|=128;h.push(b)}while(n);const o=new Uint8Array(h.length+body.length);o.set(h);o.set(body,h.length);return o};
 // the room code never leaves the device: it only makes the channel name and the key
 async function secrets(room){const base=await crypto.subtle.importKey('raw',enc.encode('nul-'+room),'PBKDF2',false,['deriveBits','deriveKey']),kdf=s=>({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('nul-'+s),iterations:60000});
  const id=new Uint8Array(await crypto.subtle.deriveBits(kdf('channel'),base,96));return{channel:'nul3/'+Array.from(id,v=>v.toString(16).padStart(2,'0')).join(''),key:await crypto.subtle.deriveKey(kdf('key'),base,{name:'AES-GCM',length:128},false,['encrypt','decrypt'])}}
 // an address may carry a name and password: wss://name:password@server
 function dial(url,first,will){const au=/^(wss?:\/\/)([^:@/]+):([^@/]+)@(.+)$/.exec(url);if(au)url=au[1]+au[4];return new Promise((ok,no)=>{let ws,buf=new Uint8Array(0),up=false;const c={onMessage(){},onClose(){},send:p=>{if(ws.readyState===1)ws.send(p)},busy:()=>ws.bufferedAmount,close(){up=false;clearInterval(c.ping);try{c.send(packet(0xE0,[]));ws.close()}catch(e){}}};
  const timer=setTimeout(()=>{try{ws.close()}catch(e){}no(Error('slow'))},dial.wait||7000),die=()=>{clearTimeout(timer);clearInterval(c.ping);if(up){up=false;c.onClose()}else no(Error('closed'))};
  try{ws=new WebSocket(url,'mqtt')}catch(e){clearTimeout(timer);no(e);return}
  ws.binaryType='arraybuffer';ws.onclose=die;ws.onerror=()=>{};ws.onopen=()=>ws.send(packet(0x10,[...str('MQTT'),4,au?0xC6:0x06,0,40,...str(first),...str(will),0,0,...(au?[...str(au[2]),...str(au[3])]:[])]));
  ws.onmessage=e=>{const a=new Uint8Array(e.data),n=new Uint8Array(buf.length+a.length);n.set(buf);n.set(a,buf.length);buf=n;
   for(;;){let i=1,len=0,m=1,b;do{if(i>=buf.length||i>4)return;b=buf[i++];len+=(b&127)*m;m*=128}while(b&128);if(buf.length<i+len)return;const type=buf[0]>>4,p=buf.slice(i,i+len);buf=buf.slice(i+len);
    if(type===2){clearTimeout(timer);if(p[1]){no(Error('refused'));ws.close();return}up=true;c.ping=setInterval(()=>c.send(packet(0xC0,[])),20000);ok(c)}
    else if(type===3){const t=p[0]<<8|p[1];c.onMessage(dec.decode(p.slice(2,2+t)),p.slice(2+t))}}}})}
 async function enter(url,room){const{channel,key}=await secrets(room),id=rnd(12),mine=channel+'/'+id,c=await dial(url,'nul'+rnd(16),mine),peers=new Map();let cb=null,lost=null,latest=null,sent='',sentAt=0,n=0,gone=false,soon=0;
  const tell=()=>{if(cb&&!soon)soon=setTimeout(()=>{soon=0;cb&&cb({peers:[{kind:'viewer',peer:id,sameTab:true},...[...peers].filter(([,p])=>p.d).map(([k,p])=>({kind:'viewer',peer:k,presence:p.d}))]})},25)};
  c.onMessage=async(topic,data)=>{const k=topic.slice(channel.length+1);if(k===id||!/^[a-z0-9]{12}$/.test(k))return;if(!data.length){if(peers.delete(k))tell();return}if(data.length>9000||!peers.has(k)&&peers.size>=ONLINE_MAX+4)return;
   try{const m=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.slice(12))));if(gone||!m||typeof m.d!=='object'||!m.d||!(m.n>0))return;const p=peers.get(k)||{n:0};if(m.n<=p.n)return;p.n=m.n;p.d=m.d;p.at=Date.now();peers.set(k,p);tell()}catch(e){}};
  const pump=setInterval(async()=>{const now=Date.now();for(const[k,p]of peers)if(now-p.at>9000){peers.delete(k);tell()}
   if(!latest||c.busy()>30000)return;const s=JSON.stringify({...latest,hb:0});if(s===sent&&now-sentAt<1200)return;sent=s;sentAt=now;
   try{const iv=crypto.getRandomValues(new Uint8Array(12)),x=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify({n:++n,d:latest}))));if(!gone)c.send(packet(0x30,[...str(mine),...iv,...x]))}catch(e){}},110);
  const stop=()=>{gone=true;clearInterval(pump);clearTimeout(soon);cb=null};c.onClose=()=>{const f=lost;stop();f&&f()};c.send(packet(0x82,[0,1,...str(channel+'/+'),0]));
  await new Promise(r=>setTimeout(r,1300));if(gone)throw Error('closed');
  return{count:()=>peers.size,presence:async d=>{latest=d},onPeers(f,l){cb=f;lost=l;tell()},async leave(){if(gone)return;c.send(packet(0x30,str(mine)));stop();c.onClose=()=>{};c.close()}}}
 return{dial,async join(room){let err;for(const url of ONLINE_SERVERS){try{
   // a full public server opens another one next to it
   for(let k=1;k<=5;k++){const g=await enter(url,room+(k>1?'-'+k:''));if(g.count()<ONLINE_MAX)return g;await g.leave();if(!room.startsWith('public'))break}
   throw Object.assign(Error('full'),{code:'limit_reached'})}catch(e){err=e;if(e.code)throw e}}throw err}}})();
