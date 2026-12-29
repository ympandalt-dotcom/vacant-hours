// ---------- What can be seen from here ----------
// Every frame a fan of lines runs out over the floor plan until it meets solid wall. The level is drawn in squares, and a square that no line came near is
// skipped, and so are the monsters in it. Outdoors the lines do not stop, because scenery stands behind the edge. Squares are 4 m, get one extra square of margin, and stay on for a moment so nothing pops
const VT=4;let vis=null,visN=0;
function lookAround(){visN++;if(L.day){vis=null;return}const W=L.W,H=L.H,tw=Math.ceil(W/VT)+2,th=Math.ceil(H/VT)+2;if(!vis||vis.L!==L)vis={L,tw,t:new Float64Array(tw*th).fill(-9)};const s=L.s,T=vis.t,now=time,far=Math.min(130,2.1/L.dens+6),ox=cam.x,oz=cam.z,face=Math.atan2(cam.dz,cam.dx);
 if(!L.open(ox,oz)){vis.all=1;return}vis.all=0;
 const mark=(x,z)=>{const c=(x/VT|0)+1+((z/VT|0)+1)*tw;if(T[c]!==now)T[c]=now};
 for(let r=0;r<380;r++){const a=r<260?face+(r/259-.5)*2.5:face+1.25+(r-259)/121*3.79,dx=Math.cos(a),dz=Math.sin(a);let x=Math.floor(ox),z=Math.floor(oz);const sx=dx<0?-1:1,sz=dz<0?-1:1,tx=Math.abs(1/dx),tz=Math.abs(1/dz);let ax=(dx<0?ox-x:x+1-ox)*tx,az=(dz<0?oz-z:z+1-oz)*tz,t=0,sky=false;
  while(t<far){if(ax<az){x+=sx;t=ax;ax+=tx}else{z+=sz;t=az;az+=tz}if(x<0||z<0||x>=W||z>=H)break;mark(x,z);const i=z*W+x;if(!s[i]){if(!sky)break}else sky=L.c[i]-L.f[i]>14}}
 mark(ox,oz)}
const HOLD=.45;
const tileOn=(x,z)=>{const v=vis,w=v.tw,t=v.t,l=time-HOLD;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(t[x+a+(z+b)*w]>l)return true;return false};
function seenAt(x,z){return!vis||vis.L!==L||vis.all||tileOn((x/VT|0)+1,(z/VT|0)+1)}
function partSeen(c){if(!vis||vis.L!==L||vis.all)return true;if(c.vt===visN)return c.vs;c.vt=visN;const f=v=>Math.floor(v/VT)+1,x0=Math.max(1,f(c.b[0])),x1=Math.min(vis.tw-2,f(c.b[2])),z0=Math.max(1,f(c.b[1])),z1=Math.min(vis.t.length/vis.tw-2,f(c.b[3]));for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)if(tileOn(x,z))return c.vs=true;return c.vs=false}

// ---------- Getting models ready before they are needed ----------
// One small job every few frames after a level starts, so nothing has to be unpacked in the moment a monster comes round the corner
let warmQ=[],warmT=0;
function warmList(){warmQ=[];const ks=new Set(L.mobs.map(m=>MODEL_OF[m.k]).filter(Boolean));if(L.furn)ks.add('store');if(L.sign)ks.add('sign');for(const k of ks)if(MODELS[k])for(const n in MODELS[k])if(MODELS[k][n]&&MODELS[k][n].p&&!DG['M'+k+n])warmQ.push(()=>modelMesh(k,n));
 if(L.mobs.some(m=>m.k==='caroler'))for(const j of['l','lk','r','rk',...CARPOSE.map((_,i)=>i)])warmQ.push(()=>typeof j==='number'?carMesh('body'+j,CARPOSE[j]):carMesh(j));
 for(const k of new Set(['mimic','misremembered','looker','still','headhunter',...L.mobs.map(m=>m.k)]))if(DRAW[k])warmQ.push(()=>{const f=faceM;part.dry=true;try{DRAW[k]({k,x:-60,y:0,z:-60,yaw:0,walk:0,t:9,st:2,hot:1,turned:1,stun:0,rage:0,skin:'green',home:[0,0],stare:0,chase:0})}finally{part.dry=false;faceM=f}})}
function warm(){if(warmQ.length&&++warmT%6===0)try{warmQ.shift()()}catch(e){}}
// Pictures are unpacked in the background first; without this the game stops while the browser does it
function loadPic(src,put){const im=new Image();im.src=src;(im.decode?im.decode():new Promise((a,b)=>{im.onload=a;im.onerror=b})).then(()=>put(im)).catch(()=>{if(im.complete&&im.naturalWidth)put(im);else im.onload=()=>put(im)})}
