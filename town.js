// ---------- The Town, at the south end of the street, and the way down to Liminal Home ----------
// An ordinary little town with nobody in it. The lamps are on, the shops are lit, the bus never leaves.
// a round, leafy tree
function leafy(L,x,z,y,h){const R=rng((x*31+z*17|0)+5);L.add(G.cyl,mul(T(x,y+h*.24,z),S(.3,h*.5,.3)),[.2,.14,.09],M.wood);for(let k=0;k<15;k++){const a=k*2.4,r=k?h*.2*Math.sqrt(k/12):0,g=.75+R()*.5;L.add(G.sphere,mul(T(x+Math.cos(a)*r,y+h*(.62+R()*.2),z+Math.sin(a)*r),S(h*.34,h*.3,h*.34)),[.07*g,.16*g,.05*g],M.grass)}L.solid(x-.2,z-.2,x+.2,z+.2,y,y+h)}
// like prop.grp, but every box is placed by its middle
const midGrp=(L,x,y,z,d)=>{const g=prop.grp(L,x,y,z,d),b=(px,py,pz,w,h,t,c,mt)=>g(px,py-h/2,pz,w,h,t,c,mt);b.s=g.s;return b};
function town(L){const s=STY,W=[1,.8,.5],R=rng(77),y=.14;
 s.t_lawn=sty([.34,.24,.19],M.siding,[.12,.2,.07],M.grass,[.012,.012,.014],M.plain);const B=(w,m)=>sty(w,m,[.13,.12,.115],M.concrete,[.012,.012,.014],M.plain,{opaque:1});
 const T1=B([.46,.2,.14],M.siding),T2=B([.6,.55,.44],M.plaster),T3=B([.36,.42,.44],M.siding),T4=B([.52,.47,.4],M.concrete),T5=B([.4,.3,.2],M.siding);
 // roads and pavements
 L.carve(11,87,21,97,s.road,0,16);L.carve(8,87,11,97,s.walk,y,16);L.carve(21,87,24,97,s.walk,y,16);
 L.carve(3,97,62,146,s.walk,y,24);L.carve(11,97,21,138,s.road,0,24);L.carve(21,128,57,138,s.road,0,24);L.carve(26,101,53,124,s.t_lawn,y,24);L.carve(38,101,41,124,s.walk,y,24);L.carve(26,111,53,114,s.walk,y,24);
 const line=(x,z,w,d)=>L.box(x,.012,z,w,.02,d,[.62,.44,.1]);for(let z=97;z<126;z+=2.4)line(16,z+.6,.14,1.2);for(let x=23;x<56;x+=2.4)line(x+.6,133,1.2,.14);
 for(const[x,z,ax]of[[16,126,1],[23,133,0]])for(let k=0;k<9;k++)ax?L.box(x-4.4+k*1.1,.012,z,.6,.02,2.4,[.6,.58,.52]):L.box(x,.012,z-4.4+k*1.1,2.4,.02,.6,[.6,.58,.52]);
 for(const[a,b,c,d]of[[11,97,.22,82],[21,112.5,.22,31],[11,117.5,.22,41]].slice(1))L.box(a,.08,b,c,.2,d,[.45,.42,.36],M.concrete);L.box(39,.08,128,36,.2,.22,[.45,.42,.36],M.concrete);L.box(34,.08,138,46,.2,.22,[.45,.42,.36],M.concrete);
 // buildings: [x0,z0,x1,z1,style,height,awning colour,lit]
 const shop=(a,b,c,d,st,h,aw,lit)=>{L.carve(a,b,c,d,st,h,24);const w=c-a,l=d-b,mx=(a+c)/2,mz=(b+d)/2,ax=w<l,n=ax?(a<30?1:-1):-1,f=ax?(a<30?c:a):b,len=ax?l:w,mid=ax?mz:mx,tr=st.w.map(v=>v*1.25);
  // o: metres in front of the wall, u: along it
  const P=(o,Y,u,t,hh,ww,col,m,tilt=0)=>ax?L.box(f+n*o,Y,mid+u,t,hh,ww,col,m,0,tilt?-n*tilt:0):L.box(mid+u,Y,f+n*o,ww,hh,t,col,m,0,0,tilt?n*tilt:0);
  P(.05,h-.2,0,.3,.5,len+.1,tr,M.concrete);P(-.2,h+.25,0,.35,.6,len,tr,M.concrete);P(.04,.36,0,.1,.5,len,[.2,.19,.18],M.concrete);
  const g=lit?[1,.72,.38]:[.03,.04,.05],gm=lit?M.glow:M.plain;for(const q of[-1,1]){P(.03,1.65,q*len*.29,.05,1.7,len*.3,g,gm);for(const e of[-.5,0,.5])P(.07,1.65,q*len*.29+e*len*.3,.08,1.8,.09,[.1,.09,.08]);for(const e of[.76,2.54])P(.07,e,q*len*.29,.1,.1,len*.3+.1,[.1,.09,.08]);
   if(lit)for(let k=0;k<5;k++)P(.06,1.05+R()*.2,q*len*.29+(k-2)*len*.055,.03,.4+R()*.5,.22+R()*.2,[.14+R()*.2,.08+R()*.1,.05]);
   for(let k=0;k<9;k++)P(.62,2.86,q*len*.29+(k-4)*len*.034,1.25,.06,len*.034,k%2?[.72,.69,.6]:aw,0,.38)}
  ax?prop.door(L,f+n*.05,y,mid,'x',[.16,.2,.18]):prop.door(L,mid,y,f+n*.05,'z',[.16,.2,.18]);P(.1,3.35,0,.12,.55,len*.62,aw.map(v=>v*.55));P(.17,3.35,0,.04,.12,len*.4,[.78,.72,.55]);
  for(let Y=4.75;Y<h-1;Y+=2.5)for(let u=-len/2+1.6;u<len/2-1;u+=2.3){const on=R()<.22;P(.04,Y,u,.06,1.35,.95,on?[.8,.58,.3]:[.03,.04,.05],on?M.glow:M.plain);P(.08,Y-.74,u,.18,.1,1.2,tr);P(.07,Y,u,.07,.07,.95,[.6,.57,.48]);P(.07,Y,u,.07,1.35,.06,[.6,.57,.48])}
  if(lit)L.lights.push({x:ax?f+n*1.4:mid,z:ax?mid:f+n*1.4,col:W,I:.95,r:9})};
 shop(3,100,8,110,T1,6.6,[.1,.24,.16],1);shop(3,112,8,121,T2,4.4,[.42,.09,.07],0);shop(3,123,8,134,T3,7,[.12,.2,.36],1);
 shop(57,99,62,111,T4,7.2,[.4,.3,.08],0);shop(57,113,62,123,T1,4.6,[.12,.2,.36],1);
 shop(12,141,22,146,T5,4.4,[.1,.24,.16],0);shop(24,141,37,146,T2,7.2,[.42,.09,.07],1);shop(39,141,50,146,T3,4.6,[.4,.3,.08],1);
 // the park: a fountain where the paths cross, benches, round trees
 {const x=39.5,z=112.5,c=[.42,.4,.35];for(let k=0;k<20;k++){const a=k/20*6.283;L.box(x+Math.cos(a)*2.5,y+.3,z+Math.sin(a)*2.5,.34,.6,.84,c,M.concrete,-a)}L.add(G.cyl,mul(T(x,y+.4,z),S(4.8,.04,4.8)),[.12,.26,.3],M.tile);L.add(G.cyl,mul(T(x,y+.7,z),S(.5,1.4,.5)),c,M.concrete);L.add(G.cyl,mul(T(x,y+1.45,z),S(2,.16,2)),c,M.concrete);L.add(G.cyl,mul(T(x,y+1.8,z),S(.26,.7,.26)),c,M.concrete);L.add(G.sphere,mul(T(x,y+2.25,z),S(.42,.42,.42)),c,M.concrete);L.solid(x-2.4,z-1.6,x+2.4,z+1.6,y,y+2.4);L.solid(x-1.6,z-2.4,x+1.6,z+2.4,y,y+2.4);L.lights.push({x,z:z-3.4,col:[.8,.9,.95],I:.7,r:9},{x,z:z+3.4,col:[.8,.9,.95],I:.7,r:9})}
 const tree=(x,z,h)=>leafy(L,x,z,y,h),
  bench=(x,z,d)=>{const b=midGrp(L,x,y,z,d),w=[.32,.19,.1];for(const q of[-.16,0,.16])b(0,.46,q,1.7,.05,.13,w,M.wood);for(const q of[.68,.86])b(0,q,-.27,1.7,.13,.05,w,M.wood);for(const q of[-.7,.7]){b(q,.23,0,.07,.46,.4,[.05,.05,.05]);b(q,.66,-.25,.07,.5,.05,[.05,.05,.05])}b.s(1.7,.9,.6)},
  bin=(x,z)=>{L.add(G.cyl,mul(T(x,y+.42,z),S(.5,.84,.5)),[.07,.13,.09],M.metal);L.solid(x-.25,z-.25,x+.25,z+.25,y,y+.9)};
 for(const[x,z,h]of[[29,104,5.4],[34.6,107,4.4],[31,118.4,5],[28.4,122,4.2],[45,104.4,5],[50.4,107,5.8],[46,118.6,4.6],[50.6,121.4,5.2],[5.4,137.6,4.4],[58.6,127,4.6]])tree(x,z,h);
 for(const[x,z,d]of[[36.8,108.4,1],[42.2,108.4,3],[36.8,116.6,1],[42.2,116.6,3],[30,110.3,0],[48,114.7,2]])bench(x,z,d);bin(37,102);bin(42,123);bin(9.4,122);
 for(const[a,b,c]of[[26.1,101.1,37.6],[41.4,101.1,52.9]].map(v=>[v[0],v[1],v[2]]))prop.rail(L,a,b,c,b,y-.35);
 for(const[x,z,a]of[[9.6,103,1],[22.6,112,-1],[9.6,125,1],[30,126.4,1],[46,126.4,1],[34,139.6,1],[54.6,139.8,-1],[55.4,118,-1],[55.4,104,-1]]){L.add(G.cyl,mul(T(x,y+2.1,z),S(.12,4.2,.12)),[.06,.07,.07],M.metal);L.add(G.cyl,mul(T(x,y+.15,z),S(.34,.3,.34)),[.06,.07,.07],M.metal);L.light(x,z,[1,.72,.4],1.15,13,'bulb',4.5);L.add(G.cone,mul(T(x,4.72,z),S(.6,.24,.6)),[.06,.07,.07],M.metal);L.solid(x-.12,z-.12,x+.12,z+.12,0,5)}
 for(const[x,z]of[[33,113],[46,112.6],[39.5,103]])L.lights.push({x,z,col:[1,.74,.45],I:.6,r:9});
 // cars, parked where people left them. along: 1 runs with z
 const wheels=(b,l,w,r)=>{for(const p of[-1,1])for(const q of[-1,1])b(p*w*.5,r,q*l*.31,.2,r*2,r*2,[.02,.02,.02])},
 car=(x,z,d,c)=>{const b=midGrp(L,x,0,z,d),g=[.03,.04,.05];b(0,.55,0,1.76,.5,4.2,c,M.metal);b(0,.98,-.15,1.5,.5,2.2,g);b(0,1.25,-.15,1.52,.07,1.9,c,M.metal);for(const p of[-.72,.72])for(const q of[-1.2,-.1,.9])b(p,.98,q,.09,.52,.09,c);wheels(b,4.2,1.7,.32);b(0,.36,2.1,1.7,.2,.12,[.3,.3,.3],M.metal);b(0,.36,-2.1,1.7,.2,.12,[.3,.3,.3],M.metal);for(const p of[-.62,.62]){b(p,.62,2.11,.34,.17,.04,[.7,.68,.6]);b(p,.62,-2.11,.34,.17,.04,[.35,.03,.03])}b.s(1.8,1.3,4.2)};
 car(12.2,106,0,[.34,.07,.06]);car(12.2,113,0,[.13,.2,.3]);car(19.8,119,2,[.5,.48,.42]);car(40,129.2,1,[.14,.26,.18]);car(29,136.8,3,[.42,.34,.14]);
 // the bus stop, and the bus
 {const x=48,z=136.4,b=midGrp(L,x,0,z,1),c=[.62,.5,.16],g=[.03,.04,.05];b(0,.62,0,2.4,.7,9.6,c,M.metal);b(0,2.7,0,2.4,.5,9.6,c,M.metal);b(0,1.7,0,2.2,1.5,9.3,[1,.8,.5],M.glow);for(let k=0;k<9;k++)for(const p of[-1,1])b(p*1.14,1.7,-4.6+k*1.15,.12,1.5,.12,c);for(const p of[-1,1])b(p*1.16,1.02,0,.1,.12,9.6,[.1,.09,.08]);for(let k=0;k<7;k++)for(const p of[-1,1])b(p*1.115,1.2,-3.6+k*1.1,.03,.5,.5,[.1,.06,.05]);wheels(b,9.6,2.3,.46);for(const p of[-.85,.85]){b(p,.7,4.82,.36,.26,.05,[1,.9,.65],M.glow);b(p,.7,-4.82,.3,.26,.05,[.5,.03,.02],M.glow)}b(0,2.7,4.83,1.6,.28,.04,[.9,.45,.08],M.glow);b.s(2.4,2.9,9.6);L.lights.push({x:48,z:134,col:W,I:.9,r:8},{x:48,z:139,col:W,I:.8,r:7});L.subject('bus',48,1.7,136.4,20)}
 {const c=[.1,.12,.12];for(const x of[42.2,44.8])L.box(x,1.4,140.2,.08,2.5,.08,c,M.metal);L.box(43.5,2.65,139.8,3,.08,1.4,c,M.metal);L.box(43.5,1.5,140.3,2.6,1.6,.03,[.12,.2,.22]);L.solid(42.1,140.1,44.9,140.4,y,2.6);bench(43.5,139.9,2)}
 // town clock, letter box, fire hydrant, traffic lights stuck on amber
 {const x=24.4,z=126.2,c=[.05,.08,.07];L.add(G.cyl,mul(T(x,y+1.7,z),S(.2,3.4,.2)),c,M.metal);L.add(G.cyl,mul(T(x,y+.2,z),S(.6,.4,.6)),c,M.metal);L.box(x,3.95,z,.95,.95,.4,c,M.metal);for(const q of[-1,1]){L.add(G.cyl,mul(mul(T(x,3.95,z+q*.21),RX(1.571)),S(.78,.03,.78)),[1,.93,.74],M.glow);L.box(x+.0,4.07,z+q*.24,.05,.3,.02,[.02,.02,.02]);L.box(x+.1*q,3.95,z+q*.24,.24,.05,.02,[.02,.02,.02])}L.glow(x,3.95,z+.5,W,1.1,-1);L.solid(x-.3,z-.3,x+.3,z+.3,y,4);L.subject('clock',x,3.9,z,18)}
 L.box(22.8,y+.65,122,.5,1.1,.45,[.1,.16,.36],M.metal);L.solid(22.5,121.7,23.1,122.3,y,y+1.2);L.add(G.cyl,mul(T(10.3,y+.35,116),S(.28,.7,.28)),[.5,.07,.05]);L.add(G.sphere,mul(T(10.3,y+.72,116),S(.3,.26,.3)),[.5,.07,.05]);L.solid(10.1,115.8,10.5,116.2,y,y+.8);
 for(const[x,z]of[[10.4,127],[21.8,139.2]]){L.add(G.cyl,mul(T(x,y+1.5,z),S(.12,3,.12)),[.05,.05,.05],M.metal);L.box(x,3.5,z,.36,1,.36,[.05,.05,.05]);for(const[k,c]of[[.3,[.12,.02,.02]],[0,[1,.55,.08]],[-.3,[.02,.1,.04]]])for(const q of[-1,1]){L.box(x,3.5+k,z+q*.19,.2,.2,.03,c,k?0:M.glow);L.box(x+q*.19,3.5+k,z,.03,.2,.2,c,k?0:M.glow)}L.lights.push({x,z,col:[1,.5,.1],I:.35,r:5});L.solid(x-.1,z-.1,x+.1,z+.1,0,4)}
 L.subject('park',39.5,1.6,112.5,20)}

