// ---------- Liminal Hotel, the far wing ----------
// The sunken hall from the recording, a promenade, an elevator lobby, a dining room, a pool, a lounge, a kitchen,
// a very long corridor and three more floors' worth of guest rooms.
Object.assign(M,{facet:24});
function hotelMore(L,H){const{C,down,sconce,panel,exit,vent,rug,cart,post,rope,hdoor,bench,tray,line,wood,dk,cream,trim,green}=H,s=STY,W=[1,.84,.62],WW=[1,.92,.78],R=rng(411),oak=[.5,.27,.1],wine=[.32,.05,.065],grey=[.1,.095,.095],white=[.68,.64,.57],later=[];
 s.tan=sty([.5,.36,.23],M.plaster,[.27,.05,.05],M.star,[.56,.49,.4],M.plain);s.ball=sty([.86,.81,.72],M.plaster,[.27,.05,.05],M.star,[.78,.71,.6],M.plain);s.sunk=sty([.86,.81,.72],M.plaster,[.02,.115,.06],M.facet,[.78,.71,.6],M.plain);s.din=sty([.55,.42,.27],M.plaster,[.2,.045,.07],M.wave,[.5,.44,.35],M.plain);s.lounge=sty([.09,.16,.11],M.plaster,[.3,.16,.08],M.wood,[.42,.36,.28],M.plain);s.kitchen=sty([.62,.64,.6],M.tile,[.42,.42,.4],M.tile,[.55,.55,.52],M.ceil);s.hpool=sty([.56,.66,.64],M.tile,[.6,.62,.56],M.tile,[.42,.44,.4],M.plain);s.hwet=sty([.42,.70,.66],M.tile,[.3,.62,.62],M.tile,[.42,.44,.4],M.plain,{water:1});
 const wall=(x,z)=>x<0||z<0||x>=L.W||z>=L.H||!L.s[L.i(x,z)],solidRun=(ax,p,q,a,b)=>{for(let t=Math.floor(a);t<b;t++){const o=q>0?p:p-1,i=q>0?p-1:p;if(ax==='x'?!(wall(o,t)&&!wall(i,t)):!(wall(t,o)&&!wall(t,i)))return false}return true},
  // decorates both long walls of a hall, only where there really is a wall
  dress=(x0,z0,x1,z1,o={})=>later.push(()=>{const h=x1-x0>z1-z0,a0=h?x0:z0,a1=h?x1:z1;for(const q of[-1,1]){const p=h?(q<0?z0:z1):(q<0?x0:x1);for(let t=a0+2.4,k=0;t<a1-2;t+=o.gap||4.6,k++){const at=p-q*.05;if(o.panel&&k%2===0&&solidRun(h?'z':'x',p,q,t-1.4,t+1.4)&&!busy(h,p,t,1.5))h?panel(t,1.9,at,'z',2.4,1.6):panel(at,1.9,t,'x',2.4,1.6);else if(solidRun(h?'z':'x',p,q,t-.4,t+.4)&&!busy(h,p,t,.5))h?sconce(t,1.85,at,0,-q,o.I||.5):sconce(at,1.85,t,-q,0,o.I||.5)}}}),
  taken=[],busy=(h,p,t,w)=>taken.some(e=>e[0]===h&&Math.abs(e[1]-p)<.6&&Math.abs(e[2]-t)<w+.75),
  fake=(x,z,ax)=>{taken.push([ax==='z',ax==='z'?Math.round(z):Math.round(x),ax==='z'?x:z]);hdoor(x,z,ax)},
  lamp=(x,z,I=.7,r=9)=>down(x,z,I,r,W),
  chandelier=(x,y,z,c)=>{L.box(x,(y+c)/2,z,.05,c-y,.05,[.5,.38,.16],M.metal);L.add(G.cyl,mul(T(x,y,z),S(1.5,.06,1.5)),[.55,.42,.18],M.metal);for(let k=0;k<8;k++){const a=k*.785;L.add(G.sphere,mul(T(x+Math.cos(a)*.7,y+.14,z+Math.sin(a)*.7),S(.12,.2,.12)),[1,.86,.6],M.glow)}L.glow(x,y+.1,z,W,2.6,-1);L.lights.push({x,z,col:W,I:.95,r:11})},
  round=(x,y,z,d,c,h=.72)=>{L.add(G.cyl,mul(T(x,y+h,z),S(d,.07,d)),c);L.add(G.cyl,mul(T(x,y+h/2,z),S(.16,h,.16)),dk);L.add(G.cyl,mul(T(x,y+.03,z),S(d*.45,.05,d*.45)),dk);L.solid(x-d*.36,z-d*.36,x+d*.36,z+d*.36,y,y+h)},
  // strip of windows with a dim room behind the glass
  win=(x,y,z,ax,w,q)=>{const B=(a,b,ww,h,t,c,m)=>ax==='x'?L.box(x+q*t/2,y+b,z+a,t,h,ww,c,m):L.box(x+a,y+b,z+q*t/2,ww,h,t,c,m);B(0,0,w,1.25,.05,[.05,.04,.032]);B(-w*.22,-.1,w*.3,.7,.055,[.16,.11,.07]);B(w*.2,.2,w*.24,.5,.055,[.12,.085,.055]);for(const v of[-1,1]){B(v*w/2,0,.09,1.35,.12,[.3,.29,.28]);B(0,v*.63,w+.09,.09,.12,v<0?oak:[.3,.29,.28])}for(const v of[-.17,.17])B(v*w,0,.07,1.25,.11,[.3,.29,.28])},
  // black doors in a wine red frame, each leaf with a curved top
  red=(x,y,z,ax,q,n=2)=>{const B=(a,b,ww,h,t,c)=>ax==='x'?L.box(x+q*t/2,y+b,z+a,t,h,ww,c):L.box(x+a,y+b,z+q*t/2,ww,h,t,c);B(0,1.3,n*.78+.3,2.6,.08,wine);for(let k=0;k<n;k++){const a=(k-(n-1)/2)*.78;B(a,1.12,.6,2.14,.12,[.018,.016,.016]);for(const[u,v]of[[.44,2.24],[.24,2.31]])B(a,v,u,.09,.12,[.018,.016,.016]);B(a+.2,1.1,.04,.3,.17,[.5,.4,.2])}L.solid(ax==='x'?x-.12:x-n*.4,ax==='x'?z-n*.4:z-.12,ax==='x'?x+.12:x+n*.4,ax==='x'?z+n*.4:z+.12,y,y+2.5)},
  // a wheeled rack of folding chairs
  rack=(x,y,z,ry)=>{const m=mul(T(x,y,z),RY(ry)),b=(a,h,d,w,t,e,c)=>L.add(G.box,mul(m,mul(T(a,h,d),S(w,t,e))),c||[.5,.48,.4],M.metal);for(let k=0;k<4;k++){const d=k*.16-.24;for(const q of[-1,1])b(q*.36,.75,d,.04,1.4,.04);b(0,1.45,d,.6,.05,.04);for(const q of[-1,1])b(q*.33,1.42,d,.09,.06,.04);for(const v of[-.18,0,.18])b(v,.8,d,.025,1.2,.025)}b(0,.08,0,.9,.06,.8,dk);L.solid(x-.45,z-.45,x+.45,z+.45,y,y+1.5)},
  // a guest room behind a door you can open. q 1: room on the +z side, 0: on the -z side
  guest=(x,z,q)=>{const a=q?z+1:z-6,e=R();taken.push([true,q?z:z+1,x+.5]);C(x-2,a,x+4,a+6,s.room2,0,2.9);C(x,z,x+1,z+1,s.star,0,2.3);openDoor(L,x+.5,z+.5,'z',[.16,.07,.045]);const mz=a+3,B=e<.12;L.box(x+1.4,1.65,q?z-.06:z+1.06,.24,.15,.1,[.7,.55,.2],M.metal);
   prop.bed(L,x+2.6,0,q?a+4.7:a+1.3,q?2:0,[[.35,.06,.06],[.1,.2,.16],[.3,.2,.1]][R()*3|0]);if(e<.55)prop.bed(L,x+.6,0,q?a+4.7:a+1.3,q?2:0,[.35,.06,.06]);else prop.chair(L,x-1,0,q?a+5:a+1,q?2:0);L.sbox(x-1.5,0,mz,.7,.65,1.5,[.24,.12,.06],M.wood);if(e>.35)prop.tv(L,x-1.5,.65,mz,1,1);prop.pic(L,x+3.94,1.7,mz,'x',[.3,.24,.14]);if(!B)prop.lamp(L,x+3.5,q?a+1:a+5,0);prop.rug(L,x+1,0,mz,2,1.4,[.2,.05,.05])};

 // ----- links to the first wing -----
 C(128,30,132,34,s.star,0,2.8);C(128,60,132,64,s.star,0,2.8);C(19,74,24,104,s.star,0,3);C(124,88,128,104,s.star,0,3);dress(19,76,24,104,{panel:1});dress(124,89,128,104);for(const z of[79,87,95,101])lamp(21.5,z,.55,8);for(const z of[93,100])lamp(126,z,.55,8);rug(21.5,83,3,4.4);rug(21.5,97,3,4.4);

 // ----- promenade: tan walls, lamps, plants, and openings into the sunken hall -----
 C(132,20,138,104,s.tan,0,3);for(let z=24;z<104;z+=8)lamp(135,z,.62,9);dress(132,20,138,104,{gap:5.4,I:.55});for(const z of[27,37.5,58,75,83,98])prop.plant(L,132.6,0,z,2);for(const[z]of[[23],[43],[51],[71],[87]])fake(132.07,z,'x');
 C(139,34,147,78,s.ball,0,6.2);C(147,34,196,78,s.sunk,-1.2,7.4);
 for(const[a,b]of[[44,49],[66,71]])C(138,a,139,b,s.tan,0,2.7);for(const[a,b]of[[36,42],[51,57],[59,64],[72,77]])C(138,a,139,b,s.tan,.95,1.65);
 const frame=(a,b,y)=>{for(const z of[a,b])L.box(138.5,(y+2.7)/2,z,1.16,2.7-y,.3,[.24,.05,.03],M.wood);L.box(138.5,2.66,(a+b)/2,1.16,.24,b-a+.3,[.24,.05,.03],M.wood);if(y)L.box(138.5,y,(a+b)/2,1.2,.1,b-a,[.24,.05,.03],M.wood)};frame(44,49,0);frame(66,71,0);for(const[a,b]of[[36,42],[51,57],[59,64],[72,77]])frame(a,b,.95);

 // ----- the sunken hall -----
 for(let k=0;k<8;k++)C(147+k,52,148+k,56,s.ball,-.15*(k+1),6.2+.15*(k+1));for(let k=0;k<4;k++)C(147+k,34,148+k,38,s.ball,-.3*(k+1),6.2+.3*(k+1));
 const par=(z0,z1)=>{const m=(z0+z1)/2,l=z1-z0;L.box(147,.1,m,.24,.2,l,white,M.plaster);L.box(147,.62,m,.14,.86,l,oak,M.wood);L.box(147,1.1,m,.26,.09,l+.1,oak.map(v=>v*1.25),M.wood);L.box(147.05,-.62,m,.1,1.2,l,white,M.plaster);L.solid(146.87,z0,147.13,z1,-1.2,1.15)};par(38,52);par(56,78);
 for(const z of[38,52,56])for(const[y,w,h]of[[2.9,.26,6.6],[.6,.36,1.3],[1.2,.42,.1],[.06,.46,.16]])L.box(147,y,z,w,h,w,oak.map(v=>v*1.15),M.wood);
 for(const z of[52,56]){L.box(151.3,-.42,z,8.7,.75,.2,white,M.plaster,0,-.149);L.box(151.3,.34,z,8.6,.06,.06,grey,M.metal,0,-.149);for(let k=0;k<7;k++)L.box(147.8+k*1.18,-.02-k*.176,z,.05,.72,.05,grey,M.metal);L.solid(147.1,z-.1,155.4,z+.1,-1.2,.6)}
 for(let x=158;x<184;x++)for(let z=44;z<66;z++)L.c[L.i(x,z)]=6.95;L.box(171,6.9,55,25.6,.05,21.6,[1,.93,.8],M.glow);for(const[x,z,w,d]of[[171,43.8,27.6,.8],[171,66.2,27.6,.8],[157.8,55,.8,21.6],[184.2,55,.8,21.6]])L.box(x,6.14,z,w,.34,d,oak.map(v=>v*1.2),M.wood);for(const[x,z,w,d]of[[171,44.3,26.4,.14],[171,65.7,26.4,.14],[158.2,55,.14,21.6],[183.8,55,.14,21.6]])L.box(x,6.55,z,w,.8,d,white,M.plaster);
 for(const x of[162,171,180])for(const z of[48,55,62])L.lights.push({x,z,col:WW,I:.95,r:18});for(let x=150;x<196;x+=9)for(const z of[37,75])lamp(x,z,1,12);for(const z of[38,47,58,70])lamp(143,z,.95,11);for(const z of[42,50,58,66])lamp(191,z,1,12);for(const[x,z]of[[152,48],[154,70],[188,40]])vent(x,z,6.2);
 const st=sty(white,M.plaster,[.018,.105,.055],M.facet,[.62,.56,.47],M.plain);C(160,47,182,63,st,-.72,7.67);for(const[x,z,w,d]of[[171,47.35,21.4,.07],[171,62.65,21.4,.07],[160.35,55,.07,15.4],[181.65,55,.07,15.4]])L.box(x,-.705,z,w,.02,d,white);for(const[x,z,w,d]of[[171,46.97,22.1,.1],[171,63.03,22.1,.1],[159.97,55,.1,16.1],[182.03,55,.1,16.1]])L.box(x,-.95,z,w,.5,d,white,M.plaster);
 for(let x=151.5;x<194;x+=6.2){win(x,4.6,34.05,'z',3.7,1);win(x,4.6,77.95,'z',3.7,-1)}for(let z=39;z<76;z+=6.4){win(195.95,4.6,z,'x',3.7,-1);win(139.05,4.6,z,'x',3.7,1)}
 red(160,-1.2,34.06,'z',1,3);red(163.6,-1.2,34.06,'z',1,3);red(182,-1.2,34.06,'z',1,3);red(195.94,-1.2,50,'x',-1,3);red(195.94,-1.2,58,'x',-1,2);red(195.94,-1.2,60.6,'x',-1,2);red(156,-1.2,77.94,'z',-1,3);rack(167.4,-1.2,35,0);rack(169,-1.2,35,0);rack(194.8,-1.2,54,1.57);
 for(const[x,z]of[[153,42],[155.5,41],[186,38],[191.6,42],[192,70],[186,74],[176,74.6],[163,74.4],[152.4,72],[151.6,61]])round(x,-1.2,z,1.7,wine);for(let k=0;k<6;k++)prop.chair(L,193.6,-1.2,63.4+k*.8,3,[.09,.055,.05]);for(let k=0;k<5;k++)prop.chair(L,172+k*.85,-1.2,35,0,[.09,.055,.05]);
 for(const[x,z]of[[141.6,41],[141.6,74],[186.5,45],[186.5,65]]){const y=L.f[L.i(x,z)];L.box(x,y+3.6,z,.8,7.4,.8,grey,M.plaster);L.box(x,y+.95,z,.86,.9,.86,wine,M.plaster);for(const v of[.42,1.46])L.box(x,y+v,z,.92,.1,.92,grey);L.box(x,y+.12,z,.96,.24,.96,grey);L.solid(x-.45,z-.45,x+.45,z+.45,y,y+6)}
 cart(145.6,60,0);cart(145.4,37,.3);prop.plant(L,140.2,0,43,2.2);prop.plant(L,140.2,0,64.8,2.2);prop.plant(L,194.6,-1.2,35.4,2.2);prop.plant(L,166,-1.2,35,1.6);L.box(178.6,4.7,34.2,.9,.34,.08,[.12,1,.3],M.glow);L.glow(178.6,4.7,34.5,[.1,1,.3],1.6,-1);
 L.subject('sunken',171,1,55,24);L.spot('spot21',171,55);

 // ----- stairs up from the hall to the dining room and the elevator lobby -----
 for(let k=0;k<6;k++){C(168,78+k,172,79+k,s.ball,-1.2+.2*(k+1),3);C(190,33-k,194,34-k,s.ball,-1.2+.2*(k+1),3)}
 lamp(170,82,.5,7);C(190,12,194,28,s.star,0,3);C(182,12,190,16,s.star,0,3);for(const z of[17,25])lamp(192,z,.55,8);dress(190,14,194,28,{panel:1});

 // ----- elevator lobby -----
 C(132,8,138,20,s.greenw,0,3.6);C(138,8,182,20,s.greenw,0,3.6);for(const x of[144,152,160,168,176])tray(x,14,2,3.6);for(const x of[135,140,148,156,164,172,180])L.lights.push({x,z:14,col:W,I:.75,r:9});for(const x of[142,150,158,166,174]){L.box(x,1.2,8.07,1.9,2.4,.1,[.3,.3,.29],M.metal);L.box(x,1.2,8.13,.03,2.36,.04,[.04,.04,.04]);for(const q of[-1,1])L.box(x+q*1.04,1.25,8.1,.2,2.5,.2,wood,M.wood);L.box(x,2.56,8.1,2.3,.2,.2,wood,M.wood);L.box(x,2.85,8.1,.5,.2,.08,[1,.2,.08],M.glow);L.box(x+1.4,1.15,8.07,.14,.3,.06,[.62,.5,.24],M.metal);taken.push([true,8,x])}
 // one of them is open, and only light is inside
 L.box(166,1.2,8.14,1.7,2.36,.06,[1,.98,.92],M.glow);L.lights.push({x:166,z:9.6,col:[1,.98,.92],I:1.1,r:8});for(const x of[146,162,178]){prop.sofa(L,x,0,17.8,2,[.3,.05,.05]);prop.table(L,x,0,15.8,1.2,.6,wood);prop.plant(L,x+2.2,0,18.4,2)}cart(170.4,11.2,.5);rug(154,14,4.6,2.8);rug(170,14.6,4.6,2.8);bench(136,9.2,0);L.add(G.cyl,mul(mul(T(154,2.5,19.93),RX(1.571)),S(.9,.06,.9)),[.8,.76,.66]);L.box(154,2.62,19.86,.04,.3,.03,dk);L.box(154.1,2.5,19.86,.24,.04,.03,dk);

 // ----- dining room -----
 C(138,90,144,94,s.star,0,2.8);C(144,84,188,100,s.din,0,4.6);C(188,84,194,100,s.lounge,.4,4.2);C(166,100,170,104,s.star,0,3);for(const x of[149,158,167,176,185])for(const z of[88,96])x===167&&z===96?lamp(x,z,.8,9):chandelier(x,3.4,z,4.6);
 for(let k=0;k<11;k++){const x=147.6+(k%6)*7,z=k<6?88:96;if(x>164&&x<172&&k>5)continue;round(x,0,z,1.7,[.72,.69,.62],.76);L.add(G.cyl,mul(T(x,.42,z),S(1.72,.7,1.72)),[.62,.59,.53]);L.add(G.cyl,mul(T(x,.86,z),S(.12,.2,.12)),[.2,.06,.05]);for(let q=0;q<4;q++)if(R()<.85){const a=q*1.571+R()*.3;prop.chair(L,x+Math.sin(a)*1.35,0,z+Math.cos(a)*1.35,[2,3,0,1][q],[.2,.09,.05],0)}}
 for(let k=0;k<26;k++)L.box(193.4+.1*Math.sin(k*1.9),2.5,84.4+k*.62,.24,4.2,.6,k%2?[.33,.03,.04]:[.24,.02,.03]);L.box(188.1,.2,92,.14,.42,16,wood,M.wood);prop.table(L,191,.4,92,2.2,.9,[.12,.07,.05]);chandelier(191,3.8,92,4.6);for(const[x,z]of[[145,85],[145,99],[187,85.2],[187,99]])prop.plant(L,x,0,z,2.1);L.subject('dining',167,1.2,91,22);

 // ----- the very long corridor -----
 C(19,104,198,109,s.star,0,3.3);for(let x=24;x<196;x+=8.5){lamp(x,106.5,.72,8.5);if((x/8.5|0)%2===0)rug(x+4,106.5,4.6,2.9)}dress(28,104,195,109,{panel:1,gap:3.6});for(const x of[34,50,66,84,98,112,146,158,178,188])fake(x,(x|0)%4?104.07:108.93,'z');for(const x of[30,72,106,142,182])prop.plant(L,x,0,108.3,2);
 L.box(197.95,1.2,106.5,.1,2.4,1.7,[1,.98,.92],M.glow);for(const z of[105.5,107.5])L.box(197.9,1.25,z,.2,2.5,.2,[.4,.39,.37],M.metal);L.box(197.9,2.55,106.5,.2,.2,2.1,[.4,.39,.37],M.metal);L.lights.push({x:196.6,z:106.5,col:[1,.98,.9],I:1.2,r:8});exit(19.3,2.8,106.5,'x');

 // ----- swimming pool nobody uses -----
 C(115,109,119,114,s.star,0,2.8);C(100,114,134,140,s.hpool,0,5);C(106,119,128,135,s.hwet,-1.7,6.7);for(const x of[104,117,130])for(const z of[117,127,137])L.light(x,z,[.62,.95,.92],.62,11,'panel');prop.rail(L,107,118.95,113,118.95,0);
 for(let k=0;k<5;k++){const z=118+k*4;for(const[x,q]of[[102.4,1],[131.6,-1]]){L.sbox(x,0,z,1.9,.36,.7,[.72,.72,.66]);L.box(x-q*.75,.62,z,.7,.07,.66,[.72,.72,.66],0,0,q*-.8)}}for(let x=104;x<132;x+=7)win(x,2.6,139.95,'z',4.6,-1);L.box(117,.05,135.3,1.2,.1,.6,white);prop.plant(L,101,0,139,2.2);prop.plant(L,133,0,139,2.2);exit(117,3,114.1,'z');L.subject('hotelpool',117,.6,127,20);

 // ----- lounge with a fire -----
 C(75,109,79,114,s.star,0,2.8);C(62,114,92,134,s.lounge,0,3.6);L.sbox(77,0,133.4,4.2,1.3,1.1,[.3,.27,.24],M.concrete);L.box(77,2.45,133.6,3.2,2.3,.7,[.3,.27,.24],M.concrete);L.box(77,1.36,133.2,4.8,.14,1.5,wood,M.wood);L.box(77,.55,132.82,1.7,.85,.06,[.02,.015,.012]);for(let k=0;k<7;k++)L.add(G.cone,mul(T(76.4+k*.2,.42+.06*(k%3),132.76),S(.22,.42+.16*(k%2),.05)),[1,.42+.1*(k%2),.08],M.glow);L.glow(77,.6,132.5,[1,.45,.12],2.6);L.lights.push({x:77,z:131,col:[1,.5,.18],I:1.3,r:11});prop.rug(L,77,0,128.6,6,4.4,[.22,.05,.05]);
 prop.sofa(L,77,0,126,0,[.2,.07,.04]);prop.sofa(L,73.4,0,128.8,1,[.2,.07,.04]);prop.sofa(L,80.6,0,128.8,3,[.2,.07,.04]);prop.table(L,77,0,128.6,1.5,.8,wood);for(let k=0;k<9;k++){const z=115.8+k*2.05;for(const[x,q]of[[62.35,1],[91.65,-1]]){L.sbox(x,0,z,.6,2.9,1.98,[.17,.08,.04],M.wood);for(let v=0;v<5;v++){L.box(x+q*.3,.42+v*.54,z,.04,.4,1.8,[.03,.02,.015]);for(let b=0;b<8;b++)if(R()<.86)L.box(x+q*.33,.38+v*.54,z-.78+b*.22,.05,.26+R()*.1,.15,[[.3,.06,.05],[.07,.16,.1],[.08,.1,.2],[.36,.26,.12]][R()*4|0])}}}
 for(const[x,z]of[[67,119],[86,119],[67,125],[86,126]]){round(x,0,z,1.2,wood);prop.chair(L,x-1,0,z,1,[.2,.08,.05]);prop.chair(L,x+1,0,z,3,[.2,.08,.05]);prop.lamp(L,x+1.7,z-1.2,0)}lamp(77,118,.7,10);lamp(68,130,.35,7);lamp(86,131,.35,7);L.subject('lounge',77,1.2,132,18);

 // ----- kitchen -----
 C(39,109,42,114,s.kitchen,0,2.6);C(28,114,56,132,s.kitchen,0,3.4);for(const[x,z,I]of[[34,119,.85],[48,119,.6],[34,128,.5],[49,127,.85]])L.light(x,z,[.9,1,.94],I,10,'tube');for(const z of[119.6,125.6]){L.sbox(42,0,z,17,.9,1.3,[.46,.47,.46],M.metal);L.box(42,1.75,z,17,.05,.7,[.5,.51,.5],M.metal);for(let k=0;k<5;k++)L.box(34.4+k*3.8,1.3,z,.05,.9,.05,[.5,.5,.5],M.metal);for(let k=0;k<13;k++)L.add(G.cyl,mul(T(34.6+k*1.24,k%3?.99:1.9,z+(R()-.5)*.6),S(.3+R()*.22,.18+R()*.16,.3)),[.42,.42,.4],M.metal)}
 for(let k=0;k<7;k++)L.sbox(29.2+k*1.55,0,131.4,1.5,1.9,1,k%3?[.55,.56,.54]:[.35,.36,.36],M.metal);L.box(50.6,2.5,131.1,7,1,1.6,[.44,.45,.44],M.metal);L.sbox(50.6,0,131.3,7,.95,1.1,[.2,.2,.2],M.metal);for(let k=0;k<6;k++)L.box(48+k*1.05,.97,131.2,.5,.04,.5,k===2?[1,.2,.05]:[.05,.05,.05],k===2?M.glow:0);prop.fridge(L,28.8,0,116,1);prop.fridge(L,28.8,0,117.2,1);L.subject('kitchen',42,1.2,124,16);

 // ----- more guest halls -----
 C(20,109,24,148,s.star,0,3);C(24,144,146,148,s.star,0,3);C(146,109,150,148,s.star,0,3);C(150,118,198,122,s.star,0,3);C(150,134,198,138,s.star,0,3);C(194,109,198,148,s.star,0,3);
 for(const x of[156,164,172,180]){guest(x,117,0);guest(x,122,1)}for(const x of[156,164,172,180]){guest(x,138,1);fake(x+3,134.07,'z')}for(const x of[30,38,46,64,72,80]){guest(x,143,0)}for(const x of[34,50,58,68,84,92,102,112,122,132,140])fake(x,147.93,'z');for(const x of[100,110,120,130])fake(x,144.07,'z');for(const z of[114,124,134])fake(20.07,z,'x');for(const z of[114,128,142]){fake(146.07,z,'x');fake(197.93,z+2,'x')}
 dress(24,144,146,148,{gap:4});dress(150,118,198,122,{gap:4});dress(150,134,198,138,{gap:4});dress(20,109,24,144,{gap:5});dress(146,109,150,148,{gap:5});dress(194,109,198,146,{gap:5});for(let x=30;x<146;x+=11)lamp(x,146,.45,7.5);for(let x=156;x<196;x+=10)for(const z of[120,136])lamp(x,z,.45,7.5);for(const z of[113,122,131,140]){lamp(22,z,.45,7.5);lamp(148,z,.45,7.5);lamp(196,z,.45,7.5)}exit(24.4,2.75,146,'x');exit(196,2.75,147.9,'z');exit(150.2,2.75,120,'x');
 for(const[x0,z0,x1,z1]of[[24,144.55,146,144.55],[24,147.45,146,147.45],[150,118.55,194,118.55],[150,121.45,194,121.45],[150,134.55,194,134.55],[150,137.45,194,137.45]])line(x0,z0,x1,z1,[.4,.3,.22],.07);

 for(const f of later)f();
 L.cards.push([163,-.44,74.4],[153,-.44,42],[162,.8,15.8],[178,.8,15.8],[191,1.2,92],[77,.8,128.6],[42,.93,119.6],[102.4,.38,126],[157.8,.68,42],[86,.76,126]);L.cards.splice(-2,1);
 L.items.push({id:'gift19',x:191.4,y:.4,z:86},{id:'gift20',x:45,y:0,z:138.4});
 L.mobs[0].way.push([130,32],[135,46],[143,47],[143,54],[153,54],[157,58],[170,76],[170,92],[170,106],[196,106],[196,120],[170,120],[148,120],[148,146],[90,146],[40,146],[22,130],[22,106],[41,112],[77,112],[77,122],[117,112],[104,116],[126,98],[126,60]);
 return[[s.tan,[[0,.17,.05,[.62,.52,.36]]]],[s.ball,[[0,.42,.05,wine,M.plaster],[.42,.5,.08,grey]]],[s.sunk,[[0,.42,.05,wine,M.plaster],[.42,.5,.08,grey]]],[s.din,[[0,.95,.03,[.24,.12,.06],M.wood],[.95,1.04,.08,wood,M.wood]]],[s.lounge,[[0,.2,.06,dk],[.9,1,.07,wood,M.wood]]]]}

