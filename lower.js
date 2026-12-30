// ---------- Red Neighborhood and the Lower Lobby, from the recording ----------
// Way 1: a small room off the south edge of the Backrooms, through its door, down the pit with the blue tape, out of a tunnel into a street
//        where everything is lit red, into the last house on the left, along the corridor and over the edge.
// Way 2: the Northeast Wing of the Dead Mall.
// The only way out of the Lower Lobby is a green glow. Every fifteen minutes there is an 18 percent chance that it lights up, in five rooms, for five minutes. The rest of the Lower Lobby is in depths.js
const LOWX=160,GREEN_T=900,GREEN_ON=300,GREEN_P=18;
// the same answer for everybody, because it only depends on the clock
function greenLuck(n){let h=Math.imul(n^n>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);return((h^h>>>16)>>>0)%100<GREEN_P}
// the wall under a roof: a triangle on top of a house front
function gable(L,x,n,z0,z1,h,rg,st){const m=(z0+z1)/2;quad(L.v,[x,h-.02,z0],[x,h-.02,z1],[x,h+rg,m],[x,h+rg,m],[n,0,0],st.w,st.wm)}
// tall trees with the red light in them
function redTree(L,x,z,y,h){const R=rng((x*17+z*29|0)+3);L.add(G.cyl,mul(T(x,y+h*.3,z),S(.34,h*.62,.34)),[.24,.12,.1],M.wood);for(let k=0;k<46;k++){const t=k/46,a=k*2.4+R(),r=h*.2*(1-Math.abs(t-.35))*(.5+R()*.6),g=.35+R()*.9,q=.55+R()*.75;L.add(G.sphere,mul(mul(T(x+Math.cos(a)*r,y+h*(.34+t*.66),z+Math.sin(a)*r),RZ(R()*2)),S(q*1.5,q*.8,q*1.2)),[.62*g,.2*g,.17*g],M.grass)}L.solid(x-.2,z-.2,x+.2,z+.2,y,y+h)}
function buildRed(){const L=newLevel(LOWW,186,{name:'Red Neighborhood',fog:[.0025,.0006,.0006],dens:.02,amb:[.032,.012,.011],start:[58.5,9,Math.PI]}),s=STY,R=rng(4117),RED=[1,.05,.035],W=[1,.95,.78],y=.14;
 const P=(w,f,c,o)=>sty(w,M.plaster,f,M.carpet,c,M.ceil,o);
 s.r_tun=P([.62,.58,.36],[.42,.37,.22],[.58,.54,.36]);s.r_road=sty([.012,.005,.005],M.plain,[.2,.17,.17],M.asphalt,[.004,.003,.004],M.plain);s.r_walk=sty([.012,.005,.005],M.plain,[.42,.36,.34],M.concrete,[.004,.003,.004],M.plain);
 s.r_lawn=sty([.012,.005,.005],M.plain,[.11,.12,.08],M.grass,[.004,.003,.004],M.plain);const H=(w,m=M.siding)=>sty(w,m,[.1,.08,.08],M.concrete,[.004,.003,.004],M.plain,{opaque:1});
 const h1=H([.62,.55,.5]),h2=H([.5,.44,.42]),h3=H([.58,.42,.36]);s.r_brick=H([.44,.18,.13],M.plaster);const inn={own:1,roofed:1};
 s.r_in=sty([.3,.17,.14],M.plaster,[.26,.16,.1],M.wood,[.16,.12,.11],M.plaster,inn);s.r_cor=sty([.6,.6,.4],M.plaster,[.4,.39,.36],M.carpet,[.42,.42,.4],M.ceil,inn);
 // ----- the tunnel you land in -----
 L.carve(53,3,64,14,s.r_tun,0,6.4);L.carve(56,14,61,30,s.r_tun,0,3.3);L.light(58.5,8,[1,.92,.62],.9,10,'panel');L.light(58.5,20,[1,.92,.62],.8,9,'panel');
 for(const z of[17,22.5,28])for(const x of[56.12,60.88])L.box(x,1.65,z,.26,3.3,.5,[.62,.58,.36],M.plaster);for(const x of[56.03,60.97])L.box(x,.1,22,.05,.2,16,[.4,.36,.2]);
 L.box(60.86,1.65,29.6,.6,3.4,.4,[.5,.46,.28],M.plaster,0,.05);
 // ----- the street -----
 const Z0=30,Z1=168;L.carve(34,Z0,50,Z1,s.r_lawn,y,24);L.carve(50,Z0,53,Z1,s.r_walk,y,24);L.carve(53,Z0,64,Z1,s.r_road,0,24);L.carve(64,Z0,67,Z1,s.r_walk,y,24);L.carve(67,Z0,88,Z1,s.r_lawn,y,24);
 L.box(58.5,3.75,29.96,33,7,.1,[.2,.14,.13],M.siding);L.box(47,3.6,30,6,7,.2,[.2,.14,.13],M.siding);// the wall the tunnel comes out of
 L.box(58.5,1.65,29.9,5.4,3.4,.02,[.02,.02,.02]);
 for(let z=Z0+1;z<Z1;z+=3)for(const q of[-.17,.17])L.box(58.5+q,.012,z+1,.11,.02,2.2,[.6,.42,.12]);for(const x of[53,64])L.box(x,.08,(Z0+Z1)/2,.24,.2,Z1-Z0,[.4,.35,.33],M.concrete);
 for(const x of[51.5,65.5])for(let z=Z0+2;z<Z1;z+=2)L.box(x,y+.005,z,3,.012,.04,[.2,.17,.16]);
 // houses: x0, z0, x1, z1, style, height. They face the road
 const house=(x0,z0,x1,z1,st,h)=>{L.carve(x0,z0,x1,z1,st,h,24);const f=x0>58?x0:x1,n=x0>58?-1:1,m=(z0+z1)/2,l=z1-z0,w=x1-x0,tr=[.7,.64,.6];const rg=l/2*.655;for(const q of[-1,1])L.box((x0+x1)/2,h+rg/2+.12,m+q*l/4,w+1,.22,l/2*1.26,[.13,.09,.09],M.siding,0,0,q*.58);gable(L,f,n,z0,z1,h,rg,st);
  prop.door(L,f+n*.06,y,m,'x',[.3,.22,.2]);for(const q of[-1,1]){prop.win(L,f+n*.06,1.75,m+q*l*.3,'x',1.9,1.4)}L.box(f+n*1.1,2.75,m,2.3,.14,3.2,[.13,.09,.09],M.siding);for(const q of[-1.4,1.4])L.box(f+n*2,1.4,m+q,.14,2.7,.14,tr);L.sbox(f+n*1.1,y,m,2.2,.22,3,[.36,.3,.28],M.concrete);
  L.lights.push({x:f+n*3.4,z:m-l*.22,col:RED,I:1.7,r:13},{x:f+n*3.4,z:m+l*.3,col:RED,I:1.15,r:11})};
 [[70,38,82,50,h1,3.6],[70,64,82,76,h2,3.4],[70,90,82,102,h3,3.8],[70,115,82,127,h1,3.4],[37,42,47.4,54,h2,3.5],[37,68,47.4,80,h1,3.7],[37,94,47.4,106,h2,3.4],[37,119,47.4,131,h3,3.6],[37,146,47.4,158,h1,3.5]].forEach(a=>house(...a));
 // white picket fences with a gap at every path
 const pk=[.74,.7,.66];for(const[a,b]of[[31,43],[45,56.6],[59.4,68.6],[71.4,82],[84,94.8],[97.8,108],[110,119.6],[122.6,136]])prop.fence(L,67.15,a,67.15,b,pk,y);for(const[a,b]of[[33,46.4],[49.6,60],[62,72.4],[75.6,86],[88,98.4],[101.6,112],[114,123.4],[126.6,138],[140,150.4],[153.6,167]])prop.fence(L,49.85,a,49.85,b,pk,y);
 // tall trees behind and between, lit from below
 for(const[x,z,h]of[[69,33.6,8.6],[78,56,9.4],[71,58.6,7.4],[79,83,9.8],[70.6,85,8],[80,108,9],[71,109,7.6],[72,133,8.4],[36,36.4,8.8],[43,61,9.6],[37,63,8],[42,87,9.8],[36.4,89,8.6],[43,112.4,9.4],[37,113,8],[42,138,9.6],[36,140,8.6],[42,163,9]]){redTree(L,x,z,y,h);L.lights.push({x:x+(x>58?-1.6:1.8),z:z+1.2,col:RED,I:.8+R()*.7,r:9})}
 // street lamps on long arms, small and far apart; hydrants, bins, a post box
 for(let k=0;k<6;k++){const z=44+k*21,x=k%2?51:66,a=k%2?1:-1;L.add(G.cyl,mul(T(x,3.7,z),S(.13,7.2,.13)),[.05,.04,.045],M.metal);L.box(x+a*1.6,7.2,z,3.2,.08,.08,[.05,.04,.045]);L.box(x+a*3.2,7.1,z,.7,.1,.3,[1,.86,.62],M.glow);L.glow(x+a*3.2,7,z,[1,.8,.5],1.5,-1);L.lights.push({x:x+a*3.2,z,col:[1,.62,.45],I:.42,r:8});L.solid(x-.1,z-.1,x+.1,z+.1,0,7)}
 for(const[x,z]of[[52.2,40],[64.8,74],[52.2,101],[64.8,130]]){L.add(G.cyl,mul(T(x,y+.32,z),S(.28,.64,.28)),[.4,.06,.05]);L.add(G.sphere,mul(T(x,y+.66,z),S(.3,.26,.3)),[.4,.06,.05]);L.add(G.cyl,mul(mul(T(x,y+.42,z),RZ(1.571)),S(.14,.46,.14)),[.4,.06,.05]);L.solid(x-.2,z-.2,x+.2,z+.2,y,y+.8)}
 for(const[x,z]of[[64.9,55.4],[51.9,66],[64.9,106]]){L.add(G.cyl,mul(T(x,y+.42,z),S(.5,.84,.5)),[.06,.05,.055],M.metal);L.solid(x-.25,z-.25,x+.25,z+.25,y,y+.9)}
 // stars
 for(let k=0;k<230;k++){const x=36+R()*50,z=34+R()*132,q=.05+R()*.07;L.box(x,23.9-R()*.4,z,q,.03,q,[1,.96,.9],M.glow)}
 // the end of the road
 L.box(58.5,1,167.6,11,.24,.1,[.8,.75,.7]);for(let k=0;k<8;k++)L.box(53.7+k*1.38,1,167.53,.5,.24,.06,[.7,.05,.04],0,0,.0);L.solid(53,167.4,64,167.8,0,3);for(const x of[54,63])L.box(x,.6,167.6,.12,1.3,.12,[.3,.28,.26]);
 // ----- the last house on the left: red brick, two floors, pale windows -----
 {const x0=72,z0=138,z1=158,m=148,h=8.6;L.carve(x0,z0,92,z1,s.r_brick,h,24);L.carve(67,z0+6,72,z1-6,s.r_walk,y,24);
  // steps up to the porch
  L.carve(68,146,69,150,s.r_walk,.42,24);L.carve(69,144,72,152,s.r_walk,.8,24);
  const br=(x,yy,z,t,hh,w)=>L.box(x,yy,z,t,hh,w,[.46,.17,.125],M.plaster),mo=[.24,.1,.085];
  for(let r=0;r<28;r++){const Y=.3+r*.3;L.box(x0-.012,Y,m,.02,.028,20,mo);for(let q=0;q<25;q++){const z=z0+.4+q*.8+(r%2)*.4;if(z<z1)L.box(x0-.012,Y+.15,z,.02,.28,.028,mo)}}
  const pane=(z,Y,w,hh)=>{L.box(x0-.05,Y,z,.06,hh,w,[.86,.7,.74],M.glow);for(let k=0;k<=3;k++)L.box(x0-.1,Y,z-w/2+k*w/3,.08,hh+.1,.08,[.06,.05,.055]);for(const q of[-hh/2,0,hh/2])L.box(x0-.1,Y+q,z,.08,.08,w+.1,[.06,.05,.055]);for(let k=0;k<3;k++){const c=z-w/2+(k+.5)*w/3;L.add(G.cyl,mul(mul(T(x0-.045,Y+hh/2,c),RZ(1.571)),S(w/3.1,.05,w/3.1)),[.86,.7,.74],M.glow)}L.glow(x0-.6,Y,z,[.5,.16,.2],2.4,-1)};
  pane(141.4,2.7,2.1,1.8);pane(154.6,2.7,2.1,1.8);pane(141.4,6.3,2.1,1.7);pane(148,6.4,2.1,1.7);pane(154.6,6.3,2.1,1.7);
  // porch roof, brick posts, rails
  L.box(70.3,3.95,m,3.9,.2,9,[.07,.055,.06],M.siding,0,0,0);L.box(70.3,4.2,m,3.4,.3,8.4,[.07,.055,.06],M.siding);for(const z of[144.3,151.7]){br(69.4,2.3,z,.5,3.2,.5);L.solid(69.1,z-.28,69.7,z+.28,.4,4)}
  for(const[a,b]of[[144.5,146],[150,151.5]])prop.rail(L,69.1,a,69.1,b,.8);prop.rail(L,69.2,144.05,72,144.05,.8);prop.rail(L,69.2,151.95,72,151.95,.8);
  for(const q of[-1,1])L.box(82,h+2.23+.18,m+q*5,20.8,.3,11.6,[.07,.055,.06],M.siding,0,0,q*.42);gable(L,x0,-1,z0,z1,h,4.4,s.r_brick);
  // through the door
  L.carve(72,147,73,149,s.r_in,.8,3.1);L.box(72.02,2.99+.05,148,.1,.2,2.1,[.2,.12,.1]);L.box(72.1,5.9,148,.2,5.6,2,[.44,.18,.13],M.plaster);for(const q of[-1,1])L.box(72.4,1.9,148+q*.78,.5,2.3,.56,[.3,.17,.12],M.wood);L.solid(72,147,73,147.5,.8,3.1);L.solid(72,148.5,73,149,.8,3.1);
  L.box(72.4,3.02,148,.5,.16,1.1,[.3,.17,.12],M.wood);openDoor(L,72.4,148,'x',[.16,.07,.06],.8);
  L.carve(73,143,82,153,s.r_in,.8,3.9);L.lights.push({x:75.4,z:145.2,col:RED,I:.8,r:7},{x:80,z:150.6,col:[1,.5,.36],I:.3,r:6});prop.rug(L,77,.8,148,5,3,[.3,.05,.05]);prop.sofa(L,77,.8,151.9,2,[.2,.08,.07]);prop.lamp(L,74,144,.8);prop.table(L,79.6,.8,144.2,1.8,.9);prop.pic(L,77,2.5,152.95,'z',[.3,.08,.07],1.4,1);prop.chair(L,80.8,.8,151.6,3);
  L.carve(82,147,83,149,s.r_in,.8,3.1);for(const q of[-1,1])L.box(82.5,1.95,148+q*.75,.9,2.3,.5,[.3,.17,.12],M.wood);L.solid(82,147,83,147.5,.8,3.1);L.solid(82,148.5,83,149,.8,3.1);L.box(82.5,3.05,148,.9,.14,1.1,[.3,.17,.12],M.wood);openDoor(L,82.5,148,'x',[.2,.1,.08],.8);L.subject('brickhouse',71,3,148,24)}
 L.lights.push({x:68,z:141,col:[1,.09,.06],I:1.35,r:12},{x:68,z:155,col:[1,.09,.06],I:1.35,r:12},{x:66,z:148,col:[1,.1,.07],I:.8,r:9});
 // ----- the long corridor -----
 const cw=[.6,.6,.4];L.carve(83,146,146,150,s.r_cor,.8,4);for(let x=86;x<146;x+=3){for(const z of[146.14,149.86]){L.box(x,2.4,z,.5,3.2,.3,cw,M.plaster)}}for(const z of[146.05,149.95]){L.box(114.5,.95,z,63,.3,.09,[.46,.46,.3]);L.box(114.5,1.95,z,63,.05,.05,[.44,.44,.29]);L.box(114.5,3.92,z,63,.16,.1,[.46,.46,.3])}
 for(let x=88;x<146;x+=6)L.light(x,148,[1,1,.94],1,9,'panel');L.box(95.2,1.1,147,.5,.012,.4,[.8,.78,.7]);
 // ----- the room at its end, and the edge -----
 s.r_ante=P([.56,.55,.3],[.4,.34,.2],[.4,.38,.24]);L.carve(146,138,LOWX,158,s.r_ante,.8,5.2);for(const x of[149,154])for(const z of[141,146,150,155]){if(z===146||z===150)if(x===149)continue;L.fill(x,z,x+1,z+1)}
 L.light(151,148,[1,.97,.8],.75,11,'panel');L.light(156,142,[1,.95,.7],.4,9,'panel');for(let k=0;k<12;k++)L.box(147+R()*12,.812+k*.0006,139+R()*18,.3,.01,.42,[.78,.76,.6],0,R()*6);
 const low={w:[.62,.63,.28],wm:M.plaster,f:[.62,.63,.28],fm:M.plaster,c:[.4,.38,.24],cm:M.ceil};L.carve(LOWX-1,138,LOWX,145,low,1.9,5.2);L.carve(LOWX-1,151,LOWX,158,low,1.9,5.2);
 lowerLobby(L);
 {const f0=L.fog,a0=L.amb;L.fogAt=x=>{const q=x>=LOWX-.5;L.amb=q?[.03,.031,.013]:a0;L.dens=q?.035:.02;return q?[.0055,.006,.0018]:f0}}L.portals=[];L.subject('redstreet',58.5,2,90,40);L.subject('lower',194,-1,142,26);L.spot('spot21',58.5,100);L.items.push({id:'gift21',x:36.6,y,z:133.4},{id:'gift22',x:225.4,y:-4.2,z:170});L.menu=[58.5,2.6,34,60,2.6,80];return L}
