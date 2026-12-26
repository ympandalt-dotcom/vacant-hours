// ---------- World data. Each cell has a floor height, a ceiling height and a style, so steps, pits,
// pools, crawl holes and window gaps all come from the same grid. ----------
const M={plain:0,plaster:1,carpet:2,ceil:3,asphalt:4,wood:5,tile:6,water:7,glow:8,tv:9,siding:10,concrete:12,metal:13};
const STY={
 hall:{w:[.80,.73,.38],wm:M.plaster,f:[.50,.41,.25],fm:M.carpet,c:[.62,.57,.38],cm:M.ceil},
 wood:{w:[.78,.71,.47],wm:M.plaster,f:[.42,.25,.12],fm:M.wood,c:[.62,.57,.4],cm:M.ceil},
 road:{w:[.30,.21,.17],wm:M.siding,f:[.36,.27,.21],fm:M.asphalt,c:[.012,.012,.014],cm:M.plain},
 walk:{w:[.34,.24,.19],wm:M.siding,f:[.50,.40,.29],fm:M.concrete,c:[.012,.012,.014],cm:M.plain},
 yard:{w:[.2,.15,.11],wm:M.siding,f:[.10,.13,.06],fm:M.carpet,c:[.012,.012,.014],cm:M.plain},
 house:{w:[.55,.30,.26],wm:M.siding,f:[.14,.11,.1],fm:M.concrete,c:[.012,.012,.014],cm:M.plain,opaque:1},
 house2:{w:[.62,.58,.48],wm:M.siding,f:[.14,.11,.1],fm:M.concrete,c:[.012,.012,.014],cm:M.plain,opaque:1},
 garage:{w:[.62,.56,.42],wm:M.siding,f:[.42,.37,.3],fm:M.concrete,c:[.4,.36,.28],cm:M.plain},
 park:{w:[.42,.34,.25],wm:M.concrete,f:[.33,.27,.21],fm:M.concrete,c:[.26,.21,.16],cm:M.concrete},
 pit:{w:[.34,.31,.2],wm:M.plaster,f:[.02,.02,.02],fm:M.plain,c:[.4,.37,.25],cm:M.ceil},
 lift:{w:[.17,.15,.16],wm:M.metal,f:[.72,.71,.64],fm:M.concrete,c:[.14,.13,.13],cm:M.plain},
 pool:{w:[.60,.72,.60],wm:M.tile,f:[.62,.72,.62],fm:M.tile,c:[.36,.44,.38],cm:M.concrete},
 warm:{w:[.74,.62,.46],wm:M.tile,f:[.72,.57,.42],fm:M.tile,c:[.4,.34,.26],cm:M.concrete},
 wet:{w:[.42,.70,.60],wm:M.tile,f:[.34,.66,.58],fm:M.tile,c:[.36,.44,.38],cm:M.concrete,water:1}
};
function newLevel(W,H,o){
 const n=W*H,L={W,H,f:new Float32Array(n),c:new Float32Array(n),s:new Array(n).fill(null),lights:[],boxes:[],glows:[],v:[],wv:[],subjects:[],items:[],spots:[],tvs:[],doors:[],mobs:[],...o};
 L.i=(x,z)=>(z|0)*W+(x|0);
 L.open=(x,z)=>x>=0&&z>=0&&x<W&&z<H&&L.s[L.i(x,z)]!==null;
 L.carve=(x0,z0,x1,z1,s,f,c)=>{for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){const i=z*W+x;L.f[i]=f;L.c[i]=c;L.s[i]=s}};
 L.fill=(x0,z0,x1,z1)=>{for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++)L.s[z*W+x]=null};
 L.light=(x,z,col,I,r,kind,y)=>{
  L.lights.push({x,z,col,I,r});const c=y??L.c[L.i(x,z)];
  if(kind==='panel'){L.box(x,c-.04,z,1.5,.07,1.5,col.map(v=>v*1.1),M.glow);L.glow(x,c-.3,z,col,1.8,-1)}
  if(kind==='tube'){L.box(x,c-.3,z,3.2,.1,.22,col.map(v=>v*1.15),M.glow);L.glow(x,c-.4,z,col,1.8,-1)}
  if(kind==='bulb'){L.add(G.sphere,mul(T(x,c,z),S(.24,.24,.24)),col,M.glow);L.glow(x,c,z,col,1.7,-1)}};
 L.glow=(x,y,z,col,size,ph)=>L.glows.push(x,y,z,ph??Math.random()*6.3,col[0],col[1],col[2],size);
 L.add=(g,m,col,mat)=>{const v=L.v;for(let i=0;i<g.length;i+=8){const a=g[i],b=g[i+1],c=g[i+2],p=g[i+3],q=g[i+4],r=g[i+5];
   let nx=m[0]*p+m[4]*q+m[8]*r,ny=m[1]*p+m[5]*q+m[9]*r,nz=m[2]*p+m[6]*q+m[10]*r;const l=Math.hypot(nx,ny,nz)||1;
   v.push(m[0]*a+m[4]*b+m[8]*c+m[12],m[1]*a+m[5]*b+m[9]*c+m[13],m[2]*a+m[6]*b+m[10]*c+m[14],nx/l,ny/l,nz/l,col[0],col[1],col[2],mat||0,g[i+6],g[i+7])}};
 // centred box; ry/rz tilt it
 L.box=(x,y,z,w,h,d,col,mat,ry,rz,rx)=>L.add(G.box,mul(mul(mul(mul(T(x,y,z),RY(ry||0)),RZ(rz||0)),RX(rx||0)),S(w,h,d)),col,mat);
 L.solid=(x0,z0,x1,z1,y0,y1)=>L.boxes.push({x0,z0,x1,z1,y0,y1});
 L.sbox=(x,y,z,w,h,d,col,mat)=>{L.box(x,y+h/2,z,w,h,d,col,mat);L.solid(x-w/2,z-d/2,x+w/2,z+d/2,y,y+h)};
 L.subject=(id,x,y,z,r)=>L.subjects.push({id,x,y,z,r:r||16});
 L.spot=(id,x,z)=>{const y=L.f[L.i(x,z)];L.spots.push({id,x,z,y});for(let k=0;k<20;k++){const a=k/20*6.283;L.box(x+Math.cos(a)*.7,y+.02,z+Math.sin(a)*.7,.16,.03,.07,[.95,.95,.9],M.glow,-a+1.57)}};
 return L}

function quad(v,a,b,c,d,n,col,mat){for(const p of[a,b,c,a,c,d])v.push(p[0],p[1],p[2],n[0],n[1],n[2],col[0],col[1],col[2],mat,0,0)}
function meshGrid(L){
 const{W,H,f,c,s,v,wv}=L,at=(x,z)=>x<0||z<0||x>=W||z>=H?-1:(s[z*W+x]?z*W+x:-1);
 for(let z=0;z<H;z++)for(let pass=0;pass<3;pass++){let x=0;while(x<W){const i=at(x,z);if(i<0||(pass===2&&!s[i].water)){x++;continue}
   const h=pass===1?c[i]:pass===0?f[i]:0,st=s[i];let e=x+1;while(e<W){const j=at(e,z);if(j<0||s[j]!==st||(pass===1?c[j]:pass===0?f[j]:0)!==h)break;e++}
   if(pass===0)quad(v,[x,h,z],[e,h,z],[e,h,z+1],[x,h,z+1],[0,1,0],st.f,st.fm);
   else if(pass===1)quad(v,[x,h,z],[e,h,z],[e,h,z+1],[x,h,z+1],[0,-1,0],st.c,st.cm);
   else quad(wv,[x,WATER,z],[e,WATER,z],[e,WATER,z+1],[x,WATER,z+1],[0,1,0],[.05,.42,.34],M.water);
   x=e}}
 const face=(i,j)=>{const o=[];if(i<0)return o;const st=s[i];
   if(j<0)o.push([f[i],c[i],st]);else{if(f[j]>f[i])o.push([f[i],Math.min(f[j],c[i]),s[j].opaque&&!st.own?s[j]:st.bank||st]);if(c[j]<c[i]&&(!s[j].roofed||st.own))o.push([Math.max(c[j],f[i]),c[i],st])}return o};
 const key=q=>q.map(e=>e[0]+','+e[1]+','+e[2].w).join('|');
 for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const A=dx?W:H,B=dx?H:W;
  for(let a=0;a<A;a++){let b=0;while(b<B){const g=k=>dx?face(at(a,k),at(a+dx,k)):face(at(k,a),at(k,a+dz)),q=g(b);if(!q.length){b++;continue}
   const kk=key(q);let e=b+1;while(e<B&&key(g(e))===kk)e++;
   const p=a+(dx+dz>0?1:0);for(const[y0,y1,st]of q){if(dx)quad(v,[p,y0,b],[p,y0,e],[p,y1,e],[p,y1,b],[-dx,0,0],st.w,st.wm);else quad(v,[b,y0,p],[e,y0,p],[e,y1,p],[b,y1,p],[0,0,-dz],st.w,st.wm)}
   b=e}}}
}
const WATER=-.28;
// Rounded tops for openings already carved in a wall. ax='x': wall runs along z and is crossed along x.
function arch(L,ax,p,a0,a1,top,col,mat){const r=(a1-a0)/2,m=(a0+a1)/2,N=12,y=t=>top-r+Math.sqrt(Math.max(0,r*r-(t-m)**2)),P=(d,h,t)=>ax==='x'?[d,h,t]:[t,h,d],n=ax==='x'?[1,0,0]:[0,0,1];
 for(let k=0;k<N;k++){const t0=a0+(a1-a0)*k/N,t1=a0+(a1-a0)*(k+1)/N,y0=y(t0),y1=y(t1);
  for(const q of[0,1])quad(L.v,P(p+q,y0,t0),P(p+q,y1,t1),P(p+q,top,t1),P(p+q,top,t0),n.map(e=>q?e:-e),col,mat);
  const u=(m-(t0+t1)/2)/r;quad(L.v,P(p,y0,t0),P(p,y1,t1),P(p+1,y1,t1),P(p+1,y0,t0),ax==='x'?[0,-.6,u]:[u,-.6,0],col,mat)}}

// ---------- Props ----------
const BULB=[[1,.1,.06],[.08,.9,.2],[1,.6,.12],[.15,.4,1]];
const prop={
 string(L,x0,y0,z0,x1,y1,z1,warm){const n=Math.max(4,Math.round(Math.hypot(x1-x0,z1-z0)*1.7));for(let k=0;k<=n;k++){const t=k/n,y=y0+(y1-y0)*t-Math.sin((t*Math.max(1,Math.round(n/9))%1)*Math.PI)*.28,c=warm?[1,.5,.14]:BULB[k%4];
   L.box(x0+(x1-x0)*t,y,z0+(z1-z0)*t,.06,.09,.06,c,M.glow);L.glow(x0+(x1-x0)*t,y,z0+(z1-z0)*t,c,.34)}},
 fence(L,x0,z0,x1,z1,col,y=0,h=1.1){const len=Math.hypot(x1-x0,z1-z0),n=Math.round(len/.3),ry=Math.atan2(-(z1-z0),x1-x0),mx=(x0+x1)/2,mz=(z0+z1)/2;
   for(let k=0;k<=n;k++){const t=k/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;L.box(x,y+h*.45,z,.15,h*.9,.05,col,0,ry);L.box(x,y+h*.9,z,.106,.106,.05,col,0,ry,.785)}
   for(const q of[.25,.7])L.box(mx,y+h*q,mz,len,.09,.09,col,0,ry);
   L.solid(Math.min(x0,x1)-.08,Math.min(z0,z1)-.08,Math.max(x0,x1)+.08,Math.max(z0,z1)+.08,y,y+h+.5)},
 tree(L,x,z,y,h,lit){L.add(G.cyl,mul(T(x,y+.25,z),S(.3,.5,.3)),[.2,.12,.06]);const n=9;
   for(let k=0;k<n;k++){const t=k/n,r=(1-t)*h*.3+.12,yy=y+.4+t*(h-.6);L.add(G.cone,mul(mul(T(x,yy+h*.09,z),RY(k*.7)),S(r*2,h*.2,r*2)),[.05+.02*(k%2),.15+.03*(k%3),.07]);
    for(let q=0;q<11;q++){const a=q/11*6.283+k,rr=r*(.96+.05*(q%3));L.box(x+Math.cos(a)*rr,yy+.03,z+Math.sin(a)*rr,.3,.07,.12,[.05,.17+.03*(q%2),.07],0,-a,-.3);
     if(lit&&q%2===0){const c=BULB[[1,0,1,2,0,1][(q/2+k)%6]];L.glow(x+Math.cos(a)*rr*1.03,yy+.12,z+Math.sin(a)*rr*1.03,c,.4);L.box(x+Math.cos(a)*rr*1.02,yy+.12,z+Math.sin(a)*rr*1.02,.06,.06,.06,c,M.glow)}}}
   if(lit){L.add(G.sphere,mul(T(x,y+h,z),S(.26,.26,.26)),[1,.85,.45],M.glow);L.glow(x,y+h,z,[1,.7,.3],1,-1)}
   L.solid(x-h*.17,z-h*.17,x+h*.17,z+h*.17,y,y+h)},
 cane(L,x,y,z,h,rz){const m0=mul(T(x,y,z),RZ(rz||0));for(let k=0;k<8;k++)L.add(G.cyl,mul(m0,mul(T(0,h*(k+.5)/8*.8,0),S(.12,h/9.6,.12))),k%2?[.75,.08,.08]:[.9,.88,.82]);
   for(let k=0;k<6;k++){const a=(k+.5)/6*3.14,r=h*.14;L.add(G.sphere,mul(m0,mul(T(r-Math.cos(a)*r,h*.8+Math.sin(a)*r,0),S(.14,.14,.14))),k%2?[.75,.08,.08]:[.9,.88,.82])}},
 sentry(L,x,z,y,ry){for(const p of SENTRY)L.add(G[p[0]],mul(mul(T(x,y,z),RY(ry)),p[1]),p[2],0);L.solid(x-.35,z-.35,x+.35,z+.35,y,y+2)},
 wreath(L,x,y,z,ax){for(let k=0;k<14;k++){const a=k/14*6.283,u=Math.cos(a)*.42,w=Math.sin(a)*.42;L.add(G.sphere,mul(T(ax==='x'?x:x+u,y+w,ax==='x'?z+u:z),S(.24,.24,.24)),[.06,.2,.08]);if(k%3===0)L.glow(ax==='x'?x+.12:x+u,y+w,ax==='x'?z+u:z,[1,.25,.2],.25)}L.add(G.sphere,mul(T(x,y-.42,z),S(.24,.16,.24)),[.7,.08,.08])},
 lamp(L,x,z,y){L.add(G.cyl,mul(T(x,y+.03,z),S(.4,.06,.4)),[.06,.05,.05]);L.add(G.cyl,mul(T(x,y+.85,z),S(.05,1.7,.05)),[.06,.05,.05]);L.add(G.cyl,mul(T(x,y+1.75,z),S(.42,.36,.42)),[1,.86,.62],M.glow);L.glow(x,y+1.75,z,[1,.8,.5],1.9,-1);L.lights.push({x,z,col:[1,.78,.48],I:1.15,r:9});L.solid(x-.2,z-.2,x+.2,z+.2,y,y+1.9)},
 // CRT set. d: 0 faces +z, 1 +x, 2 -z, 3 -x
 tv(L,x,y,z,d,sz=1){const m=mul(mul(T(x,y,z),RY(d*Math.PI/2)),S(sz,sz,sz)),b=(px,py,pz,w,h,dd,c)=>L.add(G.box,mul(m,mul(T(px,py,pz),S(w,h,dd))),c,0);
   b(0,.42,0,1.12,.84,.5,[.09,.085,.08]);b(0,.42,-.36,.8,.6,.3,[.07,.065,.06]);b(0,.06,.26,1.0,.06,.02,[.15,.14,.13]);
   for(const q of[-1,1])L.add(G.cyl,mul(m,mul(mul(T(q*.16,1.06,-.1),RZ(-q*.5)),S(.02,.5,.02))),[.4,.4,.4]);
   L.add(G.screen,mul(m,mul(T(0,.46,.257),S(.96,.66,1))),[1,1,1],M.tv);
   const dx=[0,1,0,-1][d],dz=[1,0,-1,0][d],w=.56*sz;L.solid(x-w,z-w,x+w,z+w,y,y+.85*sz);
   L.tvs.push({x:x+dx*.3,y:y+.46*sz,z:z+dz*.3,dx,dz});L.lights.push({x:x+dx*.8,z:z+dz*.8,col:[.08,.14,1],I:sz>1.25?1.4:sz>1?.65:.24,r:7});L.glow(x+dx*.45,y+.46*sz,z+dz*.45,[.03,.06,.7],2.3,-1)},
 shelf(L,x,z0,z1,y0,y1){const n=Math.round((y1-y0)/1.35),d=1.1,wood=[.58,.52,.36];
   for(let k=0;k<=n;k++)L.box(x,y0+k*1.35,(z0+z1)/2,d,.09,z1-z0,wood,M.wood);
   for(let z=z0;z<=z1;z+=2)L.box(x,(y0+y1)/2,z,d,y1-y0,.1,wood,M.wood);
   let q=7;const R=()=>(q=(q*16807)%2147483647)/2147483647;
   for(let k=0;k<n;k++)for(let z=z0+.35;z<z1-.2;z+=.34+R()*.35){if(R()<.25)continue;const h=.35+R()*.7,c=[[.5,.12,.1],[.15,.28,.4],[.45,.4,.28],[.2,.3,.16],[.62,.55,.4]][R()*5|0];L.box(x-.1,y0+k*1.35+h/2+.05,z,.6,h,.12+R()*.16,c,0,0,0,(R()-.5)*.2)}
   for(let k=1;k<=n;k+=2)prop.string(L,x-.6,y0+k*1.35-.05,z0,x-.6,y0+k*1.35-.05,z1,true)},
 win(L,x,y,z,ax,w=1.7,h=1.5){const wh=[.78,.74,.58],o=.04,B=(u,vv,a,b,t,c,m)=>ax==='x'?L.box(x,y+vv,z+u,t,b,a,c,m):L.box(x+u,y+vv,z,a,b,t,c,m);
   B(0,0,w,h,o,[.02,.025,.03]);for(const s of[-1,1]){B(s*w/2,0,.12,h+.24,.14,wh);B(0,s*h/2,w+.12,.12,.16,wh)}B(0,0,.05,h,.09,wh);for(const s of[-.17,.17])B(0,s*h,w,.05,.09,wh)},
 garageDoor(L,x,z,y,w,h,dir,col){L.box(x+dir*.03,y+h/2,z,.08,h,w,col);for(let k=0;k<4;k++)for(let q=0;q<4;q++)L.box(x+dir*.08,y+h*(k+.5)/4,z-w/2+w*(q+.5)/4,.04,h/4-.14,w/4-.16,col.map(v=>v*.82))},
 street(L,x,z,arm){L.add(G.cyl,mul(T(x,2.8,z),S(.14,5.6,.14)),[.08,.07,.06]);L.box(x+arm*.6,5.5,z,1.2,.08,.08,[.08,.07,.06]);L.light(x+arm*1.2,z,[1,.56,.2],1.55,17,'bulb',5.35);L.solid(x-.12,z-.12,x+.12,z+.12,0,6)},
 rail(L,x0,z0,x1,z1,y){const len=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(-(z1-z0),x1-x0),n=Math.max(1,Math.round(len/1.8)),c=[.07,.09,.09];for(const h of[.55,1.05])L.box((x0+x1)/2,y+h,(z0+z1)/2,len,.06,.06,c,0,ry);for(let k=0;k<=n;k++)L.box(x0+(x1-x0)*k/n,y+.52,z0+(z1-z0)*k/n,.06,1.05,.06,c);L.solid(Math.min(x0,x1)-.06,Math.min(z0,z1)-.06,Math.max(x0,x1)+.06,Math.max(z0,z1)+.06,y,y+1.6)},
 gift(L,x,y,z,s,c,r){L.box(x,y+s/2,z,s,s,s,c,0,0);L.box(x,y+s/2,z,s*1.02,s*1.02,s*.16,r);L.box(x,y+s/2,z,s*.16,s*1.02,s*1.02,r);L.add(G.sphere,mul(T(x-s*.14,y+s*1.08,z),S(s*.32,s*.2,s*.2)),r);L.add(G.sphere,mul(T(x+s*.14,y+s*1.08,z),S(s*.32,s*.2,s*.2)),r);L.solid(x-s/2,z-s/2,x+s/2,z+s/2,y,y+s)},
 branch(L,x,z,y,h){const c=[.66,.76,.66];L.add(G.cyl,mul(T(x,y+h*.35,z),S(1.1,h*.7,1.1)),c,M.tile);L.solid(x-.5,z-.5,x+.5,z+.5,y,y+h);
   for(let a=0;a<4;a++)for(let k=0;k<6;k++){const t=(k+.5)/6*1.57,R=1.9,o=R-Math.cos(t)*R,yy=y+h*.62+Math.sin(t)*h*.36,ang=a*1.571;L.add(G.sphere,mul(T(x+Math.cos(ang)*o,yy,z+Math.sin(ang)*o),S(.95-.05*k,1.1,.95-.05*k)),c,0)}}
};
// The wooden guard: static statues and the one that moves share these parts.
const SENTRY=(()=>{const r=[.62,.07,.07],k=[.04,.035,.035],g=[.8,.6,.2],s=[.78,.52,.36],w=[.86,.84,.78];return[
 ['box',mul(T(0,.05,0),S(.6,.1,.5)),r],['cyl',mul(T(-.13,.42,0),S(.19,.66,.19)),k],['cyl',mul(T(.13,.42,0),S(.19,.66,.19)),k],
 ['cyl',mul(T(0,1.02,0),S(.5,.62,.42)),r],['box',mul(T(0,.8,0),S(.52,.07,.44)),k],['box',mul(T(0,.8,.22),S(.12,.1,.03)),g],
 ['cyl',mul(T(-.31,1.02,.02),S(.14,.58,.14)),r],['cyl',mul(T(.31,1.02,.02),S(.14,.58,.14)),r],['sphere',mul(T(-.31,1.3,0),S(.24,.12,.24)),g],['sphere',mul(T(.31,1.3,0),S(.24,.12,.24)),g],
 ['cyl',mul(T(0,1.52,0),S(.34,.36,.34)),s],['box',mul(T(0,1.44,.155),S(.18,.09,.06)),w],['box',mul(T(0,1.36,.15),S(.24,.12,.08)),w],['box',mul(T(0,1.52,.18),S(.05,.09,.06)),s],
 ['sphere',mul(T(-.075,1.6,.155),S(.075,.085,.04)),w],['sphere',mul(T(.075,1.6,.155),S(.075,.085,.04)),w],['sphere',mul(T(-.075,1.6,.175),S(.035,.04,.03)),k],['sphere',mul(T(.075,1.6,.175),S(.035,.04,.03)),k],
 ['cyl',mul(T(0,1.72,0),S(.4,.06,.4)),g],['cyl',mul(T(0,1.88,0),S(.34,.34,.34)),r],['cyl',mul(T(0,2.06,0),S(.37,.05,.37)),g]]})();

