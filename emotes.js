// ---------- Emotes ----------
// Each one moves the block figure: la, ra swing the arms (minus is forward), ls, rs lift them sideways, ll, rl swing the legs, tilt bends the body.
const u0=.335,sn=Math.sin,cs=Math.cos,ab=Math.abs,sq=(t,a)=>a[Math.floor(t)%a.length],ez=(t,a)=>{const i=Math.floor(t),f=t-i,k=Math.min(1,f*4),e=k*k*(3-2*k);return a[(i+a.length-1)%a.length]*(1-e)+a[i%a.length]*e};
const sit=(p,y=1.55)=>{p.dy=-u0*y};
const EM={
 'Boat':(t,p)=>{const a=sn(t*3.2);p.la=-1.1+a*.7;p.ra=-1.1+a*.7;p.ls=-.2;p.rs=.2;p.tilt=.12+a*.22;p.roll=sn(t*1.6)*.14;p.ll=a*.12;p.rl=-a*.12},
 'Prince':(t,p)=>{p.la=ez(t*2,[-1.57,0]);p.ra=ez(t*2,[0,1.2]);p.ls=ez(t*2,[.1,1.5]);p.rs=ez(t*2,[-1.5,-.1]);p.spin=ez(t,[1.2,-1.2]);p.ll=ez(t*2,[-.4,.3]);p.rl=-p.ll;p.head=.1},
 'Follow':(t,p)=>{p.ra=-1.7+sn(t*7)*.55;p.rs=.12;p.spin=.35;p.roll=-.06;p.head=sn(t*7)*.06},
 'Hypnodance':(t,p)=>{const a=sn(t*5);p.ls=1.5+a*.5;p.rs=-1.5+a*.5;p.la=cs(t*5)*.4;p.ra=-cs(t*5)*.4;p.roll=a*.2;p.dy=ab(cs(t*5))*.06;p.ll=a*.3;p.rl=-a*.3;p.spin=sn(t*1.2)*.5},
 'Best Mates':(t,p)=>{const a=sn(t*8.5),b=ab(cs(t*8.5));p.la=-.95+a*.5;p.ra=-.95-a*.5;p.ls=.75;p.rs=-.75;p.ll=a*.65;p.rl=-a*.65;p.dy=b*.14;p.roll=a*.09;p.head=.1},
 'AVGN':(t,p)=>{const a=sn(t*6);p.la=-1.9+a*.35;p.ra=-1.9-a*.35;p.ls=.55+a*.4;p.rs=-.55+a*.4;p.roll=a*.24;p.tilt=.16;p.ll=a*.35;p.rl=-a*.35;p.dy=ab(a)*.05;p.head=ab(a)*.2},
 'Glitter':(t,p)=>{const a=ez(t*2.4,[1,-1]);p.la=-1.3;p.ls=a>0?1.4*a:-.55;p.ra=-1.3;p.rs=a>0?.55:1.4*a;p.roll=a*.13;p.spin=a*.45;p.ll=a*.22;p.rl=-a*.22;p.dy=ab(sn(t*7.5))*.05},
 'Angel Sit':(t,p)=>{sit(p);p.ll=p.rl=-1.45;p.ls=.35;p.rs=-.35;p.la=p.ra=.35;p.roll=sn(t*1.8)*.1;p.hr=sn(t*1.8)*.3},
 'Scared':(t,p)=>{p.tilt=.22+sn(t*31)*.02;p.la=p.ra=-2.5;p.ls=-.3+sn(t*37)*.04;p.rs=.3+sn(t*33)*.04;p.dy=-.02;p.head=.25;p.spin=ez(t*.8,[.4,-.5,.1])},
 'Wave':(t,p)=>{p.rs=-2.6+sn(t*9)*.35;p.roll=.04},
 'METROMAN':(t,p)=>{p.la=-t*7;p.ra=-t*7-3.14;p.ls=.15;p.rs=-.15;p.dy=ab(sn(t*7))*.04;p.tilt=sn(t*7)*.05},
 'Liar Dancer':(t,p)=>{p.la=ez(t*3.2,[-2.6,-.4,-1.6,-.4]);p.ra=ez(t*3.2,[-.4,-2.6,-.4,-1.6]);p.ls=ez(t*3.2,[.3,.9,-.3,.9]);p.rs=ez(t*3.2,[-.9,-.3,-.9,.3]);p.ll=ez(t*3.2,[-.6,.2]);p.rl=ez(t*3.2,[.2,-.6]);p.dy=ab(sn(t*10))*.08;p.spin=ez(t*1.6,[.4,-.4])},
 'Lost in Paradise':(t,p)=>{const a=sn(t*5.6);p.la=-.7-a*.8;p.ra=-.7+a*.8;p.ls=.35;p.rs=-.35;p.ll=Math.max(0,a)*-.95;p.rl=Math.max(0,-a)*-.95;p.dy=ab(cs(t*5.6))*.07;p.tilt=-.06;p.spin=sn(t*1.4)*.7},
 'Overthinking':(t,p)=>{p.ra=-2.25+sn(t*9)*.08;p.rs=.42;p.la=-2.75+sn(t*5)*.18;p.ls=-.15;p.head=.18+sn(t*1.3)*.08;p.spin=sn(t*.7)*.2},
 "Cory's Shuffle":(t,p)=>{const a=sn(t*10);p.ll=a*.7;p.rl=-a*.7;p.dy=ab(cs(t*10))*.1;p.la=-1.1-a*.35;p.ra=-1.1+a*.35;p.ls=-.1;p.rs=.1;p.tilt=.1;p.spin=sn(t*2)*.5},
 'Reanimated':(t,p)=>{p.la=-1.5+ez(t*3,[.4,-.4]);p.ra=-1.5+ez(t*3,[-.4,.4]);p.ls=ez(t*3,[.5,0]);p.rs=ez(t*3,[0,-.5]);p.roll=ez(t*3,[.25,-.25]);p.tilt=.18;p.ll=ez(t*3,[.4,-.3]);p.rl=-p.ll;p.hr=ez(t*3,[-.4,.4])},
 'Magic Broom':(t,p)=>{p.dy=.35+sn(t*2)*.09;p.ll=p.rl=-1.4;p.la=.3;p.ra=.3;p.ls=.5;p.rs=-.5;p.spin=1.2;p.roll=sn(t*1.3)*.05},
 'Mulani':(t,p)=>{p.ls=2.4+sn(t*2)*.12;p.rs=-2.4+sn(t*2)*.12;p.roll=sn(t*2)*.16;p.ll=-.15;p.rl=.1;p.tilt=-.08},
 'Distraction':(t,p)=>{const a=ez(t*3.6,[1,-1]);p.ls=1.2+a*.5;p.rs=-1.2+a*.5;p.la=p.ra=-.4;p.roll=a*.2;p.ll=a>0?-.7*a:0;p.rl=a<0?.7*a:0;p.dy=ab(sn(t*11))*.08;p.spin=t*3.6%12>8?t*7:0},
 'Jackenstein':(t,p)=>{const a=sn(t*7);p.la=-2.8;p.ra=-2.8;p.ls=.4+a*.4;p.rs=-.4+a*.4;p.dy=ab(a)*.2;p.ll=a*.4;p.rl=a*.4},
 'Clipped':(t,p)=>{p.ra=-1.75;p.rs=.25;p.la=-1.6;p.ls=-.45;p.head=.12;p.tilt=t%3<.2?.06:0},
 'Apple':(t,p)=>{const b=ab(sn(t*2.2));p.ra=-1.2-b*1;p.rs=.35;p.head=b*.12},
 'Laydown':(t,p)=>{p.tilt=-1.571;sit(p);p.la=p.ra=-2.8;p.ls=-.35;p.rs=.35;p.ll=.05;p.rl=-.25+sn(t*2)*.05},
 'Sit 1':(t,p)=>{sit(p);p.ll=-2.1;p.rl=-1.5;p.la=-1.15;p.ls=-.1;p.ra=.45;p.rs=-.35;p.tilt=-.08},
 'Sit 2':(t,p)=>{sit(p);p.ll=p.rl=-2.25;p.la=p.ra=-1.35;p.ls=-.2;p.rs=.2;p.tilt=.18;p.head=.45},
 'Sit 3':(t,p)=>{sit(p);p.ll=p.rl=-1.571;p.la=p.ra=.55;p.ls=.25;p.rs=-.25;p.tilt=-.18},
 'Play Dead':(t,p)=>{p.tilt=1.571;sit(p);p.ls=1.9;p.rs=-.8;p.ll=.1;p.rl=-.15;p.hr=.5},
 'Almond Water':(t,p)=>{const b=t%4<2?1:0,k=clamp(b?(t%4)*3:1-(t%4-2)*3,0,1);p.ra=-1.1-k*1.25;p.rs=.3;p.head=-k*.35;p.tilt=-k*.08},
 'Looping':(t,p)=>{const a=sn(t*4.4);p.ls=.9+a*.9;p.rs=-.9+a*.9;p.la=p.ra=-.3;p.dy=ab(cs(t*4.4))*.09;p.spin=t*2.2;p.ll=a*.3;p.rl=-a*.3},
 'Odd Sit 1':(t,p)=>{sit(p);p.ll=p.rl=-1.571;p.la=p.ra=-.75;p.ls=-.42;p.rs=.42;p.tilt=.2;p.head=.6},
 'Odd Sit 2':(t,p)=>{sit(p,1.6);p.ll=p.rl=-1.35;p.lx=1;p.la=p.ra=-.65;p.ls=.2;p.rs=-.2},
 'Disappointed':(t,p)=>{p.hy=sn(t*4)*.5;p.head=.3;p.la=p.ra=.1;p.ls=.35;p.rs=-.35;p.tilt=.07},
 'Caramella':(t,p)=>{const a=ez(t*5.4,[1,-1]),k=Math.floor(t*1.35)%2;p.la=p.ra=-2.9;p.ls=(k?.35:.75)+a*.12;p.rs=-(k?.35:.75)+a*.12;p.roll=a*.17;p.ll=a*.12;p.rl=-a*.12;p.dy=ab(sn(t*8.5))*.04},
 'Snow Angel':(t,p)=>{p.tilt=-1.571;sit(p);const a=.5-.5*cs(t*3.4);p.ls=.3+a*1.7;p.rs=-p.ls},
 'Hot Cocoa':(t,p)=>{const c=t%5,k=clamp(c<1.6?c*2.5:1-(c-1.6)*2.5,0,1);p.ra=-1.25-k*.85;p.rs=.3;p.head=-k*.16},
 'Chilly':(t,p)=>{const j=sn(t*43)*.03;p.la=p.ra=-1.25;p.ls=-.62+j;p.rs=.62+j;p.tilt=.14;p.head=.2;p.roll=j;p.ll=j;p.rl=-j},
 'Shoveling':(t,p)=>{const a=sn(t*3.2);p.la=-.9-a*.55;p.ra=-.7-a*.65;p.ls=-.3;p.rs=.25;p.tilt=.34-a*.24;p.spin=Math.max(0,a)*.7;p.ll=-.3;p.rl=.25},
 'Giant Cookie':(t,p)=>{const b=t%2<.35?sn(t%2/.35*3.14):0;p.la=p.ra=-1.75;p.ls=-.12;p.rs=.12;p.head=.1+b*.35},
 'Figurines':(t,p)=>{const a=sn(t*9);p.la=-1.45+a*.12;p.ra=-1.45-a*.12;p.ls=-.32+a*.12;p.rs=.32+a*.12;p.head=.3},
 'Bell Ringer':(t,p)=>{p.ra=-1.9+sn(t*13)*.5;p.rs=-.3;p.la=.1;p.ls=.3;p.dy=ab(sn(t*6.5))*.07;p.roll=sn(t*6.5)*.08}};