function lowerLobby(L){const s=STY,R=rng(90210),F=-4.2,C=6.2,X0=LOWX,X1=228,Z0=112,Z1=172,Y=[.95,.96,.5],W=[1,.98,.8];
 const wall=[.4,.38,.2],lip=[.66,.67,.3];s.l_hall=sty(wall,M.rot,[.36,.28,.15],M.rotf,[.2,.19,.11],M.rotc);s.l_top=sty([.46,.46,.2],M.rot,[.5,.52,.22],M.rotf,[.2,.19,.11],M.rotc);s.l_dim=sty([.5,.47,.27],M.plaster,[.4,.31,.17],M.carpet,[.45,.42,.27],M.ceil);
 L.carve(X0,Z0,X1,Z1,s.l_hall,F,C);L.greens=[];depths(L);
 const NK=[[182,Z1,0,1],[212,Z1,0,1],[X1,134,1,0],[X1,160,1,0],[170,Z0,0,-1]];
 // the raised green floors: walk up the steps at their ends. A pale lip runs round every edge
 const deck=(a,b,c,d,st)=>{L.carve(a,b,c,d,s.l_top,F+1.35,C);for(let k=0;k<3;k++){const h=F+1.35*(3-k)/4;if(st==='x+')L.carve(c+k,b+1,c+k+1,b+5,s.l_top,h,C);if(st==='x-')L.carve(a-k-1,d-5,a-k,d-1,s.l_top,h,C);if(st==='z+')L.carve(a+1,d+k,a+5,d+k+1,s.l_top,h,C);if(st==='z-')L.carve(c-5,b-k-1,c-1,b-k,s.l_top,h,C)}
  for(const[x,z,w,t]of[[(a+c)/2,b,c-a,.2],[(a+c)/2,d,c-a,.2],[a,(b+d)/2,.2,d-b],[c,(b+d)/2,.2,d-b]])L.box(x,F+1.33,z,w+.1,.14,t+.02,lip)};
 deck(166,120,184,136,'x+');deck(192,140,214,154,'z+');deck(170,146,184,164,'x+');deck(200,116,222,130,'x-');
 const under=(x,z)=>L.f[L.i(x,z)];
 // columns: most stand straight, some have given up
 const col=(x,z,t=0,w=.9)=>{const f=under(x,z),h=C-f;L.box(x,f+h/2,z,w,h+Math.abs(t)*2,w,[.44,.42,.21],M.rot,0,t);if(!t){L.box(x,f+.16,z,w+.14,.3,w+.14,[.34,.32,.16]);L.box(x,C-.3,z,w+.2,.5,w+.2,[.34,.32,.16])}L.solid(x-w/2,z-w/2,x+w/2,z+w/2,f,C)};
 for(const[x,z,t]of[[163.5,130,0],[163.5,142,0],[163.5,155,0],[176,128,0],[170,133,.1],[182,122,0],[188,132,0],[188,144,-.13],[178,154,0],[182,161,0],[173,160,.07],[190,158,0],[196,134,0],[198,147,0],[206,142.5,0],[211,151,-.09],[206,123,0],[214,119,0],[218,127,.08],[218,136,0],[221,146,0],[216,160,0],[204,163,.12],[194,167,0],[224,166,0],[188,117,0]])col(x,z,t);
 // beams, and a ceiling that is coming down: hanging tiles, bare slots, ducts
 for(let x=X0+8;x<X1;x+=10)L.box(x,C-.35,(Z0+Z1)/2,.5,.7,Z1-Z0,[.24,.2,.11],M.plaster);for(let z=Z0+8;z<Z1;z+=12)L.box((X0+X1)/2,C-.2,z,X1-X0,.4,.4,[.2,.16,.09],M.plaster);
 for(let k=0;k<70;k++){const x=X0+2+R()*(X1-X0-4),z=Z0+2+R()*(Z1-Z0-4);if(k%5){L.box(x,C-.12,z,1.2,.05,1.2,R()<.4?[.42,.4,.24]:[.05,.04,.03],0)}else{L.box(x,C-1.1-R()*.8,z,1.1,.04,1.1,[.42,.4,.24],0,R()*3,.5+R()*.8);L.box(x,C-.6,z,.02,1.2,.02,[.05,.05,.04])}}
 for(const z of[124,149])L.add(G.cyl,mul(mul(T(194,C-1,z),RZ(1.571)),S(.7,56,.7)),[.2,.18,.12],M.metal);
 // boarded panels along the walls, wide curved plaster like the side of a ship
 for(let x=X0+3;x<X1;x+=6)for(const[z,d]of[[Z0+.1,1],[Z1-.1,-1]]){if([-3,-2,-1,0,1,2,3].some(q=>L.open(x+q,z-d))||NK.some(n=>Math.abs(n[1]-z)<1&&Math.abs(n[0]-x)<4))continue;L.box(x,F+3.4,z+d*.12,4.4,6.4,.22,[.46,.43,.23],M.plaster,0,0,d*.05)}
 for(let z=Z0+5;z<Z1;z+=7)if(z<137||z>159){L.box(X0+.12,F+3.2,z,.2,6,4.6,[.46,.43,.23],M.plaster)}for(let z=Z0+5;z<Z1;z+=7)if(!NK.some(n=>n[0]===X1&&Math.abs(n[1]-z)<4)&&![-2,-1,0,1,2].some(q=>L.open(X1,z+q)))L.box(X1-.12,F+3.2,z,.2,6,4.6,[.46,.43,.23],M.plaster);
 // the lit gallery you can see and never reach
 L.carve(178,105,216,Z0,s.l_dim,1.4,5.2);for(let x=182;x<216;x+=8){L.light(x,108,[1,.8,.45],.95,8,'panel');}L.carve(178,Z0-1,216,Z0,{...s.l_dim,f:lip,fm:M.plaster},2.3,5.2);for(let x=182;x<216;x+=6)L.box(x,3.3,111.5,.5,4,.5,[.44,.42,.21],M.plaster);prop.plant(L,199,1.4,109,1.5);
 // lamps: few, and one that is only a square of light far away
 for(const[x,z,I]of[[172,127,1.5],[188,138,1.1],[203,147,1.6],[212,122,1.4],[177,157,1.3],[222,155,.95],[196,166,.8],[164,120,.7]])L.light(x,z,I>1.25?W:Y,I,17,'panel');
 for(const[x,z]of[[180,140],[208,135],[166,148],[214,168]])L.lights.push({x,z,col:Y,I:.55,r:14});
 // paper everywhere
 for(let k=0;k<170;k++){const x=X0+1+R()*(X1-X0-2),z=Z0+1+R()*(Z1-Z0-2);L.box(x,under(x,z)+.012+k*.00012,z,.3,.01,.42,[.8,.78,.52],0,R()*6)}
 for(const[x,z,r]of[[186,150,.4],[202,137,1.2],[167,139,2]]){L.box(x,F+.6,z,1.2,1.3,.06,[.5,.46,.26],0,r,0,-.35)}
 // two EXIT signs on one stand, pointing nowhere
 {const x=187.5,z=126,b=[.08,.08,.06];L.box(x,F+1.2,z,.06,2.4,.06,b);L.box(x+.9,F+1.2,z,.06,2.4,.06,b);for(const q of[0,.9]){L.box(x+q,F+2.5,z,.78,.4,.07,[.78,.76,.6]);sign(L,'EXIT',x+q,F+2.5,z+.05,'+z',.2,[.08,.07,.05],0);sign(L,'EXIT',x+q,F+2.5,z-.05,'-z',.2,[.08,.07,.05],0)}L.solid(x-.1,z-.1,x+1,z+.1,F,F+2.6);L.subject('exits',x+.45,F+2.4,z,12)}
 prop.chair(L,205,F+1.35,151,1);prop.chair(L,180.6,F,143.4,3);prop.table(L,167.4,F,166.6,1.8,.9);
 // the rooms where the green glow can be: a short passage with a round top, plaster walls, a sun drawn by hand, a vent
 s.l_way=sty([.5,.49,.44],M.plaster,[.2,.19,.17],M.carpet,[.4,.39,.35],M.ceil);
 const nook=(x,z,dx,dz)=>{const ax=dx?'x':'z',A=(a,b,c,d,h)=>{const q=[x+(dx?(dx>0?a:-c):b),z+(dz?(dz>0?a:-c):b),x+(dx?(dx>0?c:-a):d),z+(dz?(dz>0?c:-a):d)];L.carve(...q,s.l_way,F,h)};A(0,-1,5,1,F+3);A(5,-3,11,3,F+3.4);
  const cx=x+dx*8,cz=z+dz*8,wx=x+dx*10.93,wz=z+dz*10.93,put=(u,v,w,h,rz,c=[.09,.1,.07])=>dx?L.box(wx,F+v,wz+u,.03,h,w,c,0,0,0,-rz*dx):L.box(wx+u,F+v,wz,w,h,.03,c,0,0,rz);
  for(let k=0;k<26;k++){const a=k/26*6.283;put(Math.cos(a)*.62,1.75+Math.sin(a)*.62,.17,.035,a+1.571)}for(let k=0;k<13;k++){const a=k/13*6.283,r=1.02+(k%2)*.16;for(const q of[-.13,.13])put(Math.cos(a+q*.7)*r,1.75+Math.sin(a+q*.7)*r,.52,.03,a+q*1.6)}for(const q of[-.22,.22]){put(q,1.92,.16,.03,0);put(q,1.88,.05,.05,.785)}put(0,1.72,.03,.2,.1);for(let k=0;k<5;k++)put(-.24+k*.12,1.46-Math.sin(k/4*3.14)*.08,.13,.03,(k-2)*.25);for(let k=0;k<16;k++)put((R()-.5)*4.6,.5+R()*2.4,.3+R()*.7,.02,R()*3);
  arch(L,ax,dx?(dx>0?x:x-1):(dz>0?z:z-1),(dx?z:x)-1,(dx?z:x)+1,F+3,[.5,.49,.44],M.plaster);
  L.box(cx-dx*1.4,F+3.36,cz-dz*1.4,1.7,.06,1.1,[.05,.05,.045]);for(let k=0;k<7;k++)L.box(cx-dx*1.4-.72+k*.24,F+3.3,cz-dz*1.4,.05,.08,1.1,[.3,.3,.26]);
  L.greens.push({x:cx,z:cz,y:F,dx,dz,mx:x+dx*2.5,mz:z+dz*2.5})};
 NK.forEach(n=>nook(...n));
 for(const g of L.greens)L.lights.push({x:g.x,z:g.z,col:[.3,.42,.28],I:.1,r:6})}