// ---------- Level 1: the lobby and the street inside it ----------
function buildLobby(){
 const L=newLevel(160,190,{name:'The Lobby',fog:[.034,.03,.018],dens:.026,amb:[.03,.027,.015],start:[16,60,0],step:'soft'}),s=STY,Y=[1,.9,.6],W=[1,.95,.78];
 // street
 L.carve(8,3,24,87,s.walk,.14,16);L.carve(11,3,21,87,s.road,0,16);L.carve(2,3,8,87,s.yard,.14,16);
 [[6,16,s.house2],[24,36,s.house],[52,64,s.house2],[72,83,s.house]].forEach(([a,b,h])=>{L.carve(2,a,8,b,h,4.6,16);
  for(const q of[-1,1])L.box(5,5.7,(a+b)/2+q*(b-a)/4,6.6,.25,(b-a)/2*1.16,[.12,.09,.08],M.siding,0,0,q*.42);
  const m=(a+b)/2;prop.garageDoor(L,8,m,.14,5,3,1,h===s.house?[.62,.58,.47]:[.36,.12,.09]);prop.string(L,8.15,4.4,a,8.15,4.4,b,true);prop.wreath(L,8.15,3.8,m,'x');
  for(const q of[-1,1]){L.light(8.35,m+q*3.4,[1,.72,.42],.9,7,'bulb',2.4)}});
 [[3,6],[16,24],[36,45.5],[49,52],[64,72],[83,87]].forEach(([a,b])=>prop.fence(L,8,a+.1,8,b-.1,[.72,.68,.56],.14));
 [[5,20],[4.5,42],[5,47],[5,68]].forEach(p=>prop.tree(L,p[0],p[1],.14,5,p[1]===42));
 for(let z=4;z<86;z+=.98)for(const q of[-.17,.17])L.box(16+q,.012,z+.49,.13,.02,.98,[.62,.44,.1]);
 for(let k=0;k<9;k++)L.box(11.6+k*1.1,.012,34.5,.6,.02,2.6,[.62,.58,.48]);
 for(const x of[11,21])L.box(x,.08,45,.22,.2,84,[.6,.47,.3],M.concrete);
 [[10,14,1],[22,27,-1],[10,49,1],[22,58,-1],[10,68,1],[22,80,-1]].forEach(a=>prop.street(L,...a));
 for(let z=8;z<86;z+=11)L.box(13+(z%3)*2,15.9,z,1.4,.05,1.4,[.8,.75,.6],M.glow);
 prop.fence(L,23.6,4,23.6,38,[.72,.68,.56],.14);prop.fence(L,23.6,53,23.6,77,[.72,.68,.56],.14);
 for(let z=5;z<84;z+=6)if((z<36||z>54)&&(z<76||z>82))prop.cane(L,21.6,.1,z,1);
 prop.sentry(L,9.2,25,.14,1.57);prop.sentry(L,9.2,35,.14,1.57);
 // open garage into the building
 L.carve(24,40,34,50,s.garage,.14,4);prop.sentry(L,23,39.2,.14,-1.57);prop.sentry(L,23,50.8,.14,-1.57);prop.string(L,23.9,4.15,37,23.9,4.15,53,true);prop.wreath(L,23.85,5,41,'x');prop.wreath(L,23.85,5,49,'x');
 L.light(28,45,W,.95,12,'panel');L.sbox(26,.14,49.3,1.6,.9,.7,[.35,.25,.16],M.wood);prop.gift(L,32.8,.14,41,.6,[.13,.2,.34],[.75,.7,.55]);prop.gift(L,33.1,.14,42,.4,[.5,.1,.1],[.8,.7,.4]);
 // tree hall
 L.carve(34,38,50,54,s.hall,0,5);L.light(38,46,Y,1.05,13,'panel');L.light(46,50,Y,.95,12,'panel');prop.tree(L,46.6,51.6,0,4.5,1);L.lights.push({x:45,z:50,col:[1,.5,.25],I:.4,r:6});
 prop.gift(L,44.4,0,52,.6,[.55,.09,.09],[.85,.75,.4]);prop.gift(L,45.2,0,49.6,.42,[.1,.32,.16],[.8,.12,.1]);prop.gift(L,47.8,0,49.6,.5,[.13,.2,.36],[.8,.78,.7]);
 prop.string(L,34.1,4.6,38.1,49.9,4.6,38.1);prop.string(L,34.1,4.6,53.9,49.9,4.6,53.9);
 for(let k=0;k<4;k++)L.add(G.cone,mul(mul(T(36.5+k*1.7,4.2,40+(k%2)),RX(3.14+k*.3)),S(1,1.7,1)),[.05,.13,.06]);
 // corridor north to the pillar hall
 L.carve(40,24,43,38,s.hall,0,3.2);L.light(41.5,31,Y,.75,9,'panel');prop.win(L,40.06,1.7,34,'x');prop.win(L,42.94,1.7,28,'x');
 L.carve(34,8,62,24,s.hall,0,5.5);
 for(let x=38;x<60;x+=6)for(let z=11;z<22;z+=7){if((x+z)%4===1){L.box(x+1,2.7,z+1,1.5,6.4,1.5,STY.hall.w,M.plaster,.3,.14);L.solid(x+.2,z+.2,x+1.8,z+1.8,0,5.5)}else L.fill(x,z,x+2,z+2)}
 for(const[x,z]of[[36,16],[47,9.5],[47,16],[53,21],[59,16]])L.light(x,z,Y,.85,11,'panel');
 prop.string(L,34.2,5.1,8.1,61.8,5.1,8.1);prop.tree(L,36,10,0,3.2,1);
 L.carve(50,8,56,10,s.hall,.45,5.5);L.carve(56,8,62,10,s.hall,.9,5.5);
 // arches and gallery
 for(const z of[9,13,17]){L.carve(62,z===9?10:z,63,z+3,s.hall,0,3.8);}
 L.fill(62,8,63,10);L.fill(62,12,63,13);L.fill(62,16,63,17);L.carve(62,13,63,16,s.hall,0,3.8);L.carve(62,17,63,20,s.hall,0,3.8);L.fill(62,10,63,12);
 arch(L,'x',62,13,16,3.8,s.hall.w,M.plaster);arch(L,'x',62,17,20,3.8,s.hall.w,M.plaster);
 L.carve(63,8,74,24,s.hall,0,5);L.light(68,12,Y,.9,11,'panel');L.light(68,20,Y,.9,11,'panel');
 const stat=(x,z,c)=>{L.sbox(x,0,z,1,1.1,1,[.66,.6,.42],M.plaster);L.add(G.cyl,mul(T(x,1.4,z),S(.44,.55,.34)),c);L.add(G.sphere,mul(T(x,1.95,z),S(.34,.44,.38)),c);L.add(G.sphere,mul(T(x,2.12,z-.03),S(.4,.24,.42)),c)};
 stat(66,9.4,[.6,.57,.46]);stat(71,9.4,[.52,.5,.42]);
 [[72.6,20,.4,[.72,.5,.18]],[64.6,22.6,2.4,[.2,.3,.45]]].forEach(([x,z,r,c])=>{const m=mul(T(x,0,z),RY(r)),b=(a,y,d,w,h,t,cc,rz)=>L.add(G.box,mul(m,mul(mul(T(a,y,d),RZ(rz||0)),S(w,h,t))),cc);b(-.35,.8,0,.06,1.7,.06,[.3,.18,.09],-.14);b(.35,.8,0,.06,1.7,.06,[.3,.18,.09],.14);b(0,1.35,.08,.9,1.05,.04,[.82,.77,.6]);b(0,1.45,.11,.42,.42,.02,c,.785);b(0,1.07,.11,.6,.1,.02,[.3,.14,.1]);L.solid(x-.4,z-.4,x+.4,z+.4,0,2)});
 L.carve(74,16,78,19,s.hall,0,3);
 // shelf chasm
 L.carve(78,12,83,42,s.hall,0,7);L.carve(83,12,95,42,s.pit,-9,7);prop.shelf(L,91,12.6,41.4,-6,6.4);
 for(const z of[17,27,37])L.light(86,z,Y,.75,13,'panel');prop.cane(L,89,-.2,22,1.9,.5);prop.cane(L,89.4,-.6,33,2.2,-.4);L.box(82.93,.05,27,.14,.12,30,[.75,.7,.5]);
 L.box(86.4,-.1,31,7,.12,.7,[.4,.28,.15],M.wood);L.solid(83,30.6,90,31.4,-.3,-.03);
 L.carve(78,42,82,44,s.hall,0,3);
 // fence corridor
 L.carve(76,44,94,49,s.hall,0,3.4);prop.fence(L,82.5,46.6,94,46.6,[.32,.06,.05]);L.light(80,46,Y,.7,9,'panel');L.light(90,48,Y,.6,9,'panel');prop.win(L,88,1.8,48.94,'z');
 // step room with a framed pit
 L.carve(62,38,76,52,s.hall,0,4.4);L.carve(66,38,76,42,s.hall,.45,4.4);L.carve(69,38,76,41,s.hall,.9,4.4);L.carve(71,46,74,49,s.pit,-9,4.4);
 for(const a of[[72.5,45.95,3.2,.14],[72.5,49.05,3.2,.14],[70.95,47.5,.14,3.2],[74.05,47.5,.14,3.2]])L.box(a[0],.05,a[1],a[2],.12,a[3],[.82,.76,.55]);
 L.light(66,46,Y,.9,12,'panel');L.light(72,40,Y,.6,8,'panel');L.sbox(74.6,.9,39.4,.5,.5,.5,[.3,.12,.07]);L.box(74.6,1.75,39.17,.5,.75,.06,[.3,.12,.07]);
 // corridor from the tree hall, wood room off it
 L.carve(50,43,62,46,s.hall,0,3.2);L.light(56,44.5,Y,.7,9,'panel');prop.win(L,53,1.7,43.06,'z');
 L.carve(56,46,58,47,s.hall,0,2.5);L.carve(51,47,62,58,s.wood,0,4);L.box(55.95,1.25,46.5,.1,2.5,1.1,[.8,.74,.55]);L.box(58.05,1.25,46.5,.1,2.5,1.1,[.8,.74,.55]);L.box(57,2.5,46.5,2.1,.1,1.1,[.8,.74,.55]);
 L.light(59,55,W,.5,8,'panel');prop.lamp(L,60.6,48.3,0);
 L.sbox(52.2,0,53,.9,.62,1.9,[.3,.17,.08],M.wood);prop.tv(L,52.2,.62,53,1,1.35);
 L.sbox(56.6,0,53,1,.45,2.3,[.2,.24,.2]);L.sbox(57.1,.45,53,.25,.5,2.3,[.2,.24,.2]);
 for(const[x,z,r,l]of[[54,55.6,.35,1.3],[56.4,56.6,-.25,1.7],[59.4,51.4,.5,1.1]]){const m=mul(mul(T(x,4,z),RZ(r)),T(0,-l,0));L.add(G.cyl,mul(m,mul(T(0,l/2,0),S(.06,l,.06))),[.35,.35,.33]);const o=mul(m,mul(RX(1.571),S(.95,.06,.95)));L.add(G.oct,o,[.8,.78,.7]);L.add(G.oct,mul(m,mul(RX(1.571),S(.86,.09,.86))),[.55,.04,.04]);L.add(G.box,mul(m,S(.5,.1,.12)),[.85,.82,.75])}
 // crawl holes to the room of televisions
 L.carve(64,52,66,56,s.hall,0,1.25);L.carve(70,52,72,56,s.hall,0,1.25);L.carve(61,56,76,67,s.hall,0,3.6);L.light(75,57,Y,.3,6,'panel');
 [[64,65.8,0],[65.3,65.9,0],[66.6,65.7,0],[67.9,65.9,0],[69.2,65.8,0]].forEach((p,k)=>prop.tv(L,p[0],0,p[1],2,1));[[64.6,.85],[65.9,.85],[67.3,.85],[68.6,.85],[65.3,1.7],[66.6,1.7],[67.9,1.7],[66.6,2.55]].forEach(p=>{if(p[1]<2.5)prop.tv(L,p[0],p[1],65.8,2,1)});
 prop.lamp(L,62,57,0);
 // corridor south to the car park, elevator
 L.carve(40,54,43,66,s.hall,0,3);L.light(41.5,60,Y,.6,8,'panel');
 L.carve(28,66,58,85,s.park,0,4.2);for(let x=33;x<56;x+=8)for(const z of[71,79]){L.fill(x,z,x+1,z+1)}
 for(let x=30;x<58;x+=4)L.box(x,4,75.5,.4,.5,19,[.2,.16,.12],M.concrete);
 for(const[x,z]of[[37,69],[37,77],[49,74],[53,82],[30.5,82]])L.light(x,z,[1,.74,.42],.8,11,'tube');
 for(let x=34;x<54;x+=3.2)L.box(x,.012,82.5,.12,.02,4,[.6,.55,.42]);prop.rail(L,44,68.5,50,68.5,0);
 L.carve(24,78,28,81,s.park,.0,3);L.carve(23,78,24,81,s.walk,.14,16);
 L.carve(58,74,59,77,s.lift,0,2.7);L.carve(59,72,64,79,s.lift,0,3.2);L.light(61.5,75.5,[1,.98,.9],1.25,8,'panel');for(const z of[72.12,78.88])L.box(61.5,1,z,4.6,.12,.12,[.8,.8,.74]);
 L.lift={x:58.5,z0:74,z1:77,cx:61.5,cz:75.5,face:-1,h:2.7};
 // collectables: [id,x,y,z]
 L.items.push({id:'lights1',x:48.6,y:0,z:52.6},{id:'lights2',x:60.6,y:.9,z:8.9},{id:'lights3',x:92.6,y:0,z:45.3},{id:'candy1',x:4.5,y:.14,z:45},{id:'candy2',x:75,y:0,z:65.6},{id:'candy3',x:88.9,y:-.03,z:31});
 L.subject('tree',46,2.4,41.8);L.subject('guards',9.2,1.2,30,14);L.subject('signs',56,2.6,55);L.subject('tv',52.5,1.2,53);L.subject('busts',68.5,1.7,9.4);L.subject('shelves',91,1,27,20);L.subject('wall',66.6,1.4,65.6);
 L.spot('spot1',16,34.5);L.spot('spot2',80.5,15);L.spot('spot3',44,51);
 return L}

// ---------- Level 2: the pools ----------
function buildPools(){
 const L=newLevel(140,120,{name:'The Poolrooms',fog:[.012,.034,.028],dens:.021,amb:[.018,.036,.03],start:[7,32.5,0],step:'tile',wet:1}),s=STY,C=[.62,1,.82],B=[.45,.85,1],A=[1,.66,.36];
 L.carve(9,31,10,34,s.lift,0,2.7);L.carve(4,29,9,36,s.lift,0,3.2);L.light(6.5,32.5,[1,.98,.9],1.25,8,'panel');for(const z of[29.12,35.88])L.box(6.5,1,z,4.6,.12,.12,[.8,.8,.74]);
 L.lift={x:9.5,z0:31,z1:34,cx:6.5,cz:32.5,face:1,h:2.7};
 L.carve(10,20,25,46,s.pool,0,7);L.carve(14,21,24,29,s.wet,-1.7,7);prop.rail(L,14,29.1,24,29.1,0);prop.rail(L,13.9,21,13.9,29,0);
 L.light(17,38,B,.95,14,'panel');L.light(19,25,C,.9,12,'panel');
 for(const z of[37,41]){L.fill(20,z,22,z+2)}
 // openings to the great hall
 L.carve(25,32,26,38,s.warm,0,4.4);arch(L,'x',25,32,38,4.4,s.warm.w,M.tile);
 L.carve(25,22,26,28,s.wet,-1.7,3);
 L.carve(26,12,60,44,s.pool,0,9);L.carve(26,12,34,44,s.warm,0,9);L.carve(30,16,56,30,s.wet,-1.9,9);L.carve(30,33,56,41,s.wet,-1.9,9);L.carve(26,22,30,28,s.wet,-1.7,9);
 for(let x=34;x<56;x+=7){prop.branch(L,x+.5,20,-1.9,9.5);prop.branch(L,x+.5,37,-1.9,9.5)}
 for(const x of[36,46,54])L.light(x,26,C,.85,14,'panel');for(const x of[40,50])L.light(x,39,B,.75,12,'panel');L.light(28.5,15,A,1.1,12,'tube');L.light(28.5,36,A,1,12,'tube');
 prop.rail(L,30,30.06,43,30.06,0);prop.rail(L,46,30.06,56,30.06,0);prop.rail(L,30,32.94,40,32.94,0);prop.rail(L,43,32.94,56,32.94,0);
 // tall lit alcoves
 for(let x=33;x<57;x+=6){L.carve(x,10,x+3,12,s.pool,0,5);arch(L,'z',11,x,x+3,5,s.pool.w,M.tile);L.lights.push({x:x+1.5,z:10.6,col:B,I:.8,r:6});L.glow(x+1.5,3.4,10.4,[.3,.6,.7],2.4,-1)}
 // grand stair and upper gallery
 for(let k=0;k<8;k++)L.carve(60+k,27,61+k,33,s.warm,.4*(k+1),9);L.carve(68,16,79,46,s.warm,3.2,9);L.light(64,30,A,.9,9,'panel');L.light(73,22,A,.95,13,'panel');L.light(73,38,A,.85,13,'panel');
 prop.rail(L,68.1,16,68.1,27,3.2);prop.rail(L,68.1,33,68.1,46,3.2);for(const z of[20,38])prop.branch(L,71.5,z,3.2,6);
 L.sbox(77.6,3.2,30,1,.55,1.8,[.5,.42,.3],M.tile);prop.tv(L,77.6,3.75,30,3,1.3);
 // south tunnel and the deep room
 L.carve(43,44,47,53,s.pool,0,3.2);L.light(45,48,C,.55,7,'panel');L.carve(26,53,62,70,s.pool,0,8);
 for(let z=53;z<70;z++)for(let x=26;x<62;x++){const d=Math.hypot((x+.5-45)/14,(z+.5-62)/6.4);if(d<1)L.carve(x,z,x+1,z+1,s.wet,-3.6,8)}
 L.carve(43,60,47,64,s.pool,.1,8);prop.tree(L,45,62,.1,4.2,1);L.light(33,58,B,.9,13,'panel');L.light(57,66,B,.9,13,'panel');L.light(45,56,C,.75,11,'panel');L.lights.push({x:45,z:62,col:[.7,1,.6],I:.9,r:9});
 L.carve(11,46,14,57,s.pool,0,3.2);L.carve(14,54,26,57,s.pool,0,3.2);L.light(12.5,50,C,.5,7,'panel');L.light(20,55.5,C,.5,7,'panel');
 prop.string(L,26.1,7,53.1,61.9,7,53.1);prop.string(L,26.1,7.6,12.1,59.9,7.6,12.1,true);
 L.items.push({id:'lights4',x:34.5,y:0,z:10.8},{id:'lights5',x:77.5,y:3.2,z:44.8},{id:'candy4',x:46.4,y:.1,z:60.6},{id:'candy5',x:12.5,y:0,z:21.2});
 L.subject('columns',45,4,22,22);L.subject('island',45,2.2,62,20);L.subject('stairs',64,2.5,30,18);L.subject('tv2',77,4.4,30);
 wayPoolrooms(L);L.spot('spot4',58,14);L.spot('spot5',70,30);
 return L}
// ---------- Extra materials, props and the bigger maps ----------
Object.assign(M,{star:22,wave:23,sky:11,hotel:14,snow:15,floral:16,grass:17});
const sty=(w,wm,f,fm,c,cm,o)=>({w,wm,f,fm,c,cm,...o});
Object.assign(STY,{
 snow:sty([.1,.1,.14],M.siding,[.62,.67,.78],M.snow,[.01,.012,.022],M.plain),ice:sty([.1,.1,.14],M.siding,[.42,.6,.72],M.tile,[.01,.012,.022],M.plain),
 shop:sty([.5,.24,.18],M.siding,[.7,.74,.8],M.snow,[.01,.012,.022],M.plain,{opaque:1}),
 dim:sty([.62,.55,.27],M.plaster,[.36,.29,.17],M.carpet,[.42,.38,.24],M.ceil),
 shallow:sty([.42,.70,.60],M.tile,[.34,.66,.58],M.tile,[.3,.38,.33],M.concrete,{water:1}),
 home:sty([.74,.66,.5],M.floral,[.5,.42,.32],M.carpet,[.74,.71,.62],M.plain),homew:sty([.72,.66,.52],M.plaster,[.4,.24,.12],M.wood,[.74,.71,.62],M.plain),kit:sty([.7,.7,.56],M.plaster,[.66,.64,.55],M.tile,[.74,.71,.62],M.plain),bath:sty([.55,.68,.68],M.tile,[.6,.66,.66],M.tile,[.7,.7,.66],M.plain),
 lawn:sty([.05,.07,.12],M.sky,[.16,.27,.09],M.grass,[.01,.012,.03],M.plain),
 hot:sty([.62,.44,.24],M.floral,[.42,.05,.05],M.hotel,[.5,.4,.27],M.plain),hroom:sty([.6,.5,.34],M.plaster,[.34,.09,.08],M.carpet,[.55,.48,.36],M.plain),grand:sty([.58,.36,.2],M.wood,[.5,.42,.32],M.tile,[.4,.3,.2],M.plain),
 pipe:sty([.2,.19,.19],M.concrete,[.17,.16,.16],M.concrete,[.12,.11,.12],M.concrete),void:sty([.1,.1,.1],M.concrete,[.01,.01,.01],M.plain,[.1,.1,.1],M.concrete),
 mall:sty([.46,.36,.27],M.concrete,[.5,.43,.36],M.tile,[.16,.13,.11],M.concrete),store:sty([.6,.56,.5],M.plaster,[.38,.33,.3],M.carpet,[.5,.47,.42],M.ceil),arc:sty([.1,.07,.2],M.plain,[.12,.05,.2],M.hotel,[.03,.02,.06],M.plain),
 field:sty([.35,.62,1],M.sky,[.3,.62,.12],M.grass,[.3,.55,1],M.sky),path:sty([.35,.62,1],M.sky,[.85,.66,.36],M.concrete,[.3,.55,1],M.sky)});
for(const k of['field','path'])STY[k].bank={w:[.26,.5,.1],wm:M.grass};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
// Endless-looking halls: a wall grows from every lattice point but never reaches the next, so nothing is sealed off.
function halls(L,x0,z0,x1,z1,st,c,seed,o={}){const R=rng(seed),n=o.n||7;L.carve(x0,z0,x1,z1,st,0,c);
 for(let z=z0+n-2;z<z1-2;z+=n)for(let x=x0+n-2;x<x1-2;x+=n){const q=R(),len=2+(R()*(n-3)|0);if(q<.36)L.fill(x,z,Math.min(x1,x+len),z+1);else if(q<.72)L.fill(x,z,x+1,Math.min(z1,z+len));else if(q<.9)L.fill(x,z,x+2,z+2);else if(!o.flat)L.box(x+1,c/2,z+1,1.2,c*1.2,1.2,st.w,st.wm,R(),(R()-.5)*.35)}
 const col=o.col||[1,.9,.55];for(let z=z0+4;z<z1-1;z+=o.gap||9)for(let x=x0+4;x<x1-1;x+=o.gap||9){if(!L.open(x,z)||R()<(o.dark||.15))continue;L.light(x,z,col,o.I||.8,10,'panel')}}
