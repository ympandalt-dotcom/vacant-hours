// ---------- Play as your Roblox avatar ----------
// Type a username and the game looks up that player's public pictures and body colours, then wraps them around the block figure:
// the front view becomes the face, hair, hats and clothes, and the back is worked out from it.
// Browsers may not ask roblox.com directly, so the lookup goes through roproxy.com. Only the username is sent.
const RB={list:new Map(),host:'.roproxy.com',ok:n=>typeof n==='string'&&/^[A-Za-z0-9_]{3,20}$/.test(n)};
const rbKey=n=>n.toLowerCase();
async function rbGet(u,o){let e;for(let k=0;k<3;k++){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),12000),r=await fetch(u,{...o,signal:c.signal});clearTimeout(t);if(r.ok)return r;e=r.status;if(r.status<429&&r.status!==408)break}catch(x){e='net'}await new Promise(r=>setTimeout(r,900*(k+1)))}throw e}
async function rbPic(kind,id,size){for(let k=0;k<6;k++){const d=(await(await rbGet(`https://thumbnails${RB.host}/v1/users/${kind}?userIds=${id}&size=${size}&format=Png&isCircular=false`)).json()).data[0];if(d&&d.state==='Completed')return rbPixels(await createImageBitmap(await(await rbGet(d.imageUrl)).blob()));if(d&&d.state==='Blocked')throw'blocked';await new Promise(r=>setTimeout(r,1500))}throw'net'}
// the small round picture for the menu
async function rbFace(id){for(let k=0;k<5;k++){const d=(await(await rbGet(`https://thumbnails${RB.host}/v1/users/avatar-headshot?userIds=${id}&size=100x100&format=Png&isCircular=false`)).json()).data[0];if(d&&d.state==='Completed'){const c=document.createElement('canvas');c.width=c.height=100;const x=c.getContext('2d');x.drawImage(await createImageBitmap(await(await rbGet(d.imageUrl)).blob()),0,0,100,100);return c.toDataURL('image/png')}await new Promise(r=>setTimeout(r,1200))}return''}
const rbPixels=(im,n=420)=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,n,n);return x.getImageData(0,0,n,n).data};
// asks for an avatar. Until it is ready (or if it fails) the ordinary skin is used
function rbWant(name){if(!RB_WEB||!RB.ok(name))return null;const k=rbKey(name);let a=RB.list.get(k);if(a){if(a.state==='bad'&&a.why==='net'&&performance.now()-a.at>30000){RB.list.delete(k);return rbWant(name)}a.used=performance.now();return a}
 a={name,state:'wait',used:performance.now()};RB.list.set(k,a);
 a.job=(async()=>{const mine=()=>sv.rb&&rbKey(sv.rb)===k,c=mine()&&!RB.fresh?await boxGet('rb:'+k):null;RB.fresh=false;let on=false;
  // your own avatar is kept on this device, so it is there at once next time, even without a connection
  if(c&&c.bust&&c.full&&c.info)try{a.name=c.name;rbBuild(a,k,c.bust,c.full,c.info);a.state='ok';on=true;if(RB.on)RB.on(a);if(Date.now()-c.at<864e5)return}catch(e){on=false}
  try{const n=(await(await rbGet(`https://users${RB.host}/v1/usernames/users`,{method:'POST',body:JSON.stringify({usernames:[name],excludeBannedUsers:true})})).json()).data[0];if(!n)throw'none';a.name=n.name;
   const[bust,full,info,face]=await Promise.all([rbPic('avatar-bust',n.id,'420x420'),rbPic('avatar',n.id,'420x420'),rbGet(`https://avatar${RB.host}/v2/avatar/users/${n.id}/avatar`).then(r=>r.json()),mine()?rbFace(n.id).catch(()=>''):'']);
   if(!on){rbBuild(a,k,bust,full,info);a.state='ok'}if(mine()){if(face)sv.rbp=face;save();boxPut('rb:'+k,{at:Date.now(),name:n.name,bust,full,info})}}catch(e){if(!on)throw e}})()
  .catch(e=>{a.state='bad';a.why=e==='none'||e==='blocked'?e:'net';a.at=performance.now()}).then(()=>{if(RB.on)RB.on(a)});
 // keep only the last dozen in memory
 if(RB.list.size>14){const old=[...RB.list].filter(([q,v])=>v.k&&q!==k&&performance.now()-v.used>20000).sort((x,y)=>x[1].used-y[1].used)[0];if(old){gl.deleteTexture(old[1].tex);for(const m of Object.values(old[1].k.rb))if(DG[m]){gl.deleteBuffer(DG[m].b);delete DG[m]}RB.list.delete(old[0])}}
 return a}