// ----- the green glow -----
// Which room it is in comes from the clock, so everybody sees it in the same place
let greenK=-1,greenS=0;const arcs=[];
function greenOn(n){const c=L.greens.length,h=Math.abs(Math.imul(n^n>>>7,2654435761)>>>9);return Array.from({length:Math.min(5,c)},(_,k)=>L.greens[(h+k*2)%c])}
function greenNow(now=Date.now()/1000){if(!L||!L.greens)return null;const n=Math.floor(now/GREEN_T),t=now-n*GREEN_T;if(t>GREEN_ON||!greenLuck(n))return null;let g=null,b=1e9;for(const q of greenOn(n)){const d=Math.hypot(q.x-cam.x,q.z-cam.z);if(d<b){b=d;g=q}}return{g,t,k:n}}
// ----- the arrows -----
// Somebody drew arrows beside the doors. They point the way to the nearest green room, and only show while there is one. Some rooms have none
let trail=null;
function trailMake(n){const F=-4.2,W=L.W,f=new Int16Array(W*L.H).fill(-1);for(const g of greenOn(n)){const d=flow(g.x,g.z);for(let i=0;i<f.length;i++)if(d[i]>=0&&(f[i]<0||d[i]<f[i]))f[i]=d[i]}
 const hall={x0:LOWX,z0:112,x1:228,z1:172,n:1,doors:[['N',220,5],['N',161,5],['E',118,5],['E',148,4],['S',181,2],['S',211,2],['E',133,2],['E',159,2],['N',169,2]].map(([side,p,w])=>({side,p,w}))},A=[];
 for(const r of[hall,...L.rooms]){if(r.small||r!==hall&&(r.n*7+3)%5===0)continue;let b=null,bd=1e9;for(const o of r.doors){if(o.kind==='crawl')continue;const c=o.p+(o.w>>1),i=o.side==='E'?c*W+r.x1:o.side==='W'?c*W+r.x0-1:o.side==='S'?r.z1*W+c:(r.z0-1)*W+c;if(f[i]>=0&&f[i]<bd){bd=f[i];b=o}}
  if(!b||r!==hall&&L.greens.some(g=>g.x>r.x0&&g.x<r.x1&&g.z>r.z0&&g.z<r.z1&&f[L.i(g.x,g.z)]===0))continue;const w=wallOf(r,b.side,F),v=b.side==='E'||b.side==='W',mid=v?(r.z0+r.z1)/2:(r.x0+r.x1)/2,dir=v?-w.nx:w.nz,lo=v?r.z0:r.x0,hi=v?r.z1:r.x1,after=hi-(b.p+b.w)>1.7,c=after?b.p+b.w+.95:b.p-.95;if(!after&&b.p-lo<1.7)continue;A.push({w,u:(c-mid)*dir,s:(after?-1:1)*dir,at:w.at((c-mid)*dir,1.55),far:bd})}
 return{L,n,A}}