Object.assign(prop,{
 // group facing d: 0 +z, 1 +x, 2 -z, 3 -x
 grp(L,x,y,z,d){const m=mul(T(x,y,z),RY(d*Math.PI/2));const b=(px,py,pz,w,h,t,c,mt,rz)=>L.add(G.box,mul(m,mul(mul(T(px,py+h/2,pz),RZ(rz||0)),S(w,h,t))),c,mt||0);b.s=(w,t,h,h0=0)=>{const a=d%2?t:w,e=d%2?w:t;L.solid(x-a/2,z-e/2,x+a/2,z+e/2,y+h0,y+h)};b.g=(g,px,py,pz,w,h,t,c,mt)=>L.add(G[g],mul(m,mul(T(px,py,pz),S(w,h,t))),c,mt||0);return b},
 sofa(L,x,y,z,d,c=[.34,.22,.16],w=2.1){const b=prop.grp(L,x,y,z,d);b(0,.08,0,w,.38,.9,c);b(0,.4,-.34,w,.55,.24,c);for(const q of[-1,1]){b(q*(w/2-.1),.1,0,.22,.56,.9,c.map(v=>v*.85));b(q*w*.21,.44,.06,w*.38,.13,.7,c.map(v=>v*1.2))}b.s(w,.9,.55)},
 bed(L,x,y,z,d,c=[.2,.3,.45]){const b=prop.grp(L,x,y,z,d);b(0,0,0,1.5,.3,2.1,[.3,.18,.1],M.wood);b(0,.3,0,1.44,.2,2,[.8,.78,.7]);b(0,.42,.3,1.5,.12,1.5,c);b(-.35,.5,-.75,.55,.14,.36,[.86,.84,.78]);b(.35,.5,-.75,.55,.14,.36,[.86,.84,.78]);b(0,0,-1.06,1.56,1.05,.08,[.28,.16,.09],M.wood);b.s(1.5,2.1,.55)},
 chair(L,x,y,z,d,c=[.3,.17,.08],solid=1){const b=prop.grp(L,x,y,z,d);b(0,.42,0,.44,.05,.44,c);for(const q of[-1,1])for(const e of[-1,1])b(q*.18,0,e*.18,.05,e<0?1:.42,.05,c);b(0,.72,-.18,.4,.24,.04,c);if(solid)b.s(.44,.44,.5)},
 table(L,x,y,z,w=1.6,t=1,c=[.32,.19,.09]){L.box(x,y+.74,z,w,.06,t,c,M.wood);for(const q of[-1,1])for(const e of[-1,1])L.box(x+q*(w/2-.08),y+.36,z+e*(t/2-.08),.07,.72,.07,c);L.solid(x-w/2,z-t/2,x+w/2,z+t/2,y,y+.78)},
 counter(L,x,y,z,d,w){const b=prop.grp(L,x,y,z,d);b(0,0,0,w,.88,.62,[.62,.58,.46]);b(0,.88,.02,w+.04,.06,.68,[.25,.22,.2]);for(let k=0;k<w/.6-.2;k++)b(-w/2+.3+k*.6,.14,.32,.52,.64,.03,[.7,.66,.54]);b(0,1.55,-.12,w,.7,.36,[.66,.62,.5]);for(let k=0;k<w/.6-.2;k++)b(-w/2+.3+k*.6,1.6,.07,.52,.6,.03,[.72,.68,.56]);b(-w*.2,.92,.05,.6,.03,.4,[.5,.5,.5],M.metal);b(-w*.2,.95,-.16,.04,.24,.04,[.6,.6,.6]);b.s(w,.62,1)},
 fridge(L,x,y,z,d){const b=prop.grp(L,x,y,z,d);b(0,0,0,.8,1.85,.7,[.75,.74,.68]);b(0,1.2,.36,.76,.02,.02,[.3,.3,.3]);b(-.3,.7,.38,.04,.4,.04,[.4,.4,.4]);b.s(.8,.7,1.9)},
 bath(L,x,y,z,d){const b=prop.grp(L,x,y,z,d),w=[.8,.8,.76];b(0,0,0,1.7,.16,.76,w);for(const q of[-1,1]){b(q*.8,.1,0,.1,.5,.76,w);b(0,.1,q*.34,1.7,.5,.08,w)}b(-.7,.6,0,.05,.3,.05,[.5,.5,.5]);b.s(1.7,.76,.6)},
 loo(L,x,y,z,d){const b=prop.grp(L,x,y,z,d),w=[.82,.82,.78];b.g('cyl',0,.2,.08,.34,.4,.46,w);b.g('cyl',0,.42,.1,.44,.05,.54,w);b(0,.4,-.24,.46,.42,.2,w);b.s(.46,.7,.8)},
 plant(L,x,y,z,h=1.3){L.add(G.cyl,mul(T(x,y+.2,z),S(.42,.4,.42)),[.35,.2,.13]);for(let k=0;k<12;k++)L.box(x+Math.cos(k*2.4)*.2,y+.4+h*(.3+.05*(k%4)),z+Math.sin(k*2.4)*.2,.09,h*.7,.03,[.08,.22+.03*(k%3),.08],0,-k*2.4,-.45);L.solid(x-.2,z-.2,x+.2,z+.2,y,y+h)},
 rug(L,x,y,z,w,t,c){L.box(x,y+.012,z,w,.02,t,c,M.carpet);L.box(x,y+.02,z,w*.8,.02,t*.74,c.map(v=>v*1.5),M.carpet)},
 pic(L,x,y,z,ax,c,w=.9,h=.7){const B=(a,b,t,q)=>ax==='x'?L.box(x,y,z,t,b,a,q):L.box(x,y,z,a,b,t,q);B(w,h,.05,[.3,.2,.1]);B(w-.12,h-.12,.07,c);B(w*.35,h*.3,.085,c.map(v=>Math.min(1,v*2+.1)))},
 door(L,x,y,z,ax,c=[.62,.58,.47],h=2.15){if(L.hotelDoors){const m=mul(T(x,y,z),ax==='x'?RY(1.5708):ID);hotelLeaf((a,b,d,w,t,e,q,mt)=>L.add(G.box,mul(m,mul(T(a,b,d),S(w,t,e))),q,mt),h);for(const s of[-1,1])L.add(G.box,mul(m,mul(T(s*.54,(h+.1)/2,0),S(.1,h+.1,.14))),HWOOD.map(v=>v*.8),M.wood);L.add(G.box,mul(m,mul(T(0,h+.05,0),S(1.18,.12,.15))),HWOOD.map(v=>v*.8),M.wood);return}const B=(a,yy,b,t,q,m)=>ax==='x'?L.box(x,y+yy,z+a,t,b,m,q):L.box(x+a,y+yy,z,m,b,t,q);B(0,h/2,h,.08,c,.96);for(const q of[.3,.72])for(const s of[-1,1])B(s*.22,h*q,h*.32,.11,c.map(v=>v*.86),.32);for(const s of[-1,1])B(s*.53,h/2,h+.1,.14,[.7,.66,.54],.1);B(0,h+.05,.1,.14,[.7,.66,.54],1.16);B(.36,1,.07,.2,[.7,.55,.2],.07)},
 pipe(L,x0,y0,z0,x1,y1,z1,r,c=[.3,.2,.15]){const dx=x1-x0,dy=y1-y0,dz=z1-z0,l=Math.hypot(dx,dy,dz),m=mul(T((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),Math.abs(dy)>.01?ID3:Math.abs(dx)>Math.abs(dz)?RZ(1.5708):RX(1.5708));L.add(G.cyl,mul(m,S(r*2,l,r*2)),c,M.metal);for(let k=0;k<=l;k+=3.2){const t=k/l;L.add(G.cyl,mul(mul(T(x0+dx*t,y0+dy*t,z0+dz*t),Math.abs(dy)>.01?ID3:Math.abs(dx)>Math.abs(dz)?RZ(1.5708):RX(1.5708)),S(r*2.5,.16,r*2.5)),c.map(v=>v*.7),M.metal)}},
 snowman(L,x,z,y,s=1){const w=[.8,.84,.9];[[.42,.95],[1.05,.7],[1.52,.46]].forEach(([h,d])=>L.add(G.sphere,mul(T(x,y+h*s,z),S(d*s,d*s,d*s)),w));L.add(G.cone,mul(mul(T(x,y+1.52*s,z+.3*s),RX(1.57)),S(.09*s,.3*s,.09*s)),[.9,.35,.05]);L.add(G.cyl,mul(T(x,y+1.8*s,z),S(.4*s,.3*s,.4*s)),[.05,.05,.05]);L.solid(x-.4*s,z-.4*s,x+.4*s,z+.4*s,y,y+1.8*s)},
 stall(L,x,y,z,d,c){const b=prop.grp(L,x,y,z,d);b(0,0,.7,3,.95,.5,[.36,.2,.1],M.wood);b(0,0,-1,3,2.6,.1,[.3,.17,.09],M.wood);for(const q of[-1.45,1.45])b(q,0,.7,.12,2.6,.12,[.3,.17,.09]);for(let k=0;k<6;k++)b(-1.35+k*.54,2.55+(k%2)*.01,-.05,.54,.1,2.4,k%2?c:[.8,.78,.72]);for(let k=0;k<7;k++){const q=[[.7,.1,.08],[.1,.4,.16],[.75,.55,.15],[.2,.3,.6]][k%4];b.g(k%2?'sphere':'box',-1.2+k*.4,1.08,.7,.24,.26,.24,q)}b.s(3,2.4,2.4);const f=[[0,1],[1,0],[0,-1],[-1,0]][d];L.light(x+f[0]*1.6,z+f[1]*1.6,[1,.66,.32],.9,8,'bulb',2.4)},
 arcade(L,x,y,z,d,c){const b=prop.grp(L,x,y,z,d);b(0,0,-.1,.75,1.8,.7,[.05,.04,.08]);b(0,.85,.32,.75,.1,.35,c);b(0,1.12,.27,.6,.46,.03,c.map(v=>v*.8+.15),M.glow);b(0,1.66,.28,.72,.18,.05,c,M.glow);b.g('sphere',-.15,1,.35,.06,.06,.06,[1,.1,.1],M.glow);b.s(.75,.9,1.8)}
});
const ID3=T(0,0,0);
// The hotel's door, from the recording: warm wood, two raised panels and a silver lever handle. b(x,y,z,w,h,depth,colour,material), x from the middle
const HWOOD=[.46,.25,.095],STEEL=[.74,.74,.72];
function hotelLeaf(b,h=2.2){b(0,h/2,0,.97,h,.07,HWOOD,M.wood);for(const[y0,y1]of[[.2,.8],[.98,h-.18]]){const y=(y0+y1)/2,l=y1-y0;b(0,y,0,.68,l,.082,HWOOD.map(v=>v*.66),M.wood);b(0,y,0,.6,l-.08,.096,HWOOD.map(v=>v*1.16),M.wood);b(0,y,0,.48,l-.2,.106,HWOOD,M.wood)}
 b(.37,1.03,0,.055,.27,.11,STEEL,M.metal);b(.37,1.09,0,.035,.035,.2,STEEL,M.metal);for(const s of[-1,1])b(.29,1.09,s*.1,.19,.035,.028,STEEL,M.metal)}
const openDoor=(L,x,z,ax,c,y)=>L.doors.push({x,z,ax,c:c||[.62,.58,.47],y:y||0,o:0,want:0});
const lift=(L,x,z,face)=>{ // 5 wide cab with a 1 m door cell on its +x (face 1) or -x side
 const a=face>0?x:x+1;L.carve(a,z,a+5,z+7,STY.lift,0,3.2);const dx=face>0?x+5:x;L.carve(dx,z+2,dx+1,z+5,STY.lift,0,2.7);L.light(a+2.5,z+3.5,[1,.98,.9],1.25,8,'panel');for(const q of[z+.12,z+6.88])L.box(a+2.5,1,q,4.6,.12,.12,[.8,.8,.74]);L.lift={x:dx+.5,z0:z+2,z1:z+5,cx:a+2.5,cz:z+3.5,face,h:2.7};L.start=[a+2.5,z+3.5,face>0?-1.57:1.57]};

// A striped tube along a path drawn in a vertical plane: candy canes and the big striped arches.
function tube(L,x,y,z,ry,path,r,cols,turns){const n=cols.length,c=Math.cos(ry),s=Math.sin(ry),P=[],at=(i,k)=>{const q=P[i],a=(k/n+i*turns)*6.2832,A=Math.cos(a)*r,B=Math.sin(a)*r,u=q[0]-q[3]*A,h=q[1]+q[2]*A,nx=-q[3]*Math.cos(a),ny=q[2]*Math.cos(a),nz=Math.sin(a);return[x+u*c+B*s,y+h,z-u*s+B*c,nx*c+nz*s,ny,-nx*s+nz*c]};
 path.forEach((p,i)=>{const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;P.push([p[0],p[1],(b[0]-a[0])/l,(b[1]-a[1])/l])});
 for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++){const a=at(i,k),b=at(i,k+1),d=at(i+1,k+1),e=at(i+1,k);for(const q of[a,b,d,a,d,e])L.v.push(...q,...cols[k],0,0,0)}}
const caneP=(h,r)=>{const o=[];for(let k=0;k<=12;k++)o.push([0,h*k/12]);for(let k=1;k<=10;k++){const a=k/10*3.3;o.push([r-Math.cos(a)*r,h+Math.sin(a)*r])}return o},archP=(w,h)=>{const o=[];for(let k=0;k<=9;k++)o.push([-w,h*k/9]);for(let k=1;k<16;k++){const a=k/16*3.1416;o.push([-Math.cos(a)*w,h+Math.sin(a)*w])}for(let k=9;k>=0;k--)o.push([w,h*k/9]);return o};
// The Caroler's rooms, from the recording: a dark room with one lit tree, and through the arch a red hall of candy canes.
const redZone=(x,z)=>z>132.9&&x>62&&x<104;
// ---------- The way down: Backrooms, Poolrooms, Pipedreams, Liminal Hotel ----------
// A doorway you walk up to. Each one is dressed like the place on the other side, and there is one leading back.
const way=(L,x,z,to,name,at)=>(L.portals=L.portals||[]).push({x,z,t:name,to,at});
function wayPools(L){const s=STY,C=[.45,.95,1],X=48;let z=42;while(L.s[L.i(45,z-1)])z--;L.carve(44,z-1,47,z,s.pool,0,3);arch(L,'z',z-.5,44,47,3,s.pool.w,M.tile);L.carve(44,z-10,52,z-1,s.pool,0,4.2);L.carve(46,z-8,50,z-3,s.wet,-.4,4.2);L.carve(46,z-12,50,z-10,s.pool,0,2.8);arch(L,'z',z-10.5,46,50,2.8,s.pool.w,M.tile);
 L.box(X,1.35,z-11.94,3.4,2.7,.08,[.35,.85,.95],M.glow);for(let k=0;k<5;k++)L.box(X-1.4+k*.7,1.35,z-11.88,.05,2.7,.05,s.pool.w,M.tile);L.lights.push({x:X,z:z-10.8,col:C,I:1.3,r:11},{x:X,z:z-4,col:C,I:.8,r:9},{x:45,z:z+1.4,col:C,I:.9,r:8});L.glow(X,1.5,z-11.4,[.2,.6,.7],4,-1);
 for(const[a,b]of[[42,.3],[43.6,1.1],[45.2,.5],[46.4,1.8],[44.6,2.4],[47.6,.6]])L.box(a,.012,z+b,.9,.02,.8,s.pool.f||[.6,.75,.72],M.tile);
 way(L,X,z-11,'pools','Go down to the Poolrooms',[12.5,19.4,Math.PI])}
// inside the Poolrooms: a yellow doorway back up, and a rusty tunnel further on
function wayPoolrooms(L){const s=STY,Y=[1,.88,.5],A=[1,.45,.15];L.carve(11,16,14,20,s.hall,0,2.8);L.box(12.5,1.3,16.06,2.4,2.5,.06,[1,.86,.45],M.glow);L.box(12.5,1.3,16.1,.1,2.5,.06,[.5,.42,.2]);L.lights.push({x:12.5,z:17.6,col:Y,I:1,r:7});way(L,12.5,17,'lobby','Go up to the Backrooms',[45.5,36.6,Math.PI]);
 const P=[[.42,.24,.13],[.3,.14,.08],[.24,.25,.24]];L.carve(25,93,26,96,s.pipe,0,2.7);L.carve(18,92,25,97,s.pipe,0,3);L.box(18.06,1.25,94.5,.08,2.5,2.2,[.9,.3,.07],M.glow);for(const q of[-1,0,1])L.box(18.12,1.25,94.5+q*.7,.08,2.5,.08,[.06,.05,.05]);L.lights.push({x:19.4,z:94.5,col:A,I:1.2,r:9},{x:27.4,z:94.5,col:A,I:1.1,r:11});L.glow(18.7,1.4,94.5,A,3,-1);
 for(let k=0;k<3;k++){const y=2.75-k*.05,z=[92.4,92.8,96.6][k];prop.pipe(L,18,y,z,25,y,z,.2,P[k])}
 // rusty pipes run along the wall from the tunnel towards the light
 for(let k=0;k<3;k++){const y=2.95+k*.34;prop.pipe(L,26.2+k*.02,y,77,26.2+k*.02,y,112,.24,P[k]);for(let z=80;z<112;z+=8)L.box(26.12,y,z,.26,.32,.16,[.1,.09,.08],M.metal)}
 way(L,19.3,94.5,'pipes','Crawl into Pipedreams',[9,63.5,-Math.PI/2])}
function letters(L,x,y,z,w,h,c){const g=.16*w,H={H:[[-.5,0,g,h],[.5,0,g,h],[0,0,w,g]],O:[[-.5,0,g,h],[.5,0,g,h],[0,.5,w,g],[0,-.5,w,g]],T:[[0,0,g,h],[0,.5,w,g]],E:[[-.5,0,g,h],[0,.5,w,g],[0,0,w,g],[0,-.5,w,g]],L:[[-.5,0,g,h],[0,-.5,w,g]]};
 // read from the west side: left to right is north to south
 [...'HOTEL'].forEach((k,i)=>{for(const[a,b,p,q]of H[k])L.box(x,y+b*(h-g),z+(i-2)*w*1.5+a*(w-g),.06,q,p,c,M.glow)})}
function wayPipes(L){const s=STY,W=[1,.8,.52];L.carve(4,62,8,65,s.pool,0,2.7);L.box(4.06,1.3,63.5,.08,2.5,2.4,[.35,.85,.95],M.glow);L.lights.push({x:5.4,z:63.5,col:[.45,.95,1],I:1,r:7});way(L,5.3,63.5,'pools','Go back to the Poolrooms',[20.8,94.5,-Math.PI/2]);
 // the hotel entrance, straight down the main tunnel from the elevator
 const cr=[.66,.57,.43],wood=[.24,.1,.05],hs=sty(cr,M.plaster,[.3,.055,.055],M.star,[.52,.47,.39],M.plain);L.carve(106,41,107,44,hs,0,2.15);L.carve(107,40,111,45,hs,0,3);
 for(const q of[-1,1]){L.box(105.94,1.08,42.5+q*1.6,.2,2.16,.24,wood,M.wood);prop.plant(L,107.6,0,42.5+q*2,1.5);L.box(110.9,1.9,42.5+q*1.7,.12,.3,.14,[.62,.58,.5]);L.add(G.sphere,mul(T(110.88,2.1,42.5+q*1.7),S(.12,.08,.12)),[1,.8,.5],M.glow);L.glow(110.8,2.3,42.5+q*1.7,W,1.5,-1);prop.door(L,110.93,0,42.5+q*.5,'x',[.2,.08,.04],2.2);L.box(110.82,1.05,42.5+q*.12,.06,.4,.05,[.7,.55,.2],M.metal)}
 L.box(105.9,2.2,42.5,.24,.12,3.6,wood,M.wood);L.box(105.93,2.53,42.5,.08,.54,3.2,[.05,.02,.02]);letters(L,105.86,2.53,42.5,.36,.4,[1,.3,.16]);L.glow(105.6,2.5,42.5,[1,.2,.1],3.4,-1);L.box(103.6,.014,42.5,4.6,.02,1.7,[.34,.03,.04],M.carpet);
 L.lights.push({x:109,z:42.5,col:W,I:1.2,r:9},{x:104.4,z:42.5,col:[1,.4,.22],I:1,r:9});way(L,110,42.5,'hotel','Enter Liminal Hotel',[7,52.5,-Math.PI/2])}
// the hotel's own front door, back out to the pipes
function wayHotel(L,st){const wood=[.24,.1,.05];L.carve(4,51,8,54,st,0,2.8);for(const q of[-1,1])prop.door(L,4.07,0,52.5+q*.5,'x',[.2,.08,.04],2.2);L.box(5.6,.014,52.5,2.6,.02,1.8,[.16,.12,.1],M.carpet);L.box(4.1,2.45,52.5,.1,.28,.7,[1,.05,.03],M.glow);L.lights.push({x:6,z:52.5,col:[1,.82,.58],I:.9,r:7});way(L,5,52.5,'pipes','Leave to Pipedreams',[108.4,42.5,Math.PI/2])}

function redRooms(L){const n0=L.lights.length;const R=[1,.1,.07],s=STY,rd=[.85,.03,.04],wh=[.92,.88,.84],gn=[.03,.05,.03],yl=[.9,.62,.1],sp=[1,.5,.16],
  bigCane=(x,z,h,ry,r=.17)=>{tube(L,x,0,z,ry,caneP(h,r*2.7),r,[rd,rd,rd,wh,rd,wh,wh,rd,wh,wh],.045);L.solid(x-r,z-r,x+r,z+r,0,h);L.lights.push({x,z,col:[1,.3,.25],I:.28,r:4})},
  stripes=(x,z,w,h,ry)=>{tube(L,x,0,z,ry,archP(w,h),.13,[rd,rd,rd,yl,gn,gn,gn,yl],.05);for(const q of[-w,w]){const a=x+Math.cos(ry)*q,b=z-Math.sin(ry)*q;L.solid(a-.13,b-.13,a+.13,b+.13,0,2)}},
  dash=(x0,z0,x1,z1,y,col,gap=.62,t=.05)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.floor(l/gap),ax=Math.abs(x1-x0)>.01;for(let k=0;k<n;k++){const q=(k+.5)/n;L.box(x0+(x1-x0)*q,y,z0+(z1-z0)*q,ax?gap*.6:t,.035,ax?t:gap*.6,col,M.glow)}},
  frame=(x,z,ax,c)=>{for(const q of[-.58,.58])ax==='z'?L.box(x+q,1.15,z,.16,2.3,1.16,c,M.wood):L.box(x,1.15,z+q,1.16,2.3,.16,c,M.wood);ax==='z'?L.box(x,2.32,z,1.32,.16,1.16,c,M.wood):L.box(x,2.32,z,1.16,.16,1.32,c,M.wood)},
  gaps=(x0,z0,x1,z1,c,seed)=>{const Q=rng(seed);for(let z=z0+2;z<z1-1;z+=2.6)for(let x=x0+2;x<x1-1;x+=3.1)if(Q()<.55)L.box(x+Q(),c-.012,z,1.5,.03,.75,[.012,.008,.008])};
 s.red=sty([.5,.42,.27],M.plaster,[.17,.12,.13],M.carpet,[.6,.52,.4],M.ceil);s.redh=sty([.6,.36,.28],M.plaster,[.15,.09,.1],M.carpet,[.62,.42,.36],M.plaster);
 // way in: the dim wing's south wall, a gold door with three knobs, a wreath and a green chair
 L.carve(81,132,82,133,s.dim,0,2.3);openDoor(L,81.5,132.5,'z',[.5,.31,.09]);L.doors[L.doors.length-1].k=3;frame(81.5,132.5,'z',[.24,.14,.06]);L.light(81.5,129,[1,.86,.5],.95,9,'panel');
 for(const[a,b]of[[70,80.6],[82.4,94]])L.box((a+b)/2,1,131.96,b-a,.14,.05,[.3,.19,.08],M.wood);prop.wreath(L,79,1.9,131.9,'z');prop.sofa(L,86,0,130.9,2,[.05,.2,.12],1.1);prop.gift(L,87.4,0,130.9,.4,[.4,.07,.05],[.5,.1,.07]);
 // the tree room
 L.carve(68,133,96,158,s.red,0,3.7);gaps(68,133,96,158,3.7,31);const tx=76,tz=149;prop.tree(L,tx,tz,0,3.2,1);for(let k=0;k<90;k++){const t=k/90,a=k*2.4,r=(1-t)*1.05+.06,c=BULB[k%4];L.glow(tx+Math.cos(a)*r,.45+t*2.6,tz+Math.sin(a)*r,c,.16)}
 L.lights.push({x:tx+.8,z:tz-1.6,col:R,I:1.5,r:10},{x:tx,z:tz+2,col:R,I:1,r:10},{x:82,z:142,col:[1,.3,.2],I:.42,r:16},{x:90,z:150,col:[1,.4,.25],I:.22,r:13});
 // something in a red coat, asleep under the tree
 const lie=(x,y,z,a,b,c,col,ry)=>L.add(G.sphere,mul(mul(T(x,y,z),RY(ry)),S(a,b,c)),col);lie(tx+1,.16,tz-1.7,1.5,.34,.6,[.5,.04,.04],.2);lie(tx+.1,.13,tz-1.5,.7,.24,.3,[.05,.16,.07],.3);lie(tx-.35,.12,tz-1.8,.6,.2,.24,[.05,.16,.07],-.5);lie(tx+1.85,.15,tz-1.9,.36,.32,.34,[.3,.2,.13],0);lie(tx+2.1,.2,tz-1.95,.5,.22,.26,[.5,.04,.04],-.3);
 prop.gift(L,tx-1.5,0,tz+.4,.55,[.4,.05,.05],[.6,.5,.2]);prop.gift(L,tx+1.5,0,tz+.5,.4,[.05,.2,.09],[.6,.1,.08]);prop.sentry(L,69,146,0,1.57);prop.sentry(L,69,154,0,1.57);
 // lit arch and the short passage behind it
 L.carve(80,158,85,164,s.redh,0,3.3);arch(L,'z',158,80,85,3.3,s.red.w,M.plaster);L.lights.push({x:82.5,z:161,col:[1,.16,.09],I:1.7,r:8});
 for(const[w,h,z]of[[2.35,1.25,157.8],[1.75,1.1,160.6]])archP(w,h).concat().forEach((p,i,A)=>{const q=A[Math.min(A.length-1,i+1)];for(let t=0;t<1;t+=.34){const c=[[1,.12,.07],[1,.55,.1],[.2,.75,.15]][(i*3+Math.round(t*3))%3],x=82.5+lerp(p[0],q[0],t),y=.05+lerp(p[1],q[1],t);L.add(G.sphere,mul(T(x,y,z),S(.09,.09,.09)),c,M.glow);if(i%2)L.glow(x,y,z,c,.3)}});
 bigCane(84.2,159.6,1.9,2.6,.1);for(const x of[80.3,84.7])prop.gift(L,x,0,162.8,.4,[.45,.05,.05],[.7,.6,.4]);
 // the candy cane hall
 L.carve(62,164,104,188,s.redh,0,4.3);gaps(62,164,104,188,4.3,57);const px=[70,78,86,94],pz=[170,180];
 for(const x of px)for(const z of pz){L.fill(x,z,x+1,z+1);for(const[y,c]of[[3.3,[.25,.8,.2]],[3.38,[1,.6,.12]]]){dash(x-.04,z-.04,x+1.04,z-.04,y,c,.13);dash(x-.04,z+1.04,x+1.04,z+1.04,y,c,.13);dash(x-.04,z-.04,x-.04,z+1.04,y,c,.13);dash(x+1.04,z-.04,x+1.04,z+1.04,y,c,.13)}}
 for(const z of[170.5,180.5]){dash(63,z-1.4,103,z-1.4,.02,sp);for(const x of[70.5,86.5])dash(x-1.4,z-1.4,x-1.4,z+(z<175?8.6:6),.02,sp)}
 for(const[x,z]of[[66,167],[74.5,175.5],[82.5,175.5],[90.5,175.5],[98.5,175.5],[66,184],[98.5,185],[82.5,185],[100,167.5]])L.lights.push({x,z,col:R,I:1.15,r:9});for(const x of[66,74.5,90.5,98.5])L.lights.push({x,z:169,col:[1,.4,.14],I:.35,r:6});
 for(const[a,b,c,d]of[[62.08,164,62.08,188],[62,187.92,104,187.92],[62,164.08,80,164.08],[85,164.08,104,164.08],[103.92,164,103.92,188]]){dash(a,b,c,d,.05,[1,.06,.03],.4);dash(a,b,c,d,4.22,[.12,.7,.12],.4)}
 for(const[x,z,h,a]of[[73.4,167.5,2.5,.3],[90,168,2.7,2.7],[66,173,2.3,.9],[82,173.4,2.6,1.9],[98,172.5,2.8,-.5],[74.6,183,2.6,2.2],[90.6,184,2.4,.2],[100.5,179,2.7,1.2],[65.4,181,2.5,-.8]])bigCane(x,z,h,a);
 for(const[x,z,a]of[[74.5,170.5,0],[90.5,170.5,0],[82.5,180.5,0],[98.5,180.5,0],[70.5,175.5,1.571],[86.5,175.5,1.571]])stripes(x,z,1.7,1.9,a);
 prop.tree(L,82.5,178,0,3.4,1);prop.tree(L,64.5,186,0,3.2,1);prop.tree(L,101.5,166,0,3,1);prop.gift(L,81.4,0,176.8,.5,[.4,.05,.05],[.7,.6,.4]);prop.gift(L,83.8,0,177,.4,[.05,.2,.09],[.6,.1,.08]);
 for(const[x,z]of[[78.5,167],[94.5,176]]){const w=[.5,.34,.16];for(const q of[-1,1]){L.box(x,.5,z+q*.22,.62,1.1,.05,w,M.wood,0,0,-q*.36)}L.solid(x-.3,z-.35,x+.3,z+.35,0,1)}
 for(const x of[67,76,95])prop.door(L,x,0,187.93,'z',[.36,.17,.12]);prop.sentry(L,79.4,186.9,0,3.14);prop.sentry(L,87,186.9,0,3.14);
 // back to the yellow halls: a black door and a window onto the canes
 L.carve(105,132,109,188,s.hall,0,3.3);for(const z of[137,147,157,167,180])L.light(107,z,[1,.9,.55],z===167?.45:.75,9,'panel');L.carve(104,168,105,174,s.hall,1.15,2.45);for(const z of[168.05,170,172,173.95])L.box(104.5,1.8,z,.3,1.3,.09,[.42,.36,.2],M.wood);
 L.carve(104,182,105,183,s.hall,0,2.3);openDoor(L,104.5,182.5,'x',[.07,.05,.045]);frame(104.5,182.5,'x',[.12,.08,.05]);for(const[a,b]of[[144,158],[161,187.5]])L.box(108.96,1,(a+b)/2,.05,.14,b-a,[.3,.19,.08],M.wood);
 // much darker than the rest of the Lobby: only the bulbs and a little red get through
 for(const l of L.lights.slice(n0))if(redZone(l.x,l.z))l.I*=l.r>12?.12:l.z>164?.27:.4;
 // the blue house built into the end wall. Its front door is the way to Liminal Home
 L.fill(62,170,63,182);const bl=[.13,.27,.5],tr=[.75,.74,.68];L.box(63.06,2.15,176,.12,4.3,12,bl,M.siding);for(const z of[170.1,181.9])L.box(63.14,2.15,z,.16,4.3,.22,tr);L.box(63.55,3.25,176,1.3,.12,12.4,[.09,.09,.12],M.siding,0,-.42);
 prop.door(L,63.16,0,176,'x',[.42,.06,.05]);prop.wreath(L,63.3,1.62,176,'x');for(const z of[172.6,179.4]){prop.win(L,63.15,1.6,z,'x',1.9,1.3);L.box(63.2,.85,z,.2,.1,2.1,tr)}L.box(63.9,.05,176,1.5,.1,2.4,[.3,.29,.28],M.concrete);
 prop.string(L,63.9,2.9,170.3,63.9,2.9,181.7);L.add(G.sphere,mul(T(63.3,2.45,176),S(.16,.2,.16)),[1,.7,.35],M.glow);L.glow(63.4,2.45,176,[1,.6,.25],1);L.lights.push({x:64.6,z:176,col:[1,.62,.3],I:.42,r:5});
 (L.portals=L.portals||[]).push({x:64.2,z:176,t:'Enter Liminal Home',to:'home',at:[31.5,32.6,0]});
 L.subject('redroom',tx,1.7,tz,16);L.subject('canes',82,2,173.4,16);L.spot('spot19',86.5,186)}

