// ---------- Where you wake up ----------
// Every level has many possible starting places: any floor you can walk to, away from the entities, with space around it. People in one private room land close together.
const spawnSets=new Map();
function spawnList(k,from){if(spawnSets.has(k))return spawnSets.get(k);const W=L.W,z=k==='festive'?redCell:k==='home'&&L.key==='lobby'?homeCell:k==='lower'?j=>j%W>=LOWX&&L.f[j]<0:k==='red'?j=>j%W<146:k==='studio'?j=>j%W<24&&(j/W|0)>=88:L.key==='lobby'?j=>!noGo(j):()=>true,seen=new Uint8Array(W*L.H),q=[L.i(from[0],from[1])],out=[];seen[q[0]]=1;
 const bad=L.mobs.filter(m=>KIND[m.k].kill||m.k==='nutcracker').flatMap(m=>[[m.x,m.z,20]]),box=L.boxes;const near2=(x,y,z2)=>box.some(b=>b.x1>x-.7&&b.x0<x+.7&&b.z1>z2-.7&&b.z0<z2+.7&&b.y1>y+.1&&b.y0<y+1.8);
 for(let h=0;h<q.length;h++){const i=q[h],x=i%W+.5,zz=(i/W|0)+.5,y=L.f[i];let ok=(y>-1.2||k==='lower')&&!L.s[i].water&&L.c[i]-y>2.05;for(let b=-1;b<2&&ok;b++)for(let a=-1;a<2&&ok;a++){const j=i+a+b*W;ok=!!L.s[j]&&!L.s[j].opaque&&Math.abs(L.f[j]-y)<.05}
  if(ok&&!bad.some(m=>Math.hypot(m[0]-x,m[1]-zz)<m[2])&&!L.doors.some(d=>Math.hypot(d.x-x,d.z-zz)<1.6))out.push(i);
  for(const j of[i+1,i-1,i+W,i-W])if(j>=0&&j<seen.length&&!seen[j]&&L.s[j]&&!L.s[j].opaque&&Math.abs(L.f[j]-y)<=.5&&L.c[j]-L.f[j]>1.7&&z(j)){seen[j]=1;q.push(j)}}
 const r=out.filter(i=>!near2(i%W+.5,L.f[i],(i/W|0)+.5));spawnSets.set(k,r);return r}
let lastSpawn=null;
function spawnAt(k,from){const l=spawnList(k,from);if(l.length<12)return from;const W=L.W,code=net.on&&net.code&&net.code!=='public'?net.code:'';let i;
 if(code){let h=7;for(const c of code+k+Math.floor(Date.now()/6e5))h=(h*31+c.charCodeAt(0))>>>0;const c=l[h%l.length],n=l.filter(j=>Math.hypot(j%W-c%W,(j/W|0)-(c/W|0))<5&&Math.abs(L.f[j]-L.f[c])<.6);i=n[Math.random()*n.length|0]}
 else for(let t=0;t<12;t++){i=l[Math.random()*l.length|0];if(!lastSpawn||lastSpawn[0]!==k||Math.hypot(i%W-lastSpawn[1],(i/W|0)-lastSpawn[2])>18)break}
 const x=i%W+.5,z=(i/W|0)+.5,y=L.f[i];lastSpawn=[k,x,z];let best=0,yaw=0;for(let a=0;a<12;a++){const t=a*.5236;let d=1;while(d<16){const j=cell(x-Math.sin(t)*d,z-Math.cos(t)*d);if(j<0||L.s[j].opaque||Math.abs(L.f[j]-y)>.6)break;d++}d+=Math.random()*3;if(d>best){best=d;yaw=t}}
 return[x,z,yaw]}
