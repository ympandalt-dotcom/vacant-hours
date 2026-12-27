// ---------- The Portal Room, and the elevator that comes for you ----------
// A round concrete hall under an open shaft. The elevator stands on a net in the middle. Walk in and it takes you to the level you picked.
function buildPortal(){const L=newLevel(56,56,{name:'The Portal Room',fog:[.014,.009,.005],dens:.02,amb:[.024,.017,.01],start:[28,39.6,0],step:'hard'}),s=STY,co=[.52,.4,.26],dk=[.3,.21,.13],R=rng(88),X=28,Z=28,N=40;
 s.pcon=sty([.5,.37,.23],M.concrete,[.5,.42,.31],M.concrete,[.42,.32,.21],M.concrete);s.pbrick=sty([.46,.34,.22],M.siding,[.42,.35,.27],M.concrete,[.3,.23,.15],M.concrete);s.phole=sty([.8,.66,.42],M.concrete,[.5,.42,.31],M.concrete,[.8,.66,.42],M.concrete);
 L.carve(8,8,48,48,s.pcon,0,5.2);L.carve(18,18,38,38,s.phole,0,11);
 // raised walkways along three sides, with rails and two flights of steps
 L.carve(4,4,52,10,s.pbrick,0,4.2);L.carve(4,10,12,46,s.pbrick,1.1,4.6);L.carve(44,10,52,46,s.pbrick,1.1,4.6);L.carve(4,46,52,52,s.pbrick,1.1,4.6);L.carve(8,8,48,10,s.pcon,0,5.2);
 for(const q of[24,31])for(let k=0;k<3;k++)L.carve(q,45-k,q+1,46-k,s.pcon,.83-k*.27,5.2);for(let k=0;k<3;k++)for(const x of[4,44])L.carve(x,9-k,x+8,10-k,s.pbrick,.83-k*.27,4.4);
 const rail=(x0,z0,x1,z1,y)=>{const ax=Math.abs(x1-x0)>.1,l=ax?x1-x0:z1-z0,m=[.12,.09,.07];for(const h of[.5,.98])L.box((x0+x1)/2,y+h,(z0+z1)/2,ax?l:.05,.05,ax?.05:l,m,M.metal);for(let k=0;k<=l;k+=2.2)L.box(ax?x0+k:x0,y+.5,ax?z0:z0+k,.05,1,.05,m,M.metal);L.solid(ax?x0:x0-.05,ax?z0-.05:z0,ax?x1:x0+.05,ax?z0+.05:z1,y-.4,y+1)};
 rail(12,10,12,46,1.1);rail(44,10,44,46,1.1);rail(12,46,24,46,1.1);rail(25,46,31,46,1.1);rail(32,46,44,46,1.1);
 // the net in the floor, with a soft edge
 const ring=(r0,r1,y,c,mat,up=1)=>{for(let k=0;k<N;k++){const a=k/N*6.2832,b=(k+1)/N*6.2832,p=(r,t)=>[X+Math.cos(t)*r,y,Z+Math.sin(t)*r];quad(L.v,p(r0,a),p(r1,a),p(r1,b),p(r0,b),[0,up,0],c,mat)}};
 ring(0,8.6,.012,[.018,.026,.014],0);ring(8.6,9.1,.014,[.2,.16,.1],M.concrete);for(const d of[1,-1])for(let k=-24;k<=24;k++){const o=k*.35,h=Math.sqrt(Math.max(0,8.5*8.5-o*o));if(h<.3)continue;L.box(X+o*.7071*d,.024,Z+o*.7071,.045,.02,h*2,[.07,.12,.062],0,d*.7854)}
 // the shaft overhead: a round hole with seams, lit from far above
 {const y=5.2,n=[];for(let k=0;k<N;k++){const a=k/N*6.2832,b=(k+1)/N*6.2832,p=(t,h,r=9)=>[X+Math.cos(t)*r,h,Z+Math.sin(t)*r],sq=t=>{const c=Math.cos(t),q=Math.sin(t),m=10.4/Math.max(Math.abs(c),Math.abs(q));return[X+c*m,y-.01,Z+q*m]};quad(L.v,p(a,y-.01),sq(a),sq(b),p(b,y-.01),[0,-1,0],[.42,.32,.21],M.concrete);
   for(let h=0;h<9;h++){const y0=y+h*.64,y1=y0+.65,g=.62+Math.sin(h/8*2.6)*.75;quad(L.v,p(a,y0),p(b,y0),p(b,y1),p(a,y1),[-Math.cos(a),0,-Math.sin(a)],[1.05*g,.84*g,.5*g],M.concrete)}
   if(k%8===3){const m=mul(T(X+Math.cos(a)*8.96,y+2.8,Z+Math.sin(a)*8.96),RY(-a));L.add(G.box,mul(m,S(.05,5.7,.07)),[.1,.07,.04]);L.add(G.box,mul(m,mul(T(3.2,-2.82,0),S(6.4,.05,.07))),[.06,.04,.025])}}}
 L.lights.push({x:X,z:Z,col:[1,.82,.52],I:1.25,r:15},{x:X,z:Z,col:[1,.78,.46],I:.6,r:25});
 for(const[x,z]of[[7,14],[49,14],[7,48],[49,48]]){L.box(x,4.25,z,1.6,.08,.2,[1,.93,.78],M.glow);L.glow(x,4.15,z,[1,.8,.5],1.5,-1);L.lights.push({x,z,col:[1,.8,.52],I:.55,r:9})}
 // back wall: big shut panels, a beam, vents
 for(let k=0;k<5;k++){const x=11+k*8.5;L.box(x,2.2,4.1,7,4.2,.14,[.4,.27,.16],M.plain);L.box(x,2.2,4.18,.1,4,.06,dk);L.box(x,1.6,4.2,6.6,.08,.06,dk);if(k%2)L.box(x-1.6,3.4,4.22,1.7,.42,.08,[.02,.018,.014]);L.box(x+1.9,1.1,4.22,.5,.2,.08,[.16,.11,.07])}for(let k=0;k<6;k++)L.box(6.8+k*8.5,2.2,4.3,.8,4.4,.5,co,M.concrete);
 L.box(28,4.55,10.2,40,.9,.7,co,M.concrete);L.box(28,4.05,10.45,40,.1,.2,dk);for(let k=0;k<3;k++)prop.pipe(L,5,4.1-k*.16,50.8-k*.25,51,4.1-k*.16,50.8-k*.25,.07,[.2,.14,.08]);
 for(const[x,z]of[[12.6,10.2],[43.4,10.2],[12.6,45.4],[43.4,45.4]]){L.box(x,2.6,z,1.1,5.2,1.1,co,M.concrete);L.solid(x-.55,z-.55,x+.55,z+.55,0,5.2)}
 for(const[x,z,ax]of[[4.07,18,'x'],[4.07,30,'x'],[51.93,24,'x'],[20,51.93,'z'],[36,51.93,'z']])prop.door(L,x,1.1,z,ax,[.34,.22,.13]);L.box(28,2.9,51.9,9,2.4,.1,[.75,.6,.4],M.plain);L.lights.push({x:28,z:50,col:[1,.82,.55],I:.5,r:8});
 // stop signs, planks, boxes, a rusty girder with a transformer on it
 const stop=(x,z,h,ry,lean,k=1)=>{const m=mul(mul(T(x,0,z),RY(ry)),RZ(lean));L.add(G.cyl,mul(m,mul(T(0,h/2,0),S(.07,h,.07))),[.05,.05,.05],M.metal);const f=mul(m,mul(T(0,h,.06),RX(1.5708)));L.add(G.oct,mul(f,mul(RY(.3927),S(1.12*k,.04,1.12*k))),[.72,.68,.62]);L.add(G.oct,mul(f,mul(RY(.3927),S(1.02*k,.06,1.02*k))),[.42,.03,.03]);
  const t='STOP';let at=-7.5;for(const c of t){const g=FONT[c];for(let q=0;q<5;q++){const v=parseInt(g[q],16);for(let b=0;b<4;b++)if(v>>(3-b)&1)L.add(G.box,mul(m,mul(T((at+b+.5)*.048*k,h+(2-q)*.062*k,.115),S(.05*k,.064*k,.02))),[.78,.74,.68])}at+=5}L.solid(x-.15,z-.15,x+.15,z+.15,0,h)};
 stop(17.4,17.6,2.9,.35,.03);stop(14.6,20.4,1.9,.7,.16,.85);stop(39.6,40.6,3,-2.6,-.05);
 const plank=(x,z,l,ry,y=.06,rz=0)=>L.add(G.box,mul(mul(mul(T(x,y,z),RY(ry)),RZ(rz)),S(l,.09,.42)),[.42,.23,.09],M.wood);plank(19.4,33.6,5.6,-.95);plank(36.4,33.8,5.2,.9);plank(38.4,35,6.4,-.86,.15);plank(28,31.6,2.7,.04);plank(23,20.2,5.4,.12);plank(33,19.6,4.6,-.1);plank(26,18.6,4,.05);
 L.sbox(37.6,0,15.4,2.6,1.3,1.5,[.018,.017,.016]);L.sbox(37.9,1.3,15.4,1.5,1.7,1.2,[.02,.019,.017]);for(let k=0;k<4;k++)L.box(37.6,.3+k*.26,16.17,2.3,.02,.02,[.08,.07,.06]);
 {const a=mul(T(41.4,0,18),RZ(-.3));L.add(G.box,mul(a,mul(T(0,3,0),S(.42,7,.42))),[.24,.05,.03],M.metal);for(let k=0;k<9;k++)L.add(G.box,mul(a,mul(T(.1,.6+k*.62,.22),S(.36,.06,.05))),[.14,.03,.02]);const t=mul(a,T(.75,3.1,0));L.add(G.cyl,mul(t,S(.75,1.1,.75)),[.36,.34,.29],M.metal);L.add(G.cyl,mul(t,mul(T(0,.6,0),S(.8,.12,.8))),[.24,.22,.19],M.metal);for(const q of[-.18,.18])L.add(G.cyl,mul(t,mul(T(q,.82,0),S(.11,.4,.11))),[.3,.2,.14]);L.solid(41,17.6,42.2,18.5,0,3)}
 for(const q of[0,.9])L.box(51.6,2.9,38+q,.2,3.6,.3,[.22,.06,.03],M.wood,0,-.14);for(let k=0;k<6;k++)L.add(G.sphere,mul(T(6.4+R()*1.6,1.4+R()*.5,12+R()*1.4),S(.7,.7,.7)),[.03,.03,.034]);
 L.mobs=[];L.menu=[28,1.7,44,28,2,28];return L}