// A blue house standing in a dark painted room, with somebody's clothes all over the floor. You can walk in: it is a real home.
function blueHouse(L){const s=STY,bl=[.2,.32,.38],wh=[.72,.76,.7],W=[1,.8,.5],y=.3,top=3.3,R=rng(63);
 s.night=sty([.03,.075,.08],M.sky,[.5,.5,.41],M.concrete,[.012,.022,.026],M.plain);s.bluew=sty(bl,M.siding,bl,M.plain,[.012,.022,.026],M.plain,{opaque:1,roofed:1});s.night.bank={w:[.2,.19,.16],wm:M.wood};s.deck=sty([.03,.075,.08],M.sky,[.2,.19,.17],M.wood,[.012,.022,.026],M.plain);
 const I=(w,wm,f,fm)=>sty(w,wm,f,fm,[.62,.6,.52],M.plain,{own:1,roofed:1});s.hlive=I([.56,.5,.38],M.floral,[.3,.19,.1],M.wood);s.hkit=I([.6,.6,.44],M.plaster,[.5,.5,.42],M.tile);s.hbed=I([.36,.42,.5],M.plaster,[.36,.33,.3],M.carpet);s.hbath=I([.5,.6,.58],M.tile,[.55,.58,.55],M.tile);s.hhall=I([.56,.5,.38],M.plaster,[.3,.19,.1],M.wood);
 const C=(a,b,c,d,st)=>L.carve(a,b,c,d,st,y,3);
 L.carve(109,158,112,161,s.hall,0,2.6);L.carve(112,139,155,181,s.night,0,10);
 // easy way in: from the halls next to the Caroler's gold door, then straight ahead
 L.carve(97,126,101,130,s.dim,0,2.8);L.carve(105,133,112,144,s.hall,0,3.3);L.carve(112,139,113,144,s.night,0,3.3);L.lights.push({x:111,z:141.5,col:[.5,.95,1],I:1,r:9});
 const sign=(x,z,ax,d)=>{const B=(u,y,w,h,c,m,rz)=>ax==='z'?L.box(x+u,y,z,w,h,.07,c,m,0,rz):L.box(x,y,z+u,.07,h,w,c,m,0,0,rz?-rz:0);B(0,1.75,2.1,.95,[.05,.04,.035]);const g=[.2,.75,1],w2=[1,.85,.5];const o=ax==='z'?(x2,y,w,h,c,rz)=>L.box(x+x2,y,z-.06,w,h,.05,c,M.glow,0,rz):(x2,y,w,h,c,rz)=>L.box(x+(d>0?.06:-.06),y,z+x2,.05,h,w,c,M.glow,0,0,rz?-rz:0);o(-.55,1.64,.5,.4,g);for(const q of[-1,1])o(-.55+q*.17,1.93,.46,.08,g,-q*.6);o(-.55,1.56,.13,.24,w2);o(.45,1.74,.7,.09,g);for(const q of[-1,1])o(.45+(ax==='z'?1:d)*.24,1.74+q*.12,.36,.09,g,-q*(ax==='z'?1:d)*.75);L.lights.push({x:x+(ax==='x'?d:0),z:z-(ax==='z'?1:0),col:[.4,.85,1],I:.7,r:6})};
 L.lights.push({x:95,z:129,col:[1,.85,.5],I:.55,r:8}); sign(85.5,131.9,'z',1);sign(98.5,131.9,'z',1);for(const[x,z]of[[84.4,129.6],[89,128.4],[93.6,129.2],[98,127.6],[102.6,128.6],[106.6,131],[107.4,135.4],[109.4,140.2]])for(let k=0;k<3;k++)L.add(G.sphere,mul(mul(T(x+(R()-.5)*.6,.04,z+(R()-.5)*.6),RY(R()*6)),S(.5,.1,.3)),[[.12,.2,.35],[.5,.1,.08],[.55,.52,.45]][k]);
 L.carve(130,153,150,167,s.bluew,top,10);L.carve(128,154,130,166,s.deck,y,10);L.carve(127,159,128,162,s.deck,.15,10);
 C(131,154,139,166,s.hlive);C(140,154,149,158,s.hkit);C(140,159,149,161,s.hhall);C(139,159,140,161,s.hhall);C(140,162,144,166,s.hbed);C(145,162,149,166,s.hbath);C(139,155,140,157,s.hkit);
 for(const[x,z,st]of[[142,158,s.hkit],[142,161,s.hbed],[146,161,s.hbath]]){L.carve(x,z,x+1,z+1,st,y,2.45);if(z===161)openDoor(L,x+.5,z+.5,'z',[.66,.62,.5],y)}
 L.carve(130,160,131,161,s.hlive,y,2.45);openDoor(L,130.5,160.5,'x',[.74,.78,.74],y);
 // outside: gable, roof, door frame, windows
 const pk=7.05;for(const x of[129.99,150.01]){const a=[x,top,153],b=[x,top,167],c=[x,pk,160];quad(L.v,a,b,c,c,[x<140?-1:1,0,0],bl,M.siding)}const an=Math.atan2(pk-top,7),len=Math.hypot(pk-top,7)+1.1;
 for(const q of[-1,1])L.box(140,(top+pk)/2-.16,160+q*3.85,22,.16,len,[.035,.045,.05],M.siding,0,0,q*an);for(const q of[-1,1])L.box(129,(top+pk)/2-.18,160+q*3.85,.1,.26,len,[.09,.12,.13],0,0,0,q*an);
 L.box(130.48,2.88,160.5,.98,.86,1,bl,M.siding);for(const q of[-.56,.56])L.box(129.95,1.4,160.5+q,.14,2.2,.12,wh);L.box(129.95,2.52,160.5,.14,.14,1.24,wh);
 for(const[z,lit]of[[156.4,0],[164.2,1]]){prop.win(L,129.95,1.95,z,'x',1.05,1.7);if(lit)L.box(129.93,1.95,z,.06,1.6,.98,[.75,.55,.2],M.glow)}for(const z of[156.4,164.2])prop.win(L,131.06,1.95,z,'x',1.05,1.5);
 L.box(140,9.99,160,22,.03,16,[.004,.007,.008]);L.box(140,3.36,160,20,.03,14,[.01,.01,.01]);
 // porch: stone boxes full of weeds, white rails on top, steps in the middle
 for(const[a,b]of[[153.6,158.8],[162.2,166.4]]){const m=(a+b)/2,l=b-a;L.sbox(127.5,0,m,1,.95,l,[.24,.25,.17],M.concrete);for(let k=0;k<l*9;k++)L.add(G.sphere,mul(T(127+R()*.95,.25+R()*.7,a+R()*l),S(.3,.24,.3)),[.1+R()*.08,.16+R()*.09,.06]);prop.fence(L,127.5,a+.1,127.5,b-.1,wh,.95,.75)}
 // the room around it
 L.lights.push({x:119,z:160,col:[.95,1,.82],I:1.7,r:15},{x:126.5,z:160.5,col:[.95,1,.85],I:.8,r:9},{x:126,z:155,col:[.9,1,.88],I:.55,r:8},{x:126,z:165.5,col:[.9,1,.88],I:.55,r:8},{x:123,z:151,col:[.8,1,.85],I:.6,r:12},{x:123,z:170,col:[.8,1,.85],I:.6,r:12},{x:146,z:173,col:[.35,.6,.6],I:.4,r:12},{x:146,z:146,col:[.35,.6,.6],I:.35,r:12});
 for(let k=0;k<7;k++)L.box(133,1,168.2+k*1.8,.12,2,1.7,[.22,.13,.05],M.wood);L.solid(132.9,167.2,133.1,181,0,2);prop.string(L,132.8,2.2,167.4,132.8,2.2,180.6,true);for(const z of[141.5,145,148.5])L.sbox(133,0,z,1.2,1.7,2.6,[.02,.03,.03]);L.solid(132.5,139,133.5,153,0,1.7);
 const cl=[[.6,.6,.56],[.12,.2,.3],[.5,.1,.08],[.35,.3,.24],[.08,.1,.1],[.55,.45,.2]],pile=(x,z,n,c,r)=>{for(let k=0;k<n;k++)L.add(G.sphere,mul(mul(T(x+(R()-.5)*r,.05+R()*.08,z+(R()-.5)*r),RY(R()*6)),S(.5+R()*.4,.1+R()*.12,.28+R()*.25)),k%3?c:cl[R()*6|0])};
 pile(116,153.4,9,cl[0],1.1);pile(119.6,157,8,cl[1],1);pile(121.5,166,7,cl[2],.8);pile(118.5,167.5,2,cl[2],.5);pile(117.2,168.8,2,cl[2],.5);pile(116,163.5,2,cl[4],.4);pile(114.5,167,2,cl[3],.4);pile(122,161.4,1,cl[4],.2);pile(121.8,154.5,1,cl[0],.2);pile(124,158.7,1,cl[5],.2);pile(115,148,5,cl[3],1);pile(120,174,5,cl[1],1);
 // inside: living room
 prop.rug(L,134.6,y,158,4,3,[.2,.07,.05]);prop.sofa(L,134.6,y,155,0,[.2,.26,.2],2.4);prop.table(L,134.6,y,157.6,1.4,.7);L.sbox(134.6,y,160.6,1.7,.5,.5,[.3,.17,.08],M.wood);prop.tv(L,134.6,y+.5,160.6,2,1);prop.lamp(L,131.8,155,y);prop.plant(L,138.3,y,154.8,1.3);prop.pic(L,134.6,2,154.06,'z',[.2,.3,.4],1.2,.8);prop.pic(L,137.4,2,154.06,'z',[.4,.2,.15],.6,.7);
 // dining corner
 prop.table(L,135,y,164,2,1.1);for(const x of[134.4,135.6]){prop.chair(L,x,y,163.1,0);prop.chair(L,x,y,164.9,2)}for(const x of[134.5,135.5])L.add(G.cyl,mul(T(x,y+.79,164),S(.32,.02,.32)),[.75,.74,.68]);L.sbox(138.4,y,164.4,.7,1.9,2,[.28,.16,.08],M.wood);prop.pic(L,133.5,2,165.94,'z',[.45,.38,.2],1,.7);L.light(135,164,W,.9,8,'bulb',2.75);L.light(135,157.5,W,.95,9,'bulb',2.95);
 // kitchen
 prop.counter(L,144.4,y,154.35,0,5.4);prop.fridge(L,148.4,y,154.5,0);L.sbox(141.1,y,154.4,.72,.92,.66,[.72,.72,.68]);for(const a of[-.16,.16])for(const b of[-.14,.14])L.add(G.cyl,mul(T(141.1+a,y+.94,154.4+b),S(.2,.03,.2)),[.05,.05,.05]);prop.table(L,146.4,y,156.9,1.1,.8,[.6,.58,.5]);prop.chair(L,145.4,y,156.9,1);prop.chair(L,147.4,y,156.9,3);L.light(144,156.2,[1,.95,.78],.95,8,'bulb',2.95);
 // hall, bedroom, bathroom
 L.light(144.5,160,W,.55,6,'bulb',2.95);prop.pic(L,144.6,1.9,159.06,'z',[.2,.3,.15],.8,.6);prop.pic(L,148.94,1.9,160,'x',[.3,.25,.2],.7,.9);prop.rug(L,144.6,y,160,6,1,[.14,.06,.05]);
 prop.bed(L,141.2,y,164.7,2,[.15,.22,.4]);L.sbox(142.6,y,165.6,.5,.5,.5,[.3,.17,.08],M.wood);L.sbox(143.6,y,162.9,.6,1.9,1.2,[.32,.19,.1],M.wood);L.add(G.cyl,mul(T(142.6,y+.7,165.6),S(.24,.26,.24)),[1,.75,.45],M.glow);L.glow(142.6,y+.7,165.6,W,1,-1);L.lights.push({x:142.3,z:164.6,col:W,I:.75,r:6});prop.rug(L,142.6,y,163.6,1.3,1.6,[.12,.16,.24]);
 prop.bath(L,146,y,165.5,0);prop.loo(L,148.5,y,164,3);L.sbox(148.5,y,162.7,.6,.8,.6,[.75,.75,.7]);L.box(148.93,1.95,162.7,.04,.8,.6,[.3,.38,.4]);L.light(147,163.8,[.9,1,.95],.8,6,'bulb',2.95);
 L.solid(131.5,157,132.7,158.2,y,y+1.5);L.lights.push({x:132.7,z:157.2,col:[1,.42,.12],I:.8,r:6}); // Lamp Man's wheelchair and lamp
 L.subject('bluehouse',130,2,160,20);L.spot('spot20',116.5,160.2)}

const lobby0=buildLobby,pools0=buildPools;
buildLobby=function(){const L=lobby0(),Y=[1,.9,.55],W=[1,.72,.42],s=STY;
 // ----- Christmas Square, at the south end of the street -----
 L.carve(11,87,21,97,s.road,0,16);L.carve(8,87,11,97,s.walk,.14,16);L.carve(21,87,24,97,s.walk,.14,16);for(const x of[8.2,23.8])prop.string(L,x,4.2,87,x,4.2,97);
 L.carve(3,97,62,146,s.snow,0,24);for(const q of[-1,1]){for(let k=0;k<16;k++)L.add(G.sphere,mul(T(16+q*4.6,.3+k*.4,96.6),S(.5,.5,.5)),k%2?[.75,.06,.06]:[.88,.86,.8]);}for(let k=0;k<21;k++){const a=k/20*3.1416;L.add(G.sphere,mul(T(16-Math.cos(a)*4.6,6.5+Math.sin(a)*1.6,96.6),S(.5,.5,.5)),k%2?[.75,.06,.06]:[.88,.86,.8]);if(k%2)L.glow(16-Math.cos(a)*4.6,6.5+Math.sin(a)*1.6,96.3,BULB[k%4],.8)}
 const tx=32,tz=120;prop.tree(L,tx,tz,0,14,1);for(let k=0;k<150;k++){const t=k/150,a=k*2.4,r=(1-t)*4.35+.2,c=BULB[k%4];L.glow(tx+Math.cos(a)*r,.6+t*12.6,tz+Math.sin(a)*r,c,.75);L.add(G.sphere,mul(T(tx+Math.cos(a)*r,.6+t*12.6,tz+Math.sin(a)*r),S(.26,.26,.26)),c,M.glow)}
 L.lights.push({x:tx+4,z:tz+5,col:[1,.66,.36],I:1.7,r:22},{x:tx-5,z:tz-4,col:[.7,.9,.7],I:1.3,r:20},{x:tx,z:tz-6,col:[1,.62,.42],I:1.4,r:20});
 const R=rng(77);for(let k=0;k<26;k++){const a=k/26*6.283,r=4.2+R()*1.2,c=[[.55,.07,.07],[.08,.32,.14],[.12,.2,.42],[.7,.5,.12],[.5,.48,.45]][k%5];prop.gift(L,tx+Math.cos(a)*r,0,tz+Math.sin(a)*r,.4+R()*.5,c,k%2?[.85,.8,.6]:[.75,.1,.1])}
 L.train={x:tx,z:tz,r:9};for(let k=0;k<90;k++){const a=k/90*6.283;L.box(tx+Math.cos(a)*9,.03,tz+Math.sin(a)*9,.16,.05,1.1,[.25,.15,.08],0,-a+1.571);for(const q of[8.72,9.28])L.box(tx+Math.cos(a)*q,.08,tz+Math.sin(a)*q,.66,.05,.06,[.4,.4,.42],0,-a+1.571)}
 for(const[a,b,c,d]of[[3,103,8,112],[3,116,8,126],[3,130,8,140],[57,100,62,110],[57,124,62,134],[26,141,36,146],[40,141,50,146],[12,141,22,146]]){L.carve(a,b,c,d,s.shop,3.6,24);const w=c-a,h=d-b,mx=(a+c)/2,mz=(b+d)/2,ax=w<h;for(const q of[-1,1])ax?L.box(mx,4.7,mz+q*h/4,w+1,.3,h/2*1.17,[.72,.76,.82],M.snow,0,0,q*.42):L.box(mx+q*w/4,4.7,mz,w/2*1.17,.3,h+1,[.72,.76,.82],M.snow,0,-q*.42);
  const fx=ax?(a<30?c:a):mx,fz=ax?mz:b,wd=[1,.62,.25];for(const q of[-.28,.28])ax?L.box(fx+(a<30?.04:-.04),1.6,mz+q*h,.06,1.3,1.6,wd,M.glow):L.box(mx+q*w,1.6,b-.04,1.6,1.3,.06,wd,M.glow);ax?prop.door(L,fx+(a<30?.05:-.05),0,mz,'x',[.4,.1,.08]):prop.door(L,mx,0,b-.05,'z',[.1,.26,.14]);
  const lx=ax?fx+(a<30?1.2:-1.2):mx,lz=ax?mz:b-1.2;L.lights.push({x:lx,z:lz,col:W,I:1.1,r:9});ax?prop.string(L,fx+(a<30?.2:-.2),3.5,b,fx+(a<30?.2:-.2),3.5,d):prop.string(L,a,3.5,b-.2,c,3.5,b-.2);ax?prop.wreath(L,fx+(a<30?.15:-.15),2.8,mz,'x'):prop.wreath(L,mx,2.8,b-.15,'z')}
 prop.stall(L,17,0,106,0,[.6,.08,.07]);prop.stall(L,46,0,106,0,[.08,.32,.16]);prop.stall(L,14,0,132,1,[.6,.08,.07]);prop.stall(L,24,0,102.5,0,[.12,.22,.45]);
 for(let z=126;z<138;z++)for(let x=42;x<56;x++)if(Math.hypot((x+.5-49)/7,(z+.5-132)/5)<1)L.carve(x,z,x+1,z+1,s.ice,-.08,24);L.light(49,132,[.6,.8,1],1,12,'bulb',5);
 for(const[x,z]of[[20,114],[40,112],[43,122],[22,128],[36,134],[52,117],[10,99.5]]){L.add(G.cyl,mul(T(x,1.6,z),S(.12,3.2,.12)),[.05,.07,.06]);L.light(x,z,W,.9,11,'bulb',3.3);L.solid(x-.1,z-.1,x+.1,z+.1,0,3.3)}
 prop.snowman(L,21,109,0,1.2);prop.snowman(L,39,127.5,0,1);prop.snowman(L,55,121,0,1.5);for(let k=0;k<8;k++)prop.tree(L,[27,44,53,11,25,38,54,10][k],[99,99,112.5,114.5,138,138.5,138.5,128][k],0,3+k%3,k%2);
 {const b=prop.grp(L,22.5,0,121,1),r=[.6,.06,.05],g=[.75,.55,.2];b(0,.45,0,1.2,.5,2.4,r);b(0,.8,-1,1.2,.8,.2,r);b(0,.7,1.1,1.2,.45,.16,r);for(const q of[-.5,.5]){b(q,.1,0,.07,.07,3.2,g);b(q,.15,.8,.05,.4,.05,g);b(q,.15,-.8,.05,.4,.05,g)}b(0,.95,-.3,.8,.6,.8,[.35,.22,.12]);b.s(1.3,2.8,1.3)}
 for(let k=0;k<520;k++)L.glow(4+R()*57,R()*14,98+R()*47,[.8,.88,1],.13,-10-R()*3);for(const[a,b]of[[3,62],[62,3]])prop.string(L,a,9,98,b,8,145);
 // ----- Endless halls to the east and the dim wing -----
 L.carve(94,45,100,48,s.hall,0,3);halls(L,100,6,156,132,s.hall,3.6,4242,{});halls(L,66,72,98,132,s.dim,3,991,{n:6,dark:.45,I:.6,col:[1,.8,.42]});L.carve(68,67,71,73,s.dim,0,2.6);L.carve(97,100,101,103,s.dim,0,3);L.carve(61,117,67,120,s.dim,0,3);
 L.carve(118,56,136,74,s.wood,0,6);L.light(127,65,[1,.86,.6],1.2,15,'bulb',4.6);for(let k=0;k<14;k++){const a=k/14*6.283;prop.chair(L,127+Math.cos(a)*4.4,0,65+Math.sin(a)*4.4,[3,2,1,0][Math.round(a/1.571)%4]);}prop.string(L,118.1,5.4,56.1,135.9,5.4,56.1);prop.tv(L,127,0,65,2,1.4);
 L.carve(126,55,129,57,s.hall,0,3);L.carve(126,73,129,75,s.hall,0,3);L.carve(117,63,119,66,s.hall,0,3);L.carve(135,63,137,66,s.hall,0,3);
 L.carve(136,100,152,122,s.hall,0,7);for(let k=0;k<5;k++)prop.win(L,151.94,2.4,102.5+k*4.2,'x',2.6,3.4);L.light(144,106,Y,.8,13,'panel');L.light(144,117,Y,.7,13,'panel');prop.sofa(L,144,0,111,1);prop.lamp(L,144,113,0);prop.plant(L,137,0,101);prop.tree(L,149,119,0,4.6,1);
 L.sbox(110,0,110,3,.5,3,[.66,.6,.42],M.plaster);prop.sofa(L,82,0,86,2,[.2,.24,.18]);prop.lamp(L,84,86,0);prop.chair(L,90,0,120,1);
 // coat rack that holds the sparklers
 L.add(G.cyl,mul(T(60.8,.95,22.6),S(.06,1.9,.06)),[.07,.05,.04]);for(let k=0;k<6;k++){const a=k*1.047;L.box(60.8+Math.cos(a)*.16,1.8,22.6+Math.sin(a)*.16,.34,.04,.04,[.07,.05,.04],0,-a,.5);L.box(60.8+Math.cos(a)*.16,.1,22.6+Math.sin(a)*.16,.36,.04,.04,[.07,.05,.04],0,-a,-.4)}L.solid(60.6,22.4,61,22.8,0,2);L.rack={x:60.8,z:22.6};
 L.items.push({id:'gift1',x:53.5,y:0,z:139.5},{id:'gift2',x:150.5,y:0,z:12});L.subject('square',32,6,120,30);L.subject('train',41,.6,120,12);L.subject('window',151,2.6,111,18);L.subject('chairs',127,1,65,16);L.spot('spot6',32,107);L.spot('spot7',144,104);
 redRooms(L);blueHouse(L);wayPools(L);
 L.nests=[[74.5,90.5],[88.5,100.5],[92.5,80.5],[70.5,124.5]];for(const[x,z]of L.nests){for(let q=0;q<9;q++){const a=q*.7;L.add(G.sphere,mul(T(x+Math.cos(a)*.4,.14,z+Math.sin(a)*.4),S(.6,.3,.5)),q%2?[.09,.13,.055]:[.06,.085,.04])}for(let q=0;q<10;q++)L.box(x+Math.cos(q*2.1)*.9,.05,z+Math.sin(q*2.1)*.9,1.1,.06,.06,[.08,.11,.05],0,q*2.1)}
 L.mobs=[{k:'headhunter',x:130,z:20.5,way:[[104,20],[127,30],[127,58],[144,111],[104,102],[88,48],[80,30],[56,45],[41,60]]},{k:'caroler',x:82.5,z:161.5,way:[[82,150],[75,153],[82,161],[70,175],[90,184],[98,167],[82,167],[82,141],[91,146]]},{k:'bacterium',x:92.5,z:80.5},{k:'bacterium',x:74.5,z:90.5},{k:'chair',x:121.5,z:70.5},{k:'lampman',x:132.1,z:157.6,yaw:1.4}];L.menu=[41,1.9,49.5,45.6,2,41.8];return L};
