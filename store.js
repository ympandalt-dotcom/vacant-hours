// ---------- The Captain's furniture store, inside the Backrooms (south of the arcade room) ----------
// Laid out after the pictures on the wiki: an indoor car park with the shop front, the big sales floor with a ring of armchairs round a cardboard
// caveman, the office, and behind the carpet rolls a false bit of Backrooms that leads to the Dead Mall.
// The name shown on screen. The words on the sign itself are a picture, in sign.js
const STORE_NAME='Cap\'n Farts Kaka Empire';
const storeCell=j=>!!L&&L.key==='lobby'&&j%L.W>=174&&(j/L.W|0)>=168&&(j/L.W|0)<250;
// Letters: drawn small in a normal font, then turned into flat strips, so any text works. m puts the middle of the text somewhere, facing +z
function letters(L,m,t,h,col,mat=0,wide=1){const c=document.createElement('canvas'),R=20,x=c.getContext('2d',{willReadFrequently:true}),F=`900 ${R}px "Arial Black",Impact,Arial,sans-serif`;x.font=F;c.width=Math.ceil(x.measureText(t).width)+4;c.height=R+6;x.font=F;x.fillStyle='#fff';x.textBaseline='middle';x.fillText(t,2,c.height/2+1);
 const W=c.width,H=c.height,d=x.getImageData(0,0,W,H).data,u=h/(R*.74),on=(a,b)=>d[(b*W+a)*4+3]>110,at=(a,b)=>{const X=(a-W/2)*u*wide,Y=(H/2-b)*u;return[m[0]*X+m[4]*Y+m[12],m[1]*X+m[5]*Y+m[13],m[2]*X+m[6]*Y+m[14]]},n=[m[8],m[9],m[10]];
 for(let b=0;b<H;b++)for(let a=0;a<W;a++)if(on(a,b)){let e=a+1;while(e<W&&on(e,b))e++;quad(L.v,at(a,b+1),at(e,b+1),at(e,b),at(a,b),n,col,mat);a=e}}
// a hanging sale sign, the same on both sides
function saleSign(L,x,y,z,ry,rows,top,w=1.9,h=1.5,rz=0){const m0=mul(T(x,y,z),mul(RY(ry),RZ(rz)));L.add(G.box,mul(m0,S(w,h,.05)),[.62,.61,.55]);if(top!==undefined)for(const s of[-1,1])L.add(G.cyl,mul(m0,mul(T(s*w*.4,h/2+(top-y-h/2)/2,0),S(.025,top-y-h/2,.025))),[.03,.03,.03]);
 const k=h/rows.length;for(const s of[0,Math.PI])rows.forEach(([t,c,f=.62],i)=>letters(L,mul(m0,mul(RY(s),T(0,h/2-k*(i+.5),.031))),t,k*f,c,0,Math.min(1.1,w*.9/(t.length*k*f*.98))))}