// The elevator itself. From outside it is only a doorway; inside there is a whole cabin. It exists for you alone.
let cab=null;const CW=1.45,CD=1.35; // half width and half depth inside
const inLift=()=>!!cab&&cab.in,cabTo=(x,z)=>{const dx=x-cab.x,dz=z-cab.z,c=Math.cos(cab.a),s=Math.sin(cab.a);return[dx*c-dz*s,dx*s+dz*c]},cabFrom=(x,z)=>{const c=Math.cos(cab.a),s=Math.sin(cab.a);return[cab.x+x*c+z*s,cab.z-x*s+z*c]};
// a = the way the doorway faces: 0 is +z
function cabWall(x,z,rad){if(!cab||cab.key!==L.key||cab.sink>0)return false;const[u,v]=cabTo(x,z),r=rad*.8,way=Math.abs(u)<.74-r&&cab.open>.62;
 if(cab.in)return!(Math.abs(u)<CW-r&&v>-CD+r&&v<CD-r||way&&v>0&&v<CD+1);return Math.abs(u)<.86+r&&Math.abs(v)<CD+.06+r&&!(way&&v>-CD+r)}
// somewhere near a point with room for the elevator and a clear step out of it
function cabSpot(L,x0,z0){const W=L.W,home=homeCell(L.i(x0,z0)),free=(i,y)=>L.s[i]&&(!home||homeCell(i))&&!L.s[i].opaque&&!L.s[i].water&&Math.abs(L.f[i]-y)<.02&&L.c[i]-y>2.75,seen=new Set([L.i(x0,z0)]),q=[L.i(x0,z0)];
 const clear=(x,z,y,w)=>{for(let b=-w;b<=w;b++)for(let a=-w;a<=w;a++){const X=x+a,Z=z+b;if(X<1||Z<1||X>=W-1||Z>=L.H-1||!free(L.i(X,Z),y))return false}return!L.boxes.some(b=>b.y1>y+.1&&b.y0<y+2.6&&b.x1>x-w&&b.x0<x+w&&b.z1>z-w&&b.z0<z+w)&&!L.doors.some(d=>Math.hypot(d.x-x,d.z-z)<w+1)};
 for(const w of[2,1])for(let h=0;h<q.length&&h<2600;h++){const i=q[h],x=i%W+.5,z=(i/W|0)+.5,y=L.f[i];if(clear(x,z,y,w))for(const a of[0,Math.PI/2,Math.PI,-Math.PI/2]){let ok=true;for(let k=2;k<6&&ok;k++){const X=x+Math.sin(a)*k,Z=z+Math.cos(a)*k,j=L.i(X,Z);ok=free(j,y)&&!L.boxes.some(b=>b.y1>y+.3&&b.y0<y+1.7&&b.x1>X-.4&&b.x0<X+.4&&b.z1>Z-.4&&b.z0<Z+.4)}if(ok)return{x,z,a,y}}
  if(w===2||h===0)for(const j of[i+1,i-1,i+W,i-W])if(!seen.has(j)&&L.s[j]&&!L.s[j].opaque&&Math.abs(L.f[j]-y)<.6){seen.add(j);q.push(j)}}
 return null}