function trailDraw(){if(part.dry||!L.rooms||cam.x<LOWX-2||!greenNow())return;const n=Math.floor(Date.now()/1000/GREEN_T);if(!trail||trail.L!==L||trail.n!==n)trail=trailMake(n);const c=[.16,.42,.12],line=(a,u0,v0,u1,v1)=>{const p=a.w.at(a.u+(u0+u1)/2*a.s,1.55+(v0+v1)/2,.03),l=Math.hypot(u1-u0,v1-v0)+.03;part('box',mul(mul(T(...p),mul(RY(a.w.ry),RZ(Math.atan2(v1-v0,(u1-u0)*a.s)))),S(l,.045,.012)),c,M.glow)};
 for(const a of trail.A)if(Math.hypot(a.at[0]-cam.x,a.at[2]-cam.z)<30&&seenAt(a.at[0],a.at[2])){line(a,-.5,0,.45,0);line(a,.5,0,.2,.24);line(a,.5,0,.2,-.24)}}
function greenTick(dt){if(!L.greens){greenS=0;return}const q=mode==='play'&&pl.x>=LOWX?greenNow():null;greenS+=((q?clamp(q.t/2,0,1)*clamp((GREEN_ON-q.t)/2,0,1):0)-greenS)*Math.min(1,dt*3);if(!q)return;const g=q.g,d=Math.hypot(g.x-pl.x,g.z-pl.z);if(L.gn!==q.k){L.gn=q.k;feed('Something green lit up somewhere. Follow the arrows before it goes out')}
 if(q.k!==greenK&&d<60){greenK=q.k;if(!busy)say('Something green is glowing close by')}
 L.gz=(L.gz||0)-dt;if(L.gz<0&&d<60){L.gz=.35+Math.random()*.5;const v=(1-d/60)**1.8;burst(2600+Math.random()*1800,5,.16*v,.09);tone(96+Math.random()*9,.12*v,.6,0,'sawtooth')}
 // it gathers strength before it strikes
 if(d<2.4&&!busy&&greenS>.4){if(!L.zap){L.zap=1.35;tone(58,.5,1.4,0,'sawtooth');tone(230,.16,1.3,.1,'sawtooth')}}
 if(L.zap>0){L.zap-=dt;greenS=Math.min(2.6,greenS+dt*2.4);if(Math.random()<dt*16)burst(1800+Math.random()*3500,3,.3,.07);if(L.zap>0||busy)return;L.zap=0;burst(70,.6,1.4,1.6,'lowpass');burst(1100,.4,1.1,.3);award('breakfree');L.gz=9;const f=$('flash');f.style.transition='none';f.style.background='#b9ff9a';f.style.opacity=1;setTimeout(()=>{f.style.transition='opacity 1.2s';f.style.opacity=0;setTimeout(()=>f.style.background='',1300)},700);tone(220,.3,1.1);tone(660,.2,1.1,.1);burst(5200,1,.5,.6);portal('lobby')}}
