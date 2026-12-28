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
 L.subject('gallery',37,1.6,13,16);L.mobs[0].way.splice(6,0,[60,20],[46,21.8],[43,12],[30,20.6],[22,13.4],[11,13],[13,30],[14,44]);L.menu=[7.6,1.7,14.5,19,1.6,7.4];return L}}