// The real way to Liminal Home, from the recording: out of the red rooms, down the wide stairs past the lit tree,
// right, through the pillars, and up to a blue house standing indoors. Its front door is an ordinary door: open it and walk in.
// graft() copies one built place into another, turned q quarter turns and moved, so both are one map.
function graft(L,S,q,X,Z,dy){const rot=(x,z)=>q===1?[-z,x]:q===2?[-x,-z]:q===3?[z,-x]:[x,z],at=(x,z)=>{const[a,b]=rot(x,z);return[X+a,Z+b]},turn=a=>a-q*Math.PI/2;
 for(let i=0;i<S.s.length;i++)if(S.s[i]){const[x,z]=at(i%S.W+.5,(i/S.W|0)+.5),j=L.i(x,z);L.s[j]=S.s[i];L.f[j]=S.f[i]+dy;L.c[j]=S.c[i]+dy}
 for(const[from,to]of[[S.v,L.v],[S.wv,L.wv]])for(let i=0;i<from.length;i+=12){const[x,z]=at(from[i],from[i+2]),[nx,nz]=rot(from[i+3],from[i+5]);to.push(x,from[i+1]+dy,z,nx,from[i+4],nz,from[i+6],from[i+7],from[i+8],from[i+9],from[i+10],from[i+11])}
 const move=o=>{const[x,z]=at(o.x,o.z),n={...o,x,z};if(o.y!==undefined)n.y=o.y+dy;return n};
 for(const k of['lights','items','spots','subjects'])for(const o of S[k])L[k].push(move(o));
 for(const b of S.boxes){const[a,c]=at(b.x0,b.z0),[d,e]=at(b.x1,b.z1);L.boxes.push({x0:Math.min(a,d),x1:Math.max(a,d),z0:Math.min(c,e),z1:Math.max(c,e),y0:b.y0+dy,y1:b.y1+dy})}
 for(let i=0;i<S.glows.length;i+=8){const g=S.glows.slice(i,i+8),[x,z]=at(g[0],g[2]);g[0]=x;g[1]+=dy;g[2]=z;L.glows.push(...g)}
 for(const d of S.doors)L.doors.push({...move(d),ax:q%2?(d.ax==='x'?'z':'x'):d.ax});
 for(const t of S.tvs){const[dx,dz]=rot(t.dx,t.dz);L.tvs.push({...move(t),dx,dz})}
 for(const m of S.mobs)(L.homeMobs=L.homeMobs||[]).push({...move(m),yaw:turn(m.yaw||0),way:m.way&&m.way.map(p=>at(...p))})}