function greenLight(u){const q=L.greens&&greenS>.02&&cam.x>LOWX-2?greenNow():null;q?gl.uniform4f(u.uGn,q.g.x-q.g.dx*.6,q.g.y+1.9,q.g.z-q.g.dz*.6,2.6*greenS*(.88+.12*Math.sin(time*9)*Math.sin(time*5.3))):gl.uniform4f(u.uGn,0,0,0,0)}
function greenDraw(){if(!L.greens||greenS<.03||cam.x<LOWX-2)return;const q=greenNow();if(!q)return;const g=q.g,k=greenS*(.86+.14*Math.sin(time*9)*Math.sin(time*5.3)),c=(a,b=1)=>[.1*a*k*b,.95*a*k*b,.06*a*k*b],sp=(x,y,z,a,s,b)=>sparks.push(x,y,z,-1,...c(a,b),s),nx=g.dz,nz=g.dx;
 sp(g.x+g.dx*1.6,g.y+1.7,g.z+g.dz*1.6,.7,9);for(let i=0;i<8;i++){const a=i/8*6.283;sp(g.x+Math.cos(a)*2.1,g.y+.35+(i%3)*1.2,g.z+Math.sin(a)*2.1,.3,5)}for(let i=0;i<4;i++)sp(g.mx-g.dx*(i*1.5-1.5),g.y+1.2,g.mz-g.dz*(i*1.5-1.5),.42-.06*i,5);sp(g.mx-g.dx*4.4,g.y+1.4,g.mz-g.dz*4.4,.5,9);
 const f=Math.floor(time*(soft()?3:11));if(arcs.f!==f||arcs.g!==g){arcs.f=f;arcs.g=g;arcs.length=0;let h=f*7.13;const r=()=>{h=Math.sin(h*127.1+3.7)*43758.5;return h-=Math.floor(h)};for(let a=0;a<7;a++){let p=a<4?[g.x+(r()-.5)*5.6,g.y+.04,g.z+(r()-.5)*5.6]:[g.x+g.dx*2.8+nx*(r()-.5)*5,g.y+.4+r()*2.6,g.z+g.dz*2.8+nz*(r()-.5)*5];for(let i=0;i<7;i++){const n=a<4?[clamp(p[0]+(r()-.5)*1.7,g.x-2.8,g.x+2.8),g.y+.04,clamp(p[2]+(r()-.5)*1.7,g.z-2.8,g.z+2.8)]:[p[0]+nx*(r()-.5)*1.4,clamp(p[1]+(r()-.5)*1.1,g.y+.1,g.y+3.2),p[2]+nz*(r()-.5)*1.4];arcs.push([p,n]);p=n}}}
 for(const[a,b]of arcs){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz)||.01;part('box',mul(mul(mul(T((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),RY(Math.atan2(dx,dz))),RX(-Math.asin(dy/l))),S(.035,.035,l)),[.75*k,1.3*k,.6*k],M.glow)}}