// the armchair, the couch and the caveman are real models (furniture.js), drawn by storeDraw. t tints the cloth
const seat=(L,n,x,z,ry,t,w)=>{L.furn.push({n,x,z,m:mul(T(x,0,z),RY(ry)),t});const c=Math.abs(Math.cos(ry)),k=Math.abs(Math.sin(ry)),a=w*c+.44*k,b=.44*c+w*k;L.add(G.box,mul(T(x,.012,z),mul(RY(ry),S(w*1.8,.02,.9))),[.012,.012,.013]);L.solid(x-a,z-b,x+a,z+b,0,1.05)};
prop.recliner=(L,x,z,ry,c)=>seat(L,'chair',x,z,ry,c,.48);
prop.couch=(L,x,z,d,c)=>seat(L,'couch',x,z,d*Math.PI/2,c,1.02);
prop.gastank=(L,x,z)=>{const c=[.02,.3,.36];L.add(G.cyl,mul(T(x,.72,z),S(.34,1.3,.34)),c,M.metal);L.add(G.sphere,mul(T(x,1.37,z),S(.34,.3,.34)),c,M.metal);L.add(G.cyl,mul(T(x,1.58,z),S(.08,.16,.08)),[.1,.1,.1]);L.box(x,1.66,z,.26,.05,.06,[.12,.12,.12]);L.box(x,.05,z,.52,.08,.52,[.05,.06,.07]);L.solid(x-.2,z-.2,x+.2,z+.2,0,1.6);L.gas.push([x,1.66,z])};
prop.dresser=(L,x,z,d,w,h,c)=>{const b=prop.grp(L,x,0,z,d);b(0,0,0,w,h,.55,c,M.wood);const n=Math.max(2,Math.round(h/.32));for(let k=0;k<n;k++)for(const s of w>1.1?[-1,1]:[0]){b(s*w/4,.06+k*(h-.08)/n,.285,w/(w>1.1?2:1)-.08,(h-.08)/n-.05,.03,c.map(v=>v*1.3),M.wood);b(s*w/4,.06+k*(h-.08)/n+.11,.31,.16,.03,.03,[.4,.32,.14])}b.s(w,.55,h)};
prop.tablelamp=(L,x,y,z,on)=>{L.add(G.cyl,mul(T(x,y+.16,z),S(.1,.32,.1)),[.3,.22,.12]);L.add(G.cone,mul(T(x,y+.44,z),S(.36,.34,.36)),on?[1,.8,.5]:[.5,.46,.36],on?M.glow:0);if(on)L.glow(x,y+.42,z,[1,.7,.35],1.1,-1)};
// black cables lying on the floor
const cable=(L,p)=>{for(let k=0;k+1<p.length;k++){const[a,b]=p[k],[c,d]=p[k+1],n=3;for(let q=0;q<n;q++){const w=t=>Math.sin((k*n+t)*2.1+a)*.12,x0=lerp(a,c,q/n)+w(q),z0=lerp(b,d,q/n)-w(q)*.7,x1=lerp(a,c,(q+1)/n)+w(q+1),z1=lerp(b,d,(q+1)/n)-w(q+1)*.7;L.box((x0+x1)/2,.022,(z0+z1)/2,Math.hypot(x1-x0,z1-z0)+.03,.03,.045,[.008,.008,.009],0,Math.atan2(-(z1-z0),x1-x0))}}};
{const old=buildLobby;buildLobby=function(){const L=old(),s=STY,Y=[1,.86,.52],W=[.86,.95,1],RED=[.45,.02,.02],BLK=[.03,.03,.035];L.gas=[];L.furn=[];storeTexOn(false);
 s.st_lot=sty([.55,.47,.27],M.plaster,[.44,.36,.2],M.concrete,[.03,.028,.02],M.plain);s.st_floor=sty([.2,.21,.22],M.plaster,[.44,.45,.43],M.tile,[.035,.042,.03],M.plain);s.st_rug={...s.st_floor,f:[.12,.12,.13],fm:M.carpet};s.st_off=sty([.36,.33,.38],M.plaster,[.5,.47,.42],M.tile,[.3,.29,.26],M.ceil);
 // the way in from the arcade room
 L.carve(212,131,219,169,s.hall,0,3.4);for(const z of[137,146,155,164])L.light(215.5,z,Y,z===146?.45:.8,9,'panel');saleSign(L,212.12,1.75,150,Math.PI/2,[['BIG SALE',RED],['THIS WAY',BLK]],undefined,1.7,1.1,.06);prop.chair(L,218.2,0,158,3);
 // ----- car park and shop front -----
 L.carve(180,169,228,187,s.st_lot,0,8);
 for(const x of[188,203,219])L.light(x,175,[1,.93,.7],.62,15,'panel');
 for(const[x,z]of[[191,184.2],[216,184.2],[224.5,184.2]]){L.add(G.cyl,mul(T(x,2.4,z),S(.13,4.8,.13)),[.05,.045,.04]);L.box(x-.45,4.85,z,1,.07,.07,[.05,.045,.04],0,0,.25);L.add(G.sphere,mul(T(x-.95,4.7,z),S(.34,.18,.34)),[1,.95,.78],M.glow);L.glow(x-.95,4.7,z,[1,.85,.55],1.5,-1);L.solid(x-.1,z-.1,x+.1,z+.1,0,5);L.lights.push({x:x-.9,z:z-.3,col:[1,.85,.55],I:.6,r:8})}
 for(let x=183;x<198;x+=2.9)L.box(x,.012,173,.1,.02,4.4,[.6,.56,.42]);for(let x=209;x<227;x+=2.9)L.box(x,.012,173,.1,.02,4.4,[.6,.56,.42]);
 L.box(204,.06,185.2,48,.12,.35,[.62,.42,.06]);L.box(204,.05,186.2,48,.1,1.7,[.4,.36,.28],M.concrete);
 for(let y=.5;y<3.6;y+=.34)for(const[a,b]of[[180,195.4],[210.6,228]])L.box((a+b)/2,y,186.98,b-a,.03,.03,[.3,.25,.13]);
 // two pillars, a gable, the big sign
 const P=[.5,.42,.27];for(const x of[196.6,209.4]){L.box(x,2.9,186.5,2,5.8,1,P,M.plaster);L.solid(x-1,186,x+1,187,0,6);L.box(x,.25,186.45,2.1,.5,1.1,[.16,.05,.04]);L.box(x,4.3,185.95,.22,.8,.1,[.05,.05,.05]);L.add(G.sphere,mul(T(x,4.4,185.86),S(.2,.34,.16)),[1,.85,.55],M.glow);L.glow(x,4.4,185.7,[1,.75,.4],1.7,-1);L.lights.push({x,z:185,col:[1,.78,.45],I:.55,r:6})}
 L.box(203,4.75,186.7,10.8,3.5,.6,P,M.plaster);for(const q of[-1,1])L.box(203+q*2.9,6.75,186.72,6.3,.9,.5,P,M.plaster,0,-q*.22);L.box(203,6.6,186.75,6,1,.45,P,M.plaster);L.box(203,3.02,186.6,10.8,.14,.8,[.05,.05,.05]);
 // the sign (sign.js, a real model) is drawn by storeDraw
 L.sign=mul(T(203,3.09,186.08),mul(RY(Math.PI),S(6.6,6.6,6.6)));storeTexOn(false);signTexOn(false);
 L.lights.push({x:203,z:184.6,col:[1,.82,.55],I:.8,r:9});
 // glass front: the middle doors stand open
 L.carve(198,187,208,188,s.st_floor,0,3);const FR=[.32,.33,.34];for(const x of[198.05,199.6,201.2,204.8,206.4,207.95])L.box(x,1.5,187.5,.09,3,.12,FR,M.metal);for(const[a,b]of[[198,201.2],[204.8,208]]){L.box((a+b)/2,.06,187.5,b-a,.12,.1,FR);L.box((a+b)/2,2.3,187.5,b-a,.08,.1,FR);L.solid(a,187.4,b,187.6,0,3)}L.box(203,2.45,187.5,3.6,.1,.12,FR);
 for(const q of[-1,1]){L.box(203+q*1.8,1.2,188.3,.07,2.4,1.6,[.12,.15,.17],M.metal);L.solid(203+q*1.8-.05,187.5,203+q*1.8+.05,189.1,0,2.4)}
 for(let k=0;k<6;k++){const x=199+k*1.6;if(Math.abs(x-203)<1)continue;L.sbox(x,0,185.9,.16,.95,.16,[.55,.42,.08])}
 {const f=(x,y)=>mul(T(x,y,187.42),RY(Math.PI));L.box(200.4,1.55,187.45,1.1,.42,.03,[.01,.01,.03]);letters(L,f(200.4,1.55),'OPEN',.26,[1,.08,.12],M.glow);L.glow(200.4,1.55,187.2,[1,.1,.2],.9,-1);for(const x of[198.8,207.2]){L.box(x,1.6,187.45,1,1.2,.03,RED);letters(L,f(x,1.8),'SALE',.3,[.9,.8,.3]);letters(L,f(x,1.35),'NOW',.26,[.9,.8,.3])}}
 // a flattened car, a fallen board, the big fallen sign, a scribble
 {const K=[.03,.034,.026];L.box(187.5,.42,181.5,4.6,.4,1.9,K,M.metal,.18,.03);L.box(187.2,.72,181.5,2.4,.26,1.7,K.map(v=>v*1.7),M.metal,.22,-.09);L.box(189.3,.7,181.2,1.2,.1,1.6,K.map(v=>v*1.4),M.metal,.2,.3);L.box(185.4,.66,181.9,1.1,.09,1.5,K.map(v=>v*1.4),M.metal,.2,-.35);for(const[a,b]of[[-1.5,-.85],[1.6,-.85],[-1.5,.9],[1.6,.9]])L.add(G.cyl,mul(mul(T(187.5+a,.28,181.5+b),RX(1.57)),S(.56,.24,.56)),[.012,.012,.012]);L.solid(185,180.4,190,182.6,0,.9)}
 L.box(193.2,.6,182.6,1.3,1.3,.07,[.5,.44,.3],0,.5,.7,-.5);saleSign(L,219.4,.62,185.7,Math.PI,[['EVERYTHING',RED],['MUST GO!',RED,.75]],undefined,2,1.3,.22);
 for(let k=0;k<26;k++){const a=k*.37,r=.25+k*.035;L.box(222.4+Math.cos(a)*r,2.2+Math.sin(a)*r*.8,186.96,.34,.035,.02,[.06,.05,.03],0,0,a+1.57)}for(const q of[-1,0,1])L.box(222.4+q*1.15,.95+Math.abs(q)*.5,186.96,.7,.035,.02,[.06,.05,.03],0,0,q*.9);
 // ----- the sales floor -----
 const X0=178,X1=228,Z0=188,Z1=226,C=7;L.carve(X0,Z0,X1,Z1,s.st_floor,0,C);L.carve(193,199,213,216,s.st_rug,0,C);L.carve(X0,Z0+2,188,Z1,s.st_rug,0,C);L.carve(219,Z0+2,X1,Z1,s.st_rug,0,C);
 L.box(203,.015,198.95,20.2,.03,.12,[.05,.05,.05]);L.box(203,.015,216.05,20.2,.03,.12,[.05,.05,.05]);
 // blue band and white band round the walls
 for(const[x,z,w,d]of[[203,Z0+.03,50,.05],[203,Z1-.03,50,.05],[X0+.03,207,.05,38],[X1-.03,207,.05,38]]){L.box(x,4.15,z,w,1.5,d,[.02,.05,.2]);L.box(x,3.3,z,w,.12,d,[.45,.46,.44]);L.box(x,6,z,w,2,d,[.015,.017,.015])}
 // long tubes and the roof beams
 for(let x=181;x<227;x+=5)for(let z=Z0+3;z<Z1;z+=11.6){L.box(x,5.95,z+4.6,.3,.08,10.6,W.map(v=>v*1.1),M.glow);L.glow(x,5.9,z+4.6,W,1.6,-1)}
 for(let x=183.5;x<227;x+=9)for(const z of[193.5,204,215,222.5])L.lights.push({x,z,col:W,I:.6,r:12});
 for(let z=Z0+2.5;z<Z1;z+=5.4){for(const y of[6.15,6.85])L.box(203,y,z,50,.09,.09,[.1,.105,.09],M.metal);for(let x=X0;x<X1;x+=2)L.box(x+1,6.5,z,1.2,.05,.05,[.1,.105,.09],M.metal,0,x%4?.62:-.62)}
 for(const[x,z]of[[190.5,197.5],[215.5,197.5],[190.5,217.5],[215.5,217.5]]){L.sbox(x,0,z,.6,7,.6,[.46,.47,.46],M.plaster);L.box(x,1.6,z,.68,3.2,.68,[.2,.21,.22],M.plaster)}
 for(const[x,z]of[[191.6,197],[214.4,197],[191.6,218.2],[214.4,218.2],[179,207],[227.2,210],[203,224.8]])prop.gastank(L,x,z);
 // the caveman, with cables to everything
 {const x=203,z=207.5;L.furn.push({n:'caveman',x,z,m:mul(T(x,0,z),RY(Math.PI)),t:[1,1,1]});L.solid(x-.4,z-.2,x+.4,z+.3,0,2.05);
  cable(L,[[x,z],[201,213],[199.5,219],[197,225.6]]);cable(L,[[x,z],[205,214],[207,221],[209.4,225.8]]);cable(L,[[x,z],[196,206],[190,204],[179,206.6]]);cable(L,[[x,z],[211,209],[220,208],[227,209.6]]);cable(L,[[x,z],[197,201],[192,197.4]]);cable(L,[[x,z],[209,201],[214,197.4]]);cable(L,[[x,z],[203,215],[185.4,225.5]])}
 const CH=[[.51,.74,1.20],[.50,.73,1.20],[1.20,1.15,1.06],[1.20,1.01,.89],[1.14,1.20,.82],[1.20,.87,.57],[1.20,.74,.58],[.59,1.20,1.00],[.53,.75,1.20],[1.20,1.12,1.01]];CH.forEach((c,k)=>{const a=k/10*6.283+.31;prop.recliner(L,203+Math.sin(a)*6.3,207.5+Math.cos(a)*6.3,a+Math.PI,c)});
 // signs from the roof
 for(const[x,y,z,r,rows]of[[198,4.6,201.5,.05,[['EVERYTHING',[.7,.5,.05],.5],['ON',RED,.8],['SALE',RED,.85]]],[208.5,4.5,203,-.08,[['EVERYTHING',RED],['MUST',RED,.8],['GO!',RED,.8]]],[199.5,4.4,212.5,.04,[['UNBEATABLE',RED],['PRICES',[.7,.42,.05],.75]]],[207.5,4.4,213.5,-.04,[['ENTIRE',RED,.75],['STORE ON',BLK],['SALE',RED,.85]]],[185,4.3,205,.1,[['BEST',RED,.8],['CHAIRS',RED,.7]]],[222,4.3,203,-.1,[['SLEEP',RED,.75],['ON IT',RED,.7]]],[203,4.3,193.5,0,[['EVERYTHING',RED],['MUST GO!',RED,.75]]]])saleSign(L,x,y,z,r,rows,6.1);
 L.box(222.5,3.1,Z1-.12,6.4,.7,.04,[.6,.59,.54]);letters(L,mul(T(222.5,3.1,Z1-.15),RY(Math.PI)),'NO CREDIT NEEDED',.4,RED,0,.92);
 // west side: dining sets and stacked chairs
 for(const[x,z,c]of[[181,193,[.25,.13,.06]],[185.4,193.4,[.32,.19,.09]],[181.2,199,[.2,.1,.05]],[185.6,200.6,[.28,.16,.08]]]){prop.table(L,x,0,z,1.7,1,c);prop.chair(L,x-.4,0,z-.95,0,c);prop.chair(L,x+.5,0,z+.95,2,c);if(z>198){prop.chair(L,x,.78,z,1,c,0)}else prop.tablelamp(L,x+.3,.77,z,x<182)}
 for(let k=0;k<4;k++)prop.chair(L,180+(k%2)*.5,k*.46,203.6,k%4,[.24,.12,.06],!k);prop.dresser(L,179,212,1,2,.95,[.2,.11,.05]);prop.dresser(L,179,215.5,1,1,1.5,[.26,.15,.07]);prop.dresser(L,179,218.8,1,2,.9,[.14,.08,.04]);prop.tablelamp(L,179,.95,211.6,1);prop.tablelamp(L,179,.9,219.2,0);prop.couch(L,184.6,211,3,[.57,1.20,1.14]);prop.couch(L,184.6,216,3,[1.20,1.09,.90]);prop.table(L,182.3,0,213.5,1,.7);prop.lamp(L,186.6,219.6,0);
 // east side: beds, sofas, wardrobes
 for(const[z,c]of[[193,[.05,.14,.24]],[198,[.3,.28,.24]],[203,[.2,.05,.06]]]){prop.bed(L,226,0,z,3,c);prop.dresser(L,227.3,z+1.9,3,.6,.6,[.22,.12,.06]);prop.tablelamp(L,227.3,.6,z+1.9,z===198)}prop.dresser(L,220.4,193,1,1.2,1.9,[.2,.11,.05]);prop.dresser(L,220.4,196,1,1.2,1.7,[.3,.18,.09]);
 for(const[z,c]of[[208,[.55,1.20,1.15]],[213.5,[1.17,1.20,1.17]],[218.5,[.64,1.20,1.08]]])prop.couch(L,222.2,z,1,c);prop.table(L,224.4,0,210.8,1.1,.7);prop.lamp(L,220.6,220.8,0);L.box(X1-.06,2.1,215,.05,1.7,3.2,[.82,.98,1.20]);for(let k=0;k<5;k++)L.add(G.sphere,mul(T(X1-.08,1.8+(k%3)*.3,213.9+k*.5),S(.03,.4,.7)),[.75,.76,.74]);
 // more stock, in rows you can hide behind
 for(const[x,z,ry,c]of[[180.6,207.4,1.5,[1.20,.65,.53]],[182.4,207.8,1.7,[1.09,1.15,1.20]],[184.2,207.3,1.4,[.53,.83,1.20]],[197,196.6,0,[1.20,1.08,.82]],[209,196.4,.1,[.64,1.20,1.08]],[199,218.2,3.1,[1.20,.78,.55]],[207,218.4,3.2,[.64,.79,1.20]]])prop.recliner(L,x,z,ry,c);
 prop.couch(L,195.4,221.6,2,[1.20,.65,.62]);prop.couch(L,199.6,222,2,[.87,.95,1.20]);prop.table(L,197.5,0,219.8,1.1,.6);prop.dresser(L,188.9,190.6,0,1.6,1,[.24,.14,.07]);prop.tablelamp(L,188.6,1,190.6,1);prop.dresser(L,191.4,190.6,0,1.4,1.6,[.17,.09,.05]);
 prop.couch(L,213,193,0,[1.20,1.14,1.03]);prop.couch(L,216,205.4,1,[.62,1.20,1.14]);prop.couch(L,216,210.4,1,[1.20,.90,.71]);prop.dresser(L,217.4,213.6,3,1.5,.9,[.3,.2,.1]);prop.tablelamp(L,217.4,.9,213.4,1);
 for(const[z,c]of[[205.6,[.22,.12,.06]],[210,[.15,.08,.04]]]){prop.table(L,189.6,0,z,1.5,.9,c);prop.chair(L,189.4,0,z-.85,0,c);prop.chair(L,189.8,0,z+.85,2,c)}for(let k=0;k<3;k++)prop.chair(L,188.4,k*.46,213.6,(k+1)%4,[.24,.12,.06],!k);prop.rug(L,222.6,0,206,4,2.4,[.2,.05,.05]);prop.plant(L,192.6,0,189.4);prop.plant(L,226.8,0,222.4);
 // service desk by the way in
 L.sbox(195,0,193.2,3.4,1.05,.8,[.4,.42,.42],M.plaster);L.box(195,1.08,193.2,3.6,.06,.95,[.1,.1,.11]);prop.tv(L,194.2,1.1,193.2,0,.6);L.box(196.1,1.2,193.2,.4,.22,.3,[.3,.29,.25]);
 // ----- office at the back left -----
 L.carve(180,227,190,237,s.st_off,0,3);L.carve(184,226,186,227,s.st_off,0,2.4);openDoor(L,185.5,226.5,'z',[.3,.28,.25]);L.fill(184,226,185,227);L.light(185,231.5,[1,.95,.85],.7,9,'panel');
 prop.table(L,186.6,0,233,2.2,.9,[.2,.1,.05]);prop.chair(L,186.6,0,234.2,2);prop.tv(L,186,.78,233.1,2,.6);prop.tablelamp(L,187.4,.77,232.9,1);for(let k=0;k<22;k++)L.box(182+((k*7.3)%7),.012,228.4+((k*3.7)%7.6),.24,.012,.32,[.72,.7,.62],0,k*1.3);prop.dresser(L,189.6,230,3,1,1.4,[.2,.22,.2]);prop.dresser(L,189.6,231.3,3,1,1.4,[.22,.24,.22]);prop.couch(L,181,232,1,[1.20,.99,.82]);L.add(G.cyl,mul(mul(T(187.5,2.2,236.94),RX(1.57)),S(.5,.06,.5)),[.75,.74,.68]);L.box(187.5,2.27,236.88,.03,.18,.02,BLK);L.box(187.56,2.2,236.88,.14,.03,.02,BLK);prop.pic(L,183.4,1.7,236.95,'z',[.5,.36,.12],1.2,.8);
 // ----- carpet rolls, and the gap behind them -----
 for(let k=0;k<13;k++){const x=206.4+k*.78,c=[[.3,.27,.2],[.16,.08,.05],[.05,.09,.2],[.12,.03,.1],[.04,.14,.07],[.3,.05,.05]][k%6];if(x>210.6&&x<213.4)continue;L.add(G.cyl,mul(mul(T(x,1.55,225.2+(k%3)*.12),mul(RZ((k%5-2)*.03),RX(.05))),S(.52,3.1+(k%4)*.2,.52)),c,M.carpet);L.solid(x-.28,224.9,x+.28,225.7,0,3)}
 L.carve(211,226,213,230,s.hall,0,2.7);L.carve(203,230,223,246,s.hall,0,3.4);for(const[x,z,I]of[[207,234,.8],[214,239,.7],[220,234,.35]])L.light(x,z,Y,I,10,'panel');
 [[208.2,1.7,236.5,.4,-.35],[211.4,1.4,238.6,-.3,.5],[215.2,1.8,235.6,.8,-.6]].forEach(([x,y,z,r,t])=>saleSign(L,x,y,z,r,[['EVERYTHING',RED],['MUST GO!',RED,.75]],3.4,1.7,1.2,t));
 {// a wall drawing of the Captain in crayon
  const x=222.94,D=(z,y,w,h,c,rx=0)=>L.box(x,y,z,.03,h,w,c,0,0,0,rx),K=[.04,.03,.02],O=[.6,.25,.03],Bl=[.08,.25,.45];D(238,1.7,.5,.9,K);D(238,2.4,.36,.4,K);D(238,2.66,.8,.12,K,.1);D(238,2.78,.4,.2,K);D(237.5,1.9,.75,.09,K,.5);D(238.6,2,.8,.09,K,-.6);D(237.82,.9,.1,.8,K,.1);D(238.2,.9,.06,.8,O,-.12);for(let k=0;k<14;k++)D(238+Math.cos(k*.9)*(.7+k*.02),.5+Math.sin(k*2)*.12,.5,.05,O,k*.7);for(let k=0;k<6;k++){const z=234.6+k*.42;D(z,1+(k%3)*.5,.3,.3,k%2?Bl:K);D(z,1.24+(k%3)*.5,.2,.2,O,.78)}for(let k=0;k<5;k++)D(240.4+k*.36,1.1+(k%2)*.7,.26,.5+(k%3)*.2,k%2?K:Bl);for(let k=0;k<5;k++)D(241,2.5-k*.13,1.1-(k%3)*.2,.035,K)}
 L.box(208,1.75,245.94,4.6,2.1,.06,[.1,.4,.6]);L.box(208,1.05,245.9,4.6,.7,.05,[.62,.5,.3]);L.box(208,1.5,245.9,4.6,.35,.05,[.03,.5,.5]);for(const q of[-1.6,1.7]){L.box(208+q,1.9,245.86,.09,1.4,.03,[.2,.12,.05],0,0,q*.1);for(let k=0;k<6;k++)L.box(208+q+Math.cos(k)*.3,2.6+Math.sin(k)*.12,245.85,.7,.07,.03,[.04,.2,.06],0,0,k*1.05)}
 for(const q of[-.5,.5])prop.door(L,216.5+q,0,245.9,'z',[.16,.15,.14]);L.box(216.5,2.5,245.9,1.2,.3,.06,[.02,.3,.08],M.glow);letters(L,mul(T(216.5,2.5,245.85),RY(Math.PI)),'EXIT',.2,[.8,1,.8],M.glow);way(L,216.5,244.9,'mall','Go through to the Dead Mall');
 // the coat hangers
 L.hangers=[[188.6,222.6],[218.8,190.4]].map(([x,z])=>{L.solid(x-.18,z-.18,x+.18,z+.18,0,1.8);return{x,z}});
 L.subject('shopfront',203,4.8,186,30);L.subject('caveman',203,1.5,207.4,13);L.subject('capoffice',186.6,1,233,9);L.subject('mustgo',211.4,1.6,237,12);L.spot('spot21',203,203.5);L.items.push({id:'gift24',x:181,y:0,z:235.6});
 L.mobs.push({k:'captain',x:203,z:220.5,yaw:Math.PI,way:[[203,220],[193,221],[188,208],[189,194],[203,192],[203,180],[214,180],[203,190],[217,194],[218,208],[217,221],[207,218],[209,200],[196,200]]});
 const f0=L.fogAt;L.fogAt=(x,z)=>{const r=f0(x,z);if(!(x>=174&&z>=168&&z<250))return r;const shop=z>=187.6&&z<226.5,g=gasNow()&&shop?1:0;L.amb=shop?[.036,.04,.043]:[.034,.03,.018];L.dens=g?.15:shop?.012:.017;return g?[.05,.075,.085]:shop?[.008,.01,.01]:[.012,.011,.007]};
 return L}}
