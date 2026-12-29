// ---------- Deaths that everybody can see ----------
// Whoever is caught tells the others where and by what. They then see the same scene from where they stand, and hear it if they are near.
// The scenes of the Bellhop and the Caroler are in monsters.js. The Bacterium's is here, taken from the clip on the wiki: it grabs you by the head,
// tears an arm off, lifts you up in one hand and drives you head first into the floor. All other monsters just knock the player down.
const deaths=[],CAUGHT={bacterium:'the Bacterium',bellhop:'the Bellhop',caroler:'the Caroler',nutcracker:'the Nutcracker',headhunter:'the Headhunter',still:'Still Life',captain:'the Captain',giant:'the Rolling Giant',misprint:'the Misprint',mimic:'a Mimic',misremembered:'a Misremembered',dice:'a die'};
const ease01=(a,b,t)=>{const v=clamp((t-a)/(b-a),0,1);return v*v*(3-2*v)};
// the turn that takes direction a to direction b
function turnMat(a,b){const n=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};a=n(a);b=n(b);const c=clamp(a[0]*b[0]+a[1]*b[1]+a[2]*b[2],-1,1);let x=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];let s=Math.hypot(...x);if(s<1e-4){if(c>0)return ID;x=Math.abs(a[0])<.9?[0,a[2],-a[1]]:[-a[2],0,a[0]];s=0}const[X,Y,Z]=n(x),t=1-c;return new Float32Array([t*X*X+c,t*X*Y+s*Z,t*X*Z-s*Y,0,t*X*Y-s*Z,t*Y*Y+c,t*Y*Z+s*X,0,t*X*Z+s*Y,t*Y*Z-s*X,t*Z*Z+c,0,0,0,0,1])}
const vsub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vadd=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],through=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
// two bones that reach for a point. rest: where shoulder, elbow and wrist are in the model; S: where the shoulder is now; the elbow bends towards pole
function reach(S0,E0,W0,S,T1,pole){const a=Math.hypot(...vsub(E0,S0)),b=Math.hypot(...vsub(W0,E0));let v=vsub(T1,S);const l=Math.hypot(...v)||.01,d=clamp(l,Math.abs(a-b)+.05,a+b-.01),n=v.map(x=>x/l),k=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-k*k)),q=pole[0]*n[0]+pole[1]*n[1]+pole[2]*n[2];let p=vsub(pole,n.map(x=>x*q));const pl2=Math.hypot(...p)||1;p=p.map(x=>x/pl2);const E=vadd(vadd(S,n,k),p,h),W=vadd(S,n,d),seg=(r0,r1,A,B)=>mul(T(...A),mul(turnMat(vsub(r1,r0),vsub(B,A)),T(-r0[0],-r0[1],-r0[2])));return[seg(S0,E0,S,E),seg(E0,W0,E,W)]}
function bactScene(e){const J=MODELS.bacterium.rig,k=e.kp,B=[],m=mul(at0(e),T(0,-k.drop,0)),c=Math.cos(e.yaw),s=Math.sin(e.yaw),own=w=>{const x=w[0]-e.x,z=w[2]-e.z;return[x*c-z*s,w[1]-e.y+k.drop,x*s+z*c]};
 B[0]=mul(pivot(J.waist,RY(k.turn*.3)),ID);B[1]=mul(B[0],pivot(J.waist,mul(RY(k.turn),mul(RZ(k.tilt),RX(k.lean)))));B[2]=mul(B[1],pivot(J.neck,mul(RY(-k.turn*.8),RX(k.head))));
 [[J.sA,J.eA,J.wA,3,k.hands[0],[-1,-.5,-.5]],[J.sB,J.eB,J.wB,6,k.hands[1],[1,-.6,-.4]]].forEach(([S0,E0,W0,b,t,p])=>{const S1=through(B[1],S0),t1=own(t),v=vsub(t1,S1),l=Math.hypot(...v)||1,g=reach(S0,E0,W0,S1,vadd(t1,v,-.26/l),p);B[b]=g[0];B[b+1]=g[1];B[b+2]=mul(g[1],pivot(W0,RX(-.25)))});
 [[J.hA,J.kA,J.fA,9,-.1,.22],[J.hB,J.kB,J.fB,12,.1,-.2]].forEach(([H,K,F,b,x,z])=>{const g=reach(H,K,F,H,[F[0]+x,F[1]+k.drop,F[2]+z],[0,0,1]);B[b]=g[0];B[b+1]=g[1];B[b+2]=mul(T(F[0]+x-F[0],k.drop,z),ID)});
 bactTexOn(true);model('bacterium','man',m,[1.02,1.05,.88],{m:B});bactTexOn(false);faceM=mul(m,B[2])}
{const old=DRAW.bacterium;DRAW.bacterium=e=>e.kp?bactScene(e):old(e)}
SM.bacterium={LEAD:0,HIT:[1.1,3.1],END:3.8,pose(s,t){const D=[s.fx,s.fz],X=[D[1],-D[0]],E=ease01,o=s.you,e=s.e,jo=E(0,.16,t),rip=E(.45,.95,t),torn=t>=1.1,up=E(1.42,1.85,t)*(1-E(2.95,3.1,t)),hang=E(1.95,2.35,t),slam=Math.pow(clamp((t-2.93)/.17,0,1),2),alive=1-E(2.2,2.6,t),wig=Math.sin(time*21)*alive,sway=Math.sin(t*3.1)*.12*up;
  const kick=Math.max(torn?Math.exp(-(t-1.1)*9):0,t>=3.1?Math.exp(-(t-3.1)*8):0);
  // it stands still where it caught you, you move around it
  const bx=s.h0[0]-D[0]*.92,bz=s.h0[1]-D[1]*.92;e.x=lerp(s.from[0],bx,jo);e.z=lerp(s.from[1],bz,jo);e.yaw=s.yaw0+wrap(s.yaw-s.yaw0)*jo;e.y=s.y;
  const tau=lerp(lerp(lerp(lerp(0,-.42,jo),.12+wig*.08,E(.16,.5,t)),lerp(.95,.12+sway,hang),E(1.42,1.85,t)),1.95,slam),dist=lerp(lerp(lerp(.92,.98,rip),lerp(1.4,1.02,hang),E(1.42,1.85,t)),1.62,slam),hip=lerp(lerp(.67+.1*jo,lerp(1.5,1.72,hang)+Math.sin(t*4)*.03,E(1.42,1.85,t)),.6,slam)-(t>3.1?.22*E(3.35,3.7,t):0);
  const hx=lerp(s.start[0],bx+D[0]*dist,jo),hz=lerp(s.start[1],bz+D[1]*dist,jo),ct=Math.cos(tau),st=Math.sin(tau),bod=(a,b=0)=>[hx-D[0]*st*a+X[0]*b,s.y+hip+ct*a,hz-D[1]*st*a+X[1]*b];
  o.x=hx;o.z=hz;o.y=s.y;o.face=s.face0+wrap(s.yaw-s.face0)*jo;o.gone=torn?-1:0;
  const leg=tau*lerp(.35,.85,Math.max(up,slam));o.sm={tilt:tau,dy:hip-.67,ll:leg+wig*.4*(1-slam),rl:leg-wig*.45*(1-slam),la:lerp(lerp(-2.3,-1.9+wig*.4,jo),-.2,1-alive),ra:lerp(-1.6*jo,0,rip),ls:.25,rs:-1.45*rip,head:kick*-.3+wig*.1,roll:Math.sin(t*2.3)*.1*up+rip*(torn?0:.12)};
  // hands: one on your head the whole time, the other on your arm until it comes off
  const head=bod(.98),sh=bod(.58,.5),arm=vadd(sh,[X[0],-.12,X[1]],.62),at=(f,l,h)=>[bx+D[0]*f+X[0]*l,s.y+h,bz+D[1]*f+X[1]*l];
  let free=torn?(()=>{const q=E(1.1,1.24,t),w=E(1.5,2,t),z=E(2.75,2.95,t);let p=arm.map((v,i)=>lerp(v,at(.15,1.75,1.75)[i],q));p=p.map((v,i)=>lerp(v,at(.35,.95,.75)[i],w));return p.map((v,i)=>lerp(v,at(-.5,1,2.7)[i],z))})():arm.map((v,i)=>lerp(at(.2,1.3,1.9)[i],v,E(.1,.42,t)));
  const grip=head.map((v,i)=>lerp(at(.7,-.5,2)[i],v,jo));e.kp={drop:.04+.1*jo+slam*.34,lean:lerp(lerp(.45*jo+rip*.18,-.12,E(1.42,1.85,t)),1.15,slam),head:lerp(lerp(-.2,-.3,rip),.15,slam)+(t<1.4?Math.sin(time*17)*.06:0),turn:lerp(torn?-.35*(1-E(1.45,1.8,t)):.12*rip,.2,slam),tilt:.05*Math.sin(t*2),hands:[grip,free]};
  // the arm: in its hand, then on the floor
  if(torn){const f=t-2.05,sk=[0,-.6,0];if(f<0)s.arm={p:vadd(free,[0,-.1,0]),r:[t*1.2,.9+Math.sin(t*5)*.2]};else{const p0=s.arm&&s.arm.p0||(s.arm&&(s.arm.p0=s.arm.p))||at(.35,.95,.7),y=Math.max(s.y+.17,p0[1]-4.9*f*f);s.arm={p0,p:[p0[0]+D[0]*Math.min(f,.4)*.5,y,p0[2]+D[1]*Math.min(f,.4)*.5],r:[lerp(1.2,1.571,clamp(f*4,0,1)),2.2]}}}
  s.org=[sh,[bx+D[0]*.7,s.y+.12,bz+D[1]*.7]].map((p,i)=>s.org&&t>s.q.HIT[i]?s.org[i]:p);return{kick,up:up*.9,knock:0,since:torn?t<3.1?t-1.1:t-3.1:9}}};