function cabCall(to){cab={key:'portal',x:28,z:28,y:0,a:0,open:1,want:1,in:false,to,t:0,st:'wait',sink:0}}
const cabBell=()=>{tone(1047,.12,1);tone(784,.12,1.2,.25)};
function cabTick(dt){if(!cab||busy)return;if(cab.key!==L.key){cab=null;return}const c=cab,[u,v]=cabTo(pl.x,pl.z);c.t+=dt;c.in=c.in?v<CD+.12:Math.abs(u)<.8&&v<CD-.12&&v>-CD&&c.open>.5;
 const dOld=c.open;c.open+=clamp(c.want-c.open,-dt/1.9,dt/1.5);if(dOld===1&&c.open<1||dOld===0&&c.open>0)burst(300,1,.35,.9,'lowpass');if(dOld>0&&c.open<=0)burst(120,1,.6,.3,'lowpass');
 if(c.st==='wait'){if(c.in&&v<.85){c.st='shut';c.t=0;c.want=0}}
 else if(c.st==='shut'){if(!c.in&&c.open>.62){c.st='wait';c.want=1}else if(c.open<=0){c.st='ride';c.t=0;tone(52,.26,sv.skip?1.6:4.6,0,'sawtooth');tone(78,.1,sv.skip?1.6:4.6,.1,'sawtooth')}}
 else if(c.st==='ride'){if(c.t>(sv.skip?1.2:4)&&!c.moved){c.moved=1;const yaw=pl.yaw-c.a,p=pl.pitch;load(c.to);cab=c;const s=cabSpot(L,pl.x,pl.z)||{x:pl.x,z:pl.z,a:0,y:pl.y};Object.assign(c,{key:L.key,x:s.x,z:s.z,a:s.a,y:s.y});const w=cabFrom(u,v);pl.x=w[0];pl.z=w[1];pl.y=s.y;pl.yaw=pl.face=yaw+s.a;pl.pitch=p;cam.d=0;push()}
  if(c.moved&&c.t>(sv.skip?1.7:5.2)){c.st='out';c.t=0;c.want=1;cabBell();say(zoneWas=placeName())}}
 else if(c.st==='out'){if(!c.in&&Math.hypot(pl.x-c.x,pl.z-c.z)>2.7){c.st='bye';c.want=0;c.t=0}}
 // once you have stepped out it shuts, and then it is not there any more
 else if(c.st==='bye'&&c.open<=0){if(!c.sink)burst(70,1,.6,1.3,'lowpass');c.sink+=dt/1.1;if(c.sink>=1){cab=null}}}