const rbSkin=(name,coat)=>{const a=name&&rbWant(name);return a&&a.k||skinOf(coat)};
const AT=1024,AH=512; // the sheet: front 0..420, back 420..840, strips from 848
function rbBuild(a,key,bust,full,info){const N=420,S=new Uint8Array(AT*AH*4),col=info.bodyColor3s||{},hex=h=>h?[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]:[160,150,140];
 const A=(d,x,y)=>x<0||y<0||x>=N||y>=N?0:d[(y*N+x)*4+3],P=(d,x,y)=>{const i=(y*N+x)*4;return[d[i],d[i+1],d[i+2]]},put=(x,y,c,al=255)=>{const i=(y*AT+x)*4;S[i]=c[0];S[i+1]=c[1];S[i+2]=c[2];S[i+3]=al};
 const mid=l=>{if(!l.length)return null;l.sort((p,q)=>p[0]+p[1]+p[2]-q[0]-q[1]-q[2]);return l[l.length>>1]};
 // the unbroken stretch of picture around the middle of a row
 const run=(y,c=210)=>{let x=c;if(A(bust,x,y)<128){let f=-1;for(let q=1;q<70&&f<0;q++)f=A(bust,c-q,y)>127?c-q:A(bust,c+q,y)>127?c+q:-1;if(f<0)return[c,c];x=f}let l=x,r=x;while(A(bust,l-1,y)>127)l--;while(A(bust,r+1,y)>127)r++;return[l,r]};
 const r6=info.playerAvatarType==='R6';
 // where the shoulders start: the row where the outline suddenly gets wide and stays wide
 let neck=0;for(let y=205;y<272&&!neck;y++){const w=q=>{const[l,r]=run(q);return r-l};if(w(y+5)-w(y-5)>70&&w(y+14)>=w(y+5)-20)neck=y+1}if(!neck)neck=r6?222:240;
 // the torso: a gap between arms and body gives its edges, otherwise it is half of the whole width
 let tl,tr;if(r6){tl=90;tr=321}else{const L=[],R=[];let wide=0;for(let y=neck+50;y<402;y+=4){const[l,r]=run(y);if(r-l<175&&r-l>70){L.push(l);R.push(r)}wide=Math.max(wide,r-l)}const md=l=>l.sort((p,q)=>p-q)[l.length>>1];if(L.length>5){tl=md(L);tr=md(R)}else{const[l,r]=run(Math.min(400,neck+70)),w=Math.min(280,r-l);tl=(l+r)/2-w/4|0;tr=(l+r)/2+w/4|0}}
 const cx=(tl+tr)/2,tw=tr-tl,bt=info.scales&&!r6?1+.55*(info.scales.bodyType||0):1,tb=Math.min(N-1,Math.round(neck+tw*bt)),U=2/tw; // U: figure units in one pixel
 // row by row colours, for the sides and backs
 const band=(d,x0,x1,y0,y1,n,fall)=>{const o=[];let last=null;for(let k=0;k<n;k++){const l=[],a0=y0+(y1-y0)*k/n|0,a1=Math.max(a0+1,y0+(y1-y0)*(k+1)/n|0);for(let y=a0;y<a1;y++)for(let x=x0|0;x<x1;x+=2)if(A(d,x,y)>200)l.push(P(d,x,y));const c=l.length>3?mid(l):null;o.push(c||last);last=c||last}const f=o.find(c=>c)||fall;return o.map(c=>c||f)};
 const strip=(x,w,o)=>{for(let y=0;y<256;y++)for(let q=0;q<w;q++)put(x+q,y,o[y*o.length/256|0])};
 const T1=band(bust,tl+6,tr-6,neck+4,tb,64,hex(col.torsoColor3));strip(848,8,T1);
 // front of the torso, holes filled from its strip
 for(let y=0;y<256;y++)for(let x=0;x<128;x++){const X=tl+(tr-tl)*(x+.5)/128|0,Y=neck+2+(tb-neck-2)*(y+.5)/256|0;put(896+x,y,A(bust,X,Y)>200?P(bust,X,Y):T1[y>>2])}
 // arms
 const arm=(x0,x1,c)=>{let e=N-1;for(;e>neck+60;e--){let n=0;for(let x=x0;x<x1;x+=2)if(A(bust,x|0,e)>200)n++;if(n>4)break}const d=e-neck,y1=r6?N-1:e;let o=band(bust,x0,x1,neck+6,y1,48,c);if(r6){const vis=(N-neck)/tw,m=Math.max(1,Math.round(48*Math.min(1,1/Math.max(vis,.01))));o=Array.from({length:48},(_,k)=>o[Math.min(47,Math.round(k*m/48*1))])}return o};
 strip(864,8,arm(Math.max(0,tl-tw*.55),tl-4,hex(col.rightArmColor3)));strip(872,8,arm(tr+4,Math.min(N,tr+tw*.55),hex(col.leftArmColor3)));
 // legs, from the whole-body picture: its lowest part
 {let t=0,b=N-1;const any=y=>{let n=0;for(let x=0;x<N;x+=2)if(A(full,x,y)>200)n++;return n>4};while(t<N-1&&!any(t))t++;while(b>0&&!any(b))b--;const h=(b-t)*(r6?.31:.28);strip(880,8,band(full,0,N,b-h,b,32,hex(col.leftLegColor3)))}
 // head picture and the same seen from behind
 const top=y=>Math.max(0,y),hw=(()=>{const q=[];for(let y=Math.round(neck-1/U);y<neck-.35/U;y+=2){const[l,r]=run(y,Math.round(cx));q.push((r-l)/2)}q.sort((a,b)=>a-b);return Math.round(clamp(q[q.length>>1]||0,.6/U,1.1/U))})(),hx0=Math.round(cx-hw),hx1=Math.round(cx+hw);
 // one colour for the back of the head: hair if there is any, skin if the sides show skin, otherwise whatever covers it (a hood, a mask)
 const edge=y=>{let xa=hx0,xb=hx1;while(xa<cx&&A(bust,xa,y)<200)xa++;while(xb>cx&&A(bust,xb,y)<200)xb--;if(xb-xa<16)return null;const f=(x,d)=>{const q=[];for(let k=4;k<13;k++)if(A(bust,x+d*k,y)>200)q.push(P(bust,x+d*k,y));return mid(q)},l=f(xa,1),r=f(xb,-1);return l||r?{a:xa+5,b:xb-5,l:l||r,r:r||l}:null};
 const skin=hex(col.headColor3),far=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),near3=p=>{const m=Math.max(.35,(p[0]+p[1]+p[2])/(skin[0]+skin[1]+skin[2]+1));return far(p.map(v=>v/m),skin)<48&&m<1.3},fy=Math.round(neck-1.55*hw),sides=[],tops=[];for(let y=Math.round(neck-2*hw);y<neck-.45*hw;y++){const e=edge(y);if(e){sides.push(e.l,e.r);if(y<neck-.95*hw&&y>neck-1.65*hw)tops.push(e.l,e.r)}}
 const hair=(info.assets||[]).some(q=>/Hair/.test(q.assetType&&q.assetType.name||'')),not=sides.filter(p=>!near3(p)),lit=c=>c[0]+c[1]+c[2]>90&&c[0]+c[1]+c[2]<640;let nape=skin;if(hair){const q=tops.filter(p=>!near3(p));if(q.length>6)nape=mid(q)}else if(sides.length&&sides.length-not.length<sides.length*.2)nape=mid(not);
 for(let y=0;y<N;y++){let l=null;if(y>neck-4*hw&&y<=neck+4){l=edge(y);if(l&&y>fy){const k=.93-.14*(y-fy)/(neck-fy),w=Math.min(1,(y-fy)/(.2*hw)),m=c=>c.map((v,i)=>v+(nape[i]*k-v)*w);l.l=m(l.l);l.r=m(l.r);const h=w>=1?0:5;l.a-=h;l.b+=h}}
  for(let x=0;x<N;x++){const c=P(bust,x,y),al=A(bust,x,y);put(x,y,c,al);let q=c;if(l&&x>l.a&&x<l.b){const t=(x-l.a)/(l.b-l.a);q=l.l.map((v,i)=>v+(l.r[i]-v)*t)}put(N+x,y,q,al)}}
 // smooth the back of the head from row to row
 for(let p=0;p<2;p++)for(let y=Math.max(4,neck-4*hw+4);y<neck;y++)for(let x=hx0+6;x<hx1-6;x++){const i=(y*AT+N+x)*4;if(S[i+3]<200)continue;for(let c=0;c<3;c++){let s=0,n=0;for(let k=-3;k<4;k++){const j=i+k*AT*4;if(S[j+3]>200){s+=S[j+c];n++}}S[i+c]=s/n}}
 // colour bleeds a little past the outline so the cut edge is clean
 for(let p=0;p<3;p++){const o=[];for(let y=1;y<N-1;y++)for(let x=1;x<2*N-1;x++){const i=(y*AT+x)*4;if(S[i+3]>40||S[i]+S[i+1]+S[i+2]>0&&S[i+3]===1)continue;for(const j of[i-4,i+4,i-AT*4,i+AT*4])if(S[j+3]>40||S[j+3]===1){o.push(i,S[j],S[j+1],S[j+2]);break}}for(let k=0;k<o.length;k+=4){S[o[k]]=o[k+1];S[o[k]+1]=o[k+2];S[o[k]+2]=o[k+3];if(S[o[k]+3]<2)S[o[k]+3]=1}}
 // how far each point is from the outline: that becomes its thickness
 const G2=140,D=new Float32Array(G2*G2),g=N/G2,yn=Math.min(G2-1,Math.ceil((neck+6)/g));for(let y=0;y<G2;y++)for(let x=0;x<G2;x++)D[y*G2+x]=A(bust,x*g+1|0,y*g+1|0)>110?1e4:0;
 for(const s of[1,-1])for(let n=0;n<G2*G2;n++){const i=s>0?n:G2*G2-1-n,x=i%G2,y=i/G2|0;if(!D[i])continue;for(const[a1,b1,w]of[[-1,0,1],[0,-1,1],[-1,-1,1.414],[1,-1,1.414]]){const X=x+a1*s,Y=y+b1*s;D[i]=Math.min(D[i],(X<0||Y<0||X>=G2||Y>=G2?(Y<0||X<0||X>=G2?0:1e4):D[Y*G2+X])+w)}}
 const u=.335,px=x=>(x*g-cx)*U*u,py=y=>((neck-y*g)*U-.62)*u,hz=[];for(let y=0;y<=yn;y++)for(let x=0;x<G2;x++){const d=Math.max(0,D[y*G2+x]-.6)*g*U,off=Math.abs((x*g-cx)*U),R=lerp(.56,.14,st01(.78,1.05,off)),q=Math.min(1,d/R);hz.push(R*Math.sqrt(1-(1-q)*(1-q))*u)}
 const v=[],Z=(x,y)=>hz[clamp(y,0,yn)*G2+clamp(x,0,G2-1)],V=(x,y,s)=>{const dx=(Z(x+1,y)-Z(x-1,y))/(2*g*U*u),dy=(Z(x,y-1)-Z(x,y+1))/(2*g*U*u),l=Math.hypot(dx,dy,1);v.push(px(x),py(y),s*Z(x,y),-dx/l,-dy/l,s/l,1,1,1,20,((s>0?0:N)+x*g+1)/AT,(y*g+1)/AH)};
 const st=2;for(let y=0;y+st<=yn;y+=st)for(let x=0;x+st<G2;x+=st){let on=0;for(let j=0;j<=st;j++)for(let i=0;i<=st;i++)if(D[(y+j)*G2+x+i])on=1;if(!on)continue;for(const s of[1,-1]){const c=[[x,y],[x+st,y],[x+st,y+st],[x,y+st]];for(const k of s>0?[0,3,2,0,2,1]:[0,1,2,0,2,3])V(c[k][0],c[k][1],s)}}
 // boxes with a picture on every side
 const uv=(x,w)=>[(x+.5)/AT,(x+w-.5)/AT],box=(y0,y1,w,d,F,sd,h=0)=>{const o=[],X=w/2,Zz=d/2,f=(pts,n,[a0,a1],t0=.5,t1=255.5)=>{const q=[[a0,t0],[a1,t0],[a1,t1],[a0,t1]];for(const k of[0,3,2,0,2,1])o.push(...pts[k],...n,1,1,1,20,q[k][0],q[k][1]/AH)};
  f([[-X,y1,Zz],[X,y1,Zz],[X,y0,Zz],[-X,y0,Zz]],[0,0,1],F);f([[X,y1,-Zz],[-X,y1,-Zz],[-X,y0,-Zz],[X,y0,-Zz]],[0,0,-1],sd);f([[X,y1,Zz],[X,y1,-Zz],[X,y0,-Zz],[X,y0,Zz]],[1,0,0],sd);f([[-X,y1,-Zz],[-X,y1,Zz],[-X,y0,Zz],[-X,y0,-Zz]],[-1,0,0],sd);f([[-X,y1,-Zz],[X,y1,-Zz],[X,y1,Zz],[-X,y1,Zz]],[0,1,0],sd,2,6);f([[-X,y0,Zz],[X,y0,Zz],[X,y0,-Zz],[-X,y0,-Zz]],[0,-1,0],sd,250,254);return mesh(o)};
 const s1=uv(848,8),ar=uv(864,8),al=uv(872,8),lg=uv(880,8),K='rb_'+key+'_',w=u*.985;DG[K+'h']=mesh(v);DG[K+'t']=box(0,u*2,u*2,u,uv(896,128),s1);DG[K+'r']=box(-u*1.715,u*.275,w,w,ar,ar);DG[K+'l']=box(-u*1.715,u*.275,w,w,al,al);DG[K+'g']=box(-u*2,0,w,w,lg,lg);
 a.tex=texture();gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,AT,AH,0,gl.RGBA,gl.UNSIGNED_BYTE,S);
 const lin=c=>c.map(q=>Math.pow(q/255,2)*1.35);a.k={t:lin(T1[30]),l:lin(hex(col.leftArmColor3)),h:lin(hex(col.headColor3)),s:lin(hex(col.leftLegColor3)),rb:{h:K+'h',t:K+'t',r:K+'r',l:K+'l',g:K+'g'},tex:a.tex};a.dbg={neck,tl,tr,tb,S}}
// draws one piece with this avatar's own picture sheet
function rbPart(k,p,m,b=1){if(part.dry)return;gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,k.tex);gl.activeTexture(gl.TEXTURE0);part(k.rb[p],m,[b,b,b],-1);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,modTex);gl.activeTexture(gl.TEXTURE0)}
