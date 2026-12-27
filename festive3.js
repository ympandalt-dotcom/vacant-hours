// ---------- The white rooms, from the owner's second recording ----------
// East of the Nutcracker's halls: a sunken living room under icicle lights, a bare wood room with arches, an office with a round red rug, and a red room full of small trees.
function whiteHalls(L){const s=STY,wh=[.80,.78,.735],R=rng(611),wt=[.78,.76,.71],GO=[1,.86,.3],WW=[1,.96,.86];
 s.wliv=sty(wh,M.plaster,[.34,.165,.1],M.carpet,[.56,.54,.5],M.plaster);s.wpit=sty([.4,.2,.13],M.carpet,[.46,.24,.13],M.carpet,[.42,.33,.26],M.plaster);s.wtall=sty(wh,M.plaster,[.34,.165,.1],M.carpet,[.42,.33,.26],M.plaster);
 s.wwood=sty([.7,.68,.655],M.plaster,[.27,.14,.08],M.wood,[.3,.29,.28],M.ceil);s.woff=sty([.76,.74,.71],M.plaster,[.15,.115,.105],M.carpet,[.56,.54,.52],M.ceil);s.wred=sty([.5,.06,.06],M.plaster,[.14,.07,.06],M.carpet,[.3,.12,.11],M.ceil);
 const C=(a,b,c,d,st,h,f=0)=>L.carve(a,b,c,d,st,f,h),li=(x,z,col,I,r)=>L.lights.push({x,z,col,I:I*1.75,r:r+1}),B=(x,y,z,w,h,d,c,m,ry,rz)=>L.box(x,y,z,w,h,d,c,m,ry,rz),
  disc=(x,z,y,I,r)=>{L.add(G.cyl,mul(T(x,y-.03,z),S(.5,.05,.5)),[1,.98,.92],M.glow);li(x,z,[1,.97,.9],I,r)},
  // short strings of lights hanging side by side, all of different length
  icicles=(ax,a0,a1,c,y,len,col=GO,z=.17)=>{for(let a=a0;a<=a1;a+=.17){const n=2+(R()*len|0);for(let k=0;k<n;k++){const o=(R()-.5)*.06;ax==='x'?L.glow(c,y-k*.15,a+o,col,z,-1):L.glow(a+o,y-k*.15,c,col,z,-1)}}},
  trail=(pts,y,col)=>{for(let k=0;k+1<pts.length;k++){const[a,b]=pts[k],[c,d]=pts[k+1],l=Math.hypot(c-a,d-b),n=Math.ceil(l/.2);for(let i=0;i<n;i++){const t=i/n,o=Math.sin(t*l*2.1+k*2)*.16;const x=a+(c-a)*t-(d-b)/l*o,z=b+(d-b)*t+(c-a)/l*o;L.glow(x,y+.04,z,col,.2,-1);if(i%2)B(x,y+.02,z,.04,.03,.04,col,M.glow)}}},
  heap=(x,y,z,r,n,col)=>{for(let k=0;k<n;k++){const a=R()*6.3,q=Math.sqrt(R())*r;L.glow(x+Math.cos(a)*q,y+.05+R()*.08,z+Math.sin(a)*q,col,.22,-1)}},
  tree=(x,y,z,h,col,n)=>{const g=[.018,.045,.024],N=h>2.2?13:9;L.add(G.cyl,mul(T(x,y+.2,z),S(.16,.5,.16)),[.08,.05,.03]);for(let k=0;k<N;k++){const t=k/N,q=(1-t)*h*.3+.07,yy=y+.34+t*(h-.5);L.add(G.cone,mul(mul(T(x,yy+h*.05,z),RY(k)),S(q*1.55,h*.2,q*1.55)),g);const m=9+(1-t)*6|0;for(let b=0;b<m;b++){const a=b/m*6.283+k*1.3,rr=q*(.72+.12*(b%3));L.box(x+Math.cos(a)*rr,yy-.02,z+Math.sin(a)*rr,q*.62,.035,.2*(1-t*.6),b%2?g:[.026,.062,.033],0,-a,-.34)}}L.solid(x-h*.17,z-h*.17,x+h*.17,z+h*.17,y,y+h);for(let k=0;k<n;k++){const t=k/n,a=k*2.4,r=((1-t)*1.06+.06)*h/3.2;L.glow(x+Math.cos(a)*r,y+(.36+t*2.66)*h/3.2,z+Math.sin(a)*r,col,.2,-1)}for(let k=0;k<5;k++)L.add(G.box,mul(mul(T(x,y+h+.05,z),RZ(k*.628)),S(.44,.09,.09)),[.5,.32,.1]);L.glow(x,y+h+.05,z,[1,.6,.2],.5,-1)},
  frame=(x,z,ax,h=2.35)=>{for(const q of[-1,1])ax==='x'?B(x,h/2,z+q*.96,1.12,h,.12,wt):B(x+q*.96,h/2,z,.12,h,1.12,wt);ax==='x'?B(x,h+.04,z,1.12,.12,2.04,wt):B(x,h+.04,z,2.04,.12,1.12,wt)},
  statue=(x,z,ry,k)=>{for(const p of SENTRY)L.add(G[p[0]],mul(mul(T(x,.14,z),mul(RY(ry),S(k,k,k))),p[1]),p[2],0);B(x,.07,z,.9*k,.14,.9*k,[.45,.05,.05],0,ry);L.solid(x-.4*k,z-.4*k,x+.4*k,z+.4*k,0,2)},
  garland=(x0,z0,x1,z1,y)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.ceil(l/.3);for(let k=0;k<=n;k++){const t=k/n,q=y-Math.abs(Math.sin(t*l*.7))*.3,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;B(x,q,z,.13,.13,.03,[.9,.9,.88],k%3?0:M.glow,k,k%2?.78:0);B(x,q+.1,z,.3,.02,.02,[.5,.5,.5],0,-Math.atan2(z1-z0,x1-x0))}},
  plant=(x,z)=>{L.add(G.sphere,mul(T(x,.28,z),S(.5,.55,.5)),[.03,.03,.03]);for(let k=0;k<14;k++)B(x+Math.cos(k*2.4)*.2,.62+.06*(k%6),z+Math.sin(k*2.4)*.2,.08,.8,.03,[.03,.07+.02*(k%3),.04],0,-k*2.4,-.5);L.solid(x-.25,z-.25,x+.25,z+.25,0,1.2)},
  clock=(x,y,z)=>{L.add(G.cyl,mul(mul(T(x,y,z),RX(1.5708)),S(.5,.06,.5)),[.05,.05,.05]);L.add(G.cyl,mul(mul(T(x,y,z-.02),RX(1.5708)),S(.43,.06,.43)),[.85,.84,.8]);B(x,y+.07,z-.06,.02,.15,.02,[.03,.03,.03]);B(x+.05,y,z-.06,.12,.02,.02,[.03,.03,.03])},
  tiles=(x0,z0,x1,z1,y,n)=>{for(let k=0;k<n;k++){const x=x0+1+(R()*(x1-x0-2)|0),z=z0+1+(R()*(z1-z0-2)|0);B(x+.5,y-.005,z,1.9,.02,.95,[.2,.19,.185]);if(k%3===0)for(let q=0;q<4;q++)B(x+3.2,y-.02,z,.9-q*.22,.03+q*.01,.9-q*.22,q%2?[.3,.29,.28]:[.62,.6,.57])}};
 // ----- 1. the sunken living room -----
 C(158,292,188,318,s.wliv,3.3);L.carve(163,297,183,313,s.wtall,0,7);L.carve(165,299,181,311,s.wpit,-.42,7);
 for(const x of[163,182])for(const z of[297,312]){L.fill(x,z,x+1,z+1);li(x+.5+(x>170?-1.6:1.6),z+.5+(z>300?-1.6:1.6),WW,.5,8)}
 for(const y of[3.42,4.3]){for(const z of[297.03,312.97])B(173,y,z,20,.13,.14,wt);for(const x of[163.03,182.97])B(x,y,305,.14,.13,16,wt)}
 icicles('z',164.2,181.8,297.14,6.3,8);icicles('z',164.2,181.8,312.86,6.3,8);icicles('x',298.2,311.8,163.14,6.3,8);icicles('x',298.2,311.8,182.86,6.3,8);for(const[x,z]of[[166,305],[180,305],[173,299.5],[173,310.5]])li(x,z,[1,.85,.42],.42,9);
 for(const[x,z]of[[160.6,295],[173,294.6],[185.6,295],[160.6,308],[185.6,308],[166,315.6],[180,315.6]])disc(x,z,3.3,.95,9);
 // ceiling fan
 L.add(G.cyl,mul(T(173,6.75,305),S(.1,.5,.1)),[.3,.28,.25]);L.add(G.cyl,mul(T(173,6.46,305),S(.5,.16,.5)),[.35,.3,.25]);L.add(G.sphere,mul(T(173,6.32,305),S(.44,.3,.44)),[1,.96,.84],M.glow);L.glow(173,6.3,305,WW,1.3,-1);for(let k=0;k<5;k++)L.add(G.box,mul(mul(T(173,6.48,305),RY(k*1.2566+.3)),mul(T(1,0,0),S(1.3,.03,.3))),[.3,.24,.18],M.wood);li(173,305,WW,.7,12);
 tree(169,-.42,303,3.5,[1,.93,.74],190);li(170.4,304.4,[1,.85,.6],.75,8);trail([[169.8,304.2],[172,305.4],[172.6,308],[176,308.6],[179.4,306]],-.42,GO);trail([[169,304.6],[167.4,307.4],[168.6,309.6]],-.42,GO);heap(168,-.42,308.4,.7,40,GO);heap(175.6,-.42,309.4,.6,34,GO);
 for(const[x,z,a]of[[176,302,.5],[177.6,303.4,-.7]]){B(x,-.36,z,1.7,.03,.04,[.02,.02,.02],0,a,.06);for(let k=0;k<4;k++)B(x+Math.cos(a)*.7,-.33+k*.03,z-Math.sin(a)*.7,.5,.02,.1,[.02,.02,.02],0,a+k*.7,.3)}
 prop.cane(L,159.3,0,301.4,2.9,-.14);prop.sofa(L,173,0,316.7,2,[.52,.42,.29],3.4);prop.win(L,177.4,1.75,292.06,'z',2.7,1.6);prop.win(L,187.94,1.75,309,'x',2.7,1.6);plant(180.4,292.8);plant(187,313);plant(161,317);
 for(const z of[298,306])for(const q of[0,.09])B(158.04+q*.3,1.55,z,.05,1.9-q*3,3-q*3,q?[.84,.8,.72]:[.7,.67,.6]);for(const x of[164,170,184])B(x,1.65,292.15,.45,3.3,.3,wh);
 // ----- 2. the wood room with arches -----
 C(192,292,214,314,s.wwood,3.3);L.fill(204,292,205,314);for(const z of[293,300,307]){L.carve(204,z,205,z+6,s.wwood,0,2.95);const N=18,h=t=>1.95+Math.sqrt(Math.max(0,1-(t*2-1)**2)),w=[.7,.68,.655];for(let k=0;k<N;k++){const a=z+k/N*6,b=z+(k+1)/N*6,p=h(k/N),q=h((k+1)/N);for(const u of[0,1])quad(L.v,[204+u,p,a],[204+u,q,b],[204+u,2.95,b],[204+u,2.95,a],[u?1:-1,0,0],w,M.plaster);quad(L.v,[204,p,a],[204,q,b],[205,q,b],[205,p,a],[0,-1,0],w.map(v=>v*.8),M.plaster)}}
 tiles(192,292,204,314,3.3,7);tiles(205,292,214,314,3.3,3);disc(198,298,3.3,.5,10);disc(198,308,3.3,.45,10);disc(209.6,303,3.3,.6,10);
 L.sbox(211,0,308.6,4.4,.17,3.4,[.72,.7,.68]);L.sbox(212.4,.17,306.6,2.6,1,.35,[.76,.74,.71]);for(let k=0;k<12;k++){const a=k*.5236;L.add(G.sphere,mul(T(210+Math.cos(a)*.42,.24,309.4+Math.sin(a)*.42),S(.26,.16,.26)),[.04,.1,.05])}
 prop.chair(L,205.8,0,299.6,1,[.3,.2,.13]);prop.cane(L,212.8,0,294.3,2.3,.16);prop.win(L,198,1.8,292.06,'z',3.2,1.9);for(let k=0;k<22;k++){const t=k/21,x=195.4+t*5.2;L.glow(x,3.02-Math.abs(Math.sin(t*9.4))*.24,292.2,[.95,.95,.8],.2)}
 for(let k=0;k<9;k++)L.add(G.cone,mul(T(202.9,.35+k*.24,293.2),S(.5-k*.045,.34,.5-k*.045)),[.03,.07+.01*(k%2),.045]);B(202.9,.05,293.2,.7,.08,.14,[.04,.16,.09]);B(202.9,.05,293.2,.14,.08,.7,[.04,.16,.09]);L.solid(202.7,293,203.1,293.4,0,2.3);
 for(const[x,z,r]of[[197,302,.6],[199.6,304.4,.5],[196,309.6,.7],[200.6,310,.45]])for(let k=0;k<18;k++){const a=k*.349;B(x+Math.cos(a)*r,.015,z+Math.sin(a)*r*.7,r*.37,.015,.018,[.02,.015,.015],0,-Math.atan2(Math.cos(a)*.7,-Math.sin(a)))}
 // ----- 3. the office with the round rug -----
 C(158,322,196,346,s.woff,3.35);tiles(158,322,196,346,3.35,16);
 {const X=172,Z=334,N=112,rd=[.23,.012,.017],dk=[.045,.014,.022],nv=[.028,.022,.045],cr=[.36,.25,.16],p=(r,t)=>[X+Math.cos(t)*r,.014,Z+Math.sin(t)*r],c=(r,a)=>{if(r>5)return Math.floor(a*60)%2?cr:[.27,.17,.1];if(r>4.55)return rd;if(r>4.45||r>3.3&&r<3.4)return cr;if(r>3.4){const v=Math.cos(a*22)*Math.cos((r-3.9)*5)+.5*Math.cos(a*44+r*9);return v>.8?cr:v>.15?rd:nv}const v=Math.cos(a*8)*Math.sin(r*3.4)+.6*Math.cos(a*16+1)*Math.cos(r*6.3);return v>1.02?cr:v>.05?rd:v>-.5?dk:nv};for(let r=0;r<5.14;r+=.16)for(let k=0;k<N;k+=r<1?4:r<2?2:1){const w=r<1?4:r<2?2:1,a=k/N*6.2832,b=(k+w)/N*6.2832;quad(L.v,p(r,a),p(r+.16,a),p(r+.16,b),p(r,b),[0,1,0],c(r+.08,(a+b)/2),M.carpet)}}
 for(const[x,z]of[[163,326],[172,334],[163,342],[181,328]])disc(x,z,3.35,.8,11);
 for(const[a,b,c,d]of[[166,322,167,326],[181,322,183,324],[180,341,181,346],[186,334,187,336]])L.fill(a,b,c,d);L.sbox(191,0,328.4,4,1.05,.4,[.74,.72,.69]);
 // cabinet, armchair, desk
 L.sbox(170.2,0,322.5,1.5,.7,.7,[.42,.24,.1],M.wood);for(const q of[-.7,.7])L.sbox(170.2+q,.7,322.45,.1,1.7,.5,[.42,.24,.1],M.wood);for(let k=0;k<4;k++)B(170.2,.75+k*.5,322.45,1.4,.06,.5,[.44,.26,.11],M.wood);B(170.2,1.55,322.24,1.4,1.7,.05,[.22,.12,.05]);L.sbox(170.2,2.4,322.45,1.62,.12,.6,[.42,.24,.1],M.wood);prop.sofa(L,173.2,0,322.9,0,[.16,.095,.065],1.35);
 L.sbox(176.6,0,323.2,1.5,.95,.7,[.45,.27,.12],M.wood);for(let k=0;k<5;k++)B(176.6,.5,323.56+Math.sin(k*.78)*.12,1.5-k*.02,.94-k*.18,.04,[.47,.28,.12],M.wood);
 statue(160.4,331.4,1.45,1);statue(160.4,336.6,1.6,1.22);statue(178.6,345,3.2,1);
 garland(182.4,325,195.6,325,3.2);garland(182.4,331,195.6,331,3.2);garland(187,334.5,187,345.6,3.2);garland(158.4,345.6,180,345.6,3.2);garland(158.4,322.4,166,322.4,3.2);clock(191,2.2,345.93);
 tree(192.6,0,342.4,2.6,[1,.12,.1],110);li(192,341.6,[1,.1,.08],1.1,9);L.add(G.cyl,mul(T(192.6,.03,342.4),S(2,.05,2)),[.3,.02,.05]);prop.lamp(L,188.6,344.6,0);li(192,333,[1,.16,.12],.5,9);for(const[x,z,a]of[[189,337,.3],[190.6,338,1.1]])B(x,.04,z,1.5,.04,.25,[.5,.46,.43],0,a);prop.gift(L,193.6,0,340.8,.4,[.4,.05,.05],[.7,.65,.6]);prop.gift(L,183.4,0,344.8,.5,[.72,.7,.66],[.4,.05,.05]);
 // ----- 4. the red room -----
 C(200,320,226,346,s.wred,3.2);for(const x of[207,217])for(const z of[327,337])L.fill(x,z,x+1,z+1);for(const[x,z,h]of[[203,323,2],[211,322.4,1.6],[222,324,2.6],[224,333,1.8],[213,332.6,3],[203,341,2.4],[212,343.6,1.7],[222,342,2.2]]){tree(x,0,z,h,[1,.16,.12],50);li(x,z,[1,.09,.06],.62,7)}
 icicles('z',200.5,225.5,320.12,3.05,12,[1,.72,.66],.15);icicles('z',200.5,225.5,345.88,3.05,12,[1,.72,.66],.15);icicles('x',320.5,345.5,225.88,3.05,12,[1,.72,.66],.15);for(const[x,z,k]of[[205,334,.5],[214.6,325,.6],[219,340,.45],[209,341,.7],[221,329,.4]])prop.gift(L,x,0,z,k,[.45,.04,.04],[.75,.7,.62]);statue(216.4,344.8,3.14,1.1);statue(210.4,344.8,3.14,1.1);
 // ----- ways through -----
 s.wpass=sty([.66,.42,.26],M.plaster,[.34,.2,.12],M.carpet,[.4,.28,.19],M.plaster);
 C(156,302,158,304,s.wpass,2.35);C(156,331,158,333,s.wpass,2.35);C(188,302,192,304,s.wpass,2.35);C(172,318,174,322,s.wpass,2.35);C(196,327,200,329,s.wpass,2.35);C(202,314,204,320,s.wpass,2.35);
 for(const[x,z,a]of[[157.5,303,'x'],[188.5,303,'x'],[191.5,303,'x'],[157.5,332,'x'],[196.5,328,'x'],[173,318.5,'z'],[173,321.5,'z'],[203,314.5,'z']])frame(x,z,a);
 for(const[x,z]of[[190,303],[173,320],[203,317],[198,328],[157,303],[157,332]])li(x,z,[1,.46,.16],.6,6);
 L.subject('icicles',173,5.4,305,20);L.subject('redrug',172,.4,334,14);
 L.mobs.push({k:'nutcracker',x:161.5,z:315.5,way:[[161,304],[166,294],[186,295],[190,303],[197,303],[208,297],[208,304],[200,311],[203,317],[204,326],[212,330],[198,328],[190,331],[176,339],[163,328],[173,320],[173,305]]})}
