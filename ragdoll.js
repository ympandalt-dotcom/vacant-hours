// ---------- Shot ----------
// The Nutcracker does not jump at the screen. The shot throws you and your body goes limp: a small loose-joint simulation of the block figure.
let rag=null;
function shotDown(s){if(busy)return;busy=true;pl.emote=null;const u=.335,l=Math.hypot(s.vx,s.vz)||1,d=[s.vx/l,s.vz/l];tellDeath('nutcracker',null,d);const m=mul(T(pl.x,pl.y+(pl.lift||0),pl.z),RY(pl.face+Math.PI)),pt=(x,y,z)=>{const p=[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];return{p,o:p.slice()}};
 const hip=u*2,sh=u*3.72,P=[pt(u,hip,0),pt(-u,hip,0),pt(u,sh,0),pt(-u,sh,0),pt(0,u*2.9,-u),pt(0,u*4.62,0),pt(u*1.5,sh-u*1.6,.05),pt(-u*1.5,sh-u*1.6,-.05),pt(u*.5,.06,-.08),pt(-u*.5,.06,.1)],D=(a,b,k=1,min=0)=>[a,b,Math.hypot(...P[a].p.map((v,i)=>v-P[b].p[i])),k,min];
 // 0-1 hips, 2-3 shoulders, 4 chest front, 5 head, 6-7 hands, 8-9 feet
 const J=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)J.push(D(a,b));J.push(D(5,2),D(5,3),D(5,4,.35),[6,2,u*1.75,1,0],[7,3,u*1.75,1,0],[8,0,u*2,1,0],[9,1,u*2,1,0],[6,1,u*1.2,.5,1],[7,0,u*1.2,.5,1],[8,9,u*.7,.6,1],[8,3,u*2.3,.5,1],[9,2,u*2.3,.5,1],[6,7,u*1.1,.5,1]);
 rag={P,J,t:0,acc:0,sd:Math.random()};
 // the hit: hard in the chest, so the top goes first and the feet follow
 const kick=(i,f,up)=>{P[i].o[0]-=d[0]*f;P[i].o[2]-=d[1]*f;P[i].o[1]-=up};const side=(Math.random()-.5)*.03;for(const i of[2,3,4])kick(i,.085+(i===2?side:i===3?-side:0),.022);kick(5,.06,.03);for(const i of[0,1])kick(i,.045,.03);for(const i of[6,7])kick(i,.02,.05);for(const i of[8,9])kick(i,.005,.01);const v=pl.sp/60*.8;for(const q of P){q.o[0]-=(pl.mx||0)*v*.4;q.o[2]-=(pl.mz||0)*v*.4}
 burst(420,.8,1,.16,'lowpass');burst(90,1,1,.3,'lowpass');tone(70,.5,.35);document.body.classList.add('shot');setTimeout(noSignal,2100);
 const dest=inFestive()?'festive':L.key;setTimeout(()=>{rag=null;myMad=0;$('nosig').hidden=true;document.body.classList.remove('shot');load(dest);cam.d=0;dark(0);busy=false},2100+LOST)}
function ragTick(dt){const R=rag;if(!R)return;R.t+=dt;R.acc=Math.min(.1,R.acc+dt);const u=.335,rad=[.17,.17,.17,.17,.17,.2,.16,.16,.14,.14];
 while(R.acc>=1/60){R.acc-=1/60;for(const q of R.P)for(let i=0;i<3;i++){const v=(q.p[i]-q.o[i])*.992;q.o[i]=q.p[i];q.p[i]+=v-(i===1?9.8*1.5/3600:0)}
  for(let it=0;it<9;it++){for(const[a,b,l,k,min]of R.J){const A=R.P[a].p,B=R.P[b].p,x=B[0]-A[0],y=B[1]-A[1],z=B[2]-A[2],d=Math.hypot(x,y,z)||1e-5;if(min&&d>=l)continue;const f=(d-l)/d*.5*k;A[0]+=x*f;A[1]+=y*f;A[2]+=z*f;B[0]-=x*f;B[1]-=y*f;B[2]-=z*f}
   R.P.forEach((q,n)=>{const r=rad[n];let c=cell(q.p[0],q.p[2]);const wall=c<0||L.s[c].opaque||L.f[c]>q.p[1]+.35;if(wall){const ok=(x,z)=>{const j=cell(x,z);return j>=0&&!L.s[j].opaque&&L.f[j]<=q.p[1]+.35};if(ok(q.p[0],q.o[2]))q.p[2]=q.o[2];else if(ok(q.o[0],q.p[2]))q.p[0]=q.o[0];else{q.p[0]=q.o[0];q.p[2]=q.o[2]}c=cell(q.p[0],q.p[2]);if(c<0)return}
    const g=L.f[c]+r;if(q.p[1]<g){if(it===0&&!q.hit&&q.o[1]-q.p[1]>.03){q.hit=1;burst(150,.8,.35,.14,'lowpass')}q.p[1]=g;const fr=.35;q.o[0]+=(q.p[0]-q.o[0])*fr;q.o[2]+=(q.p[2]-q.o[2])*fr;q.o[1]=Math.max(q.o[1],g-.004)}})}}
 // the camera keeps following the body
 const P=R.P,X=(P[0].p[0]+P[1].p[0]+P[2].p[0]+P[3].p[0])/4,Z=(P[0].p[2]+P[1].p[2]+P[2].p[2]+P[3].p[2])/4;if(cell(X,Z)>=0){pl.x=X;pl.z=Z}pl.lift=0;pl.sp=0;pl.h=lerp(pl.h,1.25,Math.min(1,dt*3));pl.vy=0}
// joint matrices for blocky(): torso from the hips up, head, and four limbs that hang from their joints
function ragPose(HP,neck){const u=.335,P=rag.P.map(q=>q.p),sub=(a,b)=>a.map((v,i)=>v-b[i]),nm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mid=(a,b)=>a.map((v,i)=>(v+b[i])/2),M=(x,y,z,o)=>new Float32Array([...x,0,...y,0,...z,0,...o,1]);
 const h=mid(P[0],P[1]),s=mid(P[2],P[3]),Y=nm(sub(s,h));let Xx=sub(P[0],P[1]).map((v,i)=>v+P[2][i]-P[3][i]);const dot=Xx[0]*Y[0]+Xx[1]*Y[1]+Xx[2]*Y[2];Xx=nm(Xx.map((v,i)=>v-Y[i]*dot));const Zz=cr(Xx,Y),b=M(Xx,Y,Zz,h),at=(x,y,z)=>[0,1,2].map(i=>h[i]+Xx[i]*x+Y[i]*y+Zz[i]*z);
 const lim=(o,e)=>{const y=nm(sub(o,e));let z=Zz.map((v,i)=>v-y[i]*(Zz[0]*y[0]+Zz[1]*y[1]+Zz[2]*y[2]));if(Math.hypot(...z)<.05)z=Y;z=nm(z);return M(cr(y,z),y,z,o)};
 const n=at(0,neck,0),hy=nm(sub(P[5],n)),hz=nm(Zz.map((v,i)=>v-hy[i]*(Zz[0]*hy[0]+Zz[1]*hy[1]+Zz[2]*hy[2])));return{b,h:M(cr(hy,hz),hy,hz,n),a:s2=>lim(at(s2*u*1.5,u*1.72,0),P[s2>0?6:7]),l:s2=>lim(at(s2*u*.5,0,0),P[s2>0?8:9])}}