// ---------- The ways in ----------
// Lobby: a small room with a stool south of the new Backrooms, a door, a store room, and a pit with blue tape round it
{const old=buildLobby;buildLobby=function(){const L=old(),s=STY,R=rng(77),P=[.66,.6,.36],wd=[.34,.2,.1];s.p_room=sty(P,M.plaster,[.36,.3,.17],M.carpet,[.56,.52,.34],M.ceil);s.p_store=sty([.8,.7,.36],M.plaster,[.4,.33,.18],M.wood,[.62,.54,.3],M.plaster);s.p_pit=sty([.3,.24,.18],M.plaster,[.26,.22,.15],M.carpet,[.1,.08,.06],M.plaster);s.p_hole=sty([.1,.08,.06],M.plaster,[.01,.01,.01],M.plain,[.1,.08,.06],M.plaster);
 L.carve(198,132,202,138,s.p_room,0,2.9);L.carve(195,138,205,148,s.p_room,0,3.2);L.light(200,142,[1,.88,.5],.55,9,'panel');
 {const x=196.2,z=140.4,b=(a,h,c,w,t,d)=>L.box(x+a,h,z+c,w,t,d,wd,M.wood);b(0,.72,0,.4,.06,.4);for(const q of[-.14,.14])for(const e of[-.14,.14])b(q,.36,e,.05,.72,.05);b(0,.3,0,.3,.04,.04);L.solid(x-.2,z-.2,x+.2,z+.2,0,.75)}
 // a window onto a lit room that is not there
 L.box(204.94,1.75,143,.06,1.3,2.8,[.72,.66,.2],M.glow);for(let k=0;k<5;k++)L.box(204.88,1.75,141.6+k*.7,.08,1.4,.08,[.3,.27,.14]);for(const q of[1.1,1.75,2.4])L.box(204.88,q,143,.08,.08,2.9,[.3,.27,.14]);L.lights.push({x:203.6,z:143,col:[1,.9,.35],I:.45,r:5});
 L.carve(199,148,201,149,s.p_room,0,2.35);for(const q of[-1,1])L.box(200+q*.75,1.18,148.5,.5,2.36,.9,P,M.plaster);L.solid(199,148,199.5,149,0,2.4);L.solid(200.5,148,201,149,0,2.4);openDoor(L,200,148.5,'z',[.2,.17,.12]);
 L.carve(196,149,204,155,s.p_store,0,3.4);L.light(200,152,[1,.86,.36],1.5,8,'bulb',3);for(const x of[196.5,203.5])for(let k=0;k<4;k++){L.box(x,.4+k*.8,152,.8,.07,5.4,[.62,.5,.26],M.wood);for(const z of[149.5,152,154.5])L.box(x,1.6,z,.8,3.2,.08,[.62,.5,.26],M.wood);if(k<3)for(let q=0;q<4;q++)if(R()<.6)L.box(x,.62+k*.8,150+q*1.3,.45,.36,.5,[.42,.3,.15],0,R()*.4)}L.solid(196,149,196.95,155,0,3.3);L.solid(203.05,149,204,155,0,3.3);for(let k=0;k<4;k++)L.box(200,3.3,150+k*1.4,8,.16,.12,[.55,.44,.22],M.wood);
 L.carve(199,155,201,156,s.p_store,0,2.4);L.carve(194,156,206,168,s.p_pit,0,3.6);L.lights.push({x:200,z:158,col:[1,.8,.5],I:.28,r:7});L.carve(198,160,202,164,s.p_hole,-5.2,3.6);
 {const B=[.05,.2,1];for(const[x,z,w,d]of[[200,159.7,4.9,.16],[200,164.3,4.9,.16],[197.7,162,.16,4.9],[202.3,162,.16,4.9]])L.box(x,.014,z,w,.02,d,B,M.glow);for(const[x,z,r]of[[197.2,158.6,.8],[203.4,165,.4],[196.6,164.8,2]])L.box(x,.016,z,1.1,.02,.1,B,M.glow,r);for(const[x,z]of[[200,159.4],[200,164.6],[197.4,162],[202.6,162]])L.glow(x,.1,z,[.03,.1,.5],1.5,-1);L.lights.push({x:200,z:162,col:[.1,.3,1],I:.35,r:6})}
 L.portals=(L.portals||[]).concat({x:200,z:162,auto:1.75,to:'red',at:[58.5,8.5,Math.PI]});L.subject('tape',200,.1,162,10);return L}}