buildPools=function(){const L=pools0(),s=STY,C=[.62,1,.82],B=[.45,.85,1],A=[1,.66,.36];
 // stairs down from the gallery into the slide hall
 for(let k=0;k<8;k++)L.carve(79+k,33,80+k,37,s.warm,3.2-.4*(k+1)+.4,6.5);L.carve(87,10,136,50,s.pool,0,15);L.carve(94,14,132,44,s.wet,-2.2,15);L.carve(108,27,118,31,s.pool,0,15);
 for(const[x,z]of[[92,14],[110,46],[128,46],[92,42],[113,29]])L.light(x,z,x===113?A:B,1.05,16,'panel');
 const tube=(pts,c)=>{for(let k=0;k+1<pts.length;k++){const a=pts[k],b=pts[k+1],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz),yaw=Math.atan2(dx,dz),pit=Math.acos(dy/l);L.add(G.cyl,mul(mul(mul(T((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),RY(yaw)),RX(pit)),S(1.9,l*1.12,1.9)),k%3===2?[.8,.8,.76]:c,M.plain)}};
 const spiral=(cx,cz,r,y0,y1,n,ph)=>Array.from({length:n},(_,k)=>{const a=ph+k*.42;return[cx+Math.cos(a)*r,y0+(y1-y0)*k/(n-1),cz+Math.sin(a)*r]});
 tube([[131,13,12],...spiral(124,20,6,12.5,1,34,.4)],[.62,.1,.09]);tube([[98,13.5,48.5],...spiral(101,38,4.4,12.5,1,30,1.6)],[.1,.32,.6]);tube([[118,12,49],[117,10,42],[115,7,38],[113,3,35],[112,.6,33]],[.75,.55,.12]);
 prop.rail(L,94,13.9,122,13.9,0);prop.rail(L,96,44.1,132,44.1,0);
 for(let k=0;k<4;k++){L.box(135.9,8,14+k*9,.12,4,4,[.75,.95,1],M.glow);L.glow(135.2,8,14+k*9,[.5,.7,.8],5,-1);L.lights.push({x:133,z:14+k*9,col:B,I:.9,r:13})}
 // flooded pillar hall
 L.carve(100,49,104,57,s.pool,0,4);L.carve(84,56,136,114,s.shallow,-.45,5);for(let z=60;z<112;z+=6)for(let x=88;x<134;x+=6)L.fill(x,z,x+1,z+1);for(let z=62;z<112;z+=12)for(let x=92;x<134;x+=12)L.light(x-.5,z+1.5,(x+z)%8?C:B,.75,12,'panel');L.carve(106,79,114,89,s.pool,0,5);L.light(110,84,A,1,9,'panel');prop.tree(L,110,84,0,3.6,1);
 L.carve(61,60,85,63,s.pool,0,3);L.light(72,61.5,C,.6,8,'panel');
 // tiled maze
 L.carve(40,69,43,77,s.pool,0,3);halls(L,26,76,80,114,s.pool,4,313,{col:C,flat:1,I:.7});L.carve(79,90,85,93,s.pool,0,3);for(const[x,z]of[[32,84],[52,98],[66,82],[70,104]]){L.carve(x,z,x+7,z+6,s.wet,-1.7,4);L.light(x+3.5,z+3,B,.7,9,'panel')}
 L.items.push({id:'gift3',x:113,y:0,z:28.2},{id:'gift4',x:78,y:0,z:112});L.subject('slides',124,6,20,34);L.subject('flood',110,1.8,84,22);L.spot('spot8',90,30);
 L.dice={x:90.5,z:42.5};L.mobs=[];L.menu=[44,2.6,31.5,46,2.2,18];return L};

// ---------- Liminal Home, rebuilt from the recording: one big beige house that keeps going ----------
// Round trip: elevator, blue couch room, lamp room, sunken living room, landing, basement, attic, narrow halls, long room, back.
function buildHome(){const L=newLevel(96,90,{name:'Liminal Home',fog:[.02,.018,.014],dens:.017,amb:[.034,.03,.024]}),s=STY,W=[1,.88,.66],O=[1,.56,.26],wood=[.32,.18,.09],trim=[.78,.75,.66],lea=[.13,.062,.038];lift(L,2,38,1);
 s.beige=sty([.7,.64,.5],M.plaster,[.5,.41,.29],M.carpet,[.6,.55,.44],M.plain);s.teal=sty([.17,.3,.32],M.plaster,[.42,.34,.24],M.carpet,[.5,.45,.36],M.plain);s.greyh=sty([.46,.42,.36],M.plaster,[.4,.33,.25],M.carpet,[.42,.38,.32],M.plain);s.yard=sty([.09,.16,.18],M.sky,[.07,.13,.07],M.grass,[.03,.07,.09],M.plain);
 const b=s.beige,g=s.greyh,C=(x0,z0,x1,z1,st,f,h)=>L.carve(x0,z0,x1,z1,st,f,f+h),
  down=(x,z,c,I=.8,r=9,col=W)=>{L.lights.push({x,z,col,I,r});L.add(G.cyl,mul(T(x,c-.02,z),S(.34,.04,.34)),[1,.93,.78],M.glow);L.glow(x,c-.12,z,col,.9,-1)},
  lamp=(x,z,y,I=1.1,r=8)=>{L.add(G.cyl,mul(T(x,y+.03,z),S(.36,.06,.36)),[.05,.04,.04]);L.add(G.cyl,mul(T(x,y+.75,z),S(.04,1.5,.04)),[.05,.04,.04]);L.add(G.cyl,mul(T(x,y+1.62,z),S(.4,.38,.4)),[1,.62,.3],M.glow);L.glow(x,y+1.62,z,O,2.2,-1);L.lights.push({x,z,col:O,I,r});L.solid(x-.15,z-.15,x+.15,z+.15,y,y+1.7)},
  fan=(x,y,z,a=.4)=>{const k=[.11,.08,.06];L.add(G.cyl,mul(T(x,y-.2,z),S(.06,.4,.06)),k);L.add(G.cyl,mul(T(x,y-.45,z),S(.3,.16,.3)),k);for(let q=0;q<5;q++)L.add(G.box,mul(mul(T(x,y-.42,z),RY(a+q*1.2566)),mul(T(.72,0,0),mul(RX(.15),S(1.05,.02,.2)))),k)},
  // couch, thrown at any angle
  couch=(x,y,z,ry,rx,rz,w=2.1,c=lea)=>{const m=mul(mul(T(x,y,z),mul(RY(ry),RX(rx))),RZ(rz)),B=(a,h,d,p,q,t,k)=>L.add(G.box,mul(m,mul(T(a,h,d),S(p,q,t))),k);B(0,.25,0,w,.34,.92,c);B(0,.62,-.36,w,.6,.24,c);for(const q of[-1,1]){B(q*(w/2-.12),.42,0,.26,.5,.94,c.map(v=>v*.8));B(q*w*.2,.47,.06,w*.37,.14,.72,c.map(v=>v*1.35));B(q*w*.2,.72,-.24,w*.37,.42,.14,c.map(v=>v*1.25))}},
  chairy=(x,y,z,d,c=[.23,.115,.055])=>{prop.sofa(L,x,y,z,d,c,1.25);const q=prop.grp(L,x,y,z,d);q(0,.86,-.3,.95,.22,.3,c.map(v=>v*1.1))},
  // white-topped half wall with a wooden cap
  half=(x0,z0,x1,z1,y,h=.95)=>{const ax=Math.abs(x1-x0)>Math.abs(z1-z0),l=ax?x1-x0:z1-z0,x=(x0+x1)/2,z=(z0+z1)/2;L.box(x,y+h/2,z,ax?l:.2,h,ax?.2:l,b.w,M.plaster);L.box(x,y+h+.035,z,ax?l+.08:.34,.07,ax?.34:l+.08,wood,M.wood);L.solid(ax?x0:x-.14,ax?z-.14:z0,ax?x1:x+.14,ax?z+.14:z1,y,y+h+.07)},
  post=(x,z,y,h)=>{L.box(x,y+h/2,z,.16,h,.16,trim);L.solid(x-.09,z-.09,x+.09,z+.09,y,y+h)},
  vent=(x,y,z,ax)=>{for(const q of[-.11,.11])ax==='x'?L.box(x,y,z+q,.03,.26,.19,[.07,.06,.05]):L.box(x+q,y,z,.19,.26,.03,[.07,.06,.05])},
  // smooth sloped ceiling under the flat one: low at the two sides, high along the middle. Runs along x
  gable=(x0,z0,x1,z1,lo,hi,col,end=1)=>{const zm=(z0+z1)/2,d=zm-z0,a=Math.atan2(hi-lo,d),l=Math.hypot(d,hi-lo)+.1;for(const q of[-1,1])L.box((x0+x1)/2,(lo+hi)/2+.05,zm+q*d/2,x1-x0,.1,l,col,M.plaster,0,0,q*a)};
 // ----- the blue couch room -----
 C(8,34,10,48,b,0,3.4);C(10,34,24,48,s.teal,-.35,3.75);const R=rng(41);
 for(const[x,y,z,a,p,q]of[[13,-.35,38,.4,0,0],[15.4,-.35,37.2,2.2,0,0],[17.8,-.35,38.6,-.6,0,0],[14,-.35,40.6,1.5,0,0],[16.6,-.35,41.2,.2,0,0],[19,-.35,41,2.8,0,0],[13.6,-.35,43.6,-.4,0,0],[16.2,-.35,44.2,1.1,0,0],[14.6,.45,39.2,.9,.35,.2],[17,.5,39.8,-1,.3,-.3],[15.4,.5,42.4,2.6,-.4,.25],[18,.45,42.4,.5,.2,.45],[15.9,1.25,40.8,.3,.5,.35],[17.2,1.2,41.6,2,-.6,.2],[14.2,1.1,41.4,-.8,.2,.7],[18.6,1.35,40.2,-.4,.7,-.5],[13.2,.5,42.2,.6,-.5,-.3],[16.4,1.95,40.6,1.7,.3,.4],[19.4,.4,39.6,2.2,.5,.1],[13.4,.45,38,-1.9,.4,.3],[19.6,-.2,38.4,1.2,1.35,0],[12.2,-.2,41.8,.1,-1.3,.2]])couch(x,y,z,a,p,q,1.7+R()*.6,q?lea:lea.map(v=>v*(.7+R()*.5)));
 L.solid(12,36.6,20.4,45.2,-.35,1.6);lamp(12.2,46.6,-.35,.75,6);lamp(22.6,41.4,-.35,1.15,8);for(const x of[12.5,15.5,18.5])prop.win(L,x,1.95,34.06,'z',1.7,1.1);L.lights.push({x:15.5,z:35.4,col:[.4,.75,.85],I:.32,r:7});
 for(const x of[10.1,23.9])L.box(x,1.5,34.1,.24,3.8,.24,trim);
 // ----- the lamp room -----
 C(24,42,25,45,b,-.35,3);arch(L,'x',24,42,45,2.65,b.w,M.plaster);C(25,36,38,50,b,-.35,3.5);C(34,36,38,50,b,0,3.15);C(25,36,34,38,b,0,3.15);for(const[x,z,w,d]of[[33.94,44,.1,12.1],[29.5,38.06,9,.1]])L.box(x,-.15,z,w,.4,d,trim);
 lamp(26.2,46.8,-.35,.7,7);couch(31.6,-.35,47.8,2.7,0,0,1.8,[.12,.15,.24]);
 // ----- the sunken living room -----
 C(30,34,33,36,b,0,2.9);arch(L,'z',35,30,33,2.9,b.w,M.plaster);C(26,14,54,34,b,0,4.5);C(26,14,30,34,b,.35,4.15);C(26,30,36,34,b,0,4.5);C(38,21,46,29,b,-.7,5.2);
 for(const[x,z,w,d]of[[42,20.95,8.3,.12],[42,29.05,8.3,.12],[37.95,25,.12,8.3],[46.05,25,.12,8.3]])L.box(x,.025,z,w,.07,d,[.86,.83,.74]);L.box(30.04,.17,22,.1,.38,16,trim);L.carve(41,29,43,30,b,-.35,4.5);
 couch(44.4,-.7,24,-1.571,0,0,2.7,[.27,.1,.05]);L.solid(43.8,22.6,45,25.4,-.7,.1);couch(40.6,-.7,22,0,0,0,2.3,[.25,.09,.045]);L.solid(39.4,21.4,41.8,22.6,-.7,.1);
 // corner fireplace, turned 45 degrees
 {const m=mul(T(51.4,0,16.4),RY(-.785)),st=[.5,.44,.35],B=(x,y,z,w,h,d,c,mt)=>L.add(G.box,mul(m,mul(T(x,y,z),S(w,h,d))),c,mt);for(let k=0;k<5;k++)for(const q of[-1,1])B(q*1.12,.42+k*.31,0,.52,.295,.62+(k%2)*.03,st.map(v=>v*(.92+.1*((k+q)%2))),M.concrete);for(let k=0;k<3;k++)B((k-1)*.93,2,0,.92,.4,.68,st.map(v=>v*(.94+.05*k)),M.concrete);B(0,2.27,.04,3.05,.12,.86,st.map(v=>v*1.1),M.concrete);B(0,3.4,-.12,1.5,2.2,.56,[.27,.23,.18],M.concrete);B(0,.13,.42,3.4,.26,1.3,st,M.concrete);B(0,1.05,-.2,1.75,1.6,.2,[.012,.014,.011]);for(let k=0;k<7;k++)B(-.82+k*.1,1.05,.28,.022,1.55,.022,[.03,.03,.03],M.metal);
  for(let k=0;k<26;k++)L.add(G.sphere,mul(m,mul(T((R()-.5)*1.6,.32+R()*.5,-.08),S(.24,.2,.16))),[.02,.045+R()*.03,.018]);B(-2.6,2.2,-1.1,2.3,4.6,.3,b.w,M.plaster);B(2.6,2.2,-1.1,2.3,4.6,.3,b.w,M.plaster)}L.solid(49.7,14,54,17.6,0,4);L.solid(52,17,54,18.4,0,4);
 down(48,20.5,4.5,.85,10);down(36,18,4.5,.95,12);down(47,31,4.5,.85,11);down(33,27,4.5,.75,10);L.lights.push({x:31,z:16.5,col:[.5,.75,.8],I:.3,r:6});L.box(28.4,1.95,14,.1,.1,.1,trim);
 // glass door to the back yard
 C(28,12,33,14,b,.35,2.6);for(const x of[28.06,30.4,32.94])L.box(x,1.65,12.6,.1,2.6,.12,[.74,.68,.54],M.wood);L.box(30.5,2.92,12.6,5,.1,.12,[.74,.68,.54],M.wood);{const x=31.7;L.box(x,1.65,12.75,2.4,2.5,.03,[.2,.36,.38]);L.solid(30.4,12.55,33,12.9,.3,3)}
 L.carve(12,2,90,12,s.yard,.3,14);for(const x of[20,36,54,72,86])L.lights.push({x,z:7,col:[.32,.62,.7],I:.5,r:13});prop.fence(L,12.4,2.7,89.6,2.7,[.6,.62,.56],.3);for(const[x,z]of[[16,5],[46,4.6],[66,6],[82,4.8]])prop.tree(L,x,z,.3,4+x%3,0);prop.chair(L,35.5,.3,8.6,1,[.1,.09,.08]);prop.chair(L,37.4,.3,8.8,3,[.1,.09,.08]);prop.table(L,36.4,.3,7.4,.8,.8,[.12,.1,.09]);
 for(const q of[-1,1])L.box(24+q*.75,1.55,6,.16,2.5,.16,[.5,.05,.05],M.wood);L.box(24,2.8,6,1.9,.16,.2,[.5,.05,.05],M.wood);prop.string(L,23.1,3.05,6,24.9,3.05,6);prop.wreath(L,24,2.4,5.9,'z');L.lights.push({x:24,z:6.4,col:[1,.15,.08],I:.9,r:5});
 L.portals=[{x:24,z:6.2,t:'Go to Festive Rooms',to:'lobby',at:[65.4,176,-Math.PI/2]}];
 // ----- up the steps to the landing -----
 C(54,20,55,24,b,.3,3.4);arch(L,'x',54,20,24,3.7,b.w,M.plaster);for(let k=0;k<4;k++)C(55+k,20,56+k,24,b,.6+k*.3,4.6-k*.3);C(59,20,64,24,b,1.8,3.2);for(const q of[-1,1])L.box(57,2,22+q*1.88,4.4,.07,.07,[.2,.13,.08],M.wood,0,.29);
 down(57.5,22,5,.7,7);down(61.5,22,5,.7,7);C(64,14,86,32,b,1.8,3.4);C(64,26,86,32,b,1.5,3.7);C(80,14,86,26,b,2.1,3.1);arch(L,'x',63,20,24,5,b.w,M.plaster);
 half(66,25.9,70,25.9,1.5,1.25);half(73,25.9,79.9,25.9,1.5,1.25);half(80,14,80,18.4,1.8,1.25);half(80,21,80,25.9,1.8,1.25);for(const[x,z,y]of[[70.2,25.9,1.5],[72.8,25.9,1.5],[80,18.6,1.8],[80,20.8,1.8]])post(x,z,y,3.7);
 couch(67.4,1.8,18,.7,1.2,.1,1.2,[.17,.08,.045]);L.solid(66.8,17.3,68.1,18.7,1.8,2.7);couch(77.6,1.5,30.6,-2.4,0,0,1.3,[.17,.08,.045]);L.solid(77,30,78.3,31.3,1.5,2.3);fan(73,5.2,19.5);down(68,29,5.2,.75,10);down(76.5,20,5.2,.55,10);down(83,20,5.2,.8,9);prop.door(L,70,1.8,14.07,'z',trim);prop.win(L,85.94,3.4,20,'x',1.2,1.7);
 // ----- corridor down to the basement -----
 C(71,32,74,34,b,1.5,2.7);for(let k=0;k<5;k++)C(71,34+k,74,35+k,b,1.2-k*.3,2.8+k*.1);C(71,39,74,45,b,0,2.7);down(72.5,33,4.2,.7,8);down(72.5,42,2.7,.6,7);L.box(71.07,2.2,36,.06,.07,5.6,wood,M.wood,0,0,.29);
 C(56,45,90,62,b,0,3);C(62,45,70,48,b,0,2.6);L.fill(66,53,71,54);L.fill(81,45,82,51);L.fill(81,55,82,62);L.fill(66,54,67,57);for(const z of[49.5,57])L.box(73,2.84,z,34,.32,.5,b.w,M.plaster);
 L.lights.push({x:60.4,z:54,col:[.3,.42,1],I:1.05,r:8},{x:64,z:51,col:[.3,.42,1],I:.4,r:6});L.box(57.5,3.02,54,1.4,.05,.3,[.35,.45,1],M.glow);for(const[x,z,I]of[[75.5,59.5,.9],[75.5,48,.75],[85.5,53,1.05],[86,59,.8],[68,60,.55]])down(x,z,3,I,9,x>80?[1,.93,.74]:W);
 vent(89.94,2.4,50,'x');vent(89.94,.45,51,'x');vent(84,2.4,61.94,'z');vent(83.4,.45,61.94,'z');couch(88.6,0,56,-1.571,0,0,2,[.13,.08,.05]);L.solid(88,55,89.6,57,0,.8);
 // cupboards along the north wall
 for(let k=0;k<4;k++){L.box(57.2+k*1.02,1.25,45.05,.98,2.4,.08,[.74,.7,.58]);L.box(57.55+k*1.02+(k%2?-.62:0)+.05,1.2,45.13,.03,.5,.04,[.5,.4,.2],M.metal)}
 // ----- stairs up between two white doors -----
 for(let k=0;k<9;k++)C(74,62+k,77,63+k,g,.32*(k+1),k<8?3.4:3);prop.door(L,72.4,0,61.93,'z',trim);prop.door(L,78.8,0,61.93,'z',trim);const oak=[.42,.2,.08];
 for(const x of[74.08,76.92]){L.box(x,.6,61.7,.16,1.2,.16,oak,M.wood);L.box(x,1.24,61.7,.2,.08,.2,oak,M.wood);L.box(x,1.02,61,.09,.09,1.4,oak,M.wood);for(let k=0;k<4;k++)L.box(x,.5,60.5+k*.32,.05,1,.05,trim);L.box(x,.5,60.35,.14,1.05,.14,oak,M.wood);L.solid(x-.08,60.3,x+.08,61.8,0,1.1);L.box(x+(x<75.5?.04:-.04),2.45,66.3,.07,.08,9.4,oak,M.wood,0,0,-.31)}
 // ----- the attic -----
 C(68,71,83,83,b,2.88,3.7);L.carve(74,70,77,71,b,2.88,6.3);gable(68,71,83,83,4.75,6.55,b.w);half(73.6,71.3,73.6,73.4,2.88,.95);half(77.4,71.3,77.4,73.4,2.88,.95);fan(75.5,6.4,78.4);down(79.5,77,6.25,.75,9);L.lights.push({x:71,z:75,col:W,I:.4,r:7});prop.win(L,82.94,4.2,77,'x',1.3,1.2);prop.gift(L,81.9,2.88,81.6,.5,[.3,.2,.1],[.5,.4,.25]);prop.gift(L,81.2,2.88,82.2,.36,[.32,.22,.12],[.5,.4,.25]);
 // ----- narrow halls behind the attic -----
 C(67,76,68,78,g,2.88,2.15);C(42,76,67,78,g,2.88,2.5);for(const x of[64,52,44])down(x,77,5.38,.42,6,[1,.86,.7]);C(54,71,60,76,s.teal,2.88,2.6);prop.win(L,57,4.5,71.06,'z',1.8,1.3);L.lights.push({x:57,z:72.2,col:[.4,.75,.8],I:.5,r:6});C(48,78,50,86,g,2.88,2.5);down(49,84,5.38,.5,6);prop.door(L,49,2.88,85.93,'z',trim);for(const x of[62,46.5])prop.door(L,x,2.88,77.93,'z',[.5,.47,.4]);
 // ----- the long room -----
 C(40,76,42,78,b,2.88,2.4);arch(L,'x',41,76,78,5.28,g.w,M.plaster);C(8,72,40,82,b,2.55,3.4);for(const z of[72.12,81.88])L.box(24,5.8,z,32,.18,.24,b.w.map(v=>v*1.08),M.plaster);for(const z of[74.6,79.4])L.box(24,5.86,z,32,.14,.22,b.w,M.plaster);
 chairy(28,2.55,80.4,2);chairy(18.5,2.55,80.6,2);chairy(33.6,2.55,73.4,0);prop.table(L,22.6,2.55,74,.8,.6,wood);fan(31,5.95,77);fan(20,5.95,77,.9);for(const[x,I]of[[35,.65],[25.5,.95],[15,.8]])down(x,77,5.95,I,10,[1,.88,.58]);prop.door(L,30,2.55,81.93,'z',trim);prop.door(L,8.07,2.55,77,'x',trim);C(39,73,40,74,b,3.4,1.2);
 // ----- and down again to the couches -----
 C(20,71,23,72,b,2.55,2.6);C(20,59,23,71,g,2.55,2.5);for(let k=0;k<8;k++)C(20,51+k,23,52+k,g,2.4-(7-k)*.3,2.8);C(20,49,23,51,g,0,2.7);C(20,48,23,49,g,-.35,2.8);arch(L,'z',48,20,23,2.45,b.w,M.plaster);down(21.5,66,5.05,.5,7);down(21.5,55,4.3,.5,7);
 // ----- vaulted room west of the basement -----
 C(55,52,56,55,b,0,2.6);arch(L,'x',55,52,55,2.6,b.w,M.plaster);for(const z of[49.4,57])L.carve(55,z|0,56,(z|0)+1,b,.9,2.3);C(40,46,55,61,b,0,5.9);gable(40,46,55,61,3.1,5.8,b.w);fan(48,5.75,53.5);lamp(42.4,57.6,0,1.25,10);chairy(42.6,0,55.9,1,[.16,.08,.05]);down(51,48.5,3.55,.55,9);prop.door(L,48,0,46.07,'z',trim);
 C(39,51,40,54,b,0,2.8);arch(L,'x',39,51,54,2.8,b.w,M.plaster);C(30,51,39,54,b,0,2.9);C(35,50,38,51,b,0,2.7);down(34.5,52.5,2.9,.5,7);prop.pic(L,31,1.6,53.94,'z',[.24,.18,.1]);
 // white skirting boards along every wall, and a white edge on every step up
 const inner=new Set([b,s.teal,g]);for(const ax of[0,1])for(const q of[-1,1])for(let a=0;a<(ax?L.W:L.H);a++){let st=-1,y=0;for(let k=0;k<=(ax?L.H:L.W);k++){const x=ax?a:k,z=ax?k:a,i=z*L.W+x,j=ax?i+q:i+q*L.W,on=k<(ax?L.H:L.W)&&inner.has(L.s[i])&&!L.s[j];if(on&&st>=0&&L.f[i]===y)continue;if(st>=0){const m=(st+k)/2,l=k-st,p=a+(q>0?.97:.03);ax?L.box(p,y+.08,m,.05,.16,l,trim):L.box(m,y+.08,p,l,.16,.05,trim);st=-1}if(on){st=k;y=L.f[i]}}}
 L.items.push({id:'gift5',x:81.6,y:2.88,z:80},{id:'gift6',x:78,y:.3,z:8});L.subject('living',42,.6,25,18);L.subject('stairs2',75.5,2,65,15);L.subject('porch',16,1,41,14);L.spot('spot9',48.4,19.4);L.spot('spot10',13,77);
 L.mobs=[{k:'chair',x:84.5,z:47.5},{k:'chair',x:36.5,z:73.5}];L.menu=[34,1.75,31.5,48,1.3,18];return L}