// ----- the coat hangers, the alarm and the gas -----
let hanger=false,gasT=0,gasBeep=0;const gasNow=()=>gasT>0&&gasT<24,gasIn=()=>gasNow()&&inStore()&&pl.z>187.6&&pl.z<226.5;
function hangerPrompt(){if(!L.hangers)return null;
 if(hanger){let n=-1,b=3.2;mobs.forEach((e,i)=>{if(e.k==='captain'&&!(e.stun>0)&&near(e)<b&&sight(pl.x,pl.y+1.2,pl.z,e.x,e.y+1.2,e.z)){b=near(e);n=i}});if(n>=0&&!sv.calm)return{t:'Swing at his wooden leg',f:()=>{hanger=false;stunOut=[(stunOut?stunOut[0]:0)+1,n];burst(900,2,.9,.12);burst(180,1,.9,.3,'lowpass');sv.tok+=10;save();hud();say('His leg is off, but he crawls fast. +10 shards');push()}};return null}
 const h=L.hangers.find(h=>!(h.gone>time)&&Math.hypot(h.x-pl.x,h.z-pl.z)<1.7);return h?{t:'Take the coat hanger',f:()=>{h.gone=time+90;hanger=true;chime();if(gasT<=0&&Math.random()<.4){gasT=27;gasBeep=0;say('You set off the alarm. Get out before the gas comes')}else say('Get close to the Captain to swing it')}}:null}