function wayHome(L){const s=STY,y=-3.2,A=[1,.7,.4],R=rng(19),wd=[.3,.18,.09];
 s.t_dusk=sty([.5,.38,.24],M.plaster,[.42,.3,.18],M.carpet,[.3,.23,.15],M.ceil);s.t_brown=sty([.34,.23,.14],M.plaster,[.26,.18,.11],M.carpet,[.24,.17,.11],M.ceil);s.t_low=sty([.62,.55,.36],M.plaster,[.5,.42,.27],M.carpet,[.3,.27,.19],M.ceil);
 s.t_indoor=sty([.03,.05,.06],M.plain,[.44,.38,.26],M.carpet,[.012,.018,.022],M.plain);s.t_porch=sty([.03,.05,.06],M.plain,[.3,.29,.26],M.wood,[.012,.018,.022],M.plain);s.t_entry=sty([.6,.52,.4],M.plaster,[.4,.27,.16],M.wood,[.5,.45,.36],M.plain);
 // out through the west wall of the candy cane hall
 L.carve(58,174,62,177,s.t_brown,0,2.7);for(const q of[173.95,177.05])L.box(61.98,1.35,q,.2,2.7,.16,wd,M.wood);L.box(61.98,2.72,175.5,.2,.16,3.3,wd,M.wood);
 L.carve(34,166,58,186,s.t_dusk,y,4.6);L.carve(51,166,58,186,s.t_dusk,0,4.6);for(let k=0;k<8;k++)L.carve(50-k,166,51-k,186,s.t_dusk,-.4*(k+1)+(k===7?0:0),4.6);
 // three flights side by side
 for(const z of[172.5,179.5]){const an=Math.atan2(3.2,8);L.box(46.9,-.65,z,9,.09,.12,wd,M.wood,0,an);for(let k=0;k<9;k++){const yy=k<1?0:-.4*k;L.box(51.1-k*1,yy+.45,z,.07,.95,.07,wd,M.wood)}for(let k=0;k<8;k++)L.solid(43+k,z-.08,44+k,z+.08,y,.2-.4*(7-k)+.6)}
 // the lit corner at the bottom
 prop.rug(L,38.2,y,170.4,4.4,3.6,[.3,.05,.05]);prop.sofa(L,38.2,y,167.4,0,[.16,.07,.045],2.4);prop.sofa(L,35.4,y,170.4,1,[.16,.07,.045],1.3);prop.lamp(L,35.2,167.4,y);prop.tree(L,41.3,167.8,y,3.1,1);prop.sofa(L,36,y,184.6,2,[.12,.06,.04],2.2);
 L.lights.push({x:38.5,z:169.6,col:A,I:1.15,r:12},{x:47,z:176,col:A,I:.42,r:12},{x:55,z:175.5,col:[1,.4,.2],I:.4,r:7},{x:39,z:181,col:A,I:.45,r:9});L.light(54,170,[1,.86,.6],.5,9,'panel');
 // two low openings into a dark passage, then right
 for(const z of[174,180])L.carve(32,z,34,z+3,s.t_brown,y,-.95);L.carve(27,167,32,186,s.t_brown,y,-.5);L.light(29.5,183,A,.32,7,'panel');L.lights.push({x:29.5,z:175.5,col:A,I:.32,r:7});prop.chair(L,28,y,184.6,1);
 L.carve(25,169,27,173,s.t_brown,y,-.7);
 // the pillars
 L.carve(7,165,25,186,s.t_low,y,.1);for(const x of[11,19])for(const z of[170,176,182])L.fill(x,z,x+1,z+1);for(const[x,z,i]of[[15.5,168.5,.95],[9.2,178,.5],[22.8,179.5,.6],[15.5,184,.45]])L.light(x,z,[1,.9,.58],i,10,'panel');prop.sofa(L,8.4,y,183.6,1,[.16,.2,.15],1.8);prop.chair(L,22.6,y,184.4,2);
 for(const[a,b]of[[165.1,185.9]])L.box(7.04,y+1,(a+b)/2,.05,.14,b-a,[.4,.31,.16],M.wood);
 // south out of the pillars and along to the dark room
 L.carve(21,186,25,187,s.t_low,y,.1);L.carve(21,187,50,189,s.t_low,y,.1);L.lights.push({x:35,z:188,col:[1,.9,.58],I:.35,r:9});
 // the dark room with the house in it, built facing the other way and turned round to fit
 const H=newLevel(160,190);
 // the dark room with the house in it
 H.carve(12,163,21,165,s.t_low,y,-.3);H.carve(4,149,31,163,s.t_indoor,y,4);const bl=[.16,.27,.38],tr=[.72,.72,.66],F=149.07,cx=17.5;
 H.box(10.9,y+2.1,F,12.2,4.2,.14,bl,M.siding);H.box(24.1,y+2.1,F,12.2,4.2,.14,bl,M.siding);H.box(cx,y+3.25,F,1,1.9,.14,bl,M.siding);for(const x of[4.9,30.1])H.box(x,y+2.1,F+.06,.22,4.2,.2,tr);H.box(cx,y+4.25,F+.6,26.4,.14,1.9,[.05,.055,.07],M.siding,0,0,.42);for(let k=0;k<2;k++)H.box(cx,y+3.86,F+1.42,26.4,.16,.08,tr);
 for(const q of[-.57,.57])H.box(cx+q,y+1.15,F+.08,.14,2.4,.16,tr);H.box(cx,y+2.38,F+.08,1.3,.16,.16,tr);
 for(const x of[8,12.6,22.4,27]){prop.win(H,x,y+1.75,F+.08,'z',1.5,1.5);if(x===22.4||x===8)H.box(x,y+1.75,F+.12,1.36,1.36,.02,[.62,.42,.2],M.glow)}
 // porch, its lamp, white garden chairs
 H.carve(14,149,21,152,s.t_porch,y+.16,4);H.box(cx,y+.09,152.03,7,.2,.1,tr);for(const x of[14.2,20.8]){H.box(x,y+1.9,151.8,.16,3.7,.16,tr);H.solid(x-.1,151.7,x+.1,151.9,y,y+3.7)}for(const[a,b]of[[14.2,16.2],[18.8,20.8]])prop.fence(H,a,151.8,b,151.8,tr,y+.16,.8);
 H.add(G.sphere,mul(T(18.7,y+2.15,149.32),S(.18,.24,.18)),[1,.9,.7],M.glow);H.glow(18.7,y+2.15,149.5,[1,.85,.6],1.5,-1);H.lights.push({x:18.4,z:150.6,col:[1,.88,.66],I:1,r:9},{x:cx,z:156,col:[.7,.85,1],I:.36,r:11},{x:24,z:151.4,col:[1,.85,.6],I:.4,r:7});
 const ch=(x,z,d)=>{const b=midGrp(H,x,y,z,d),c=[.8,.8,.76];b(0,.42,0,.5,.05,.5,c);b(0,.75,-.24,.5,.6,.05,c);for(const p of[-.22,.22]){b(p,.6,.02,.05,.05,.46,c);for(const q of[-.2,.2])b(p,.21,q,.05,.42,.05,c)}b.s(.5,.9,.5)};ch(23.4,152.4,0);ch(25.2,152.7,3);ch(22.4,153.8,1);
 for(let k=0;k<26;k++){const x=5.4+k*.98;if(x>13.4&&x<21.6)continue;H.add(G.sphere,mul(T(x,y+.25,149.6+R()*.3),S(.8,.6+R()*.3,.7)),[.05,.1+R()*.05,.045],M.carpet)}
 // the door, and a step inside
 H.carve(17,147,18,149,s.t_entry,y+.16,y+2.5);openDoor(H,cx,148.6,'z',[.46,.09,.07],y+.16);H.lights.push({x:cx,z:147.8,col:[1,.8,.5],I:.8,r:3});
 graft(L,H,2,67,353,0);
L.subjects.push({id:'homedoor',x:67-cx,y:y+1.8,z:353-149.3,r:18});
 // behind the front door is Liminal Home itself: no teleport, you walk in
 graft(L,buildHome(true),1,90,198,y+.16)}