// ---------- Liminal Hotel, rebuilt from the pictures and the recording ----------
// Lobby with sunken ceilings and wooden columns, stair hall, two-level atrium, the long corridor with rugs, conference hall, mail room, guest halls.
function buildHotel(){const L=newLevel(204,152,{name:'Liminal Hotel',hotelDoors:1,fog:[.026,.015,.011],dens:.017,amb:[.05,.038,.028]}),s=STY,W=[1,.82,.58],O=[1,.6,.3],wood=[.24,.1,.05],dk=[.05,.035,.03],cream=[.66,.57,.43],trim=[.6,.54,.43],green=[.07,.2,.14],teal=[.12,.23,.25];lift(L,2,40,1);
 const red=[.3,.055,.055];s.star=sty(cream,M.plaster,red,M.star,[.52,.47,.39],M.plain);s.greenw=sty([.6,.56,.5],M.plaster,[.27,.05,.05],M.star,[.45,.4,.33],M.plain);s.wave=sty(cream,M.plaster,[.36,.06,.05],M.wave,[.5,.44,.34],M.plain);s.conf=sty([.5,.36,.22],M.plaster,[.17,.12,.11],M.wave,[.42,.38,.33],M.plain);s.atr=sty([.55,.5,.42],M.plaster,[.26,.07,.06],M.wave,[.3,.27,.23],M.plain);s.room2=sty([.5,.46,.3],M.floral,red,M.star,[.5,.46,.38],M.plain);
 const C=(a,b,c,d,st,f,h)=>L.carve(a,b,c,d,st,f,f+h),R=rng(29),
  down=(x,z,I=.8,r=9,col=W)=>{const c=L.c[L.i(x,z)];L.lights.push({x,z,col,I,r});L.add(G.cyl,mul(T(x,c-.02,z),S(.36,.04,.36)),[1,.93,.78],M.glow);L.glow(x,c-.14,z,col,1,-1)},
  // upward wall lamp
  sconce=(x,y,z,dx,dz,I=.6)=>{L.box(x+dx*.07,y,z+dz*.07,.13,.3,.13,[.62,.58,.5]);L.add(G.sphere,mul(T(x+dx*.07,y+.17,z+dz*.07),S(.1,.06,.1)),[1,.8,.5],M.glow);L.glow(x+dx*.12,y+.5,z+dz*.12,W,1.5,-1);L.lights.push({x:x+dx*.9,z:z+dz*.9,col:W,I,r:6.5})},
  // picture-frame moulding on a wall
  panel=(x,y,z,ax,w,h)=>{const B=(a,b,p,q)=>ax==='x'?L.box(x,y+b,z+a,.06,q,p,trim):L.box(x+a,y+b,z,p,q,.06,trim);for(const q of[-1,1]){B(q*w/2,0,.07,h);B(0,q*h/2,w+.07,.07)}},
  exit=(x,y,z,ax)=>{ax==='x'?L.box(x,y,z,.1,.28,.7,[1,.05,.03],M.glow):L.box(x,y,z,.7,.28,.1,[1,.05,.03],M.glow);for(let k=0;k<4;k++){const q=(k-1.5)*.15;ax==='x'?L.box(x,y,z+q,.12,.15,.05,[.25,.01,.01]):L.box(x+q,y,z,.05,.15,.12,[.25,.01,.01])}L.glow(x,y,z,[1,.08,.05],1.5,-1);L.lights.push({x,z,col:[1,.12,.08],I:.45,r:5})},
  vent=(x,z,y)=>{L.box(x,y-.015,z,1,.03,.5,[.12,.1,.08]);for(let k=0;k<4;k++)L.box(x,y-.03,z-.18+k*.12,.94,.03,.03,[.3,.26,.2])},
  rug=(x,z,w,d)=>{L.box(x,.012,z,w,.02,d,[.42,.31,.17],M.carpet);L.box(x,.018,z,w*.9,.02,d*.9,[.34,.22,.11],M.star);for(const q of[-1,1]){const lx=w>d?q*w*.17:0,lz=w>d?0:q*d*.17;L.box(x+lx,.026,z+lz,1,.02,1,[.34,.04,.04],M.carpet);L.box(x+lx,.034,z+lz,.5,.02,.5,[.5,.36,.2],M.carpet);L.box(x+lx,.04,z+lz,.22,.02,.22,[.34,.04,.04],M.carpet)}},
  // luggage cart
  cart=(x,z,ry)=>{const m=mul(T(x,0,z),RY(ry)),b=(g,a,y,d,w,h,t,c,mt)=>L.add(G[g],mul(m,mul(T(a,y,d),S(w,h,t))),c,mt),br=[.62,.42,.14];b('box',0,.3,0,1.5,.08,.8,[.35,.05,.05]);b('box',0,.24,0,1.6,.06,.9,br,M.metal);for(const p of[-1,1])for(const q of[-1,1]){b('cyl',p*.7,.95,q*.36,.05,1.4,.05,br,M.metal);b('cyl',p*.6,.1,q*.34,.18,.18,.18,dk)}for(const q of[-1,1])b('box',0,1.66,q*.36,1.4,.05,.05,br,M.metal);for(const p of[-1,1])b('box',p*.7,1.66,0,.05,.05,.74,br,M.metal);if(R()<.7){b('box',-.25,.56,0,.6,.44,.5,[.2,.1,.05]);b('box',.4,.5,.05,.4,.32,.55,[.1,.14,.2])}L.solid(x-.6,z-.6,x+.6,z+.6,0,1.5)},
  post=(x,z)=>{L.add(G.cyl,mul(T(x,.02,z),S(.38,.04,.38)),[.6,.58,.54],M.metal);L.add(G.cyl,mul(T(x,.5,z),S(.06,1,.06)),[.7,.68,.64],M.metal);L.add(G.sphere,mul(T(x,1.02,z),S(.1,.08,.1)),[.7,.68,.64],M.metal);L.solid(x-.12,z-.12,x+.12,z+.12,0,1)},
  rope=(x0,z0,x1,z1)=>{for(let k=0;k<6;k++){const t=(k+.5)/6;L.box(lerp(x0,x1,t),.92-Math.sin(t*3.14)*.16,lerp(z0,z1,t),Math.abs(x1-x0)/6+.05,.05,Math.abs(z1-z0)/6+.05,[.07,.02,.02])}},
  hdoor=(x,z,ax,y=0)=>doorList.push([x,z,ax,y]),
  bench=(x,z,d,y=0)=>{const b=prop.grp(L,x,y,z,d),c=[.2,.1,.05];for(let k=0;k<3;k++)b(0,.42,-.16+k*.16,1.9,.05,.13,c);for(let k=0;k<9;k++)b(-.84+k*.21,.47,-.26,.06,.5,.04,c);b(0,.95,-.26,1.9,.07,.06,c);for(const q of[-.88,.88]){b(q,0,0,.08,.46,.5,c);b(q,.62,.02,.07,.06,.5,c)}b.s(1.9,.6,.5)},
  // wooden column on a green base
  col=(x,z,h,w=.9)=>{L.fill(x,z,x+1,z+1);const X=x+.5,Z=z+.5;L.box(X,h/2,Z,1.02,h,1.02,wood,M.wood);L.box(X,.55,Z,1.14,1.1,1.14,green,M.plaster);L.box(X,1.12,Z,1.2,.09,1.2,wood,M.wood);L.box(X,h-.2,Z,1.24,.4,1.24,wood,M.wood);L.box(X,.06,Z,1.22,.12,1.22,dk)},
  // eight-sided tray sunk into the ceiling, with a ring of little lamps
  tray=(x,z,r,c)=>{for(let a=-r;a<r;a++)for(let b=-r;b<r;b++)if(Math.abs(a+.5)+Math.abs(b+.5)<r*1.45&&L.s[L.i(x+a,z+b)])L.c[L.i(x+a,z+b)]=c+.55;for(let k=0;k<6;k++){const a=k*1.047;L.add(G.cyl,mul(T(x+Math.cos(a)*r*.6,c+.53,z+Math.sin(a)*r*.6),S(.26,.04,.26)),[1,.92,.76],M.glow);L.glow(x+Math.cos(a)*r*.6,c+.44,z+Math.sin(a)*r*.6,W,.8,-1)}L.lights.push({x,z,col:W,I:1.25,r:r*3.2})},
  // a line on the carpet
  line=(x0,z0,x1,z1,c=[.12,.15,.12],w=.16)=>L.box((x0+x1)/2,.01,(z0+z1)/2,Math.abs(x1-x0)||w,.02,Math.abs(z1-z0)||w,c);
 const doorList=[];
 // ----- lobby -----
 C(8,30,34,58,s.greenw,0,3.9);for(const[x,z]of[[14,37],[14,50],[27,37],[27,50]])col(x,z,3.9);tray(21,36,4,3.9);tray(21,44,4,3.9);tray(21,52,4,3.9);tray(31,44,2,3.9);
 for(const z of[40.5,47.5])line(8,z,34,z);for(const x of[17.4,24.6])line(x,30,x,58);
 L.sbox(19,0,32.6,8,1.12,.8,[.2,.09,.045],M.wood);L.box(19,1.15,32.6,8.3,.08,1.05,[.1,.06,.05]);L.box(19,.55,33.02,7.6,.8,.04,green);for(let k=0;k<30;k++)L.box(15.4+(k%10)*.8,1.75+(k/10|0)*.55,30.14,.66,.42,.22,[.2,.1,.05],M.wood);L.add(G.sphere,mul(T(21.6,1.26,32.6),S(.17,.13,.17)),[.8,.6,.2],M.metal);prop.lamp(L,14.6,31.2,0);prop.pic(L,28,2.1,30.06,'z',[.3,.22,.12],1.6,1.1);
 prop.sofa(L,11.6,0,54,1,[.3,.05,.05]);prop.sofa(L,14.4,0,56.6,2,[.3,.05,.05]);prop.table(L,13.6,0,54,.9,.9);cart(30.8,33,.4);cart(10.4,34,1.2);for(const[x,z]of[[9,31],[33,31.2],[9,49],[33,57]])prop.plant(L,x,0,z,1.8);prop.tree(L,30.5,54.6,0,3.3,1);
 // arched door in a green frame
 arch(L,'z',57.4,20,23.4,3.1,wood,M.wood);L.box(21.7,1.25,57.9,2.5,2.5,.1,[.2,.09,.04],M.wood);for(let k=0;k<7;k++)L.box(20.7+k*.33,1.2,57.84,.05,2.3,.04,[.11,.05,.025]);for(const q of[-1,1])L.box(21.7+q*1.6,1.5,57.8,.5,3,.3,green);exit(21.7,3.35,57.8,'z');
 // ----- stair hall: white columns, two flights up to a landing -----
 C(34,36,36,52,s.greenw,0,3.5);C(36,34,56,58,s.greenw,0,4.2);C(50,34,56,58,s.greenw,1.2,3);for(let k=0;k<4;k++){C(46+k,36,47+k,41,s.greenw,.3*(k+1),3.9-.3*k);C(46+k,48,47+k,52,s.greenw,.3*(k+1),3.9-.3*k)}
 for(const[a,b]of[[34,36],[41,48],[52,58]])for(const x of[46,50])0;const flank=(z0,z1)=>{L.box(48,.75,(z0+z1)/2,4.2,1.5,z1-z0,green);L.box(48,1.54,(z0+z1)/2,4.4,.1,z1-z0+.1,wood,M.wood);L.solid(45.9,z0,50.1,z1,0,1.6)};flank(41.1,42.6);flank(46.4,47.9);flank(34.9,35.9);flank(52.1,53);L.box(50.05,.65,44.5,.12,1.3,3.8,green);
 for(const z of[36.1,40.9,48.1,51.9]){L.box(48,1.75,z,4.6,.09,.09,wood,M.wood,0,.29);for(const x of[45.9,50.2])L.box(x,x<48?.6:1.8,z,.14,1.3,.14,wood,M.wood)}for(const[z0,z1]of[[42.6,46.4],[53,58]]){L.box(50.1,2.2,(z0+z1)/2,.09,.08,z1-z0,wood,M.wood);L.box(50.1,1.75,(z0+z1)/2,.05,.05,z1-z0,wood,M.wood);L.solid(50,z0,50.2,z1,1.2,2.3)}
 for(const[x,z]of[[40,38],[40,52]]){L.fill(x,z,x+1,z+1);L.box(x+.5,2.1,z+.5,1.02,4.2,1.02,[.62,.58,.54],M.plaster);L.box(x+.5,.5,z+.5,1.12,1,1.12,green);L.box(x+.5,1.04,z+.5,1.18,.08,1.18,wood,M.wood)}
 for(let k=0;k<5;k++){const z=42.4+k*1.05;L.box(55.93,2.3,z,.1,2.1,.8,dk);L.add(G.sphere,mul(T(55.93,3.35,z),S(.1,.5,.8)),dk);L.box(55.88,2.3,z,.06,2.1,.05,[.2,.18,.15])}down(43,45,.75,10);down(53,38,.6,8);down(53,54,.5,8);sconce(55.94,2.9,49.6,-1,0);sconce(45,1.9,34.06,0,1);sconce(43,1.9,57.94,0,-1);bench(38,56.6,2);
 // ----- atrium -----
 C(56,36,57,40,s.atr,1.2,2.8);C(57,32,87,64,s.atr,0,9);C(57,32,87,43,s.atr,1.2,7.8);for(let k=0;k<3;k++)C(78,43+k,83,44+k,s.atr,.9-k*.3,8.1+k*.3);
 for(const[a,b]of[[57,78],[83,87]]){L.box((a+b)/2,.8,43.1,b-a,1.6,.24,[.66,.62,.54],M.plaster);L.box((a+b)/2,1.63,43.1,b-a,.08,.36,[.74,.7,.62]);for(let k=0;k<=(b-a)/1.5;k++)L.box(a+k*1.5,2,43.1,.05,.72,.05,dk);L.box((a+b)/2,2.36,43.1,b-a,.06,.07,dk);L.solid(a,42.9,b,43.3,0,2.4)}for(const x of[78,83])L.box(x,1.1,44.5,.1,1.4,3,[.66,.62,.54],M.plaster);
 for(const y of[4.6,6.6])for(const[x,z,w,d]of[[72,32.2,30,.4],[72,63.8,30,.4],[57.2,48,.4,32],[86.8,48,.4,32]])L.box(x,y,z,w,.55,d,[.6,.56,.48],M.plaster);for(let k=0;k<9;k++){prop.pic(L,59+k*3.2,5.6,32.1,'z',[.06,.05,.04],1.2,1);prop.pic(L,59+k*3.2,5.6,63.9,'z',[.06,.05,.04],1.2,1)}
 for(const[x,z,y]of[[62,45,0],[74,45,0],[66,41,1.2],[86,60,0]]){L.add(G.cyl,mul(T(x,y+1.8,z),S(.1,3.6,.1)),dk);L.add(G.sphere,mul(T(x,y+3.7,z),S(.42,.46,.42)),[.9,.7,.42],M.glow);L.glow(x,y+3.7,z,W,2,-1);L.lights.push({x,z,col:W,I:.75,r:12});L.solid(x-.1,z-.1,x+.1,z+.1,y,y+3.6)}
 bench(60,44.2,0);bench(68,44.2,0);bench(64,33.4,0,1.2);bench(74,33.4,0,1.2);bench(60,62.6,2);prop.sofa(L,68,0,55,1,[.16,.06,.04]);prop.sofa(L,72,0,55,3,[.16,.06,.04]);prop.table(L,70,0,55,1,1);prop.plant(L,58,0,62.8,2);prop.plant(L,86,1.2,33,2);hdoor(80,32.07,'z');for(const x of[60,70])hdoor(x,32.07,'z',1.2);for(const x of[64,72,80])for(const z of[38,50,59])L.lights.push({x,z,col:W,I:.75,r:14});for(let k=0;k<12;k++){const x=59+(k%6)*5.2,z=k<6?32.4:63.6;L.glow(x,4.2,z,W,1.6,-1);L.add(G.cyl,mul(T(x,4.3,z),S(.3,.05,.3)),[1,.92,.76],M.glow)}
 // ----- the long corridor -----
 C(87,52,88,57,s.star,0,3);C(88,6,93,96,s.star,0,3.3);for(let z=9;z<95;z+=8.5){down(90.5,z,.85,8);rug(90.5,z+4,2.9,4.6)}
 for(const x of[88.14,92.86])for(const[a,b]of[[6,14],[18,44],[57,66],[74,84],[88,96]])L.box(x,.98,(a+b)/2,.1,.09,b-a,[.42,.24,.1],M.wood);
 for(const z of[10,92])for(const x of[88,92]){L.fill(x,z,x+1,z+1);L.box(x+.5,1.65,z+.5,1.04,3.3,1.04,[.62,.57,.47],M.plaster)}
 // a lift that is always lit
 for(const[z,q]of[[6.05,1],[95.95,-1]]){L.box(90.5,1.2,z,1.7,2.4,.1,[1,.98,.92],M.glow);for(const x of[89.55,91.45])L.box(x,1.25,z+q*.05,.2,2.5,.2,[.4,.39,.37],M.metal);L.box(90.5,2.55,z+q*.05,2.1,.2,.2,[.4,.39,.37],M.metal);L.lights.push({x:90.5,z:z+q*1.2,col:[1,.98,.9],I:1.2,r:8});prop.plant(L,92.5,0,z+q*3,2);L.box(90.5,.012,z+q*2.4,3.6,.02,2.6,[.2,.17,.16],M.carpet)}
 // ----- wide hall with the wavy carpet -----
 C(93,44,97,49,s.wave,0,3);C(97,28,123,64,s.wave,0,3);C(123,40,124,46,s.wave,0,2.7);for(const[a,b,c,d]of[[102,33,108,40],[113,33,119,40],[102,52,108,59],[113,52,119,59],[104,45,106,47],[115,45,117,47]])L.fill(a,b,c,d);
 for(const[x,z]of[[100,30.5],[110.5,30.5],[121.5,36],[110.5,42.5],[100,50],[121.5,50],[110.5,55.5],[110.5,61.5]])down(x,z,.6,9);for(const[x,z,dx,dz]of[[105,40.06,0,1],[116,40.06,0,1],[105,51.94,0,-1],[116,51.94,0,-1],[97.06,34,1,0],[97.06,58,1,0],[122.94,50,-1,0],[108.06,36,1,0],[112.94,56,-1,0]])sconce(x,1.75,z,dx,dz,.65);
 cart(99,60.5,.6);cart(121,30.6,2);hdoor(105,40.07,'z');hdoor(116,51.93,'z');hdoor(122.93,54,'x');bench(110.5,28.8,0);exit(110.5,2.75,63.9,'z');
 // ----- guest halls: arches, lamps, numbered doors -----
 const hall=(x0,z0,x1,z1)=>C(x0,z0,x1,z1,s.star,0,3);hall(93,14,128,18);hall(124,18,128,84);hall(93,84,128,88);let n=201;
 for(const z of[14,84])for(let x=97;x<122;x+=6){for(const q of[0,1]){const zz=q?z+3.94:z+.06;if((z===14)===(q===0)&&(x-97)%12===0){const a=q?z+5:z-8;C(x-2,a,x+4,a+7,s.room2,0,2.9);C(x,q?z+4:z-1,x+1,q?z+5:z,s.star,0,2.3);openDoor(L,x+.5,q?z+4.5:z-.5,'z',[.16,.07,.045]);const f=q?1:-1,mz=a+3.5;prop.bed(L,x+2.6,0,q?a+5.7:a+1.3,q?2:0,[.35,.06,.06]);L.sbox(x-1.4,0,mz,.7,.65,1.6,[.24,.12,.06],M.wood);prop.tv(L,x-1.4,.65,mz,1,1);prop.lamp(L,x+3.4,q?a+4:a+3,0);prop.pic(L,x+3.94,1.7,mz-1,'x',[.3,.24,.14]);prop.chair(L,x-1,0,q?a+1:a+6,q?0:2)}else{hdoor(x+.5,zz,'z')}L.box(x+1.4,1.65,zz,.24,.15,.1,[.7,.55,.2],M.metal);L.box(x+3.5,1.4,zz+(q?.03:-.03),1.3,2.2,.06,[.4,.3,.19]);L.add(G.cyl,mul(mul(T(x+3.5,2.5,zz+(q?.03:-.03)),RX(1.571)),S(1.3,.06,1.3)),[.4,.3,.19]);n++}sconce(x+2.4,1.75,z+.06,0,1,.55);sconce(x+4.6,1.75,z+3.94,0,-1,.55);if((x-97)%12===6)down(x+.5,z+2,.4,7)}
 for(let z=22;z<82;z+=6.4){const gap=(q,w)=>[[30,34],[60,64]].some(e=>q+w>e[0]&&q-w<e[1]);if(!gap(z,.7))hdoor(127.93,z,'x');if(z+3<39||z+3>47)hdoor(124.07,z+3,'x');if(!gap(z+3.2,1.3))panel(127.95,1.75,z+3.2,'x',2.2,1.7);if(!gap(z+1.4,.3))sconce(127.94,1.75,z+1.4,-1,0,.5);down(126,z+3,.45,7)}exit(126,2.8,18.3,'z');exit(93.4,2.75,16,'x');exit(93.4,2.75,86,'x');
 for(const[a,b,c,d]of[[93,14.55,124,14.55],[93,17.45,124,17.45],[124.55,18,124.55,84],[127.45,18,127.45,84],[93,84.55,124,84.55],[93,87.45,124,87.45]])line(a,b,c,d,[.4,.3,.22],.07);
 // ----- north hall with the dark windows -----
 C(14,18,19,30,s.star,0,3);C(14,14,88,18,s.star,0,3);for(let z=18.8;z<29.5;z+=2.1){L.box(14.05,1.5,z+.8,.06,2.7,1.9,[.012,.012,.014]);L.box(14.1,1.5,z-.2,.12,2.9,.14,wood,M.wood);for(const y of[.5,1.5,2.4])L.box(14.1,y,z+.8,.1,.09,2.1,wood,M.wood)}rug(16.5,22,3,4.2);exit(14.2,2.75,28,'x');exit(16.5,2.75,18.2,'z');vent(16.5,25.5,3);vent(17.4,20,3);down(16.5,27.5,.65,7);down(16.5,20,.55,7);
 for(let x=22;x<86;x+=8){down(x+2,16,.55,8);hdoor(x,14.07,'z');panel(x+4,1.8,14.05,'z',3.4,1.6);panel(x+3,1.8,17.95,'z',4.4,1.6);if(x%16===6)rug(x+4,16,4.4,2.6)}exit(87.4,2.75,16,'x');
 // ----- conference hall -----
 C(70,64,74,66,s.conf,0,3);C(24,66,88,74,s.conf,0,3.4);C(19,58,24,74,s.star,0,3);L.carve(19,57,24,58,s.greenw,0,3);for(let x=28;x<88;x+=4)L.box(x,3.18,70,.5,.45,8,[.42,.34,.24],M.plaster);for(const q of[66.5,73.5])L.box(56,3.1,q,64,.6,1,[.5,.4,.28],M.plaster);for(let x=30;x<86;x+=9)down(x,70,.6,9);vent(35,69,3.4);vent(62,71,3.4);vent(80,69,3.4);
 for(let x=33;x<68;x+=5.5){post(x,68.6);if(x<62)rope(x,68.6,x+5.5,68.6)}for(let x=44;x<84;x+=6)post(x,71.6);cart(83,72.4,.2);cart(28,67.4,1.4);for(let k=0;k<16;k++)L.box(50+R()*6,.015+k*.002,67+R()*6,.3,.01,.42,[.5,.22,.2],0,R()*3);for(const x of[38,60,76]){prop.table(L,x,0,73.2,2.4,.7,[.2,.1,.05]);prop.chair(L,x-.7,0,72.4,0,[.1,.1,.11]);prop.chair(L,x+.7,0,72.4,0,[.1,.1,.11])}exit(24.3,3,70,'x');exit(87.7,3,70,'x');
 // ----- mail room -----
 C(43,74,46,78,s.greenw,0,2.7);C(38,78,54,90,s.greenw,0,3.1);openDoor(L,44.5,77.5,'z',[.4,.26,.12]);L.fill(43,77,44,78);L.fill(45,77,46,78);down(50,82,1.15,10);down(50,87,1,8);down(42,84,.7,9);
 for(let k=0;k<9;k++){const z=79.2+k*1.15;L.box(53.6,1.95,z,.8,1.2,.06,[.5,.32,.15],M.wood);}L.box(53.96,1.95,83.8,.08,1.2,9.3,[.46,.29,.14],M.wood);for(const y of[1.36,2.56])L.box(53.6,y,83.8,.86,.07,9.4,[.5,.32,.15],M.wood);L.box(53.5,1.1,83.8,1,.07,9.4,[.52,.34,.16],M.wood);for(const z of[80,83.8,87.6])L.box(53.7,.8,z,.6,.5,.09,[.4,.24,.11],M.wood,0,0,.6);L.solid(53,79,54,88.6,.7,2.7);
 L.sbox(41,0,89.2,2.6,.8,.8,[.2,.1,.05],M.wood);for(const q of[-1,1])L.box(41+q*1.1,.4,88.8,.08,.9,.08,[.2,.1,.05],M.wood,0,q*.6);prop.pic(L,38.06,1.8,82,'x',[.6,.56,.45],.5,.6);bench(48,89.2,2);prop.plant(L,38.8,0,78.9,1.8);hdoor(38.07,86,'x');
 for(const x of[88.05,92.95])for(let z=8;z<95;z+=4.2){if(!L.s[L.i(x<90?87:93,z|0)]&&!L.s[L.i(x<90?87:93,(z+1.4)|0)]&&!L.s[L.i(x<90?87:93,Math.max(0,(z-1.4)|0))])panel(x,2,z,'x',2.5,1.5)}
 // where the Bellhop hides the registration card: [x, height, z]
 L.cards=[[53.3,1.16,81.9],[53.3,1.16,86.5],[21,1.22,32.7],[60,.82,73.2],[70,.82,55],[95.6,.68,9.5],[107.6,.68,92.5],[110.5,.5,28.8],[74,1.68,33.4],[41,.84,89.2]];
 L.items.push({id:'gift7',x:119.6,y:0,z:93},{id:'gift8',x:58.4,y:1.2,z:33.4});L.subject('desk',19,1.4,31.6);L.subject('corridor',90.5,1.4,50,30);L.subject('ballroom',70,2,54,20);L.subject('mailroom',53,1.6,84,14);L.subject('stairhall',49,1.8,45,14);L.spot('spot11',90.5,76);
 L.mobs=[{k:'bellhop',x:90.5,z:20.5,way:[[90,30],[90,54],[70,52],[72,70],[45,70],[45,83],[30,70],[21,66],[21,45],[40,45],[52,45],[66,38],[80,48],[90,70],[90,86],[110,86],[126,80],[126,30],[110,43],[95,46],[110,16],[60,16],[16,24]]}];
 const more=hotelMore(L,{C,down,sconce,panel,exit,vent,rug,cart,post,rope,hdoor,bench,tray,line,wood,dk,cream,trim,green});
 wayHotel(L,s.greenw);
 hotelRooms(L,doorList,down,R);
 // green or teal panelling, dark skirting and rails along every wall
 const band=new Map([[s.greenw,[[0,.16,.07,dk],[.16,.98,.03,green],[.98,1.08,.09,wood,M.wood]]],[s.star,[[0,.24,.07,dk]]],[s.wave,[[0,.95,.03,[.2,.12,.07],M.wood],[.95,1.03,.07,[.3,.2,.12],M.wood]]],[s.conf,[[0,.14,.07,wood,M.wood],[.14,.95,.03,teal],[.95,1.06,.08,wood,M.wood]]],[s.atr,[[0,.2,.07,dk]]],[s.room2,[[0,.16,.06,dk]]],...more]);
 for(const ax of[0,1])for(const q of[-1,1])for(let a=0;a<(ax?L.W:L.H);a++){let st=-1,y=0,ss=null;const N=ax?L.H:L.W;for(let k=0;k<=N;k++){const x=ax?a:k,z=ax?k:a,i=z*L.W+x,j=ax?i+q:i+q*L.W,on=k<N&&band.has(L.s[i])&&!L.s[j];if(on&&st>=0&&L.f[i]===y&&L.s[i]===ss)continue;if(st>=0){const m=(st+k)/2,l=k-st;for(const[y0,y1,t,c,mt]of band.get(ss)){const p=a+(q>0?1-t/2:t/2);ax?L.box(p,y+(y0+y1)/2,m,t,y1-y0,l,c,mt):L.box(m,y+(y0+y1)/2,p,l,y1-y0,t,c,mt)}const c=L.c[ax?st*L.W+a:a*L.W+st];if(ss!==s.atr)ax?L.box(a+(q>0?.93:.07),c-.1,m,.14,.2,l,trim):L.box(m,c-.1,a+(q>0?.93:.07),l,.2,.14,trim);st=-1}if(on){st=k;y=L.f[i];ss=L.s[i]}}}
 L.menu=[32.4,1.6,46.5,14,1.5,40];return L}