// everyone else: a hard hit, and down on your back
const fallPose=(s,t)=>{const D=[s.fx,s.fz],E=ease01,k=E(.22,.75,t),o=s.you,e=s.e,j=E(0,.22,t);e.x=lerp(s.from[0],s.h0[0]-D[0]*.95,j);e.z=lerp(s.from[1],s.h0[1]-D[1]*.95,j);e.yaw=s.yaw;e.walk+=.06;const dr=E(.2,.9,t);o.x=s.h0[0]+D[0]*dr*.9;o.z=s.h0[1]+D[1]*dr*.9;o.face=s.face0+wrap(s.yaw-s.face0)*j;const b=Math.max(0,1-Math.abs(t-.86)*6)*.06;o.sm={tilt:-1.5*k,dy:lerp(0,-.5,k)+b,ll:-1.5*k+.12,rl:-1.5*k-.16,la:lerp(-1.4*j,-2.7,k),ra:lerp(-1.6*j,-2.2,k),ls:.5*k,rs:-.6*k,head:.15*k,roll:.06*k};s.org=[[s.h0[0],s.y+1.1,s.h0[1]]];return{kick:0,up:0,knock:0,since:9}};
const FALL={LEAD:0,HIT:[.22],END:1.9,pose:fallPose};
// a piece of an arm, in the colours of whoever lost it
function armPiece(a,k){const m=mul(T(...a.p),mul(RY(a.r[1]),RX(a.r[0]))),u=.335;if(k.rb)return rbPart(k,'r',m);part('box',mul(m,mul(T(0,-u*.62,0),S(u*.99,u*1.4,u*.99))),k.l);part('box',mul(m,mul(T(0,-u*1.52,0),S(u*.99,u*.4,u*.99))),k.s);part('box',mul(m,mul(T(0,u*.1,0),S(u*.9,u*.06,u*.9))),[.35,.015,.02])}
function killSound(k,v){if(!ac||v<.02)return;const b=k==='bacterium'?bactB.kill:k==='caroler'?carBuf.kill:k==='bellhop'?bellBuf.kill:null;if(!b){burst(420,.8,.7*v,.16,'lowpass');setTimeout(()=>burst(90,1,.8*v,.3,'lowpass'),700);return}const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v;s.connect(g);g.connect(master);s.start()}
// tell the others
function tellDeath(k,by,dir){const e=by||{x:pl.x+Math.sin(pl.yaw),z:pl.z+Math.cos(pl.yaw)};net.kd=[++net.seq,L.key,k,by?mobs.indexOf(by):-1,R2(pl.x),R2(pl.z),R2(pl.face),R2(dir?pl.x-dir[0]*2:e.x),R2(dir?pl.z-dir[1]*2:e.z),R2(by&&by.yaw||0)];if(net.on)push()}
// somebody else was caught. Everything in the message is checked, because it comes from outside
function seeDeath(p,d){const k=typeof d[2]==='string'&&Object.hasOwn(CAUGHT,d[2])?d[2]:null;if(!k)return;feed(`${p.n} was caught by ${CAUGHT[k]}`);if(d[1]!==L.key||mode==='menu')return;const x=N(d[4],0,L.W-1),z=N(d[5],0,L.H-1);if(!L.open(x,z)||deaths.length>5)return;const i=d[3]|0,m=mobs[i]&&mobs[i].k===k?mobs[i]:null,far=Math.hypot(x-pl.x,z-pl.z);
 let ex=N(d[7],0,L.W-1),ez=N(d[8],0,L.H-1);if(Math.hypot(ex-x,ez-z)>4){ex=x-1;ez=z}const alone=!m||k==='nutcracker'||!DRAW[k],q=SM[k]&&!alone?SM[k]:FALL,s=startSmash({k,x:ex,z:ez,yaw:N(d[9],-1e5,1e5)},{x,z,yaw:N(d[6],-1e5,1e5),face:N(d[6],-1e5,1e5)},q);s.p=p;s.skin=peerSkin(p);s.alone=alone;s.end=time+q.END;s.off=s.end+3.2;s.e.hot=1;deaths.push(s);if(!alone){m.away=s.end;m.hot=0;if(k==='bacterium')m.st=3}
 const v=Math.max(0,1-far/36)**1.5;killSound(k,v)}
function deathTick(){for(let i=deaths.length-1;i>=0;i--){const s=deaths[i];if(time>s.off||s.lv!==L)deaths.splice(i,1);else smashCam(s,true)}}
function deathDraw(){for(const s of deaths)if(Math.hypot(s.h0[0]-cam.x,s.h0[1]-cam.z)<60&&seenAt(s.h0[0],s.h0[1]))drawSmash(s,s.skin)}