function drawCab(){const c=cab;if(!c||c.key!==L.key)return;const up=c.y-(c.sink?c.sink*c.sink*2.6:0),m=mul(T(c.x,up,c.z),RY(c.a)),B=(x,y,z,w,h,d,q,mt=M.glow)=>part('box',mul(m,mul(T(x,y,z),S(w,h,d))),q,mt),H=2.32,fr=[.72,.73,.66],gr=[.045,.044,.05],lo=[.17,.15,.145],fl=[.92,.93,.84],k=c.st==='ride'?.92+.08*Math.sin(time*31)*Math.sin(time*7):1,q=v=>v.map(a=>a*k),w=c.in?CW:.8,D=CD;
 if(c.sink<=0||c.open>0){}
 // back and side walls, a paler panel below, white rails
 B(0,c.in?1.5:1.18,-D-.03,w*2,c.in?2.7:2.34,.05,q(gr));B(0,.62,-D+.01,w*2,.3,.05,q(lo));for(const s of[-1,1]){B(s*(w+.03),c.in?1.4:1.18,0,.05,c.in?2.8:2.34,D*2,q(gr.map(a=>a*.8)));B(s*(w-.01),.62,0,.05,.3,D*2,q(lo.map(a=>a*.85)));if(c.in){part('cyl',mul(m,mul(T(s*(w-.13),1.02,0),mul(RX(1.5708),S(.09,D*1.5,.09)))),q(fl),M.glow)}}
 // the floor shines in the middle and falls dark at the edges
 for(let i=0;i<9;i++){const t=(i+.5)/9,g=Math.sin(t*3.1416)**.8;B(0,.05,-D+D*2*t,w*2,.02,D*2/9,q(fl.map(a=>a*(.1+.9*g))))}B(0,c.in?2.74:2.36,0,w*2,.02,D*2,q([.1,.1,.1]));if(c.in)B(0,2.71,0,w,.03,D*.7,q([.95,.95,.88]));
 // front wall round the doorway, white frame
 if(c.in){for(const s of[-1,1])B(s*(CW+.75)/2,1.4,D+.03,CW-.75,2.8,.05,q(gr)),B(s*(CW+.75)/2,.62,D,CW-.75,.3,.05,q(lo));B(0,(H+2.8)/2,D+.03,1.5,2.8-H,.05,q(gr))}
 else{const g2=gr.map(a=>a*.5);B(0,1.2,-D-.07,1.72,2.4,.04,g2,0);for(const s of[-1,1])B(s*.87,1.2,0,.04,2.4,D*2+.14,g2,0);B(0,2.4,0,1.74,.05,D*2+.14,g2,0)}
 for(const s of[-1,1])B(s*.79,H/2,D+.06,.08,H+.06,.12,q(fr));B(0,H+.03,D+.06,1.66,.07,.12,q(fr));B(0,.04,D+.07,1.66,.08,.16,q(fl));
 for(const s of[-1,1]){const o=clamp(c.open,0,1)*.74,W=.75-o;if(W>.02)B(s*(o+W/2)*1,H/2,D+.03,W-.008,H,.05,q(fl.map(a=>a*.86)))}}