// the alarm also goes off by itself, about every 27 minutes, for everybody at once
let alarmK=Math.floor(Date.now()/162e4);
function storeTick(dt){const ak=Math.floor(Date.now()/162e4);if(ak!==alarmK){alarmK=ak;if(L.hangers&&gasT<=0){gasT=27;gasBeep=0;if(inStore())say('The alarm is going off. Get out before the gas comes')}}if(hanger&&(!L.hangers||mode!=='play'&&mode!=='panel'))hanger=false;const c=L.hangers&&mobs.find(e=>e.k==='captain');if(c){if(c.stun>90&&!c.gassed){c.gassed=1;gasT=24;gasBeep=0;if(inStore())setTimeout(()=>say('The gas is on. You cannot run in it'),2200)}if(!(c.stun>0))c.gassed=0}
 if(gasT<=0)return;gasT-=dt;if(!inStore())return;if((gasBeep-=dt)<0){gasBeep=.9;const v=pl.z>187?.16:.06;tone(740,v,.4,0,'square');tone(560,v,.4,.42,'square');if(gasNow())burst(5200,.4,.12,.9)}}
// the stand, and the one in your hand
function rackDraw(m){const c=[.09,.055,.03];part('cyl',mul(m,mul(T(0,.95,0),S(.055,1.9,.055))),c);for(let k=0;k<4;k++){const r=mul(m,RY(k*1.571+.4));part('box',mul(r,mul(T(.15,.12,0),mul(RZ(-.5),S(.4,.045,.045)))),c);part('box',mul(r,mul(T(.13,1.78,0),mul(RZ(.6),S(.28,.035,.035)))),c)}}
let storeTex=null;
function storeTexOn(on){if(!storeTex){storeTex=texture();const put=im=>{gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,storeTex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(im){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([120,110,108,255]));gl.bindTexture(gl.TEXTURE_2D,modTex);gl.activeTexture(gl.TEXTURE0)};put();loadPic(STORE_TEX,put)}
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,on?storeTex:modTex);gl.activeTexture(gl.TEXTURE0)}
function furnDraw(){if(part.dry||!(cam.x>150&&cam.z>140&&cam.z<270))return;storeTexOn(true);for(const f of L.furn){const x=f.x-cam.x,z=f.z-cam.z,d=Math.hypot(x,z);if(d>58||d>3&&x*cam.dx+z*cam.dz<-1.5||!seenAt(f.x,f.z))continue;model('store',d>13&&f.n!=='caveman'?f.n+'F':f.n,f.m,f.t)}storeTexOn(false)}
let signTex;
function signTexOn(on){if(!signTex){signTex=texture();const put=im=>{gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,signTex);if(im){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([120,100,60,255]));gl.bindTexture(gl.TEXTURE_2D,modTex);gl.activeTexture(gl.TEXTURE0)};put();loadPic(SIGN_TEX,put)}
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,on?signTex:modTex);gl.activeTexture(gl.TEXTURE0)}
function signDraw(){if(part.dry||!L.sign||Math.hypot(203-cam.x,186-cam.z)>60||cam.z>187.5)return;signTexOn(true);model('sign','board',L.sign,[1,1,1]);signTexOn(false)}
function storeDraw(){if(!L.hangers)return;furnDraw();signDraw();for(const h of L.hangers)if(!(h.gone>time)&&Math.hypot(h.x-cam.x,h.z-cam.z)<45)rackDraw(T(h.x,0,h.z));
 if(hanger&&mode==='play')rackDraw(mul(T(pl.x+Math.cos(pl.face)*.56-Math.sin(pl.face)*.2,pl.y+.62,pl.z-Math.sin(pl.face)*.56-Math.cos(pl.face)*.2),mul(RY(pl.face),mul(RX(-.55),S(.8,.8,.8)))));
 if(gasNow()&&inStore()&&!part.dry)for(const[x,y,z]of L.gas)for(let k=0;k<5;k++){const t=(time*.9+k*.2)%1;sparks.push(x+Math.sin(k*9+time)*t*.6,y+t*1.6,z+Math.cos(k*7+time)*t*.6,-1,.05*(1-t),.08*(1-t),.09*(1-t),.8+t*2.4)}}
