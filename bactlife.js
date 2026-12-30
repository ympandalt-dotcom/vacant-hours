// ---------- The Bacterium: how it moves, thinks and sounds ----------
// Hides stretched up between floor and ceiling like one more root. Come close and it lets go, screams and sprints, faster than you can run.
// It gives up when it cannot see you, listens for a moment, then walks off to hide in another nest. Low crawl holes are safe.
const BACT_FILES={step1:'bact_step1.mp3',step2:'bact_step2.mp3',run:'bact_run.mp3',call:'bact_call.mp3',cry1:'bact_cry1.mp3',cry2:'bact_cry2.mp3',cry3:'bact_cry3.mp3',cry4:'bact_cry4.mp3',kill:'bact_kill.mp3'};
const BACT_RUN=1.868;
MODEL_OF.bacterium='bacterium';
SCARE.bacterium={d:.66,s:'bact',len:3000,y:-.04};
let bactTex=null;
function bactTexOn(on){if(!bactTex){bactTex=texture();const put=im=>{gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,bactTex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);im?gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im):gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([70,68,38,255]));gl.bindTexture(gl.TEXTURE_2D,modTex);gl.activeTexture(gl.TEXTURE0)};put();loadPic(BACT_TEX,put)}
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,on?bactTex:modTex);gl.activeTexture(gl.TEXTURE0)}
const pivot=(p,R)=>mul(T(p[0],p[1],p[2]),mul(R,T(-p[0],-p[1],-p[2])));
// Poses from the recording: a deep stoop with the arms hanging to the floor; running, the chest drops almost flat and heaves, the arms are thrown out wide one after the other
DRAW.bacterium=e=>{const J=MODELS.bacterium.rig,sc=e.scare,g=gait(e,1.4,sc?0:.36,.78),R=g.R,n=g.an,sn=Math.sin,want=e.st===0&&!sc?1:0;if(e.hd===undefined)e.hd=want;e.hd+=(want-e.hd)*(1-Math.exp(-g.dt*(want?1.7:5)));
 const h=e.hd*e.hd*(3-2*e.hd),u=1-h,ph=e.gp,tw=(a,b)=>Math.max(0,sn(n*a)*sn(n*b)-.6)*2.2,B=[],heave=sn(n*2.7)*.3+sn(ph*2)*.12,look=e.st===3?sn(n*2.1)*.75:sn(n*.7)*.18,wake=e.st===1?1:0;
 const lean=(sc?.25:lerp(.4+sn(n*1.2)*.03+wake*.12,.7+heave,R))*u,tilt=(R*sn(ph)*.2+sn(n*.8)*.03)*u;
 B[0]=mul(pivot(J.waist,RY(h*.5)),T(0,0,-.22*lean*u));
 B[1]=mul(B[0],pivot(J.waist,mul(RY((-g.s*.3*R-g.s*.08+look*.25)*u+h*.35),mul(RZ(tilt),RX(lean)))));
 B[2]=mul(B[1],pivot(J.neck,mul(RY(look*u+tw(3.1,1.7)*.35*u+h*1.05+(sc?sn(time*31)*.07:0)),mul(RZ((sn(n*1.3)*.1+tw(4.3,2.1)*.4+R*sn(n*5.2)*.22)*u+h*.35),RX(sc?-.18+sn(time*23)*.05:lerp(-lean*.55,-lean*.8+sn(n*3.3)*.16,R)*u-h*.35)))));
 [[-1,J.sA,J.eA,J.wA,3,0],[1,J.sB,J.eB,J.wB,6,1]].forEach(([s,S0,E0,W0,b,i])=>{const q=ph+(i?Math.PI:0),k=sn(q),c=Math.cos(q);
  const f=sc?.7+s*sn(time*9)*.15:lerp(-.1-g.s*s*.2+sn(n*1.1+i*2)*.05+wake*.25,.5+k*1.05,R),out=sc?1:lerp(.07+wake*.3,(.85+c*.42),R),el=sc?.9:lerp(.16+Math.max(0,-g.s*s)*.15,.5+Math.max(0,c)*.6,R);
  // hidden: both arms straight up along the root, wound round each other
  B[b]=mul(B[1],pivot(S0,mul(RZ(s*(out*u-h*.13)),RX(-(lerp(f+lean,3.02+i*.1,h))))));B[b+1]=mul(B[b],pivot(E0,mul(RZ(-s*h*.16),RX(-lerp(el,.1*(i?1:-1),h)))));B[b+2]=mul(B[b+1],pivot(W0,RX(lerp(sc?-.5:R*sn(n*9+i*2)*.4-.05,.2,h))))});
 [[-1,J.hA,J.kA,J.fA,9,0],[1,J.hB,J.kB,J.fB,12,1]].forEach(([s,H,K,F,b,i])=>{const a=(g.hip[i]*(1+.25*R)+.1)*u,k=(g.knee[i]*(1+.2*R)+.14)*u;B[b]=mul(B[0],pivot(H,mul(RZ(-s*h*.11+s*R*.06),RX(-a))));B[b+1]=mul(B[b],pivot(K,mul(RZ(-s*h*.06),RX(k+h*.05*s))));B[b+2]=mul(B[b+1],pivot(F,RX((a-k)*.55)))});
 const m=mul(at0(e),T(0,(g.y+R*g.s*g.s*.13)*u-.02,0)),d=Math.hypot(e.x-cam.x,e.z-cam.z);bactTexOn(true);model('bacterium',d>15&&!sc?'far':'man',m,sc?[1.8,1.75,1.5]:e.decoy?[.75,.77,.66]:[1.02,1.05,.88],{m:B});bactTexOn(false);faceM=mul(m,mul(B[2],T(J.neck[0]-.08,J.neck[1]+.1,J.neck[2]+.28)))};