// ---------- Pipedreams ----------
function buildPipes(){const L=newLevel(112,92,{name:'Pipedreams',fog:[.009,.007,.008],dens:.036,amb:[.014,.012,.014]}),s=STY,A=[1,.5,.22],R=[1,.12,.07],P=[[.34,.2,.12],[.22,.24,.24],[.3,.12,.08],[.2,.26,.2]];lift(L,2,40,1);
 const run=(x0,z0,x1,z1)=>{L.carve(x0,z0,x1,z1,s.pipe,0,3.4);const h=x1-x0>z1-z0;for(let k=0;k<5;k++){const o=.3+k*.52,y=k<3?3.05-k*.05:[.5,1.1][k-3],r=[.2,.13,.17,.14,.1][k];if(k<3)h?prop.pipe(L,x0,y,z0+o+.4,x1,y,z0+o+.4,r,P[k]):prop.pipe(L,x0+o+.4,y,z0,x0+o+.4,y,z1,r,P[k]);else if(h)prop.pipe(L,x0,y,z0+.14,x1,y,z0+.14,r,P[k%4]);else for(const[a,b]of x0===103?[[z0,40.4],[44.6,z1]]:[[z0,z1]])prop.pipe(L,x1-.14,y,a,x1-.14,y,b,r,P[k%4])}
  const n=(h?x1-x0:z1-z0)/11|0;for(let k=0;k<n;k++){const t=6+k*11,x=h?x0+t:x0+1.5,z=h?z0+1.5:z0+t,c=(k+x0+z0)%3===0?R:A;L.light(x+(h?0:.9),z+(h?.9:0),c,.75,9,'bulb',2.6)}};
 for(const z of[8,28,41,62,82])run(8,z,106,z+3);for(const x of[12,34,60,84,103])run(x,8,x+3,85);
 // boiler room, tanks and the catwalk
 L.carve(66,45,83,62,s.pipe,0,7);for(let k=0;k<4;k++){const x=69.5+(k%2)*9,z=48.5+(k/2|0)*8;L.add(G.cyl,mul(T(x,2.2,z),S(3,4.4,3)),P[k],M.metal);L.add(G.sphere,mul(T(x,4.4,z),S(3,1.4,3)),P[k],M.metal);L.solid(x-1.4,z-1.4,x+1.4,z+1.4,0,5);prop.pipe(L,x,4.8,z,x,7,z,.3,P[(k+1)%4]);L.box(x,1,z+1.5,.8,.7,.12,[1,.3,.06],M.glow);L.glow(x,1,z+1.7,[1,.3,.08],2.2);L.lights.push({x,z:z+2.4,col:[1,.4,.12],I:1,r:8})}
 L.carve(74,44,77,45,s.pipe,0,3);L.carve(37,44,60,62,s.void,-9,7);L.carve(37,52,60,54,s.pipe,0,7);L.fill(60,44,61,52);L.fill(60,54,61,62);prop.rail(L,37,52.05,60,52.05,0);prop.rail(L,37,53.95,60,53.95,0);L.light(48.5,53,A,.8,12,'bulb',4.4);
 L.carve(15,45,33,61,s.pipe,0,5);L.carve(22,44,25,45,s.pipe,0,3);for(let k=0;k<7;k++)prop.pipe(L,16+k*2.6,0,60.4,16+k*2.6,5,60.4,.25,P[k%4]);L.light(24,53,[.9,.95,1],.5,10,'bulb',3.6);for(let k=0;k<4;k++)L.sbox(18+k*3.6,0,50,1.6,1.9,.8,[.18,.2,.22],M.metal);prop.tv(L,30.5,0,58,2,1);
 for(let k=0;k<60;k++)L.glow(14+((k*37)%90),1+(k%5)*.4,9+((k*53)%74),[.05,.045,.05],3,-1);
 L.items.push({id:'gift9',x:104.5,y:0,z:10},{id:'gift10',x:31.6,y:0,z:59});L.subject('boilers',74,2,53,16);L.subject('catwalk',48,.5,53,16);L.spot('spot12',74.5,53);
 wayPipes(L);
 L.mobs=[];L.menu=[60,1.7,42.4,80,1.6,42.6];return L}

// ---------- Dead Mall ----------
function buildMall(){const L=newLevel(128,92,{name:'Dead Mall',fog:[.022,.016,.013],dens:.018,amb:[.028,.022,.018]}),s=STY,W=[1,.76,.48],R=rng(55);lift(L,2,40,1);
 L.carve(8,28,120,58,s.mall,0,15);for(let x=16;x<118;x+=14)for(const z of[31,54]){L.fill(x,z,x+1,z+1)}
 for(let x=22;x<118;x+=14){L.light(x,43,W,.95,16,'panel');L.light(x+6,33,W,.6,10,'bulb',5.4)}
 // fountain and tree
 L.carve(56,38,70,48,s.wet,-.5,15);L.carve(60,41,66,45,s.mall,.2,15);prop.tree(L,63,43,.2,9,1);for(const[a,b,c,d]of[[56,38,70,38],[56,48,70,48],[56,38,56,48],[70,38,70,48]])L.box((a+c)/2,.18,(b+d)/2,Math.abs(c-a)||.4,.4,Math.abs(d-b)||.4,[.55,.45,.36],M.concrete);L.lights.push({x:63,z:43,col:[.6,1,.6],I:.8,r:12});
 // south terrace with stairs
 L.carve(8,59,120,73,s.mall,4,15);L.fill(8,58,120,59);for(const x of[30,86]){for(let k=0;k<10;k++)L.carve(x,49+k,x+5,50+k,s.mall,.4*(k+1),15);L.carve(x,59,x+5,60,s.mall,4,15);prop.rail(L,x-.05,49,x-.05,58,1.5);prop.rail(L,x+5.05,49,x+5.05,58,1.5)}prop.rail(L,8,59.05,30,59.05,4);prop.rail(L,35,59.05,86,59.05,4);prop.rail(L,91,59.05,120,59.05,4);for(let x=14;x<118;x+=16)L.light(x,66,W,.8,12,'panel',9);
 const neon=[[1,.15,.2],[.2,.6,1],[.2,1,.45],[1,.6,.1],[.8,.2,1]];
 const store=(x,z,w,d,f,k,north)=>{L.carve(x,z,x+w,z+d,s.store,f,f+4);const dz=north?z+d:z-1;L.carve(x+w/2-2|0,dz,(x+w/2+2)|0,dz+1,s.store,f,f+3);const c=neon[k%5],fz=north?dz+1.12:dz-.12;L.box(x+w/2,f+3.7,fz,w*.6,.6,.12,c,M.glow);L.box(x+w/2,f+3.7,fz+(north?.05:-.05),w*.55,.34,.12,[.03,.02,.03]);for(let q=0;q<5;q++)L.box(x+w/2-w*.2+q*w*.1,f+3.7,fz+(north?.1:-.1),w*.055,.2+.1*(q%2),.1,c,M.glow);L.glow(x+w/2,f+3.7,fz+(north?.5:-.5),c,4,-1);L.lights.push({x:x+w/2,z:fz+(north?1.5:-1.5),col:c,I:.6,r:8});if(k%3)L.light(x+w/2,z+d/2,[1,.95,.85],.6,9,'panel');
  for(const q of[-1,1])L.box(x+w/2+q*(w/4+1),f+1.4,fz,w/2-3,2.4,.05,[.1,.14,.16])};
 for(let k=0;k<7;k++)store(10+k*15,15,12,12,0,k,true);for(let k=0;k<7;k++)store(10+k*15,74,12,12,4,k+2,false);
 for(let k=0;k<14;k++){const x=10+(k%7)*15,f=k<7?0:4,z=k<7?15:74;if(k===2){for(let q=0;q<5;q++){prop.arcade(L,x+1.5+q*2.1,f,z+1,0,neon[q]);prop.arcade(L,x+1.5+q*2.1,f,z+6,0,neon[(q+2)%5])}continue}if(k===5){for(let q=0;q<6;q++)prop.tv(L,x+1.4+q*1.8,f,z+1,0,1);for(let q=0;q<5;q++)prop.tv(L,x+2.3+q*1.8,f+.86,z+1,0,1);continue}if(k===9){for(let q=0;q<12;q++)prop.chair(L,x+2+(q%4)*2.4,f,z+4+(q/4|0)*2.4,0);L.box(x+6,f+2,z+11.9,8,2.6,.1,[.75,.75,.7]);continue}
  for(let q=0;q<4;q++){const c=[R()*.5+.1,R()*.4+.1,R()*.4+.1];L.sbox(x+2+q*2.6,f,z+5,1,1.3,5,[.45,.36,.26],M.wood);for(let e=0;e<6;e++)L.box(x+2+q*2.6,f+1.45,z+3+e*.8,.7,.3,.5,c)}}
 for(const[x,z]of[[22,40],[46,46],[78,40],[104,46],[104,38]]){L.sbox(x,0,z,2.4,.5,2.4,[.45,.36,.28],M.concrete);prop.plant(L,x,.5,z,2.2);prop.sofa(L,x+2.4,0,z,1,[.2,.12,.08],1.8)}for(let k=0;k<8;k++)prop.table(L,44+k%4*4,4,62+(k/4|0)*4.5,1,1);prop.string(L,8.2,8,28.2,119.8,8,28.2,true);prop.string(L,8.2,9,57.8,119.8,9,57.8);prop.gift(L,60.6,.2,41.8,.8,[.55,.07,.07],[.8,.7,.4]);
 L.items.push({id:'gift11',x:20.8,y:4,z:84.8},{id:'gift12',x:101,y:0,z:16});L.subject('fountain',63,4,43,24);L.subject('arcade',46,1.3,17,16);L.subject('tvshop',90,1.4,16,16);L.spot('spot13',63,64);
 L.mobs=[{k:'mannequin',x:32.5,z:18.5},{k:'mannequin',x:106.5,z:22.5},{k:'mannequin',x:60.5,z:66.5},{k:'giant',x:110.5,z:50.5}];L.menu=[36,3.4,52,63,3.4,43];return L}

// ---------- Dreamcore ----------
for(const[k,t]of[['A',0],['B',.25],['C',.5],['D',.75],['E',1]]){const q=(a,b)=>a.map((v,i)=>v+(b[i]-v)*t),w=q([.35,.62,1],[1,.5,.6]),c=q([.3,.55,1],[.95,.46,.68]);STY['lawn1'+k]=sty(w,M.sky,[.26,.6,.1],M.grass,c,M.sky);STY['lawn2'+k]=sty(w,M.sky,[.38,.72,.16],M.grass,c,M.sky);STY['way'+k]=sty(w,M.sky,q([.85,.66,.36],[.3,.29,.31]),M.concrete,c,M.sky);for(const p of['lawn1','lawn2','way'])STY[p+k].bank={w:[.24,.5,.1],wm:M.grass}}
STY.chessW=sty([.35,.62,1],M.sky,[.85,.84,.8],M.concrete,[.3,.55,1],M.sky);STY.chessB=sty([.35,.62,1],M.sky,[.05,.05,.07],M.concrete,[.3,.55,1],M.sky);
// Dreamcore: 240 by 220 metres, no monsters. Blue sky to the north, a pink dawn over the street in the south.
function buildDream(){const L=newLevel(240,220,{name:'Dreamcore',fog:[.36,.55,.85],dens:.0042,amb:[.42,.44,.42],day:1}),s=STY;lift(L,2,100,1);
 L.fogAt=(x,z)=>{const t=clamp((z-128)/36,0,1);return[lerp(.36,.86,t),lerp(.55,.46,t),lerp(.85,.6,t)]};
 const flat=[[26,16,72,62],[82,24,118,60],[128,18,196,54],[40,96,92,132],[150,84,226,132],[30,160,216,204]];
 const hill=(x,z)=>{let h=0;for(const[a,b,r,k]of[[24,82,20,3.6],[100,78,24,4.6],[128,70,22,3.2],[214,34,24,6],[120,112,26,4.2],[24,140,22,4.4],[98,146,20,3],[140,146,22,3.8],[208,148,20,4.4],[76,76,16,2],[214,70,20,3.4]]){const d=Math.hypot(x-a,z-b)/r;if(d<1)h+=k*(1-d*d)**2}for(const[a,b,c,d]of flat){const o=Math.max(a-x,x-c,b-z,z-d);h*=clamp(o/6,0,1)}return h};
 const band=z=>'ABCDE'[clamp(Math.floor((z-124)/9),0,4)],P=[[8,104,40,110],[40,110,92,104],[92,104,140,100],[140,100,150,108],[150,108,224,108],[60,104,56,62],[56,20,56,62],[100,103,100,60],[118,42,130,40],[72,40,82,42],[132,100,134,50],[70,132,76,182],[60,106,70,132],[186,110,182,182],[34,182,214,182],[196,36,206,100]];
 const road=(x,z)=>P.some(([a,b,c,d],k)=>{const vx=c-a,vz=d-b,t=clamp(((x-a)*vx+(z-b)*vz)/(vx*vx+vz*vz),0,1);return Math.hypot(x-a-vx*t,z-b-vz*t)<(k===14?3.4:1.5)});
 for(let z=4;z<216;z++)for(let x=8;x<236;x++){const h=x<13?0:Math.round(hill(x+.5,z+.5)/.2)*.2;L.carve(x,z,x+1,z+1,s[(road(x+.5,z+.5)?'way':(x+Math.floor(z/3)*0>>2)%2?'lawn1':'lawn2')+band(z)],h,34)}
 const y=(x,z)=>L.f[L.i(x,z)],R=rng(8),sph=(x,q,z,w,h,d,c,m)=>L.add(G.sphere,mul(T(x,q,z),S(w,h,d)),c,m),ball=lathe(arc(.5,0,-1.5708,1.5708,3),6),puff=lathe(arc(.5,0,-1.5708,1.5708,5),8),W=[.93,.95,1];
 // the sun hangs from the ceiling and watches the lift
 {const X=104,Z=108,Y=23;sph(X,Y,Z,4,15,15,[1,.72,.12],M.glow);for(let k=0;k<16;k++){const a=k*.3927;L.add(G.cone,mul(mul(T(X+.4,Y+Math.sin(a)*9.6,Z+Math.cos(a)*9.6),RX(1.571-a)),S(.9,k%2?4.6:6.6,3.2)),k%2?[1,.55,.08]:[1,.8,.2],M.glow)}sph(X-1.4,Y,Z,3,13,13,[1,.8,.24],M.glow);for(const q of[-1,1]){sph(X-2.9,Y+1.6,Z+q*2.6,.5,2.6,1.9,[.98,.96,.9],M.glow);sph(X-3.1,Y+1.4,Z+q*2.5,.4,1.3,1,[.02,.015,.01]);sph(X-2.6,Y-1,Z+q*4.2,.6,1.4,1.9,[1,.5,.2],M.glow)}for(let k=0;k<15;k++){const a=.35+k*.174;L.box(X-2.9,Y-1.6-Math.sin(a)*2,Z+Math.cos(a)*2.7,.3,.3,.5,[.4,.16,.02])}L.box(X,33,Z,.06,5,.06,[.8,.8,.8]);L.glow(X-5,Y,Z,[1,.7,.25],26,-1)}
 // clouds on strings
 for(let k=0;k<70;k++){const x=14+R()*216,z=8+R()*204,h=15+R()*11;if(Math.abs(z-108)<13&&x<116)continue;for(let q=0;q<5;q++)L.add(puff,mul(T(x+q*1.7-3.4,h+Math.sin(q*1.7)*.5,z+R()*1.6),S(3.2,1.6+R()*1.2,2.5)),[.74,.78,.86],M.glow);L.box(x,(h+34)/2,z,.03,34-h,.03,[.8,.85,.9])}
 for(let k=0;k<620;k++){const x=10+R()*222,z=6+R()*208,c=[[1,.85,.2],[1,.4,.5],[1,1,1],[.6,.45,1]][k%4],i=L.i(x,z);if(L.s[i].f[1]<.58||flat.slice(0,3).some(f=>x>f[0]&&x<f[2]&&z>f[1]&&z<f[3]))continue;const h=y(x,z);L.box(x,h+.12,z,.03,.24,.03,[.15,.4,.1]);L.box(x,h+.27,z,.17,.05,.17,c,0,k);L.box(x,h+.28,z,.06,.07,.06,[1,.7,.1])}
 for(let k=0;k<64;k++){const x=14+R()*216,z=8+R()*204,h=4.5+R()*3;if(road(x,z)||road(x+2,z)||road(x-2,z)||flat.some(f=>x>f[0]-3&&x<f[2]+3&&z>f[1]-3&&z<f[3]+3))continue;const g=y(x,z);L.add(G.cyl,mul(T(x,g+h*.25,z),S(.6,h*.5,.6)),[.35,.2,.1]);for(let q=0;q<5;q++)sph(x+Math.cos(q*1.26)*1.2,g+h*.62+(q%2)*.8,z+Math.sin(q*1.26)*1.2,3,2.8,3,z>150&&q%2?[.9,.45,.55]:[.2,.5+.04*q,.12]);L.solid(x-.3,z-.3,x+.3,z+.3,g,g+h)}
 const chute=(px,pz,c,b)=>{const w=[.85,.7,.15];L.sbox(px,0,pz,2,1.8,2,b);for(let k=0;k<9;k++)L.box(px+1.3+k*.32,1.7-k*.19,pz,.42,.1,.9,c,0,0,-.53);for(let k=0;k<4;k++)L.sbox(px-1.2-k*.35,0,pz,.36,1.44-k*.4,1,w);for(const q of[-1,1])for(const e of[-1,1])L.box(px+q*.95,2.7,pz+e*.95,.1,1.9,.1,c);L.add(G.cone,mul(T(px,4,pz),S(3.2,1.2,3.2)),c)};
 const swing=(px,pz,b,c)=>{for(const q of[-2,2]){L.box(px+q,1.3,pz-.7,.1,2.8,.1,b,0,0,0,.45);L.box(px+q,1.3,pz+.7,.1,2.8,.1,b,0,0,0,-.45)}L.box(px,2.55,pz,4.2,.1,.1,b);for(const q of[-.9,.9]){for(const e of[-.22,.22])L.box(px+q+e,1.5,pz,.03,2.1,.03,[.5,.5,.5]);L.box(px+q,.45,pz,.56,.06,.26,c)}};
 const carousel=(px,q,pz,rz)=>{const m=mul(T(px,q,pz),RZ(rz)),c=[.8,.12,.1];L.add(G.cyl,mul(m,mul(T(0,.25,0),S(4.4,.18,4.4))),[.85,.7,.15]);for(let k=0;k<8;k++){const a=k*.785;L.add(G.cyl,mul(m,mul(T(Math.cos(a)*1.8,.85,Math.sin(a)*1.8),S(.08,1.2,.08))),c);L.add(G.box,mul(m,mul(mul(T(Math.cos(a)*.9,1.4,Math.sin(a)*.9),RY(-a)),S(1.9,.07,.07))),k%2?c:[.1,.3,.75])}};
 // A Sunny Day: the fenced playground under the sun
 chute(56,118,[.8,.12,.1],[.1,.3,.75]);chute(78,122,[.1,.55,.3],[.8,.3,.5]);swing(66,123,[.1,.3,.75],[.8,.12,.1]);swing(66,128,[.8,.5,.1],[.1,.3,.75]);carousel(80,0,113,0);L.solid(78.2,111.2,81.8,114.8,0,.34);
 for(let k=0;k<3;k++){L.box(48,.6,115+k*3,4,.1,.4,[.1,.3,.75],0,0,.16*(k%2?-1:1));L.box(48,.3,115+k*3,.3,.6,.4,[.8,.12,.1])}for(let x=44;x<90;x+=3.5){if(Math.abs(x-61)<4||Math.abs(x-70)<4)continue;prop.fence(L,x,131,x+3.4,131,[.92,.92,.88])}for(let z=114;z<130;z+=3.5){prop.fence(L,44,z,44,z+3.4,[.92,.92,.88]);prop.fence(L,90,z,90,z+3.4,[.92,.92,.88])}
 // ball pit maze, with a playground tree buried in the middle
 {const pal=[[.9,.15,.15],[.15,.4,.95],[.98,.8,.1],[.15,.75,.35],[.95,.45,.75]],N=8,cz=5,ox=28,oz=18,open=new Set(['4,7,s']),vis=new Set(['0,0']),stk=[[0,0]];while(stk.length){const[a,b]=stk[stk.length-1],o=[[1,0,'e'],[-1,0,'w'],[0,1,'s'],[0,-1,'n']].filter(([p,q])=>a+p>=0&&b+q>=0&&a+p<N&&b+q<N&&!vis.has((a+p)+','+(b+q)));if(!o.length){stk.pop();continue}const[p,q,d]=o[R()*o.length|0];open.add(`${a},${b},${d}`);open.add(`${a+p},${b+q},${{e:'w',w:'e',s:'n',n:'s'}[d]}`);vis.add((a+p)+','+(b+q));stk.push([a+p,b+q])}
  for(const e of['3,3,e','4,3,w','3,4,e','4,4,w','3,3,s','3,4,n','4,3,s','4,4,n','7,4,e','5,7,s','1,1,e','2,1,w','6,5,s','6,6,n'])open.add(e);
  for(let b=0;b<N;b++)for(let a=0;a<N;a++){const x=ox+a*cz,z=oz+b*cz,c=pal[(a*3+b)%5];if(!open.has(`${a},${b},n`))L.sbox(x+cz/2,0,z,cz+.3,1.9,.3,c);if(!open.has(`${a},${b},w`))L.sbox(x,0,z+cz/2,.3,1.9,cz+.3,c);if(b===N-1&&!open.has(`${a},${b},s`))L.sbox(x+cz/2,0,z+cz,cz+.3,1.9,.3,c);if(a===N-1&&!open.has(`${a},${b},e`))L.sbox(x+cz,0,z+cz/2,.3,1.9,cz+.3,c);
   for(let k=0;k<17;k++){const r=.34+R()*.16;L.add(ball,mul(T(x+.5+R()*4,r*.3,z+.5+R()*4),S(r,r,r)),pal[R()*5|0])}}
  L.add(G.cyl,mul(mul(T(48,2.4,38),RZ(.16)),S(1.3,6,1.3)),[.4,.23,.1]);for(let q=0;q<9;q++)sph(47.4+Math.cos(q*1.3)*2,5.6+(q%3)*1.1,38+Math.sin(q*1.3)*2,3,2.6,3,[.14,.5+.04*(q%4),.14]);L.solid(47.4,37.4,48.6,38.6,0,6);L.subject('ballpit',48,3,38,26)}
 // chessboard with half its pieces missing
 for(let j=0;j<8;j++)for(let i=0;i<8;i++)L.carve(84+i*4,26+j*4,88+i*4,30+j*4,(i+j)%2?s.chessB:s.chessW,0,34);
 {const piece=(i,j,k,c,down)=>{const x=86+i*4,z=28+j*4,H=[2.2,3.2,3.4,3.8,4.4,4.8][k],m=down?mul(T(x,.65,z),mul(RY(down),RZ(1.5))):T(x,0,z),A=(g,yy,w,h,q=0)=>L.add(g,mul(m,mul(T(q,yy*H,0),S(w,h,w))),c);A(G.cyl,.05,1.9,.1*H);A(G.cyl,.12,1.5,.06*H);A(G.cone,.42,1.35,.72*H);A(G.cyl,.68,1,.05*H);if(k===0)A(G.sphere,.85,1,1);else if(k===1){A(G.cyl,.84,1.15,.24*H);for(let q=0;q<4;q++)L.add(G.box,mul(m,mul(T(Math.cos(q*1.571)*.42,.99*H,Math.sin(q*1.571)*.42),S(.3,.3,.3))),c)}else if(k===2){A(G.sphere,.84,.95,1.3);L.add(G.box,mul(m,mul(mul(T(.34,.9*H,0),RZ(-.7)),S(.5,.9,.55))),c);A(G.cone,1,.3,.4,-.1)}else if(k===3){A(G.sphere,.84,.9,1.3);A(G.sphere,1,.25,.3)}else{A(G.cyl,.8,.9,.2*H);A(G.sphere,.92,1,.5);if(k===5){A(G.box,1.02,.2,.8);L.add(G.box,mul(m,mul(T(0,1.03*H,0),S(.6,.2,.2))),c)}else for(let q=0;q<6;q++)L.add(G.sphere,mul(m,mul(T(Math.cos(q)*.4,.97*H,Math.sin(q)*.4),S(.24,.24,.24))),c)}
   down?L.solid(x-1.2,z-1.2,x+1.2,z+1.2,0,1.2):L.solid(x-.75,z-.75,x+.75,z+.75,0,H)},w=[.82,.78,.68],b=[.045,.04,.05];
  for(const q of[[0,0,1,w],[2,0,3,w],[4,0,5,w],[6,0,2,w],[1,1,0,w],[3,1,0,w,.8],[6,1,0,w],[7,3,0,w],[4,3,4,w],[0,7,1,b],[1,7,2,b],[3,7,4,b,2],[4,7,5,b],[7,7,1,b],[2,6,0,b],[5,6,0,b],[7,6,0,b,1.1],[3,4,0,b],[1,4,3,b]])piece(...q);L.subject('chess',100,2,42,32)}
 // the hallway of clouds, a bench in it, and a carousel that sank through the floor
 {const wz=x=>36+Math.sin((x-130)*.16)*6;for(let x=130;x<176;x+=1.9)for(const q of[-1,1])for(let k=0;k<3;k++){const z=wz(x)+q*(4.2+R()*.8);sph(x+R(),.7+k*1.5,z,3.3,2.3+R()*.6,2.6,W.map(v=>v*(.8+R()*.12)),M.glow);if(!k)L.solid(x-1,z-.9,x+1.6,z+.9,0,5)}
  const X=152,Z=wz(152)-2.3;for(let k=0;k<4;k++){sph(X-1.2+k*.8,.35,Z,1.2,.7,1.1,[1,1,1],M.glow);sph(X-1.2+k*.8,.95,Z-.5,1.1,.9,.6,[1,1,1],M.glow)}L.solid(X-1.7,Z-.6,X+1.7,Z+.5,0,.6);L.spot('spot17',X,Z+2.6);carousel(186,-.62,38,.2);L.solid(184,36,188,40,0,.5);L.subject('sunk',186,.6,38,18)}
 // stairs that disagree about which way is up; the big one can be climbed
 {const X=146,Z=74,c=[[.95,.6,.7],[.6,.8,.95],[.98,.86,.5],[.65,.9,.7]];const g=y(X,Z),fl=Math.ceil(g/.2)*.2;for(let z=70;z<78;z++)for(let x=140;x<162;x++){const i=L.i(x,z);L.f[i]=x<144?fl:Math.min(fl+.4*Math.max(0,x-143),fl+5.6);L.s[i]=x%2?s.chessW:s.lawn1A}
  for(let z=71;z<77;z++)L.box(159.5,fl+5.62,z+.5,3,.04,1,c[z%4]);prop.door(L,161.4,fl+5.6,74,'x',[.85,.2,.25],2.3);prop.rail(L,157,70.05,162,70.05,fl+5.6);prop.rail(L,157,77.95,162,77.95,fl+5.6);
  for(const[a,b,h,dx,dz,up,k]of[[150,64,9,1,0,1,0],[166,72,14,0,1,-1,1],[156,84,12,-1,0,1,2],[142,82,15,1,0,-1,3],[168,86,8,0,-1,1,0]]){for(let q=0;q<11;q++)L.box(a+dx*q*.7,h+up*q*.42,b+dz*q*.7,dx?.72:2.4,.42,dz?.72:2.4,c[(k+q%2)%4]);const q=11,e=up>0?0:-2.3;L.box(a+dx*(q+.9)*.7,h+up*q*.42,b+dz*(q+.9)*.7,3,.3,3,c[k]);prop.door(L,a+dx*(q+1)*.7,h+up*q*.42+.15+(up>0?0:e-.3),b+dz*(q+1)*.7,dx?'x':'z',c[(k+2)%4],2.2)}L.subject('relativity',156,fl+6,74,34)}
 // farmland: a barn you can walk into, windmills, a water tower, hay
 {const r=[.55,.07,.05],w=[.85,.83,.78],X=176,Z=94;for(const q of[-1,1]){L.sbox(X,0,Z+q*5,14,5,.3,r);for(const e of[-1,1])L.sbox(X+q*7,0,Z+e*3.4,.3,5,3.4,r);L.box(X+q*7,4.4,Z,.3,1.2,4,r);for(let k=0;k<5;k++)L.box(X+q*7,5.4+k*.75,Z,.28,.76,9.6-k*2,r);for(let k=0;k<5;k++)L.box(X,5.4+k*.75,Z+q*(4.75-k),13.8,.78,1.1,[.2,.16,.15]);L.box(X+q*7.18,3.9,Z,.08,.2,4.4,w);for(const e of[-1,1])L.box(X+q*7.18,1.95,Z+e*2.1,.08,3.9,.2,w)}
  for(let k=0;k<7;k++){const hx=X-5+k*1.7;L.add(G.cyl,mul(mul(T(hx,.7,Z-3.6),RX(1.571)),S(1.4,1.5,1.4)),[.8,.62,.2]);L.solid(hx-.6,Z-4.4,hx+.6,Z-2.8,0,1.4)}prop.tv(L,X+4,0,Z+3.6,2,1.3);prop.chair(L,X+4,0,Z+1,0);
  for(const[x,z,h]of[[204,94,13],[216,116,15],[158,124,12]]){L.add(G.cone,mul(T(x,h/2,z),S(4.4,h*1.5,4.4)),w);L.solid(x-1.5,z-1.5,x+1.5,z+1.5,0,h);for(let k=0;k<4;k++){const a=k*1.571+.5,m=mul(T(x-2.1,h*.78,z),RX(a));L.add(G.box,mul(m,mul(T(0,3,0),S(.12,6,.16))),[.4,.25,.12]);for(let q=0;q<6;q++)L.add(G.box,mul(m,mul(T(0,1.4+q*.8,.55),S(.06,.66,1))),[.92,.9,.85])}sph(x-2,h*.78,z,.8,.8,.8,r)}
  L.add(G.cyl,mul(T(222,13,92),S(6,5,6)),[.7,.78,.85]);L.add(G.cone,mul(T(222,16.5,92),S(6.6,2.2,6.6)),r);for(const a of[-1,1])for(const b of[-1,1]){L.box(222+a*2,5.3,92+b*2,.3,10.6,.3,[.5,.5,.52]);L.solid(221.8+a*2,91.8+b*2,222.2+a*2,92.2+b*2,0,10)}for(let k=0;k<14;k++){const x=190+R()*34,z=112+R()*18;L.add(G.cyl,mul(mul(T(x,.7,z),RX(1.571)),S(1.4,1.5,1.4)),[.8,.62,.2]);L.solid(x-.6,z-.7,x+.6,z+.7,0,1.4)}L.subject('farm',190,5,96,44)}
 // the pastel street under a pink dawn
 {const c=[[.95,.62,.68],[.6,.82,.72],[.98,.86,.5],[.62,.74,.95],[.85,.7,.92],[.98,.72,.48]];let k=0;for(const q of[-1,1])for(let x=44;x<210;x+=22){if((q<0&&(Math.abs(x-76)<13&&x>66&&x<80||Math.abs(x-182)<9))){k++;continue}const z=182+q*13,f=-q,a=c[k++%6];L.sbox(x,0,z,12,3.6,8,a,M.siding);for(let e=0;e<7;e++)L.box(x,3.75+e*.36,z,12.8-e*.05,.37,9.4-e*1.35,e%2?[.3,.26,.27]:[.34,.29,.3]);const dz=z+f*4.03;prop.door(L,x,0,dz,'z',c[(k+2)%6].map(v=>v*.7));for(const e of[-3.6,3.6]){L.box(x+e,1.8,dz,2.2,1.5,.06,[1,.86,.55],M.glow);L.box(x+e,1.8,dz+f*.04,.08,1.5,.05,[.95,.95,.92]);L.box(x+e,1.8,dz+f*.04,2.2,.08,.05,[.95,.95,.92]);for(const o of[-1.35,1.35])L.box(x+e+o,1.8,dz,.4,1.7,.1,c[(k+4)%6])}L.box(x+3.6,5.6,z-1.6,.9,2.4,.9,[.5,.25,.2]);L.sbox(x,0,dz+f*.6,2.4,.16,1.2,[.7,.68,.66]);
   for(const e of[-4.4,4.4])prop.fence(L,x+e-1.8,182+q*6.2,x+e+1.8,182+q*6.2,[.93,.92,.9]);L.sbox(x+7.6,0,182+q*5,.16,1.1,.16,[.9,.9,.9]);L.box(x+7.6,1.2,182+q*5,.3,.3,.55,a)}
  for(let x=36;x<214;x+=18){L.add(G.cyl,mul(T(x,4,177.4),S(.24,8,.24)),[.3,.2,.13]);L.box(x,7.4,177.4,.14,.14,2,[.3,.2,.13]);L.solid(x-.12,177.28,x+.12,177.52,0,8);if(x<200)for(const o of[-.8,.8])for(let q=0;q<6;q++){const t=q/6,u=(q+1)/6,sg=v=>7.45-Math.sin(v*Math.PI)*.8;L.box(x+(t+u)*9,(sg(t)+sg(u))/2,177.4+o,3.04,.03,.03,[.05,.05,.05],0,0,Math.atan2(sg(u)-sg(t),3))}}
  for(const o of[-.7,.7]){prop.chair(L,166+o,0,170.6,0,[.9,.9,.92])}L.spot('spot18',166,173.4);L.subject('street2',120,3,182,60)}
 // doors standing by themselves, chairs in the grass, and a television on a hill
 for(const[x,z,c]of[[30,96,[.7,.1,.1]],[118,96,[.1,.25,.7]],[76,68,[.75,.6,.1]],[124,132,[.5,.2,.6]],[206,64,[.1,.5,.3]],[18,170,[.9,.4,.5]],[226,150,[.95,.95,.9]]])prop.door(L,x+.5,y(x,z),z+.5,'z',c,2.3);for(let k=0;k<22;k++){const x=16+R()*210,z=12+R()*140;if(!road(x,z)&&!flat.some(f=>x>f[0]&&x<f[2]&&z>f[1]&&z<f[3]))prop.chair(L,x,y(x,z),z,k%4,[[.8,.2,.2],[.2,.35,.8],[.85,.7,.2]][k%3])}
 {const g=y(214,34);prop.tv(L,214,g,34,3,2);prop.sofa(L,209,y(209,34),34,1,[.65,.12,.1]);L.subject('hilltv',214,g+1,34,20)}
 L.items.push({id:'gift13',x:120.5,y:y(120,112),z:112.5},{id:'gift14',x:208.5,y:y(208,148),z:148.5});L.subject('sun',101,23,108,80);L.subject('playground',62,2,120,30);L.spot('spot14',72,107);
 L.mobs=[];L.menu=[26,3.4,103,100,13,110];return L}

