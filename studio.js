// ---------- Empty Studio, after the recording ----------
// Pale walls gone grey, a dropped ceiling of stained tiles, a wood floor, white half walls with wooden tops,
// thin black rods growing out of them, square pillars, a plant in the corner and one pink light.
Object.assign(STY.oak,sty([.6,.61,.55],M.plaster,[.46,.3,.16],M.wood,[.5,.5,.46],M.ceil));Object.assign(STY.green,sty([.55,.56,.5],M.plaster,[.4,.27,.15],M.wood,[.48,.48,.44],M.ceil));
{const old=buildStudio;buildStudio=function(){const L=old(),s=STY,R=rng(808),W=[.94,1,.86],wt=[.78,.79,.73],top=[.3,.17,.09],bk=[.012,.012,.012];L.fog=[.02,.021,.017];L.amb=[.05,.052,.044];
 s.g_grey=sty([.3,.31,.36],M.plaster,[.46,.3,.16],M.wood,[.42,.42,.4],M.ceil);s.g_dark=sty([.045,.045,.045],M.plaster,[.1,.07,.05],M.wood,[.03,.03,.03],M.plain);
 // a white half wall with a wooden top. ax: the way it runs
 const half=(x,z,len,ax,h=1.55)=>{const w=ax==='x'?len:.42,d=ax==='x'?.42:len;L.box(x,h/2,z,w,h,d,wt,M.plaster);L.box(x,h+.03,z,w+.05,.06,d+.05,top,M.wood);L.solid(x-w/2,z-d/2,x+w/2,z+d/2,0,h+.06)},
  // a long black rod with little crossbars, like an old aerial
  rod=(x,y,z,ax,len,tilt=0)=>{const m=mul(mul(T(x,y,z),RY(ax==='x'?0:1.571)),RZ(tilt));L.add(G.box,mul(m,S(len,.025,.025)),bk);for(let k=0;k<5;k++)L.add(G.box,mul(m,mul(T(-len/2+.35+k*(len-.7)/4,0,0),mul(RY(.5+(k%2)*.4),S(.03,.02,.5+.12*(k%3))))),bk)},
  pillar=(x,z,h,c=wt,w=.8)=>{L.box(x,h/2,z,w,h,w,c,M.plaster);L.solid(x-w/2,z-w/2,x+w/2,z+w/2,0,h)},
  hole=(x,z,ax,n,h=2.6,w=1.7)=>{const B=(o,u,y,t,hh,ww,c)=>ax==='x'?L.box(x+n*o,y,z+u,t,hh,ww,c):L.box(x+u,y,z+n*o,ww,hh,t,c);B(.012,0,h/2,.02,h,w,[.004,.004,.004]);for(const q of[-1,1])B(.03,q*(w/2+.05),h/2,.06,h+.1,.1,[.16,.16,.15]);B(.03,0,h+.05,.06,.1,w+.2,[.16,.16,.15])};
 // ----- the grey gallery: a new row of rooms along the north side -----
 L.carve(5,4,24,26,s.oak,0,4.4);L.carve(24,12,26,15,s.oak,0,2.6);L.carve(26,4,48,26,s.g_grey,0,3.7);L.carve(33,26,36,28,s.oak,0,2.6);L.carve(48,20,50,23,s.oak,0,2.5);L.carve(12,26,14,34,s.oak,0,2.5);
 // white room, as in the picture with the two of them
 L.light(11,9,W,.7,11,'panel');L.light(19,19,W,.55,11,'panel');half(18.2,8.4,7,'x');half(14.9,9.9,3.4,'z',1.2);rod(17.5,2.35,8.5,'x',4.6,.12);rod(14.9,1.75,11.2,'z',4,-.05);rod(17.4,1.35,10.4,'x',5.4,-.06);half(9.4,17.6,4.4,'x',1.2);rod(9.6,1.6,17.6,'x',3.8,.09);pillar(20.6,15.4,4.4);pillar(8,21.4,4.4,[.24,.24,.25]);
 hole(5,9.5,'x',1);hole(17,26,'z',-1,2.5,1.6);hole(24,20.6,'x',-1,2.7,1.8);prop.speaker(L,6.2,24.8,0,1.55);prop.speaker(L,22.9,5.2,3,.9);
 // grey room with the pink light
 const dl=(x,z,I)=>{L.add(G.cyl,mul(T(x,3.68,z),S(.36,.05,.36)),[1,1,1],M.glow);L.glow(x,3.55,z,[.8,.82,.9],1,-1);L.lights.push({x,z,col:[.82,.84,1],I,r:8})};for(const[x,z,i]of[[45.4,6,.85],[45.4,14,.7],[37,6,.32],[37,21.5,.6],[29,23,.4]])dl(x,z,i);
 pillar(41,9,3.7,[.17,.17,.165],1.1);pillar(41,18,3.7,[.17,.17,.165],1.1);pillar(31.4,16.6,3.7,wt);L.fill(41,4,42,6);
 L.lights.push({x:28.2,z:6.6,col:[1,.3,.26],I:1.3,r:9});L.box(26.06,1.4,8,.05,.05,7,bk,0,0,0,.24);L.add(G.box,mul(mul(T(26.05,.9,8.2),RX(.0)),S(.04,1.8,8)),[.62,.3,.27],M.plaster);
 {const x=30.2,z=9.4;L.add(G.cyl,mul(T(x,.74,z),S(1.7,.06,1.7)),[.62,.4,.2],M.wood);L.add(G.cyl,mul(T(x,.37,z),S(.12,.74,.12)),bk);L.add(G.cyl,mul(T(x,.03,z),S(.8,.05,.8)),bk);L.solid(x-.7,z-.7,x+.7,z+.7,0,.78);prop.chair(L,31.4,0,9.8,3,[.08,.07,.07])}
 prop.plant(L,38.8,0,8.6,1.8);prop.plant(L,46.9,0,24.6,1.6);prop.plant(L,27.2,0,24.8,1.7);half(37,13.4,6.4,'x',1.2);rod(37.6,1.75,13.4,'x',5.2,.07);half(33.8,21.6,4.6,'z',1.5);hole(36,4,'z',1,2.7,2);hole(48,11,'x',-1,2.7,1.8);
 // white blocks to the ceiling, the kind you walk round and find someone standing behind
 pillar(44.6,21.2,2.3,[.86,.86,.82],1.2);pillar(34.6,8.2,2.3,[.86,.86,.82],1.1);
 // ----- the same things in the older rooms -----
 half(12,40,5,'x');rod(12,2,40,'x',4.6,.1);half(17,47.6,5,'z',1.2);rod(17,1.7,47,'z',4,-.07);pillar(10.4,49.6,3.3);hole(8,45,'x',1);
 half(80.4,30.4,5,'x');rod(80.4,2,30.4,'x',4.4,.08);half(103.2,30.6,4,'z',1.2);rod(103.2,1.7,30.6,'z',3.6,.1);pillar(91,33.4,3.2);pillar(98.6,18.6,3.2,[.17,.17,.165]);hole(106,18,'x',-1);hole(80,10,'z',1);
 half(54.6,24.6,4.4,'z',1.2);rod(54.6,1.7,24.6,'z',4,.08);hole(50,34,'x',1,2.5,1.5);
 // ----- the room you arrive in, from the wiki picture: a long dance hall, mirrors on the left, amplifiers, bare shelves -----
 {const a=8,b=24,c=78,d=115,h=4.7,cx=(a+b)/2,wl=[.74,.75,.68];s.g_long=sty(wl,M.plaster,[.5,.31,.15],M.wood,[.42,.42,.36],M.ceil);L.carve(a,c,b,d,s.g_long,0,h);
  for(const[x,z,i]of[[12.4,103,.95],[19.6,103,.95],[12.4,90,.95],[19.6,90,.95],[16,81,.5]])L.light(x,z,[.97,1,.88],i,13,'panel');
  // mirrors: tall sheets on the west wall that show a dim, brown floor
  for(let k=0;k<9;k++){const z=106-k*2.62;L.box(a+.05,1.78,z,.05,2.7,2.54,[.4,.42,.4],M.metal);L.box(a+.085,.86,z,.02,.86,2.52,[.27,.18,.1],M.wood);L.box(a+.09,1.32+.03*Math.sin(k*2.1),z,.02,.12,2.52,[.52,.53,.48]);L.box(a+.1,1.78,z+1.3,.04,2.74,.05,[.68,.69,.64])}L.box(a+.12,1.05,95.5,.1,.07,23.6,[.3,.18,.09],M.wood);
  // the desk with amplifiers on it
  L.sbox(a+2.1,0,111.2,3.2,1.15,1.5,[.05,.05,.045]);L.box(a+2.1,1.19,111.2,3.4,.08,1.7,top,M.wood);L.box(a+3.75,.58,111.2,.12,1.16,1.5,wt,M.plaster);prop.speaker(L,a+2.9,111.2,0,.9,1.2);L.box(a+1.5,1.5,111.2,1.2,.55,.9,bk);L.box(a+1.5,1.86,111.1,1.3,.1,1,[.03,.03,.03],0,0,0,-.22);for(let k=0;k<5;k++)L.add(G.cyl,mul(mul(T(a+1.1+k*.2,1.4,110.74),RX(1.571)),S(.08,.05,.08)),[.4,.4,.36]);
  // a deep square pillar on the right with speakers beside it, and their cables
  L.fill(b-2,107,b,110);L.fill(b-2,91,b,94);prop.speaker(L,b-1.1,105.9,3,1.55);prop.speaker(L,b-2,104.8,3,1.1);prop.speaker(L,a+1.1,82.6,1,1.55);prop.speaker(L,a+2.2,81.4,1,.9);
  for(const[x0,z0,n,q]of[[b-3,104.6,13,1],[b-2.8,103,10,2.2],[a+2.6,83.4,8,.6]])for(let k=0;k<n;k++){const t=k*.62+q;L.box(x0-k*.34,.015,z0+Math.sin(t)*.5,.4,.025,.03,bk,0,Math.cos(t)*.7)}
  // bare metal shelving
  const rack=(x,z,w)=>{const m=[.36,.36,.33];for(const e of[0,w])for(const q of[0,1])L.box(x+q,1.35,z+e,.06,2.7,.06,m,M.metal);for(const y of[.35,1.45,2.6])L.box(x+.5,y,z+w/2,1.05,.05,w,m,M.metal);for(const q of[-1,1])L.box(x+1,1.5,z+w/2,.03,.04,Math.hypot(w,2.2),m,0,0,0,q*Math.atan2(2.2,w));L.solid(x,z,x+1,z+w,0,2.7)};rack(b-1.5,96,2.6);rack(b-1.5,99,1.4);rack(b-1.4,87.6,2.6);
  L.box(b-.05,.8,85,.06,.12,7,[.4,.25,.12],M.wood);for(let k=0;k<5;k++)L.box(a+2+k%3*.7,.2+(k>2?.36:0),79.4+k%2*.3,.6,.36,.5,[.42,.28,.14],0,k*.2);
  // the far end: a wide dark opening behind a white half wall, and the passage that leads to the rest of the studio
  L.carve(14,74,22,78,s.oak,0,2.6);half(19.6,78.3,4,'x',1.05);L.carve(14,70,52,74,s.oak,0,2.9);L.fill(24,70,39,74);L.carve(22,74,42,77,s.oak,0,2.7);L.carve(39,70,42,77,s.oak,0,2.7);L.carve(39,70,52,73,s.oak,0,2.7);for(const x of[29,46])L.light(x,x>40?71.5:75.5,W,.55,9,'panel');rod(30,1.9,76.6,'x',5,.06);
  L.fans=[[16,h,99,1.7],[16,h,85,1.7]];L.start=[16,111,0];L.subject('spawnroom',16,1.5,94,20)}
 L.subject('gallery',37,1.6,13,16);L.mobs[0].way.splice(6,0,[60,20],[46,21.8],[43,12],[30,20.6],[22,13.4],[11,13],[13,30],[14,44],[45,71.5],[30,75.5],[17,76],[16,92],[17,76],[30,75.5],[45,71.5]);L.menu=[17.5,1.7,112.6,14.6,1.5,96];return L}}