// shapes in the roots that only look like it
function decoyDraw(){if(L.decoys&&cam.x>LOWX-2)for(const e of L.decoys)if(Math.hypot(e.x-cam.x,e.z-cam.z)<34&&seenAt(e.x,e.z))DRAW.bacterium(e)}

// st: 0 hidden in a nest, 1 letting go, 2 chasing, 3 lost you and listening, 4 walking to another nest
function nestThink(e,q,P,dt){const i=L.i(e.x,e.z);P=P.filter(p=>p.x>=LOWX&&p.y<1);const set=st=>{e.st=st;e.t=0;e.gf=null;e.lost=0};
 let S=null,sd=1e9,H=null,hd=1e9;for(const p of P){const f=flows.get(p.id),v=f?f[i]:-1,d=Math.hypot(p.x-e.x,p.z-e.z);if(v<0||v>70)continue;const reach=e.st===2?34:e.st===0?p.low?4:p.sp>4.4?12:8.5:17;if(d<sd&&spy(e,p,reach)&&(e.st!==4||d<7||((p.x-e.x)*Math.sin(e.yaw)+(p.z-e.z)*Math.cos(e.yaw))/d>-.1)){S=p;sd=d}if(d<hd&&p.sp>4.4&&!p.low&&d<18){H=p;hd=d}}
 const nest=()=>{const f=flow(e.x,e.z),c=L.nests.filter(n=>f[L.i(n[0],n[1])]>6),nr=c.filter(n=>P.some(p=>{const d=Math.hypot(p.x-n[0],p.z-n[1]);return d>13&&d<32})),l=nr.length&&Math.random()<.92?nr:c,n=l[Math.random()*l.length|0];if(!n){e.left=20;set(0);return}set(4);e.gf=flow(n[0]|0,n[1]|0);e.to=n};
 const go=sp=>{if(!e.gf||!(e.gf[i]>0))return true;const x=e.x,z=e.z;follow(e,e.gf,sp,dt);e.jam=Math.hypot(e.x-x,e.z-z)<sp*dt*.2?(e.jam||0)+dt:0;if(e.jam>1){e.jam=0;return true}return false};
 e.hot=0;
 // walk up to any nest and it is in there: while nobody can see either place, it slips into the nest you are heading for
 if(e.st===2)e.rest=time+40;if((e.st===0||e.st===4)&&!S&&!(e.rest>time)&&(e.slip=(e.slip||0)-dt)<0){e.slip=.3;const fs=P.map(p=>[p,flows.get(p.id)]).filter(q=>q[1]),hid=(x,z,r)=>!P.some(p=>{const d=Math.hypot(p.x-x,p.z-z);return d<r&&[.6,1.8].some(h=>sight(p.x,p.y+1.6,p.z,x,L.f[L.i(x,z)]+h,z))});
  if(fs.length&&hid(e.x,e.z,36)){let b=null,bd=Math.min(30,...fs.map(q=>q[1][i]<0?99:q[1][i]-5));for(const n of L.nests)for(const[,f]of fs){const v=f[L.i(n[0],n[1])];if(v>9&&v<bd&&hid(n[0],n[1],24)){bd=v;b=n}}if(b){e.x=b[0];e.z=b[1];e.y=L.f[L.i(e.x,e.z)];e.left=40;e.to=null;set(0);return}}
  // stand at an empty nest and it comes to see who is there
  if(!(e.come>time))for(const[p]of fs){const n=L.nests.find(n=>Math.hypot(p.x-n[0],p.z-n[1])<5&&Math.hypot(e.x-n[0],e.z-n[1])>3);if(n){e.come=time+25;set(4);e.gf=flow(n[0]|0,n[1]|0);e.to=n;break}}}
 if(e.st===0){e.left=(e.left??9)-dt;if(S){e.who=S.id;turnTo(e,S.x-e.x,S.z-e.z,.2);set(1)}else if(e.left<0&&P.length)nest();return}
 if(e.st===1){const p=S||P.find(p=>p.id===e.who);if(p){turnTo(e,p.x-e.x,p.z-e.z,dt);e.lx=p.x;e.lz=p.z}if(e.t>1.1)set(2);return}
 if(e.st===2){e.hot=1;if(S){e.lost=0;e.lx=S.x;e.lz=S.z;e.gf=null;follow(e,flows.get(S.id),q.sp,dt)}else{e.lost+=dt;if(!e.gf)e.gf=flow(e.lx,e.lz);if(go(q.sp)||e.lost>2)set(3)}return}
 if(e.st===3){if(S&&e.t>1.2&&sd<15){set(2);return}if(H&&e.t>1.8){e.gf=flow(H.x,H.z);e.st=4;e.t=0;e.to=null;return}if(e.t>3)nest();return}
 if(S){e.who=S.id;set(1);e.t=.35;return}if(go(q.walk)){if(e.to&&e.gf&&e.gf[i]===0){e.x=e.to[0];e.z=e.to[1];e.left=7+Math.random()*10;set(0)}else set(3)}}