// ---------- Rooms behind the doors, and the key cubbies ----------
function hotelRooms(L,doors,down,R){const s=STY,empty=(x,z)=>x>0&&z>0&&x<L.W-1&&z<L.H-1&&!L.s[L.i(x,z)],DIR=[[0,1],[1,0],[0,-1],[-1,0]],used=[];let rooms=0;
 for(const[x,z,ax]of doors){const zw=ax==='z',plane=Math.round(zw?z:x),c=Math.floor(zw?x:z),at=(u,v)=>zw?[u,v]:[v,u];let q=0;for(const d of[1,-1]){const inside=d>0?plane:plane-1,out=d>0?plane-1:plane;if(empty(...at(c,inside))&&!empty(...at(c,out)))q=d}
  // stand the door on whatever floor is in front of it
  const front=L.i(...at(c,q<0?plane:plane-1)),y=L.s[front]?L.f[front]:0;
  let size=0;if(q){const cell=d=>q>0?plane+d:plane-1-d;for(const n of[6,5,4]){const u0=c-(n>>1),ok=[...Array(n+2)].every((_,i)=>[...Array(n+2)].every((_,d)=>empty(...at(u0-1+i,cell(d)))));if(ok){size=n;break}}}
  if(!size){prop.door(L,x,y,z,ax,0,2.25);continue}
  const n=size,u0=c-(n>>1),cell=d=>q>0?plane+d:plane-1-d,carve=(a,b,p,r,st,h)=>{const[x0,z0]=at(a,p),[x1,z1]=at(b,r);L.carve(Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1),st,y,y+h)};
  carve(u0,u0+n,Math.min(cell(1),cell(n)),Math.max(cell(1),cell(n))+1,s.room2,2.9);carve(c,c+1,cell(0),cell(0)+1,s.star,2.3);used.push([ax,plane,c+.5]);
  const[dx,dz]=at(c+.5,cell(0)+.5);openDoor(L,dx,dz,ax,0,y);
  // v: metres into the room from the wall behind the door. u: metres across
  const P=(u,v)=>at(u0+u,q>0?plane+1+v:plane-1-v),face=(du,dv)=>{const[a,b]=at(du,dv*q);return DIR.findIndex(d=>d[0]===a&&d[1]===b)},back=face(0,-1),left=face(1,0),right=face(-1,0),e=R();
  {const[a,b]=P(n-1.1,n-1.15);prop.bed(L,a,y,b,back,[[.35,.06,.06],[.1,.2,.16],[.3,.2,.1],[.12,.14,.3]][rooms%4])}
  {const[a,b]=P(.55,n-.55);prop.lamp(L,a,y,b)}
  {const[a,b]=P(.55,n/2-.1);prop.table(L,a,y,b,zw?.7:1.2,zw?1.2:.7,[.3,.15,.06]);L.box(a,y+.8,b+(zw?.34:0),.14,.04,.14,[.6,.5,.2],M.metal);const[e0,f]=P(1.35,n/2-.1);prop.chair(L,e0,y,f,right);L.cards.push([a,y+.8,b])}
  {const[a,b]=P(n-.4,1);L.sbox(a,y,b,zw?.6:1.3,.66,zw?1.3:.6,[.24,.12,.06],M.wood);if(e<.6&&n>4)prop.tv(L,a,y+.66,b,left,1);else L.cards.push([a,y+.7,b])}
  {const[a,b]=P(n/2,n/2);prop.rug(L,a,y,b,1.8,1.8,[.2,.05,.05]);down(a,b,.65,7)}
  {const[a,b]=P(n/2,n-.03);prop.pic(L,a,y+1.75,b,zw?'z':'x',[.3,.24,.14])}
  rooms++}
 // wooden cubbies on a wall, like the key shelves: somewhere else for the card to be
 const oak=[.5,.29,.11],dark=oak.map(v=>v*.6);let shelves=0;
 for(const[ax,plane,q,t0]of[['x',88,1,24],['x',93,-1,73],['z',18,-1,49],['z',18,-1,73],['z',64,-1,108],['z',28,1,104],['z',66,1,76],['z',74,-1,30],['x',132,1,32],['x',138,-1,88],['x',34,-1,31],['z',30,1,10],['z',84,1,20],['x',8,1,44]]){
  const zw=ax==='z',ok=[0,1,2,3].every(k=>{const t=Math.floor(t0+k),a=q>0?plane:plane-1,b=q>0?plane-1:plane;return zw?L.open(t,a)&&!L.open(t,b):L.open(a,t)&&!L.open(b,t)})&&!used.some(d=>d[0]===ax&&d[1]===plane&&d[2]>t0-1&&d[2]<t0+4);if(!ok)continue;
  const i=zw?L.i(t0|0,q>0?plane:plane-1):L.i(q>0?plane:plane-1,t0|0),y=L.f[i],B=(t,h,d,w,hh,dd,c)=>zw?L.box(t,y+h,plane+q*d,w,hh,dd,c,M.wood):L.box(plane+q*d,y+h,t,dd,hh,w,c,M.wood);
  B(t0+2,.94,.25,4,.07,.5,oak);B(t0+2,1.95,.2,4,.07,.4,oak);B(t0+2,1.45,.035,4,1,.05,dark);for(let k=0;k<=4;k++){B(t0+k,1.45,.22,.07,1.06,.44,oak);B(t0+k,.74,.12,.07,.34,.2,dark)}
  for(const k of[0.5,2.5])L.cards.push(zw?[t0+k+(shelves%2),.98+y,plane+q*.27]:[plane+q*.27,.98+y,t0+k+(shelves%2)]);
  zw?L.solid(t0,plane+Math.min(0,q*.5),t0+4,plane+Math.max(0,q*.5),y+.6,y+2):L.solid(plane+Math.min(0,q*.5),t0,plane+Math.max(0,q*.5),t0+4,y+.6,y+2);shelves++}
 L.roomCount=rooms;L.shelfCount=shelves}
