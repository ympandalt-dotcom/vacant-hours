// ---------- The Neighborhood, at the south end of the street, and the way down to Liminal Home ----------
// a round, leafy tree
function leafy(L,x,z,y,h){const R=rng((x*31+z*17|0)+5);L.add(G.cyl,mul(T(x,y+h*.24,z),S(.3,h*.5,.3)),[.2,.14,.09],M.wood);for(let k=0;k<15;k++){const a=k*2.4,r=k?h*.2*Math.sqrt(k/12):0,g=.75+R()*.5;L.add(G.sphere,mul(T(x+Math.cos(a)*r,y+h*(.62+R()*.2),z+Math.sin(a)*r),S(h*.34,h*.3,h*.34)),[.07*g,.16*g,.05*g],M.grass)}L.solid(x-.2,z-.2,x+.2,z+.2,y,y+h)}
// like prop.grp, but every box is placed by its middle
const midGrp=(L,x,y,z,d)=>{const g=prop.grp(L,x,y,z,d),b=(px,py,pz,w,h,t,c,mt)=>g(px,py-h/2,pz,w,h,t,c,mt);b.s=g.s;return b};
// ---------- The Neighborhood, after the pictures on the Unseen Liminality wiki ----------
// A street at night, indoors: a dropped ceiling with dead panels and huge fans, houses pushed into the walls, garages with
// two small lamps, picket fences, a crossing with a stop sign, and a road that carries on up the wall.
function town(L){const s=STY,y=.14,top=11,R=rng(1977),sodium=[1,.6,.22],WL=[1,.93,.78],wh=[.74,.71,.58],bk=[.05,.045,.04],wd=[.2,.1,.055],roof=[.075,.065,.055],Cc=[.105,.1,.062],WW=[.2,.19,.125];
 const Z=(w,f,fm,o)=>sty(w,M.plaster,f,fm,Cc,M.ceil,o);s.n_road=Z(WW,[.36,.27,.19],M.asphalt);s.n_walk=Z(WW,[.5,.4,.28],M.concrete);s.n_yard=Z(WW,[.13,.12,.07],M.carpet);
 const H=c=>sty(c,M.siding,[.12,.1,.09],M.concrete,Cc,M.ceil,{opaque:1}),cream=H([.6,.55,.42]),olive=H([.4,.38,.25]),grey=H([.4,.4,.36]),brown=H([.42,.29,.2]);s.n_tall=sty([.31,.31,.25],M.siding,[.1,.1,.08],M.plain,Cc,M.ceil,{opaque:1});s.n_shell=sty([.6,.55,.42],M.siding,[.1,.1,.08],M.plain,Cc,M.ceil,{opaque:1,roofed:1});
 // the old end of the street gets the same ceiling
 for(let z=3;z<97;z++)for(let x=2;x<24;x++){const i=z*L.W+x,q=L.s[i];if(!q||L.c[i]!==16)continue;L.c[i]=top;if(q===s.road)L.s[i]=s.n_road;else if(q===s.walk)L.s[i]=s.n_walk;else if(q===s.yard)L.s[i]=s.n_yard}
 // ----- roads and pavements -----
 L.carve(8,87,11,97,s.n_walk,y,top);L.carve(21,87,24,97,s.n_walk,y,top);L.carve(3,97,62,146,s.n_walk,y,top);L.carve(11,87,21,146,s.n_road,0,top);L.carve(21,116,62,126,s.n_road,0,top);
 L.carve(24,97,62,113,s.n_yard,y,top);L.carve(24,129,62,146,s.n_yard,y,top);L.carve(3,97,8,146,s.n_yard,y,top);
 const yel=[.66,.45,.1],pale=[.6,.52,.36],kerb=[.56,.45,.29];
 for(const q of[-.17,.17]){for(let z=87;z<143;z+=1)if(z<115||z>126)L.box(16+q,.012,z+.5,.13,.02,1,yel);for(let x=22;x<62;x+=1)L.box(x+.5,.012,121+q,1,.02,.13,yel)}
 for(let k=0;k<9;k++){L.box(11.6+k*1.1,.013,113.6,.6,.02,2.4,pale);L.box(22.8,.013,116.6+k*1.1,2.4,.02,.6,pale)}
 for(const[x,z,w,d]of[[11,116.5,.22,59],[21,101.5,.22,29],[21,136,.22,20],[41.5,116,41,.22],[41.5,126,41,.22]])L.box(x,.08,z,w,.2,d,kerb,M.concrete);
 // the street does not stop at the wall: it bends and goes up it
 for(let k=0;k<7;k++){const a=(k+.5)/7*1.5708,r=2.6,Y=r-Math.cos(a)*r,zz=143.3+Math.sin(a)*r;L.box(16,Y,zz,10,.06,.64,[.3,.225,.16],M.asphalt,0,0,-a);for(const q of[-.17,.17])L.box(16+q,Y+Math.cos(a)*.04,zz-Math.sin(a)*.04,.13,.02,.62,yel,0,0,0,-a)}
 L.box(16,6.8,145.93,10,8.6,.06,[.3,.225,.16],M.asphalt);for(const q of[-.17,.17])L.box(16+q,6.8,145.88,.13,8.6,.04,yel);for(const q of[-5.1,5.1])L.box(16+q,5.5,145.85,.3,11,.3,kerb,M.concrete);L.solid(11,145,21,146,0,4);
 // ----- things on the pavement -----
 const lampPost=(x,z,dx,dz,on=1)=>{const c=[.075,.07,.06];L.add(G.cyl,mul(T(x,3.4,z),S(.15,6.8,.15)),c,M.metal);for(let k=0;k<4;k++){const u=.35+k*.68;L.box(x+dx*u,6.78+Math.sin((k+.5)/4*1.57)*.24,z+dz*u,dx?.72:.07,.07,dx?.07:.72,c,0,0,dx*(.24-k*.07),-dz*(.24-k*.07))}
   const X=x+dx*2.7,Zz=z+dz*2.7;L.box(X,6.92,Zz,dx?.6:.26,.14,dx?.26:.6,c);if(on){L.box(X,6.83,Zz,dx?.48:.2,.05,dx?.2:.48,[1,.96,.84],M.glow);L.glow(X,6.78,Zz,[1,.9,.66],1.3,-1);L.lights.push({x:X,z:Zz,col:sodium,I:1.75,r:15})}L.solid(x-.12,z-.12,x+.12,z+.12,0,7)},
  mailbox=(x,z,d,c=[.17,.12,.08])=>{const b=midGrp(L,x,y,z,d);b(0,.5,0,.12,1,.12,wd,M.wood);b(0,1.12,.05,.26,.24,.5,c);b(0,1.24,.05,.2,.1,.5,c);b(.15,1.24,-.06,.03,.2,.08,[.5,.06,.05]);L.solid(x-.12,z-.12,x+.12,z+.12,y,y+1.3)},
  hydrant=(x,z)=>{const c=[.6,.045,.03];L.add(G.cyl,mul(T(x,y+.33,z),S(.27,.66,.27)),c);L.add(G.sphere,mul(T(x,y+.68,z),S(.3,.26,.3)),c);for(const q of[0,1.571])L.add(G.cyl,mul(mul(T(x,y+.42,z),mul(RY(q),RZ(1.571))),S(.13,.46,.13)),c);L.add(G.cyl,mul(T(x,y+.06,z),S(.38,.1,.38)),c);L.solid(x-.2,z-.2,x+.2,z+.2,y,y+.8)},
  pole=(x,z,sink=0,tilt=0,h=8.6)=>{const m=mul(T(x,y-sink,z),RZ(tilt)),a=(X,Y,Zz,w,hh,d,c,mt)=>L.add(G.box,mul(m,mul(T(X,Y,Zz),S(w,hh,d))),c,mt);L.add(G.cyl,mul(m,mul(T(0,h/2,0),S(.32,h,.32))),wd,M.wood);a(0,h-.5,0,.16,.16,2.5,wd,M.wood);for(const q of[-1.1,-.6,.6,1.1])L.add(G.cyl,mul(m,mul(T(0,h-.34,q),S(.1,.2,.1))),[.3,.28,.24]);L.add(G.cyl,mul(m,mul(T(.42,h-1.9,0),S(.52,1,.52))),[.42,.42,.36],M.metal);a(.18,h-1.7,0,.3,.08,.1,bk);a(.18,h-2.1,0,.3,.08,.1,bk);L.solid(x-.2,z-.2,x+.2,z+.2,y,y+Math.max(.6,h-sink))},
  stop=(x,z,ry)=>{L.add(G.cyl,mul(T(x,1.35,z),S(.07,2.7,.07)),[.3,.3,.27],M.metal);for(let k=0;k<3;k++)L.add(G.box,mul(mul(T(x,2.5,z),mul(RY(ry),RZ(k*.7854))),S(.8,.332,.04)),[.5,.03,.03]);L.add(G.box,mul(mul(T(x,2.5,z),RY(ry)),mul(RZ(-.7854),S(.8,.332,.041))),[.5,.03,.03]);for(const q of[0,3.1416])sign3(L,mul(mul(T(x,2.5,z),RY(ry+q)),T(0,0,.03)),'STOP',.19,[.72,.7,.64]);L.solid(x-.07,z-.07,x+.07,z+.07,0,2.8)},
  tree=(x,z,h)=>{const r=rng((x*31+z*17|0)+5);L.add(G.cyl,mul(T(x,y+h*.28,z),S(.3,h*.6,.3)),[.13,.09,.06],M.wood);for(let k=0;k<34;k++){const a=k*2.4,q=h*.27*Math.sqrt(k/34),g=.45+r()*.6;L.add(G.sphere,mul(T(x+Math.cos(a)*q,y+h*(.55+r()*.4),z+Math.sin(a)*q),S(h*.15*(1+r()),h*.1*(1+r()),h*.15*(1+r()))),[.085*g,.11*g,.045*g],M.grass)}L.solid(x-.2,z-.2,x+.2,z+.2,y,y+h)},
  shrub=(x,z,w,d,h=1)=>{const r=rng((x*7+z*13|0)+3);for(let k=0;k<w*d*7;k++)L.add(G.sphere,mul(T(x+(r()-.5)*w,y+r()*h,z+(r()-.5)*d),S(.55,.42,.55)),[.07+r()*.03,.1+r()*.05,.04],M.grass)},
  // a low red slatted fence with a hedge behind it
  slats=(x0,x1,z,d)=>{for(const h of[.2,.45,.7])L.box((x0+x1)/2,y+h,z,x1-x0,.17,.06,[.4,.13,.07],M.wood);for(let x=x0;x<=x1+.01;x+=(x1-x0)/2)L.box(x,y+.45,z,.12,.95,.12,[.34,.11,.06],M.wood);shrub((x0+x1)/2,z+d*.8,x1-x0-.4,.9,1.1);L.solid(x0,Math.min(z,z+d*1.3),x1,Math.max(z,z+d*1.3),y,y+1.6)};
 // ----- houses. The front faces f: 'n' -z, 's' +z, 'e' +x. Each has a gable, a garage and two lamps -----
 const house=(x0,z0,x1,z1,st,h,f,door=1,lit=1)=>{L.carve(x0,z0,x1,z1,st,h,top);const ax=f==='e',n=f==='n'?-1:1,F=ax?x1:f==='n'?z0:z1,w=ax?z1-z0:x1-x0,l=ax?x1-x0:z1-z0,mid=ax?(z0+z1)/2:(x0+x1)/2,rg=Math.min(w*.3,top-h-.5),sl=Math.hypot(w/2,rg)+.5,an=Math.atan2(rg,w/2);
  // o: out from the front, u: along it
  const P=(o,Y,u,t,hh,ww,c,m,tl=0)=>ax?L.box(F+n*o,Y,mid+u,t,hh,ww,c,m,0,0,tl):L.box(mid+u,Y,F+n*o,ww,hh,t,c,m,0,-tl);
  for(const q of[-1,1])P(-l/2+.25,h+rg/2+.14,q*w/4,l+.9,.2,sl,roof,M.siding,q*an);
  {const a=ax?[F,h-.02,z0]:[x0,h-.02,F],b=ax?[F,h-.02,z1]:[x1,h-.02,F],c=ax?[F,h+rg,mid]:[mid,h+rg,F];quad(L.v,a,b,c,c,ax?[n,0,0]:[0,0,n],st.w,st.wm)}
  for(const q of[-1,1]){P(.72,h+rg/2+.02,q*w/4,.08,.24,sl,wh,0,q*an);P(.03,(h+y)/2,q*(w/2-.08),.08,h-y,.18,wh)}
  const g=door?-w*.2:0,gw=Math.min(door?w*.5:w*.7,4.8),gc=st===cream||st===brown?[.6,.55,.43]:[.5,.48,.36];P(.04,1.32,g,.1,2.4,gw,gc);for(let k=0;k<4;k++)P(.1,y+.32+k*.58,g,.03,.035,gw,gc.map(v=>v*.55));for(let k=0;k<4;k++)P(.1,2.2,g+(k-1.5)*gw/4.4,.03,.24,gw/6,[.02,.02,.018]);for(const q of[-1,1])P(.06,1.36,g+q*(gw/2+.08),.12,2.6,.16,wh);P(.06,2.62,g,.12,.16,gw+.32,wh);
  for(const q of[-1,1]){P(.14,2.15,g+q*(gw/2+.42),.14,.34,.16,bk);if(lit){P(.2,2.12,g+q*(gw/2+.42),.12,.22,.13,[1,.97,.88],M.glow);const X=ax?F+n*.35:mid+g+q*(gw/2+.42),zz=ax?mid+g+q*(gw/2+.42):F+n*.35;L.glow(X,2.12,zz,WL,.95,-1);L.lights.push({x:ax?X+n*.5:X,z:ax?zz:zz+n*.5,col:WL,I:.5,r:5})}}
  if(door){const u=w*.3;ax?prop.door(L,F+n*.06,y,mid+u,'x',[.42,.4,.3]):prop.door(L,mid+u,y,F+n*.06,'z',[.42,.4,.3])}
  P(1.7,y+.012,g,3,.02,gw+.5,[.44,.36,.26],M.concrete)};
 house(3,99,8,109,cream,3.3,'e',0);house(3,127,8,138,olive,3.4,'e',0);
 house(37,97,47,107,cream,3.4,'s',1);house(48.6,97,56,106,grey,3.2,'s',0);house(48,136,58,146,olive,3.4,'n',0);
 // two tall blank walls with barred, lit windows high up: nothing is behind them
 L.carve(26,97,35.4,108,s.n_tall,top-.02,top);L.carve(57,97,62,109,s.n_tall,top-.02,top);L.carve(3,111,6,124,s.n_tall,top-.02,top);
 const bars=(x,Y,z,ax,n)=>{const B=(o,u,v,t,h,w,c,m)=>ax==='x'?L.box(x+n*o,Y+v,z+u,t,h,w,c,m):L.box(x+u,Y+v,z+n*o,w,h,t,c,m);B(.02,0,0,.03,1.5,1.7,[.62,.68,.56],M.glow);for(let k=0;k<6;k++)B(.07,-.8+k*.32,0,.05,1.6,.06,[.2,.2,.16]);for(const q of[-.78,.78])B(.07,0,q,.07,.08,1.8,[.2,.2,.16])};
 for(const x of[28.4,32.4])bars(x,6.3,108,'z',1);bars(35.4,6.3,100.4,'x',1);bars(57,6.4,103,'x',-1);for(const z of[114.5,118,121.5])bars(6,6.6,z,'x',1);
 // ----- the corner with the crossing -----
 prop.fence(L,24.4,97.4,24.4,112.6,wh,y);prop.fence(L,24.4,112.6,36.2,112.6,wh,y);tree(25.4,110.6,7.4);tree(30.6,110.6,6.2);tree(34.2,110.4,5);shrub(28,110,6,2,.8);stop(23.2,114.8,0);lampPost(22.4,103,-1,0);lampPost(33,115.2,0,1);pole(37.4,114.4);
 // the other side: hedges behind red slats, a loose piece of white fence, a mailbox
 slats(49.2,53.6,108.6,-1);prop.fence(L,55.6,110.4,55.6,113,wh,y);prop.fence(L,36.4,108.4,36.4,112.4,wh,y);mailbox(47.6,113.6,0);mailbox(9.4,109.6,1);mailbox(9.4,126.4,1);mailbox(47.2,128.6,2);tree(59.4,111.2,5.6);tree(6.4,141.6,6);shrub(5.4,141,3,6,.8);prop.fence(L,8,110.4,8,111,wh,y);prop.fence(L,8,139,8,145.6,wh,y);prop.fence(L,8,97.4,8,98.8,wh,y);
 for(const a of[[10,118,1,0],[50,115.2,0,1],[42,126.8,0,-1],[22.4,136,-1,0],[58,126.8,0,-1,0],[9.8,99,1,0,0]])lampPost(...a);hydrant(9.6,111.4);hydrant(25.4,128);pole(10.2,133);pole(22.8,130.6);
 // ----- the house you can walk into -----
 const top2=3.4,I=(w,wm,f,fm,c=[.52,.47,.3])=>sty(w,wm,f,fm,c,M.ceil,{own:1,roofed:1});s.n_yel=I([.66,.58,.3],M.paper??M.plaster,[.46,.37,.2],M.carpet);s.n_wood=I([.6,.56,.36],M.plaster,[.5,.27,.1],M.wood);s.n_hall=I([.6,.53,.28],M.plaster,[.42,.34,.19],M.carpet);s.n_drop=I([.4,.35,.18],M.plaster,[.05,.045,.03],M.plain);
 L.carve(26,130,47,146,s.n_shell,top2,top);
 L.carve(28,131,35,139,s.n_yel,y,2.95);L.carve(36,131,46,139,s.n_wood,y,3.05);L.carve(35,134,36,137,s.n_wood,y,2.5);L.carve(32,130,33,131,s.n_yel,y,2.45);openDoor(L,32.5,130.5,'z',[.55,.52,.42],y);
 // back way: a yellow passage beside a long drop, with a wooden fence along the edge and a white door at the end
 L.carve(43,139,44,140,s.n_hall,y,2.45);openDoor(L,43.5,139.5,'z',[.5,.48,.38],y);L.carve(28,140,46,145,s.n_hall,y,3.1);L.carve(29,143,46,145,s.n_drop,-4.6,3.1);prop.fence(L,29.1,142.96,45.9,142.96,[.17,.07,.045],y,1.15);
 L.carve(27,141,28,142,s.n_hall,y,2.4);prop.door(L,27.12,y,141.5,'x',[.8,.79,.72]);L.glow(27.6,1.9,141.5,[.5,.48,.36],1,-1);way(L,28.4,141.5,'studio','Go through the white door',[16,111,0]);
 for(const x of[31,38,44])L.light(x,141.5,[1,.9,.55],x===31?.75:.45,7,'panel');L.box(34,1,140.06,11,.1,.05,[.24,.13,.07],M.wood);prop.lamp(L,45.2,140.7,y);prop.table(L,30.4,y,140.5,1,.6);
 // the outside of it: a gable over everything, a garage door, the lamp that sticks out of the wall
 {const F=130,mid=36.5,w=21,rg=4.6,an=Math.atan2(rg,w/2),sl=Math.hypot(w/2,rg)+.6;for(const q of[-1,1])L.box(mid+q*w/4,top2+rg/2+.14,F+8.1,sl,.2,17,roof,M.siding,0,-q*an);quad(L.v,[26,top2-.02,F],[47,top2-.02,F],[mid,top2+rg,F],[mid,top2+rg,F],[0,0,-1],[.6,.55,.42],M.siding);for(const q of[-1,1])L.box(mid+q*w/4,top2+rg/2+.02,F-.45,sl,.24,.08,wh,0,0,-q*an);
  L.box(36.5,top-.03,138,21,.02,16,Cc,M.ceil);L.box(32.5,2.9,130.5,1,.92,1,[.6,.55,.42],M.siding);for(const q of[-.57,.57])L.box(32.5+q,1.3,F-.05,.14,2.4,.14,wh);L.box(32.5,2.52,F-.05,1.3,.14,.14,wh);prop.win(L,29.3,1.7,F-.05,'z',1.5,1.4);
  const g=41,gw=5.6;L.box(g,1.32,F-.04,gw,2.4,.1,[.6,.55,.43]);for(let k=0;k<4;k++){L.box(g,y+.32+k*.58,F-.1,gw,.035,.03,[.33,.3,.23]);L.box(g+(k-1.5)*1.3,2.2,F-.1,.95,.24,.03,[.02,.02,.018])}for(const q of[-1,1]){L.box(g+q*(gw/2+.4),2.12,F-.2,.13,.22,.12,[1,.97,.88],M.glow);L.glow(g+q*(gw/2+.4),2.12,F-.35,WL,.95,-1)}L.lights.push({x:g,z:F-1,col:WL,I:.8,r:7},{x:34.4,z:F-.9,col:[1,.86,.55],I:1,r:6});
  const m=mul(T(35.1,1.75,F-.3),RX(-1.05));L.add(G.cyl,mul(m,mul(T(0,-.4,0),S(.05,1.2,.05))),bk);L.add(G.cyl,mul(m,mul(T(0,.32,0),S(.46,.4,.46))),[1,.92,.7],M.glow);L.glow(35.1,1.95,F-.65,[1,.85,.5],1.8,-1);L.box(g,y+.012,F-1.6,6,.02,3,[.44,.36,.26],M.concrete);prop.fence(L,26.2,129.4,31,129.4,wh,y);shrub(28.6,129.85,4,.4,.6)}
 // inside: yellow paper, half a fence, a lamp grown into the wall, a crooked picture
 L.light(31.5,135,[1,.88,.5],.8,8,'panel');prop.fence(L,28.1,136.6,31,136.6,[.62,.57,.42],y,.95);prop.lamp(L,34.7,131.5,y);prop.pic(L,30.2,1.7,131.06,'z',[.16,.2,.15],.8,1);prop.sofa(L,29.2,y,132.6,1,[.24,.2,.1],1.7);
 prop.chair(L,37.6,y,138.1,2,[.26,.06,.035]);prop.chair(L,38.4,y,138,2,[.26,.06,.035]);L.fill(39,135,40,136);prop.lamp(L,45.2,138.1,y);prop.door(L,37,y,131.07,'z',[.36,.34,.26]);
 {const m=mul(T(44.2,y+.24,132.6),mul(RY(.7),RZ(1.42)));L.add(G.cyl,mul(m,mul(T(0,.75,0),S(.05,1.5,.05))),bk);L.add(G.cyl,mul(m,mul(T(0,-.02,0),S(.42,.07,.42))),[.12,.05,.03]);L.add(G.cyl,mul(m,mul(T(0,1.6,0),S(.46,.4,.46))),[1,.95,.8],M.glow);L.glow(42.8,.5,133.8,[1,.88,.6],1.9,-1);L.lights.push({x:42.9,z:133.8,col:[1,.86,.52],I:1.15,r:8},{x:38,z:136.5,col:[1,.8,.45],I:.35,r:6})}
 // three stop signs hanging out of the ceiling, upside down
 for(let k=0;k<3;k++){const m=mul(T(41.6+k*.62,3.05,136.9-k*.42),mul(RY(.5),RZ(3.1416+.28)));L.add(G.cyl,mul(m,mul(T(0,.35+k*.13,0),S(.06,1+k*.2,.06))),[.16,.16,.14]);const c=mul(m,T(0,.86+k*.24,0));for(let q=0;q<4;q++)L.add(G.box,mul(c,mul(RZ(q*.7854),S(.74,.307,.04))),[.36,.02,.025]);sign3(L,mul(c,T(0,0,.03)),'STOP',.17,[.55,.5,.42]);sign3(L,mul(c,mul(RY(3.1416),T(0,0,.03))),'STOP',.17,[.55,.5,.42])}
 // three power poles in a row, each one deeper in the ground
 for(let k=0;k<3;k++)pole(58.6-k*1.9,131.6+k*.3,[.6,3.6,5.6][k],-.12-k*.04);
 // the plain white door at the end of the pavement
 L.box(61.9,1.5,128,.1,3,2.4,[.5,.46,.28],M.plaster);prop.door(L,61.84,y,128,'x',[.78,.77,.7]);L.lights.push({x:60.4,z:128,col:[1,.85,.5],I:.4,r:5});way(L,60.6,128,'studio','Go through the white door',[16,111,0]);
 // fans (they turn: see fanDraw) and more dead panels
 L.fans=[[16,top,24,3],[16,top,66,3],[16,top,108,3.4],[30,top,121,3.4],[50,top,121,3.4],[16,top,134,3]];for(let k=0;k<40;k++){const x=4+R()*56,z=97+R()*48;if(L.s[L.i(x,z)]&&L.c[L.i(x,z)]===top)L.box(x|0,top-.01,(z|0)+.5,1.9,.02,.95,[.025,.024,.018])}
 // a little light so you can find the pavement
 for(const[x,z,i]of[[28,121,.35],[45,121,.4],[58,121,.25],[16,143,.35],[52,132,.3]])L.lights.push({x,z,col:sodium,I:i,r:11});
 L.subject('stops',42.4,2.2,136.5,9);L.subject('wallroad',16,4,145.8,20);L.subject('poles',56.6,2.4,132,16)}
