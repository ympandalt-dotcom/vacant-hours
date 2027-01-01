// ---------- Spoiler Interests: places from the films, hidden very far out ----------
// The yellow town, laid out after the recording: one street of small houses inside a huge bright yellow room, with a stop sign where the road ends.
// The way in: past the square holes at the far east end of the Backrooms, through a gap you have to crawl into, along a hallway that
// keeps turning and has less and less light, and through a green door.
const TOWN={x0:236,z0:10,x1:268,z1:84,top:12.5},siCell=j=>!!L&&L.key==='lobby'&&j%L.W>=TOWN.x0&&(j/L.W|0)<85,inSI=()=>!!L&&siCell(L.i(pl.x,pl.z)),inSIway=()=>!!L&&L.key==='lobby'&&pl.x>=228&&pl.z>=85&&pl.z<134;
function yellowTown(L){const s=STY,{x0:X0,z0:Z0,x1:X1,z1:Z1,top}=TOWN,y=.16,R=rng(1987),YW=[.63,.62,.03],CC=[.55,.53,.3],wh=[.8,.79,.6],trim=[.72,.72,.56],pane=[.055,.045,.035],teal=[.2,.34,.29],conc=[.5,.48,.34],roofC=[.13,.125,.105];
 const Z=(f,fm)=>sty(YW,M.plaster,f,fm,CC,M.ceil);s.si_road=Z([.17,.165,.125],M.asphalt);s.si_walk=Z(conc,M.concrete);s.si_grass=Z([.3,.44,.16],M.grass);
 s.si_house=Z([.1,.1,.08],M.plain); // light passes over the houses, so the wall behind them stays bright
 L.carve(X0,Z0,X1,Z1,s.si_grass,y,top);L.carve(246,Z0,258,Z1,s.si_walk,y,top);L.carve(X0,80,X1,Z1,s.si_walk,y,top);L.carve(248,Z0,256,Z1,s.si_road,0,top);
 // paint on the road, kerbs, the iron cover
 const yel=[.72,.56,.06],line=[.7,.69,.55],cz=(Z0+Z1)/2,len=Z1-Z0;
 for(const q of[-.16,.16])L.box(252+q,.012,cz,.15,.016,len,yel);for(const q of[-3.6,3.6])L.box(252+q,.012,cz,.14,.016,len,line);
 for(const q of[-4.12,4.12]){L.box(252+q,.085,cz,.26,.19,len,[.56,.54,.4],M.concrete);L.box(252+q*.955,.012,cz,.12,.014,len,[.09,.09,.07])}
 L.add(G.cyl,mul(T(253.9,.01,33),S(1.15,.03,1.15)),[.16,.12,.05],M.metal);for(let k=-4;k<=4;k++)L.box(253.9+k*.11,.03,33,.035,.012,Math.sqrt(.27-(k*.11)**2)*1.9,[.28,.21,.08],M.metal);
 // the stop sign stands where the yellow lines run into the wall
 {const p=T(252,2.75,Z0+1.1),red=[.55,.025,.03];L.add(G.cyl,mul(T(252,1.3,Z0+1.06),S(.07,2.6,.07)),trim,M.metal);for(let k=0;k<4;k++){L.add(G.box,mul(p,mul(RZ(k*.7854),S(.98,.406,.03))),[.72,.7,.6]);L.add(G.box,mul(p,mul(T(0,0,.012),mul(RZ(k*.7854),S(.9,.373,.03)))),red)}sign3(L,mul(p,T(0,0,.036)),'STOP',.25,[.78,.76,.68]);L.solid(251.95,Z0+1,252.05,Z0+1.12,0,2.6)}
 // ----- houses: n=1 on the left of the street, n=-1 on the right. They grow out of the wall, z is their middle -----
 const house=(n,z,w,d,col,o={})=>{const h=o.h||3.1,x0=n>0?X0:X1-d,x1=n>0?X0+d:X1,F=n>0?x1:x0,za=z-w/2,zb=z+w/2,st={w:col,wm:M.siding};L.carve(x0,za,x1,zb,s.si_house,h,top);L.box(F,(h+y)/2,z,.05,h-y,w+.04,col,M.siding);for(const q of[za,zb])L.box((x0+x1)/2,(h+y)/2,q,d,h-y,.05,col,M.siding);
  // o: out of the front, u: along it (up the street is +)
  const P=(o,Y,u,t,hh,ww,c,m,rz=0,rx=0)=>L.box(F+n*o,Y,z-u,t,hh,ww,c,m,0,rz,rx),win=(u,Y,ww,hh,k=1)=>{P(.03,Y,u,.07,hh+.24,ww+.24,trim);P(.06,Y,u,.05,hh,ww,pane);for(let j=1;j<k;j++)P(.08,Y,u-ww/2+ww*j/k,.05,hh,.07,trim);for(let q=.1;q<hh;q+=.11)P(.088,Y-hh/2+q,u,.008,.014,ww,[.1,.085,.065]);P(.1,Y-hh/2-.13,u,.16,.07,ww+.3,trim)};
  const tri=(a,b,c,N)=>quad(L.v,a,b,c,c,N,st.w,st.wm);
  if(o.gable){ // one big gable towards the street
   const rg=o.rg||2.6,an=Math.atan2(rg,w/2),sl=Math.hypot(w/2,rg)+.45;for(const q of[-1,1]){L.box(F-n*(d/2-.25),h+rg/2+.1,z+q*w/4,d+.5,.16,sl,roofC,M.siding,0,0,q*an);P(.3,h+rg/2+.1,-q*w/4,.1,.26,sl,trim,0,0,q*an)}tri([F,h-.02,za],[F,h-.02,zb],[F,h+rg,z],[n,0,0]);win(0,h+rg*.3,.8,.95,2)}
  else{ // the roof rises towards the wall, with an open end on both sides
   const rg=o.rg||2.5,an=Math.atan2(rg,d),sl=Math.hypot(d,rg)+.5;L.box(F-n*(d/2-.2),h+rg/2+.02,z,sl,.18,w+.6,roofC,M.siding,0,-n*an);P(.36,h-.1,0,.1,.24,w+.6,trim);const bx=n>0?X0:X1;for(const[q,N]of[[za,-1],[zb,1]]){tri([F,h-.02,q],[bx,h-.02,q],[bx,h+rg,q],[0,0,N]);L.box(F-n*(d/2-.2),h+rg/2-.06,q+N*.3,sl,.24,.07,trim,0,0,-n*an)}
   for(const u of o.dorm||[]){const g=1.5,r=.75,a=Math.atan2(r,g/2),X=F-n*.9,Y=h+1.05;L.box(X-n*.9,Y,z-u,1.8,1.3,g,col,M.siding);for(const q of[-1,1])L.box(X-n*.8,Y+.65+r/2+.05,z-u+q*g/4,2.2,.1,Math.hypot(g/2,r)+.2,roofC,M.siding,0,0,q*a);tri([X,Y+.64,z-u-g/2],[X,Y+.64,z-u+g/2],[X,Y+.64+r,z-u],[n,0,0]);L.box(X+n*.03,Y+.05,z-u,.07,1,.95,trim);L.box(X+n*.06,Y+.05,z-u,.05,.8,.75,pane);L.box(X+n*.08,Y+.05,z-u,.04,.8,.06,trim)}
   if(o.peak){const u=o.peak,g=3.2,r=2.1,a=Math.atan2(r,g/2);L.box(F-n*1.2,h+.02,z-u,2.5,.1,g,col,M.siding);for(const q of[-1,1]){L.box(F-n*1.2,h+r/2+.06,z-u+q*g/4,3.2,.14,Math.hypot(g/2,r)+.3,roofC,M.siding,0,0,q*a);P(.42,h+r/2+.06,u-q*g/4,.08,.22,Math.hypot(g/2,r)+.3,trim,0,0,q*a)}tri([F+n*.04,h-.02,z-u-g/2],[F+n*.04,h-.02,z-u+g/2],[F+n*.04,h+r,z-u],[n,0,0]);win(u,h+.75,.6,.7,2)}}
  for(const[u,ww,k]of o.win)win(u,y+1.65,ww,1.25,k);
  // door, step, and the path to the pavement
  const u=o.door;P(.03,y+1.1,u,.08,2.3,1.2,trim);P(.07,y+1.05,u,.06,2.1,.94,teal);P(.11,y+1.5,u,.03,.5,.62,teal.map(v=>v*.7));P(.13,y+1,u-.36,.06,.07,.07,[.5,.4,.12],M.metal);P(.55,y+.1,u,1.1,.2,1.7,conc,M.concrete);
  const e=n>0?246:258;L.box((F+e)/2,y+.008,z-u,Math.abs(F-e),.016,1.1,conc,M.concrete);for(const q of[za+.06,zb-.06])L.box(F+n*.03,(h+y)/2,q,.08,h-y,.16,trim);return z-u};
 const green=[.36,.45,.2],red=[.38,.04,.05],pale=[.45,.49,.3],slate=[.075,.09,.085],grey=[.3,.35,.25];
 const A=[ // the left side, from the door to the stop sign: [z range of the yard, door]
  [66,79,house(1,72.5,11,4,green,{door:-.6,win:[[-3.4,2.6,2],[2.2,1.2,1]],peak:3.2})],
  [52,63,house(1,57.5,9,4,red,{door:1.5,win:[[-1.6,2.4,3],[3.4,1,2]],peak:-2})],
  [36,49,house(1,42.5,11,5,green.map(v=>v*1.08),{door:.6,win:[[-3.2,1.5,2],[3.3,1.5,2]],rg:2.9})],
  [22,33,house(1,27.5,7,4,pale,{gable:1,h:3.3,door:-2,win:[[1.2,2.2,2]]})]],
 B=[[66,79,house(-1,72.5,11,4,pale,{door:1.2,win:[[-2.8,3,2],[3.6,1.6,2]]})],
  [51,63,house(-1,57,10,5,slate,{door:.4,win:[[-3,1.9,2],[3,1.9,2]],rg:2.8})],
  [36,48,house(-1,42,10,4,grey,{door:0,win:[[-3,2.2,2],[3,2.2,2]],dorm:[-2.9,0,2.9]})],
  [22,33,house(-1,27.5,7,5,slate,{door:-1.6,win:[[1.6,1.6,2]],rg:3})]];
 // a tall dark bush made of leaves
 const bush=(x,z,h)=>{for(let k=0;k<5;k++)L.add(G.sphere,mul(T(x+(R()-.5)*.25,y+h*(.16+k*.18),z+(R()-.5)*.25),S(h*.36*(1-k*.08),h*.3,h*.36*(1-k*.08))),[.018,.035,.016],M.grass);
  for(let k=0;k<430;k++){const a=R()*6.283,t=R(),r=h*(.2+.055*Math.sin(t*11+a*2)+.03*Math.sin(t*23+a*5))*(1-t*t*.5)*(.8+R()*.45),g=.45+R()*1;L.add(G.box,mul(mul(T(x+Math.cos(a)*r,y+.08+t*h,z+Math.sin(a)*r),mul(RY(R()*6.3),RZ(R()*2.4-1.2))),mul(RX(R()*2-1),S(.15,.012,.1))),[.028*g,.07*g,.026*g])}L.add(G.cyl,mul(T(x,y+.2,z),S(.14,.5,.14)),[.1,.07,.04],M.wood);L.solid(x-.3,z-.3,x+.3,z+.3,y,y+h)};
 const mailbox=(x,z,n)=>{L.box(x,y+.5,z,.1,1,.1,[.12,.09,.05],M.wood);L.box(x,y+1.08,z,.5,.2,.24,wh);L.add(G.cyl,mul(mul(T(x,y+1.18,z),RZ(1.5708)),S(.24,.5,.24)),wh);L.box(x,y+1.2,z+.14,.16,.05,.02,[.5,.06,.05]);L.solid(x-.1,z-.1,x+.1,z+.1,y,y+1.3)};
 const yard=(n,[a,b,d],k)=>{const e=n>0?245.7:258.3,w=n>0?X0+.3:X1-.3,f=(x0,z0,x1,z1)=>{if(Math.hypot(x1-x0,z1-z0)>.5)prop.fence(L,x0,z0,x1,z1,wh,y,1.1)};
  f(e,a,e,d-.9);f(e,d+.9,e,b);f(n>0?w:e,a,n>0?e:w,a);f(n>0?w:e,b,n>0?e:w,b);L.box((246+X0)/2+(n>0?0:22),y-.02,b+.06,10,.12,.08,[.16,.26,.09],M.grass);
  mailbox(e-n*.9,d+1.2,n);bush(e-n*2.4,k%2?a+2.2:b-2.6,2.9+R()*.5);
  // a drive between two yards
  if(k<3)L.box(n>0?241:263,y+.006,a-1.5,10,.014,2.9,conc,M.concrete)};
 A.forEach((q,k)=>yard(1,q,k));B.forEach((q,k)=>yard(-1,q,k+1));
 for(const n of[1,-1]){const e=n>0?245.7:258.3,w=n>0?X0+.3:X1-.3;prop.fence(L,Math.min(e,w),18,Math.max(e,w),18,wh,y,1.1);prop.fence(L,e,Z0+.4,e,18,wh,y,1.1)}
 // ----- ceiling: bright square lamps, two fans -----
 for(let x=238.5;x<X1;x+=5.4)for(let z=Z0+3.5;z<Z1;z+=5.6){L.lights.push({x,z,col:[1,.98,.8],I:1.05,r:12});L.box(x,top-.05,z,1.9,.08,1.3,[1.5,1.5,1.3],M.glow)}
 (L.fans=L.fans||[]).push([252,top,60,2.1],[252,top,30,2.1]);
 // ----- the way here -----
 const W=[1,.86,.5];s.si_way=sty([.5,.44,.17],M.plaster,[.36,.3,.16],M.carpet,[.3,.27,.17],M.ceil);s.si_dark=sty([.06,.055,.035],M.plaster,[.09,.08,.06],M.carpet,[.03,.03,.025],M.plain);
 const C=(a,b,c,d,h,t=s.si_way)=>L.carve(a,b,c,d,t,0,h);
 C(227,127,229,128,1.3);C(229,126,267,129,2.7);C(264,117,267,129,2.7);C(232,117,267,120,2.6);C(232,108,235,120,2.6);C(232,108,267,111,2.5);C(264,99,267,111,2.5);C(241,99,267,102,2.4);C(241,91,244,102,2.4);C(238,86,247,91,2.6,s.si_dark);
 // rooms and dead ends on the side
 C(244,121,252,126,2.7);C(238,129,241,132,2.7);C(250,103,258,108,2.5);C(246,111,249,114,2.5);C(256,93,262,99,2.4);
 for(const[x,z,I]of[[233,127.5,.8],[247,123.5,.7],[262,127.5,.75],[252,118.5,.55],[236,118.5,.5],[254,105.5,.45],[265.5,104,.3]])L.light(x,z,W,I,9,'panel');
 // pieces of the town turn up here first
 prop.fence(L,245,121.5,251,121.5,[.62,.6,.44],0,1.1);L.box(248,.03,123,7.6,.05,2.6,[.16,.24,.09],M.grass);L.box(239.5,.5,130.6,.1,1,.1,[.12,.09,.05],M.wood);L.box(239.5,1.08,130.6,.24,.3,.5,[.6,.59,.45]);L.solid(239.3,130.3,239.7,130.9,0,1.3);
 L.box(252,.015,109.5,20,.016,.13,yel);L.box(252,.015,109.2,20,.016,.13,yel);
 {const m=mul(T(260.4,.62,94.3),mul(RY(.5),RX(-.35)));for(let k=0;k<4;k++)L.add(G.box,mul(m,mul(RZ(k*.7854),S(.9,.373,.03))),[.4,.02,.025]);sign3(L,mul(m,T(0,0,.03)),'STOP',.22,[.6,.56,.46])}prop.chair(L,254,0,104,2);
 // the green door
 L.carve(239,84,240,86,s.si_dark,y,2.5);openDoor(L,239.5,84.5,'z',[.08,.15,.1],y);L.box(239.5,2.42,Z1-.03,1.3,.14,.08,[.5,.5,.3]);for(const q of[-.57,.57])L.box(239.5+q,1.3,Z1-.03,.12,2.3,.08,[.5,.5,.3]);
 L.subject('si1',252,2.7,Z0+1.1,26)}
{const old=buildLobby;buildLobby=function(){const L=old();yellowTown(L);const f0=L.fogAt;L.fogAt=(x,z)=>{if(x<228||z>=134)return f0(x,z);if(x>=TOWN.x0&&z<84.4){L.amb=[.17,.165,.1];L.dens=.0045;return[.3,.28,.03]}L.amb=z<92?[.006,.006,.004]:[.018,.016,.008];L.dens=.05;return[.01,.009,.004]};return L}}
// found by walking in, no photo needed
let siT=0;function siTick(dt){if((siT-=dt)>0)return;siT=.5;if(mode==='play'&&inSI()&&!sv.got.si1){award('si1');save();chime()}}
