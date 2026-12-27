// ---------- The Nutcracker's halls, from the owner's recording ----------
// Brown rooms past the far end of Festive Rooms: arches, lamps on the floor, coloured bulbs trailing over the carpet. The Caroler never comes in here.
const NZ=290; // everything from this row on belongs to the Nutcracker
function nutHalls(L){const s=STY,W=[1,.72,.42],O=[1,.5,.24],R=rng(207),wall=[.6,.37,.21],trim=[.5,.33,.2],wood=[.24,.12,.05],col4=[[1,.12,.08],[.1,.9,.25],[1,.68,.12],[.2,.45,1]];
 s.nbrown=sty(wall,M.plaster,[.34,.2,.11],M.carpet,[.4,.26,.16],M.plaster);s.npink=sty([.66,.45,.36],M.plaster,[.36,.23,.15],M.carpet,[.5,.36,.28],M.plaster);s.nred=sty([.5,.2,.13],M.plaster,[.26,.13,.08],M.carpet,[.34,.17,.11],M.plaster);
 const C=(a,b,c,d,st,h)=>L.carve(a,b,c,d,st,0,h),li=(x,z,col,I,r)=>L.lights.push({x,z,col,I,r}),
  // bulbs on a black wire, lying where they were dropped
  trail=(pts,warm)=>{for(let k=0;k+1<pts.length;k++){const[a,b]=pts[k],[c,d]=pts[k+1],l=Math.hypot(c-a,d-b),n=Math.ceil(l/.34),nx=-(d-b)/l,nz=(c-a)/l,ph=R()*6;let px=null,pz=0;for(let i=0;i<=n;i++){const t=i/n,o=Math.sin(t*l*1.15+ph)*.42*Math.sin(t*3.14)+Math.sin(t*l*2.7)*.12,x=a+(c-a)*t+nx*o,z=b+(d-b)*t+nz*o,q=warm?[1,.7,.3]:col4[(i+k)%4];
    if(px!==null){const dx=x-px,dz=z-pz,m=Math.hypot(dx,dz);L.box((x+px)/2,.018,(z+pz)/2,m+.02,.02,.02,[.02,.03,.02],0,-Math.atan2(dz,dx))}px=x;pz=z;L.box(x,.05,z,.05,.05,.05,q,M.glow,.78,.6);L.glow(x,.07,z,q,.3)}}},
  // the same bulbs hung along a wall or over an opening
  hang=(x0,y0,z0,x1,y1,z1,warm)=>{const l=Math.hypot(x1-x0,y1-y0,z1-z0),n=Math.ceil(l/.24);for(let i=0;i<=n;i++){const t=i/n,q=warm?[1,.75,.35]:col4[i%4],y=y0+(y1-y0)*t-(Math.abs(y1-y0)<.5?Math.abs(Math.sin(t*l*.9))*.35:0),x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;L.box(x,y,z,.04,.055,.04,q,M.glow);if(i%2)L.glow(x,y,z,q,.26)}},
  // a table lamp standing on the carpet
  tlamp=(x,z,I=.95,r=8)=>{L.add(G.cyl,mul(T(x,.05,z),S(.24,.1,.24)),[.08,.05,.03]);L.add(G.sphere,mul(T(x,.2,z),S(.2,.26,.2)),[.14,.08,.05]);L.add(G.cyl,mul(T(x,.36,z),S(.03,.2,.03)),[.3,.22,.1]);L.add(G.cone,mul(T(x,.66,z),S(.62,.52,.62)),[1,.78,.42],M.glow);L.add(G.cyl,mul(T(x,.62,z),S(.42,.36,.42)),[1,.82,.48],M.glow);L.glow(x,.62,z,W,1.7,-1);li(x,z,W,I,r);L.solid(x-.15,z-.15,x+.15,z+.15,0,.7)},
  flamp=(x,z,I=.8,r=8)=>{prop.lamp(L,x,z,0);L.lights[L.lights.length-1].I=I;L.lights[L.lights.length-1].r=r},
  tree=(x,z,h=3,warm=1)=>{prop.tree(L,x,z,0,h,1);for(let k=0;k<110;k++){const t=k/110,a=k*2.4,r=((1-t)*1.02+.06)*h/3.2;L.glow(x+Math.cos(a)*r,(.4+t*2.6)*h/3.2,z+Math.sin(a)*r,warm?[1,.62+.2*(k%2),.36]:BULB[k%4],.17)}for(const a of[.4,2.5,4.6])L.box(x+Math.cos(a)*.45,.06,z+Math.sin(a)*.45,.95,.07,.1,[.05,.14,.08],M.metal,-a);li(x,z+.9,[1,.5,.28],.7,8)},
  cable=(x,z)=>{for(let q=0;q<3;q++)for(let k=0;k<16;k++){const a=k/16*6.283;L.box(x+q*.8+Math.cos(a)*(.32+q*.06),.02,z+Math.sin(a)*.22,.15,.02,.02,[.03,.02,.02],0,-a-1.57)}},
  door=(x,z,ax)=>{openDoor(L,x,z,ax,[.42,.25,.14]);for(const q of[-.56,.56])ax==='x'?L.box(x,1.15,z+q,1.14,2.3,.12,trim,M.wood):L.box(x+q,1.15,z,.12,2.3,1.14,trim,M.wood);ax==='x'?L.box(x,2.32,z,1.14,.12,1.24,trim,M.wood):L.box(x,2.32,z,1.24,.12,1.14,trim,M.wood)},
  shelf=(x,z,ax)=>{const w=ax==='x'?[.45,3]:[3,.45];L.sbox(x,0,z,w[0],2.7,w[1],[.34,.18,.08],M.wood);for(let v=0;v<4;v++){const o=.24;L.box(ax==='x'?x+o:x,.5+v*.62,ax==='x'?z:z+o,ax==='x'?.03:2.8,.5,ax==='x'?2.8:.03,[.05,.03,.02]);for(let b=0;b<12;b++)if(R()<.6)L.box(ax==='x'?x+o:x-1.3+b*.23,.42+v*.62,ax==='x'?z-1.3+b*.23:z+o,.09,.3+R()*.1,.09,[R()*.4,R()*.2,R()*.2])}},
  // a flat reindeer cut out of card, and a small stiff Santa
  deer=(x,z,ry)=>{const b=(a,y,w,h,rz=0)=>L.add(G.box,mul(mul(mul(T(x,0,z),RY(ry)),mul(T(a,y,0),RZ(rz))),S(w,h,.05)),[.33,.2,.1],M.wood);b(0,1,1.2,.5);for(const q of[-.45,-.3,.3,.45])b(q,.4,.1,.85);b(.62,1.45,.24,.75,-.5);b(.88,1.8,.45,.22,-.2);for(const q of[-1,1]){b(.72+q*.12,2.2,.05,.6,q*.3);b(.72+q*.3,2.35,.05,.35,-q*.7)}L.solid(x-.5,z-.5,x+.5,z+.5,0,1.6)},
  santa=(x,z,ry)=>{const b=(g,a,y,d,w,h,t,c)=>L.add(G[g],mul(mul(T(x,0,z),RY(ry)),mul(T(a,y,d),S(w,h,t))),c),rd=[.55,.04,.04],wh=[.8,.78,.74];b('sphere',0,.62,0,.95,1.1,.85,rd);b('cyl',0,.62,0,.97,.13,.87,[.04,.03,.03]);b('sphere',0,1.3,.02,.5,.5,.46,[.7,.45,.34]);b('sphere',0,1.16,.16,.46,.42,.3,wh);b('cone',0,1.68,0,.5,.55,.5,rd);b('cyl',0,1.46,0,.54,.12,.5,wh);b('sphere',0,1.97,0,.16,.16,.16,wh);for(const q of[-1,1]){b('sphere',q*.5,.75,.1,.28,.62,.3,rd);b('sphere',q*.52,.42,.18,.2,.2,.2,wh)}L.solid(x-.45,z-.45,x+.45,z+.45,0,1.7)};
 // ----- two ways in from the dim white rooms -----
 C(98,288,101,292,s.nred,2.9);arch(L,'z',290,98,101,2.9,wall,M.plaster);C(140,288,143,292,s.nred,2.9);arch(L,'z',290,140,143,2.9,wall,M.plaster);hang(98,2.75,289.9,101,2.75,289.9,1);hang(140,2.75,289.9,143,2.75,289.9);
 // ----- the tree room -----
 C(88,292,114,308,s.nbrown,3.6);tree(103,298,3.3);cable(99,300.6);prop.wreath(L,94,2,292.06,'z');prop.wreath(L,109,2,307.94,'z');prop.gift(L,104.6,0,299.6,.45,[.4,.05,.05],[.7,.6,.4]);prop.gift(L,101.6,0,296.8,.36,[.05,.2,.09],[.6,.1,.08]);li(91,303,O,.3,9);li(110,303,O,.26,8);santa(112.4,294,-.9);trail([[99.5,292.4],[97,297],[100,303],[94,306],[89,300]]);
 // ----- a narrow, lit passage with a clock at the end -----
 C(74,298,88,301,s.npink,2.9);arch(L,'x',87,298,301,2.9,wall,M.plaster);prop.tree(L,76.2,300.2,0,1.5,1);prop.gift(L,75,0,298.7,.3,[.4,.05,.05],[.7,.6,.4]);li(76.5,299.4,[1,.72,.6],.75,8);L.box(75.6,2.87,299.5,.5,.04,.5,[1,.9,.75],M.glow);
 L.add(G.cyl,mul(mul(T(74.08,1.9,299.5),RZ(1.5708)),S(.5,.07,.5)),[.75,.7,.6]);L.box(74.14,1.99,299.5,.03,.2,.03,[.03,.02,.02]);L.box(74.14,1.9,299.58,.03,.03,.16,[.03,.02,.02]);
 // a rocking horse left in the way
 {const b=(a,y,d,w,h,t,rz=0)=>L.add(G.box,mul(mul(mul(T(83,0,300.3),RY(.5)),mul(T(a,y,d),RZ(rz))),S(w,h,t)),[.36,.12,.07],M.wood);b(0,.6,0,.7,.24,.22);b(.4,.85,0,.16,.5,.16,-.4);b(.52,1.02,0,.34,.16,.14,-.25);for(const q of[-1,1])for(const e of[-1,1])b(q*.26,.33,e*.1,.06,.42,.06);for(const e of[-1,1])b(0,.08,e*.14,1.1,.07,.06);L.solid(82.6,300,83.4,300.7,0,.9)}
 // ----- the long hall: three bays under wide arches, bulbs winding down the middle -----
 C(73,298,74,301,s.nbrown,2.35);L.fill(73,298,74,299);L.fill(73,300,74,301);C(73,299,74,300,s.nbrown,2.35);door(73.5,299.5,'x');
 C(28,293,73,309,s.nbrown,3.9);for(const x of[43,58]){L.fill(x,293,x+1,296);L.fill(x,306,x+1,309);L.carve(x,296,x+1,306,s.nbrown,0,3.6);arch(L,'x',x,296,306,3.6,wall,M.plaster);hang(x-.06,3.4,296.5,x-.06,3.4,305.5);hang(x-.06,3.5,297.4,x-.06,.1,297.2)}
 trail([[72,300],[66,303],[61,299],[55,302],[49,298],[44,302],[38,299],[31,303]]);trail([[61,299],[59.5,296.7]]);tlamp(53.6,305.4);tlamp(35,296.4,.85,8);flamp(47,295,.75,8);flamp(70.6,307,.5,7);li(65,298,O,.22,9);li(38,306,O,.24,9);
 L.box(50.5,3.7,301,.3,.3,.3,wood);for(let k=0;k<4;k++)L.add(G.box,mul(mul(T(50.5,3.62,301),RY(k*1.571+.4)),mul(T(.75,0,0),S(1.1,.03,.26))),wood,M.wood);
 prop.sofa(L,64.5,0,294.4,0,[.1,.16,.08],2.3);prop.table(L,40,0,307.6,1.6,.8);prop.wreath(L,51,2.1,293.06,'z');deer(31,306.4,.6);
 // ----- side rooms behind ordinary doors -----
 C(14,294,27,308,s.npink,3);C(27,300,28,301,s.nbrown,2.35);door(27.5,300.5,'x');shelf(14.3,298,'x');shelf(14.3,303,'x');flamp(24.6,306.4,.95,8);prop.sofa(L,20,0,306.8,2,[.2,.08,.05],2.2);prop.rug(L,20,0,302,4.4,3.2,[.22,.05,.04]);prop.chair(L,17,0,296,0);L.box(20,1.9,294.05,1.4,1,.05,[.2,.1,.05],M.wood);
 C(36,310,37,311,s.nbrown,2.35);L.carve(36,309,37,312,s.nbrown,0,2.35);door(36.5,310.5,'z');L.carve(66,309,67,312,s.nbrown,0,2.35);door(66.5,310.5,'z');
 // ----- the dark parlour: Santa, reindeer, a tree nobody turned off -----
 C(16,312,58,346,s.nred,4.2);for(const[x,z]of[[26,322],[26,334],[44,322],[44,334]])L.fill(x,z,x+2,z+2);tree(35,328,3.6,0);santa(31,324.6,.9);santa(39.6,331.6,-2.3);deer(20,317,1.2);deer(52,341,-1.9);deer(20,342,.4);
 trail([[36.5,312.6],[40,317],[35,321],[31,328],[36,333],[42,338],[50,336],[57,330]]);li(35,331,O,.35,10);li(20,329,[1,.3,.2],.3,11);li(51,317,[1,.3,.2],.3,11);tlamp(54.6,343.6,.75,8);tlamp(18,314.4,.6,7);prop.sofa(L,30,0,344,2,[.1,.16,.08],2.6);prop.sofa(L,48,0,328,3,[.1,.16,.08],2.2);for(let k=0;k<7;k++)prop.gift(L,33+R()*5,0,325.6+R()*1.4,.3+R()*.3,[[.4,.05,.05],[.05,.2,.09],[.12,.14,.3]][k%3],[.7,.6,.4]);
 for(const[x,z]of[[16.06,322],[16.06,336]])prop.win(L,x,2,z,'x',1.6,1.6);
 // ----- the arcade of arches back east -----
 C(59,312,112,344,s.nbrown,3.8);L.carve(58,328,59,332,s.nbrown,0,3);arch(L,'x',58,328,332,3,wall,M.plaster);
 for(const x of[70,82,94,106])for(const z of[318,326,334]){L.fill(x,z,x+1,z+1)}for(const z of[318,326,334])for(const x of[71,83,95]){L.box(x+5.5,3.45,z+.5,11,.7,.9,wall,M.plaster);hang(x,3.05,z-.02,x+11,3.05,z-.02,z===326)}
 trail([[66.5,312.8],[74,316],[80,322],[88,320],[92,330],[100,329],[110,322]],1);trail([[60,330],[66,333],[75,330],[80,338],[90,341]]);tlamp(64,340.6);tlamp(100,315,.8,8);flamp(110,342,.7,8);flamp(77,313.4,.55,7);tree(88,338,2.8);li(86,329,O,.2,10);li(104,337,O,.22,9);li(63,319,O,.24,9);
 prop.sofa(L,76,0,342.6,2,[.2,.08,.05],2.4);shelf(105,312.3,'z');prop.wreath(L,85,2.2,312.06,'z');prop.wreath(L,97,2.2,343.94,'z');cable(90,336);
 // ----- up past the tree room again, so nobody is ever trapped -----
 C(100,308,103,312,s.nbrown,2.9);arch(L,'z',309,100,103,2.9,wall,M.plaster);
 // ----- the big dim hall to the east -----
 C(114,299,118,302,s.nred,2.8);C(118,292,156,344,s.nred,4.6);for(const x of[126,146])for(const z of[300,312,324,336]){L.fill(x,z,x+2,z+2);L.box(x+1,4.3,z+1,2.4,.6,2.4,wall,M.plaster)}
 for(const z of[306,318,330])for(const q of[0,1])hang(q?137:119,4.3,z,q?155:137,4.3,z,q);trail([[141.5,292.6],[139,299],[143,307],[137,315],[141,323],[134,331],[137,340]]);trail([[118.6,300.5],[123,303],[130,306],[134,310]],1);
 tree(137,309,4,1);tree(122,340,2.8,0);tree(153,296,2.8,0);tlamp(152,320);tlamp(121,322,.8,8);tlamp(144,341,.7,8);li(132,297,[1,.3,.18],.32,11);li(150,308,[1,.3,.18],.28,11);li(132,330,[1,.3,.18],.32,12);santa(131,313,2.6);deer(151,331,-.8);deer(121,309,1.4);prop.sofa(L,154.6,0,314,3,[.1,.16,.08],2.4);
 C(112,330,118,333,s.nred,2.9);arch(L,'x',112,330,333,2.9,wall,M.plaster);prop.sentry(L,119,343,0,.8);prop.sentry(L,155,343,0,-.8);
 whiteHalls(L);L.subject('nuthall',50.5,1.6,301,16);
 L.mobs.push({k:'nutcracker',x:66.5,z:301.5,way:[[66,302],[50,301],[33,301],[36,308],[36,316],[30,331],[50,338],[56,330],[66,322],[66,308]]},{k:'nutcracker',x:134.5,z:322.5,way:[[134,322],[137,303],[122,300],[108,303],[101,311],[88,322],[104,331],[116,331],[135,335],[150,326]]})}