// letters on anything: m puts the middle of the word on a surface facing +z
const GLYPH3={S:['111','100','111','001','111'],T:['111','010','010','010','010'],O:['111','101','101','101','111'],P:['111','101','111','100','100']};
function sign3(L,m,t,h,c){const u=h/5,w=t.length*4-1;[...t].forEach((q,i)=>GLYPH3[q].forEach((r,j)=>[...r].forEach((b,k)=>{if(b==='1')L.add(G.box,mul(m,mul(T((i*4+k-(w-1)/2)*u,(2-j)*u,0),S(u,u,.012))),c)})))}
// the big fans turn slowly
function fanDraw(){if(L.fans)for(const[x,y,z,r]of L.fans){if(Math.hypot(x-cam.x,z-cam.z)>46)continue;const m=mul(T(x,y,z),RY(time*.55+x)),c=[.045,.042,.036];part('cyl',mul(m,mul(T(0,-.65,0),S(.13,1.3,.13))),c);part('cyl',mul(m,mul(T(0,-1.35,0),S(.6,.34,.6))),c);for(let k=0;k<5;k++)part('box',mul(m,mul(RY(k*1.2566),mul(T(r/2+.2,-1.38,0),mul(RX(.2),S(r,.04,.38))))),[.075,.055,.04])}}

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