// ---------- Desolate Office ----------
STY.office=sty([.62,.63,.58],M.plaster,[.25,.28,.3],M.carpet,[.6,.61,.57],M.ceil);STY.glass=sty([.36,.42,.44],M.plaster,[.2,.24,.3],M.carpet,[.55,.57,.54],M.ceil);
function buildOffice(){const L=newLevel(112,88,{name:'Desolate Office',fog:[.022,.026,.026],dens:.027,amb:[.036,.041,.04]}),W=[.86,.97,1],R=rng(909);lift(L,2,40,1);
 L.carve(8,8,104,80,STY.office,0,3.1);
 for(const x of[36,68])for(const[a,b]of[[8,20],[24,38],[46,60],[64,80]])L.fill(x,a,x+1,b);for(const z of[27,58])for(const[a,b]of[[8,14],[18,30],[33,50],[55,64],[72,84],[88,104]])L.fill(a,z,b,z+1);
 for(let z=12;z<80;z+=9)for(let x=13;x<104;x+=9){if(!L.open(x,z)||R()<.3)continue;L.light(x,z,W,.72,10,'panel')}
 const desk=(x,z,d,k)=>{const b=prop.grp(L,x,0,z,d),p=[.33,.38,.42];b(0,.7,0,1.6,.05,.75,[.5,.42,.32],M.wood);for(const q of[-.75,.75])b(q,0,0,.06,.7,.7,[.3,.3,.3]);b(0,0,-.45,2.2,1.35,.06,p);b(-1.08,0,.1,.06,1.35,1.1,p);b.s(1.7,.8,.76);if(k%4){b(.1,.75,-.12,.5,.38,.34,[.55,.53,.46]);b(.1,.8,.06,.4,.28,.02,k%5?[.02,.03,.03]:[.1,.35,.3],k%5?0:M.glow)}for(let q=0;q<3;q++)b(-.5+q*.1,.75,.1+q*.03,.21,.012*(q+1),.29,[.8,.8,.76]);const f=[[0,.75],[.75,0],[0,-.75],[-.75,0]][d];prop.chair(L,x+f[0],0,z+f[1],(d+2)%4,[.08,.09,.1],0)};
 let k=0;for(const[x0,z0,nx,nz]of[[12,12,8,5],[42,12,9,5],[74,12,9,5],[42,64,9,5],[74,64,9,5]])for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=x0+i*2.9,z=z0+j*3;if(R()<.18)continue;desk(x,z,j%2?0:2,k++)}
 // meeting room, break area, print room
 prop.table(L,22,0,68,7,2.2);for(let q=0;q<6;q++){prop.chair(L,19+q*1.2,0,66.3,0,[.08,.09,.1]);prop.chair(L,19+q*1.2,0,69.7,2,[.08,.09,.1])}L.box(22,1.7,79.94,4,1.8,.08,[.75,.76,.74]);prop.tv(L,13,.0,76,1,1.2);
 prop.counter(L,14,0,31.4,0,6);prop.fridge(L,19,0,31.4,0);prop.table(L,14,0,36,1.4,1.4);prop.chair(L,14,0,37,2);prop.chair(L,15.2,0,36,3);for(const[x,z]of[[10,54],[34,54],[52,43],[66,43],[98,43],[102,30]])prop.plant(L,x,0,z,1.4);
 for(let q=0;q<5;q++){const b=prop.grp(L,76+q*4,0,31,0);b(0,0,0,1.1,.95,.75,[.62,.62,.58]);b(0,.95,-.05,1.06,.12,.6,[.5,.5,.48]);b(.3,1.07,.25,.3,.03,.14,[.2,.7,.4],M.glow);b.s(1.1,.75,1.1)}for(let q=0;q<70;q++)L.box(74+R()*26,.012+q*.0004,33+R()*20,.22,.01,.3,[.8,.8,.76],0,R()*6);
 for(let q=0;q<7;q++)L.sbox(42+q*1.1,0,56.6,1,1.5,.6,[.4,.43,.42],M.metal);for(const[x,z]of[[50,34],[58,34],[50,50]]){prop.sofa(L,x,0,z,0,[.12,.2,.26])}prop.tree(L,54,41,0,2.7,1);prop.string(L,37.1,2.9,28.1,67.9,2.9,28.1);
 for(let q=0;q<7;q++)prop.win(L,103.94,1.7,12+q*10,'x',3,1.6);
 L.items.push({id:'gift15',x:102.6,y:0,z:78.4},{id:'gift16',x:10,y:0,z:78.4});L.subject('meeting',22,1,68);L.subject('copiers',84,1,31);L.spot('spot15',54,45);
 L.mobs=[{k:'misprint',x:88.5,z:44.5,way:[[88,44],[100,56],[86,60],[70,62],[38,62],[38,43],[60,44],[72,25],[102,25]]}];L.menu=[40,1.6,43,70,1.4,43.5];return L}

// ---------- Empty Studio ----------
STY.oak=sty([.8,.79,.74],M.plaster,[.5,.31,.14],M.wood,[.7,.69,.64],M.ceil);STY.green=sty([.76,.75,.7],M.plaster,[.12,.25,.12],M.carpet,[.66,.65,.6],M.ceil);STY.set=sty([.46,.45,.42],M.plaster,[.1,.21,.1],M.carpet,[.07,.07,.07],M.ceil);STY.facade=sty([.62,.6,.54],M.siding,[.2,.18,.16],M.concrete,[.07,.07,.07],M.ceil,{opaque:1});
prop.speaker=(L,x,z,d,h=1.5,y=0)=>{const b=prop.grp(L,x,y,z,d),k=[.035,.034,.036];b(0,0,0,.72,h,.62,k);b(0,.03,.3,.64,h-.06,.03,[.055,.055,.058]);for(let q=0;q<(h>1.2?2:1);q++){const yy=h*.27+q*.52;b.g('sphere',0,yy,.31,.5,.5,.09,[.09,.09,.095]);b.g('sphere',0,yy,.345,.2,.2,.07,[.02,.02,.02])}b.g('sphere',0,h-.2,.32,.16,.16,.06,[.12,.12,.13]);b.s(.72,.62,h)};
function buildStudio(){const L=newLevel(112,92,{name:'Empty Studio',fog:[.026,.024,.02],dens:.02,amb:[.085,.082,.073]}),s=STY,W=[1,.96,.86],D=[1,.1,.06],R=rng(313);lift(L,2,40,1);
 L.carve(8,34,20,53,s.oak,0,3.3);L.light(14,38,W,.8,10,'panel');L.light(14,48,W,.8,10,'panel');
 // the room of speakers, with a mirror along one wall
 L.carve(21,28,48,58,s.oak,0,5);for(const z of[37,48])L.carve(20,z,21,z+3,s.oak,0,2.5);for(const[x,z]of[[28,35],[41,35],[28,50],[41,50],[34,43]])L.light(x,z,W,.82,12,'panel');
 for(let k=0;k<24;k++){const x=23.5+(k%6)*4.3+R()*1.4,z=31+(k/6|0)*6.6+R()*2.2;if(Math.abs(z-43)<1.8&&x>43||x>45.5||(z>53.5&&x>28&&x<33))continue;const q=R()*4|0;const hh=R()<.35?.9:1.55;prop.speaker(L,x,z,q,hh);if(R()<.3)prop.speaker(L,x,z,q,.9,hh)}
 for(let k=0;k<6;k++)L.box(24+k*4,1.7,28.05,3.8,2.9,.08,[.55,.62,.64],M.metal);L.box(34.4,.2,28.2,24.4,.14,.2,[.4,.25,.12],M.wood);
 for(let k=0;k<30;k++)L.box(24+R()*20,.015,31+R()*24,1.2+R()*2,.03,.035,[.03,.03,.03],0,R()*6);
 // green corridor joining everything
 L.carve(48,41,106,45,s.green,0,3);for(let x=54;x<104;x+=10)L.light(x,43,W,.66,9,'panel');for(const x of[56,66,78,90])prop.pic(L,x,1.6,44.95,'z',[[.4,.3,.2],[.2,.3,.36],[.4,.16,.12],[.24,.3,.18]][(x/2|0)%4],1.1,.8);
 // playroom
 L.carve(50,16,71,40,s.oak,0,4);L.carve(58,40,60,41,s.oak,0,2.4);L.light(56,23,W,.8,12,'panel');L.light(65,33,W,.75,12,'panel');prop.rug(L,60,0,28,9,7,[.12,.2,.4]);prop.rug(L,55,0,35,4,3,[.45,.12,.1]);
 const C=[[.7,.1,.08],[.1,.3,.7],[.8,.6,.1],[.1,.45,.18]];for(let k=0;k<26;k++){const a=.3+R()*.35;L.box(56+R()*9,a/2,23+R()*9,a,a,a,C[k%4],0,R()*3)}L.sbox(66,0,20,1.6,1.5,1.6,C[1]);for(let k=0;k<8;k++)L.box(66,1.4-k*.17,21.1+k*.3,.9,.09,.42,C[2],0,0,0,.52);for(let k=0;k<3;k++)L.sbox(66,0,19-k*.32,.9,1.1-k*.36,.32,C[0]);
 for(let k=0;k<5;k++)prop.chair(L,52+k*1.5,0,18.2,0,C[k%4]);prop.tv(L,51.2,0,28,1,1.3);for(let k=0;k<9;k++)L.add(G.sphere,mul(T(68+R()*2,.2,35+R()*4),S(.4,.4,.4)),C[k%4]);
 // indoor street of house fronts, lit red from inside
 L.carve(52,48,96,82,s.set,0,9);L.carve(60,45,63,48,s.green,0,2.8);
 for(const[a,b,c,d]of[[54,50,59,60],[54,64,59,76],[68,58,78,66],[84,50,94,58],[84,64,94,76]]){L.carve(a,b,c,d,s.facade,4.2,9);const mx=(a+c)/2,mz=(b+d)/2;for(const q of[-1,1])L.box(mx,5.4,mz+q*(d-b)/4,c-a+.7,.22,(d-b)/2*1.17,[.13,.1,.09],M.siding,0,0,q*.42);
  for(const e of[-1,1]){const x=e<0?a-.04:c+.04;if(!L.open(e<0?a-1:c+1,mz))continue;prop.door(L,x,0,mz,'x',[.32,.3,.27]);for(const q of[-.3,.3]){L.box(x,1.8,mz+q*(d-b),.08,1.3,1.3,[1,.08,.05],M.glow);L.box(x+e*.05,1.8,mz+q*(d-b),.05,1.3,.07,[.6,.58,.5]);L.box(x+e*.05,1.8,mz+q*(d-b),.05,.07,1.3,[.6,.58,.5]);L.glow(x+e*.3,1.8,mz+q*(d-b),[.8,.06,.04],2.2,-1)}L.lights.push({x:x+e*1.3,z:mz,col:D,I:.85,r:9})}}
 L.light(73,53,W,.5,12,'panel');L.light(64,72,W,.42,11,'panel');L.light(80,79,W,.35,10,'panel');prop.fence(L,62,62,66,62,[.7,.68,.6]);prop.fence(L,79,69,83,69,[.7,.68,.6]);prop.tree(L,64.5,79,0,3.6);prop.tree(L,81,49.6,0,3);for(let k=0;k<4;k++)prop.speaker(L,70+k*1.1,80.8,2,1.55);
 // office space, where it likes to stand
 L.carve(76,10,106,40,s.oak,0,3.2);L.carve(86,40,89,41,s.oak,0,2.6);for(const[a,b,c,d]of[[85,10,86,17],[85,21,86,31],[95,17,96,29],[95,33,96,40]])L.fill(a,b,c,d);for(const[x,z]of[[80,15],[80,34],[90,25],[101,15],[101,34]])L.light(x,z,W,x===90?.45:.72,11,'panel');
 for(const[x,z,d]of[[79,20,1],[79,24,1],[90,13,0],[100,20,3],[100,25,3],[90,36,2],[103,37,2]]){prop.table(L,x,0,z,1.6,.9);L.box(x,.98,z,.5,.4,.36,[.5,.48,.42]);prop.chair(L,x+[0,1,0,-1][d],0,z+[1,0,-1,0][d],(d+2)%4,[.1,.1,.11],0)}for(const[x,z]of[[77,38.8],[104.8,11],[94,39]])prop.plant(L,x,0,z,1.5);prop.sofa(L,90,0,18.6,0,[.14,.22,.16]);prop.lamp(L,92,18.6,0);
 // crawl ways: low enough for you, too low for it
 L.carve(71,30,76,32,s.oak,0,1.25);L.carve(29,58,31,63,s.oak,0,1.25);L.carve(24,63,39,73,s.oak,0,3);L.light(31,68,[1,.7,.4],.6,9,'bulb',2.7);prop.speaker(L,26,71.6,1,1.55);prop.tv(L,37.8,0,68,3,1.3);prop.sofa(L,34,0,68,1,[.3,.2,.14]);L.carve(39,66,52,68,s.oak,0,1.25);
 L.carve(96,41,106,82,s.oak,0,3.6);for(const z of[52,64,76])L.light(101,z,W,.55,11,'panel');for(let k=0;k<5;k++)prop.win(L,105.94,1.8,50+k*6.5,'x',2.4,1.9);L.box(96,3.55,60,.2,.1,4,[.7,.7,.66]);
 L.items.push({id:'gift17',x:26,y:0,z:65},{id:'gift18',x:104.6,y:0,z:80.6});L.subject('speakers',34,1.2,43,16);L.subject('fronts',78,1.9,62,20);L.subject('playroom',62,1,27,16);L.spot('spot16',73,54.5);
 L.mobs=[{k:'still',x:90.5,z:30.5,way:[[90,28],[80,28],[88,36],[101,29],[101,60],[80,43],[90,14],[73,55],[90,30],[101,43],[62,43]]}];L.menu=[24,1.7,55,38,1.5,38];return L}
