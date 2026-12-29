// ---------- The three slides, inside the Backrooms (south of the low maze) ----------
// One room: you come in at the top, three faded slides go down into a deep yellow hall, and stairs at the side bring you back up.
const SLIDE={z0:142,z1:154,run:3.4,drop:4.4,lanes:[[164,167,[.62,.09,.06]],[171,174,[.74,.52,.07]],[178,181,[.08,.2,.5]]]};
// height of the slide at z: gentle at the top, steep in the middle, flat at the end
const slideY=z=>{const t=clamp((z-SLIDE.z0)/(SLIDE.z1-SLIDE.z0),0,1);return-SLIDE.drop*(t*t*(3-2*t)*.65+t*.35)};
{const old=buildLobby;buildLobby=function(){const L=old(),s=STY,Y=[1,.9,.55],P=s.hall.w,{z0,z1,drop,lanes}=SLIDE,C=3.6;
 s.s_room=sty(P,s.hall.wm,s.hall.f,M.carpet,s.hall.c,M.ceil);
 L.carve(171,130,174,134,s.hall,0,2.6);L.carve(160,134,190,z0,s.s_room,0,C);L.carve(160,z0,190,166,s.s_room,-drop,C);
 // stairs back up along the east wall
 for(let z=z0;z<z0+11;z++)L.carve(186,z,190,z+1,s.s_room,-.4*(z-z0+1),C);
 for(const[a,b,c]of lanes){const st=sty(c,M.plain,c,M.plain,s.hall.c,M.ceil);
  for(let z=z0;z<z1;z++){L.carve(a,z,b,z+1,st,Math.min(-.02,slideY(z+1)-.05),C)}
  const N=48,dim=c.map(v=>v*.82);for(let k=0;k<N;k++){const p=z0-.02+(z1-z0)*k/N,q=z0+(z1-z0)*(k+1)/N,y=slideY(p),w=slideY(q),l=Math.hypot(q-p,w-y),n=[0,(q-p)/l,(y-w)/l];
   // the slide is hollow: a flat middle and two raised sides
   quad(L.v,[a+.3,y+.03,p],[b-.3,y+.03,p],[b-.3,w+.03,q],[a+.3,w+.03,q],n,c,M.plain);
   for(const[e,f,g,h]of[[a,a+.3,.34,.03],[b-.3,b,.03,.34]])quad(L.v,[e,y+g,p],[f,y+h,p],[f,w+h,q],[e,w+g,q],[g>h?.6:-.6,.75,.2],dim,M.plain);
   for(const e of[a,b]){const m=e===a?-1:1;quad(L.v,[e,Math.max(-drop,y-.7),p],[e,y+.36,p],[e,w+.36,q],[e,Math.max(-drop,w-.7),q],[m,0,0],dim,M.plain);L.box(e,(y+w)/2+.36,(p+q)/2,.09,.07,l+.02,c.map(v=>v*1.12),0,0,0,Math.atan2(y-w,q-p))}}
  // sides you cannot fall over, and a hoop over the start
  for(let z=z0;z<z1;z++)for(const e of[a,b])L.solid(e-.05,z,e+.05,z+1,-drop,slideY(z)+1.1);
  for(const e of[a+.05,b-.05])L.box(e,1,z0-.2,.1,2,.1,c,M.metal);L.box((a+b)/2,2,z0-.2,b-a,.1,.1,c,M.metal);
  L.lights.push({x:(a+b)/2,z:z1+1.5,col:c.map(v=>v*.6+.4),I:.35,r:6})}
 // white rail along the edge, with gaps at the slides and the stairs
 for(const[a,b]of[[160,164],[167,171],[174,178],[181,186]]){prop.fence(L,a+.05,z0-.12,b-.05,z0-.12,[.7,.66,.5],0,1);}
 for(let z=z0;z<z0+11;z++)L.box(186.02,-.4*(z-z0+1)+.5,z+.5,.1,1,.1,[.36,.3,.15],M.wood);L.box(186.02,-1.35,z0+5.5,.12,.1,11.8,[.36,.3,.15],M.wood,0,0,Math.atan2(4.4,11));for(let z=z0;z<z0+11;z++)L.solid(185.95,z,186.08,z+1,-drop,-.4*(z-z0)+.9);
 for(const[x,z,I]of[[163.5,138,.7],[172.5,138,.95],[182.5,138,.75],[165.5,157,.75],[179.5,157,.6],[172.5,162,.85],[188,150,.5]])L.light(x,z,Y,I,12,'panel');
 // two trims round the walls, a chair facing the slides, a mark on the carpet
 for(const h of[-1.6,-1.2])for(const z of[165.96])L.box(175,h,z,30,.09,.06,[.36,.31,.15]);prop.chair(L,172.5,-drop,164.4,2);prop.plant(L,161,0,135);L.box(187.4,-drop+.3,163.8,.7,.6,.6,[.4,.27,.13],0,.3);L.box(188.3,-drop+.3,164.6,.6,.6,.6,[.4,.27,.13],0,-.2);
 L.slides=lanes.map(q=>({a:q[0],b:q[1]}));L.subject('threeslides',172.5,-1.4,150,22);L.items.push({id:'gift23',x:161.4,y:-drop,z:164.4});return L}}
// Riding. Step on the top and you go; you can steer a little, and jumping does nothing until the end.
let sliding=null,slideWind=0;
function slideTick(dt){const Z=SLIDE,on=L.slides&&L.slides.find(q=>pl.x>q.a+.1&&pl.x<q.b-.1&&pl.z>Z.z0&&pl.z<Z.z1+Z.run);
 if(sliding&&(!on||sliding.q!==on||pl.z>=Z.z1+Z.run-.1||sliding.v<.4)){sliding=null;pl.duck=false}
 if(!sliding){if(on&&pl.z<Z.z1-1&&pl.y-slideY(pl.z)<.5&&!rag){sliding={q:on,v:2.2+pl.sp*.5};pl.emote=null;burst(420,.7,.3,.5)}else return false}
 const z=pl.z,sl=pl.z<Z.z1?(slideY(z-.1)-slideY(z+.1))/.2:0,rx=Math.cos(pl.yaw),ix=clamp(inp.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),-1,1);
 sliding.v=clamp(sliding.v+(sl*15-(sl>.02?.6:9))*dt,0,10.5);pl.z=z+sliding.v*dt/Math.hypot(1,sl);pl.x=clamp(pl.x+ix*rx*1.4*dt,on.a+.55,on.b-.55);
 const y=pl.z<Z.z1?slideY(pl.z)+.03:-Z.drop;pl.y=y;pl.lift=0;pl.vy=0;pl.ground=true;pl.low=true;pl.h=lerp(pl.h,1.12,Math.min(1,dt*9));pl.sp=0;pl.face+=wrap(Math.PI-pl.face)*Math.min(1,dt*8);
 if((slideWind-=dt)<0&&sliding.v>2){slideWind=.13;burst(300+sliding.v*60,.5,.05*sliding.v/4,.2,'lowpass')}return true}