const EMOTES=Object.keys(EM),EM_FREE=['Boat','Best Mates','Glitter','Hot Cocoa','AVGN'],EM_WALK=['Hot Cocoa','Magic Broom'],EM_COST=200,SLOT_COST=400;
// things they hold. g is the matrix of the hand's arm, b the body's
const EMP={
 'Hot Cocoa':(P,g)=>{P(g,'cyl',0,-.63,.13,.17,.17,.2,[.75,.74,.7]);P(g,'cyl',0,-.63,.232,.14,.14,.02,[.2,.08,.03]);P(g,'box',.11,-.63,.13,.05,.03,.12,[.75,.74,.7])},
 'Clipped':(P,g)=>{P(g,'box',0,-.66,.12,.16,.03,.3,[.03,.03,.035]);P(g,'box',0,-.642,.12,.13,.01,.26,[.4,.6,1],1)},
 'Apple':(P,g)=>{P(g,'sphere',0,-.72,.08,.2,.2,.2,[.6,.04,.03]);P(g,'cyl',0,-.72,.2,.02,.02,.08,[.15,.09,.03])},
 'Almond Water':(P,g)=>{P(g,'cyl',0,-.68,.14,.15,.15,.34,[.75,.7,.6]);P(g,'cyl',0,-.68,.36,.07,.07,.1,[.2,.3,.6])},
 'Shoveling':(P,g)=>{P(g,'box',0,-.95,-.05,.05,1.1,.05,[.35,.2,.08]);P(g,'box',0,-1.6,-.05,.36,.42,.04,[.3,.32,.36])},
 'Giant Cookie':(P,g,b)=>{const c=[.42,.22,.08],w=[.85,.82,.76];P(b,'cyl',0,.62,.72,.5,.5,.1,c);P(b,'cyl',0,1,.72,.34,.34,.1,c);for(const s of[-1,1]){P(b,'cyl',s*.3,.7,.72,.2,.2,.1,c);P(b,'cyl',s*.15,.3,.72,.22,.22,.1,c);P(b,'sphere',s*.07,1.04,.66,.05,.05,.03,w)}},
 'Bell Ringer':(P,g)=>{P(g,'cone',0,-.82,-.02,.26,.28,.26,[.75,.55,.15]);P(g,'cyl',0,-.64,-.02,.05,.16,.05,[.25,.12,.05],1)},
 'Figurines':(P,g)=>{P(g,'box',0,-.72,.1,.1,.08,.2,[.7,.1,.08]);P(g,'sphere',0,-.72,.24,.09,.09,.09,[.7,.5,.36])},
 'Magic Broom':(P,g,b)=>{P(b,'box',0,-.17,0,1.9,.06,.06,[.3,.16,.06]);P(b,'cone',1.05,-.17,0,.34,.5,.34,[.5,.34,.12])}};