// ----- sound -----
const bactB={},bactG={};let bactF=null,bactP=null,bactAsk=false,bactCry=null,bactCryEnd=0,bactCallT=7,bactN=0;
function bactLoad(){bactAsk=true;bactP=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();bactF=ac.createBiquadFilter();bactF.type='lowpass';bactF.frequency.value=6000;bactF.connect(bactP);bactP.connect(master);for(const k in BACT_FILES)mySound(BACT_FILES[k],b=>{bactB[k]=b;if(k==='run'){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.05;s.loopEnd=.05+BACT_RUN;g.gain.value=0;s.connect(g);g.connect(bactF);s.start();bactG.run=[g,s]}})}
function bactPlay(k,v,out=bactF){if(!bactB[k]||v<.01)return null;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=bactB[k];g.gain.value=v;s.connect(g);g.connect(out);s.start();return{g,len:s.buffer.duration}}
const bactKill=()=>!!(ac&&bactB.kill&&bactPlay('kill',1.1,master));
{const old=scareSound;scareSound=k=>{if(k==='bact'){if(!bactKill())old('deep')}else old(k)}}
function bactSound(dt){if(!ac)return;const e=mobs.find(m=>m.k==='bacterium');if(e&&!bactAsk)bactLoad();if(!bactF)return;const t=ac.currentTime,quiet=!e||busy||sv.calm||mode==='menu'||mode==='tv'||pl.x<LOWX-4;
 if(quiet){if(bactG.run)bactG.run[0].gain.setTargetAtTime(0,t,.05);if(bactCry){bactCry.g.gain.setTargetAtTime(0,t,.1);bactCry=null}bactCryEnd=0;if(e)e.sst=e.st;return}
 const d=near(e),clear=sight(cam.x,cam.y,cam.z,e.x,e.y+1.9,e.z),m=Math.hypot(e.x-(e.bx??e.x),e.z-(e.bz??e.z));e.bx=e.x;e.bz=e.z;const sp=m/Math.max(dt,.001);e.bs=lerp(e.bs||0,Math.min(sp,9),Math.min(1,dt*6));
 bactF.frequency.setTargetAtTime(clear?9000:1100+1400*Math.max(0,1-d/25),t,.15);if(bactP.pan)bactP.pan.setTargetAtTime(clamp(((e.x-pl.x)*Math.cos(pl.yaw)-(e.z-pl.z)*Math.sin(pl.yaw))/(d+2),-.85,.85),t,.1);
 const v=Math.max(0,1-d/46)**1.3,run=e.st===2?clamp((e.bs-2.5)/2,0,1):0;if(bactG.run){bactG.run[0].gain.setTargetAtTime(v*run,t,.07);bactG.run[1].playbackRate.setTargetAtTime(clamp(e.bs/6.8,.85,1.15),t,.2)}
 if(run<.3&&m<1){e.ft2=(e.ft2||0)+m;if(e.ft2>1.55){e.ft2=0;bactPlay(++bactN%2?'step1':'step2',v*.85)}}
 // it screams as it lets go, and again and again while it runs
 const loud=Math.max(0,1-d/60)**1.2;if((e.st===1&&e.sst!==1||e.st===2&&t>bactCryEnd)&&d<60){if(e.st===1&&bactCry)bactCry.g.gain.setTargetAtTime(0,t,.05);let k;do k=1+(Math.random()*4|0);while(k===e.lastCry);e.lastCry=k;bactCry=bactPlay('cry'+k,loud);if(bactCry)bactCryEnd=t+bactCry.len+.3+Math.random()*.9}
 if(bactCry&&e.st!==1&&e.st!==2){bactCry.g.gain.setTargetAtTime(0,t,.35);bactCry=null;bactCryEnd=0}else if(bactCry)bactCry.g.gain.setTargetAtTime(loud,t,.15);e.sst=e.st;
 // the long whistle that tells you it is somewhere near
 if(e.st===0||e.st===4||e.st===3){bactCallT-=dt;if(bactCallT<0){bactCallT=12+Math.random()*13;if(d<62)bactPlay('call',Math.max(.16,1-d/64)*.8)}}}