// Dead Mall: the Northeast Wing, behind an old shop front
{const old=buildMall;buildMall=function(){const L=old(),s=STY,cr=[.7,.6,.46],Y=[1,.86,.56],z0=77,z1=87,m=82,dk=[.1,.075,.055];s.n_hall=sty(cr,M.plaster,[.56,.46,.35],M.carpet,[.6,.52,.4],M.plaster);s.n_cof=sty(cr,M.plaster,[.56,.46,.35],M.carpet,[.46,.4,.31],M.plaster);s.n_pit=sty([.05,.03,.03],M.plaster,[.01,.01,.01],M.plain,[.1,.05,.045],M.plaster);
 L.carve(104,z0,130,z1,s.n_hall,0,3.9);for(const x of[108,116,124])L.carve(x-2,79,x+3,85,s.n_cof,0,4.7);L.carve(130,z0,139,z1,s.n_hall,0,3.9);L.carve(133,79,137,85,s.n_pit,-5.2,3.9);
 L.box(104.2,3.6,m,.7,1.1,10,cr,M.plaster);sign(L,'NORTHEAST WING',103.8,3.62,m,'-x',.36,[.2,.15,.1],0);L.box(103.82,3.62,m,.02,.7,7.4,[.76,.67,.52]);
 for(const z of[z0,z1])for(let x=105;x<131;x+=5.2){const d=z===z0?1:-1;if(x>106){L.box(x+1.2,1.75,z+d*.05,3.3,2.2,.06,[1,.86,.6],M.glow);for(let k=0;k<5;k++)L.box(x-.45+k*.83,1.75,z+d*.11,.08,2.3,.08,cr);for(const q of[.65,1.4,2.1,2.86])L.box(x+1.2,q,z+d*.11,3.4,.08,.08,cr);for(const q of[-1.45,1.45])for(let k=0;k<4;k++)L.box(x+1.2+q+k*.12-.18,1.8,z+d*.2,.09,2.5,.09,[.62,.5,.3]);L.glow(x+1.2,1.8,z+d*.6,[.5,.36,.18],2.2,-1);L.lights.push({x:x+1.2,z:z+d*1.6,col:Y,I:.5,r:6})}L.box(x-1.1,1.95,z+d*.16,.5,3.9,.3,cr,M.plaster)}
 for(const x of[106.5,114.5,122.5])for(const q of[80,84])L.box(x+2,3.95,m+(q-m)*1.5,5,.08,.1,[1,.84,.5],M.glow);for(let x=106;x<131;x+=6)L.light(x,m,Y,.72,9,'bulb',3.75);
 const ch=(x,z,d)=>{const b=prop.grp(L,x,0,z,d),c=[.07,.05,.045];b(0,.4,0,.7,.1,.6,c);for(const q of[-.34,.34]){b(q,0,.24,.07,.62,.07,c);b(q,0,-.26,.07,1.05,.07,c);b(q,.6,0,.07,.06,.6,c)}b(0,.5,-.26,.64,.5,.06,c);b.s(.76,.66,.7)};ch(109,78.4,0);ch(117.4,85.6,2);ch(125,78.4,0);prop.plant(L,113.2,0,78.2,1.7);prop.plant(L,128.6,0,85.9,1.7);
 for(const z of[78.6,m,85.4]){L.box(138.9,3.2,z,.1,.36,.8,[.9,.05,.03],M.glow);L.glow(138.5,3.2,z,[.9,.05,.03],1.4,-1)}L.lights.push({x:135,z:m,col:[1,.12,.08],I:.75,r:7});for(let k=0;k<6;k++)L.box(138.94,1.5,78+k*1.6,.06,2.4,.1,[.24,.05,.05]);
 for(const[a,b,c,d]of[[133,79,137,79],[133,85,137,85]])prop.rail(L,a,b,c,d,0);L.box(131.6,.02,m,.2,.03,8,[.8,.62,.1]);
 L.portals=(L.portals||[]).concat({x:135,z:m,auto:1.8,to:'lower'});L.subject('newing',112,3.6,82,16);return L}}