const emOwn=()=>sv.em||(sv.em=EM_FREE.slice()),emSlots=()=>{const n=sv.slots||4;sv.slot=(sv.slot||['Best Mates','Glitter','Hot Cocoa','AVGN']).filter(e=>EM[e]).slice(0,n);return sv.slot};
function emPlay(e){pl.emote=e;pl.et=time;view=0;if(tool===1)tool=0;emBar(false);hud()}
function emBuy(say2){const left=EMOTES.filter(e=>!emOwn().includes(e));if(!left.length)return say2('You already have every emote');if(sv.tok<EM_COST)return say2(`You need ${EM_COST-sv.tok} more shards`);sv.tok-=EM_COST;const e=left[Math.random()*left.length|0];sv.em.push(e);if(emSlots().length<(sv.slots||4))sv.slot.push(e);save();hud();chime();say2(`You got ${e}`);return e}
function emMore(say2){if((sv.slots||4)>=8)return say2('You have all 8 slots');if(sv.tok<SLOT_COST)return say2(`4 more slots cost ${SLOT_COST} shards. You need ${SLOT_COST-sv.tok} more`);sv.tok-=SLOT_COST;sv.slots=8;for(const e of emOwn())if(sv.slot.length<8&&!sv.slot.includes(e))sv.slot.push(e);save();hud();chime();say2('You now have 8 emote slots')}
// ----- the bar in the middle of the screen, with a grey figure acting out each one -----
let emOn=false;function emBar(on){emOn=on;const b=$('emb');b.hidden=!on;if(on)emDraw()}
function emDraw(){$('emt').innerHTML=emSlots().map(e=>`<button data-em="${esc(e)}"><canvas width="132" height="124"></canvas><b>${esc(e)}</b></button>`).join('')}
let emT=0;function emIcons(dt){if((emT-=dt)>0)return;const cs2=[...document.querySelectorAll(emOn?'#emt canvas':'#in .emg canvas')].filter(c=>{if(emOn)return true;const r=c.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}).slice(0,16);if(!cs2.length)return;emT=.09;
 const S=132,H=124,u=P1.u,n=Math.min(cs2.length,Math.floor(cv.width/S)||1),rows=Math.max(1,Math.floor(cv.height/H)),c0=[-40,1.05,-40];gl.useProgram(P1.p);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);bind.last=null;
 gl.uniform1i(u.uL,0);gl.uniform1i(u.uTV,1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,L.lm);gl.uniform2f(u.uSz,L.W,L.H);gl.uniform2f(u.uRes,cv.width,cv.height);gl.uniform3f(u.uFog,0,0,0);gl.uniform3f(u.uAmb,.62,.63,.66);gl.uniform1f(u.uDen,.01);gl.uniform1f(u.uT,0);gl.uniform1f(u.uUW,0);gl.uniform1f(u.uShot,0);gl.uniform1f(u.uDim,2.3);gl.uniform1f(u.uSelf,1);gl.uniform1f(u.uFl,0);gl.uniform4f(u.uQP,0,0,0,0);gl.uniform3f(u.uPl,-99,0,0);gl.uniform3f(u.uFP,0,0,0);gl.uniform3f(u.uFD,0,0,1);
 const k={t:[.34,.34,.35],l:[.3,.3,.31],h:[.3,.3,.31],s:[.32,.32,.33]};cs2.forEach((c,i)=>{const X=i%n,Y=Math.floor(i/n);if(Y>=rows)return;gl.viewport(X*S,Y*H,S,H);const C=[c0[0],c0[1]+.15,c0[2]-4.1];gl.uniform3f(u.uE,...C);gl.uniform4f(u.uSpk,C[0]+1.2,C[1]+1.5,C[2]+1.2,.3);gl.uniformMatrix4fv(u.uVP,false,mul(persp(.62,S/H,.05,40),mul(RY(Math.PI),T(-C[0],-C[1],-C[2]))));const e=c.parentNode.dataset.em||c.parentNode.dataset.slot;blocky({x:c0[0],y:0,z:c0[2],face:.25,walk:0,sp:0,h:1.7,emote:e,et:time-((performance.now()-(c.t0||(c.t0=performance.now())))/1000+.9),ground:true,ic:1},k,false)});
 cs2.forEach((c,i)=>{const X=i%n,Y=Math.floor(i/n);if(Y>=rows)return;const x=c.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(cv,X*S,cv.height-(Y+1)*H,S,H,0,0,S,H);x.globalCompositeOperation='source-over'});bind.last=null}
