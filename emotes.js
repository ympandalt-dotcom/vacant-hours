// ---------- Emotes ----------
// Poses are written in degrees. A hand or foot is aimed with [out, up]: out 0 is straight ahead, 90 is to the side, minus crosses the body; up -90 hangs down, 0 is level.
const u0=.335,sn=Math.sin,cs=Math.cos,ab=Math.abs,D=Math.PI/180,sq=(t,a)=>a[Math.floor(t)%a.length],ez=(t,a)=>{const i=Math.floor(t),f=t-i,k=Math.min(1,f*2.2),e=k*k*(3-2*k);return a[(i+a.length-1)%a.length]*(1-e)+a[i%a.length]*e};
const LA=(p,o,e)=>{p.ls=0;p.la=-(e+90)*D;p.ly=o*D},RA=(p,o,e)=>{p.rs=0;p.ra=-(e+90)*D;p.ry=-o*D},sit=(p,y=1.55)=>{p.dy=-u0*y},LL=(p,o,e)=>{p.ll=-(e+90)*D;p.lw=o*D},RL=(p,o,e)=>{p.rl=-(e+90)*D;p.rw=-o*D};
// stand: feet s apart, left leg f and right leg g forward; the hips drop so that a foot stays on the floor
const st=(p,s,f=0,g=0,hop=0)=>{p.lo=s*D;p.ro=-s*D;p.ll=-f*D;p.rl=-g*D;p.dy=hop-u0*2*(1-cs(s*D)*Math.max(cs(f*D),cs(g*D)))};
// key frames: [left out, left up, right out, right up, spin, roll, tilt, feet apart, left leg, right leg, hop, head]
const mir=k=>[k[2],k[3],k[0],k[1],-k[4],-k[5],k[6],k[7],k[9],k[8],k[10],k[11]],K=(p,t,beat,F)=>{const v=n=>ez(t/beat,F.map(k=>k[n]||0));LA(p,v(0),v(1));RA(p,v(2),v(3));p.spin=v(4)*D;p.roll=v(5)*D;p.tilt=v(6)*D;st(p,v(7),v(8),v(9),v(10));p.head=v(11)*D},both=F=>F.concat(F.map(mir));
const kPrince=both([[-45,-50,120,-55,-12,0,6,24,18,-10,0,4],[80,-40,80,-40,0,0,0,26,0,0,0,0],[70,-50,125,0,14,4,-3,24,-8,14,0,0]]);
const kAvgn=[[-12,-52,-12,-52,0,0,50,16,8,8,0,-14],[12,-30,-42,-42,14,-6,16,20,42,-12,0,0],[-12,-52,-12,-52,0,0,50,16,8,8,0,-14],[-42,-42,12,-30,-14,6,16,20,-12,42,0,0]];
const kGlit=both([[42,32,96,-12,-10,6,2,6,0,0,0,0],[90,0,102,-38,0,0,0,4,0,0,0,0],[84,-38,104,-44,8,-3,0,5,0,0,0,0],[90,4,100,-30,0,2,0,4,0,0,.03,0]]);
const kPara=both([[22,-62,-36,8,-10,0,-2,5,-24,30,0,0],[-58,-16,58,-62,-6,4,4,14,34,0,0,4],[-46,30,50,-72,6,5,0,24,0,0,0,0],[-44,24,42,-78,8,4,0,26,-6,4,.04,0]]);
const kCory=[[60,-72,72,-34,-8,3,2,4,0,0,.03,0],[70,-66,60,-66,0,0,2,15,0,0,0,0],[-48,-56,60,-74,8,-3,4,17,0,0,0,4],[62,-66,70,-66,0,0,2,5,0,0,.03,0]];
const kRean=[[64,26,64,26,0,0,-4,8,14,14,0,-6],[34,42,34,42,0,0,-6,12,28,28,0,-8],[90,2,90,2,0,0,78,10,14,14,0,20],[96,14,96,14,0,0,68,10,10,10,0,10]];
const kJack=[[48,18,48,18,0,0,0,15,22,22,0,0],[84,2,14,-22,16,-4,2,16,34,6,0,0],[20,36,20,36,0,0,-3,15,26,26,.03,-6],[14,-22,84,2,-16,4,2,16,6,34,0,0]];
const kDist=both([[12,-26,-26,14,-6,2,4,11,8,8,0,4],[42,28,-12,54,-12,8,0,13,26,0,0,6],[-10,44,62,-66,6,-5,0,11,10,10,.03,0]]);
const kScar=[[-52,-44,-52,-44,0,0,14,9,0,8,0,16],[-52,-44,-52,-44,6,0,16,9,0,8,0,18],[-50,16,4,-14,-24,4,6,9,4,12,0,6],[4,-14,-50,16,24,-4,6,9,12,4,0,6]];
const EM={
 'Boat':(t,p)=>{const a=sn(t*2.78);LA(p,-4+a*34,-8);RA(p,-4-a*34,-8);p.spin=a*.3;p.roll=-a*.12;p.tilt=.1;p.head=-.05;st(p,20,16,16)},
 'Prince':(t,p)=>K(p,t,.35,kPrince),
 'Follow':(t,p)=>{RA(p,ez(t/.49,[4,-42]),ez(t/.49,[2,26]));LA(p,62,-74);p.spin=-.12;p.head=sn(t*6.4)*.05;st(p,4)},
 'Hypnodance':(t,p)=>{const m=t%6.9<3.45,a=sn(t*5.46);if(m){LA(p,-56+a*6,28);RA(p,28,-6+a*8)}else{RA(p,-56-a*6,28);LA(p,28,-6-a*8)}p.spin=a*.3;p.roll=a*.12;st(p,11,a*9,-a*9)},
 // from his recording: the arm and the leg of one side go out together, the arm to the side and the leg back behind the other one, twice every 2 beats of the music
 'Best Mates':(t,p)=>{const c=cs((t-.04)*11.306),k=v=>Math.pow((1+v)/2,1.4),r=k(c),l=k(-c);RA(p,62+c*30,-53+c*43);LA(p,62-c*30,-53-c*43);p.rl=r*34*D;p.ro=r*24*D;p.ll=l*34*D;p.lo=-l*24*D;p.spin=-c*.24;p.roll=c*.1;p.hr=-c*.05;p.dy=(1-c*c)*.035},
 'AVGN':(t,p)=>K(p,t,.34,kAvgn),
 'Glitter':(t,p)=>K(p,t,.325,kGlit),
 'Angel Sit':(t,p)=>{sit(p);const a=sn(t*2.75);LL(p,42,-4);RL(p,42,-4);LA(p,-28,-62);RA(p,-28,-62);p.roll=a*.13;p.hr=a*.2;p.tilt=.06},
 'Scared':(t,p)=>{K(p,t,.42,kScar);p.tilt+=sn(t*41)*.02;p.roll+=sn(t*37)*.02;p.spin+=sn(t*33)*.02},
 'Wave':(t,p)=>{RA(p,88,48+sn(t*9.8)*20);LA(p,80,-84);p.roll=.03},
 'METROMAN':(t,p)=>{const m=t%4.9<2.45,q=t/.306,o=ez(q,[62,14,-22,0]),e=ez(q,[48,64,30,-84]),h=ez(q,[0,0,0,14])*D;if(m){LA(p,72,0);RA(p,o,e)}else{RA(p,72,0);LA(p,o,e)}p.spin=(m?1:-1)*.16;p.tilt=h;p.head=h;st(p,24)},
 'Liar Dancer':(t,p)=>{const m=t%6.74<3.37,q=t/.21,e=ez(q,[52,30,4,30]),o=ez(q,[48,60,74,60]);if(m){LA(p,o,e);RA(p,-58,-48)}else{RA(p,o,e);LA(p,-58,-48)}p.spin=(m?-1:1)*.4;p.roll=(m?-1:1)*sn(q*1.571)*.05;st(p,5,m?14:-6,m?-6:14,ab(sn(q*1.571))*.03)},
 'Lost in Paradise':(t,p)=>K(p,t,.22,kPara),
 'Overthinking':(t,p)=>{const a=sn(t*1.89);LA(p,-66,-34);RA(p,-26,22+sn(t*7)*4);p.head=.3+a*.06;p.hr=a*.12;p.spin=a*.14;p.roll=a*.03;st(p,5)},
 "Cory's Shuffle":(t,p)=>K(p,t,.154,kCory),
 'Reanimated':(t,p)=>K(p,t,.31,kRean),
 'Magic Broom':(t,p)=>{p.dy=.35+sn(t*2)*.09;p.ll=p.rl=-1.4;RA(p,40,-62);LA(p,62,-60);p.spin=.75;p.roll=sn(t*1.3)*.05},
 'Mulani':(t,p)=>{const q=t/.33,s=sn(t*38)*7,k=Math.floor(t/3.3)%2;LA(p,ez(q,k?[-30,-30,60,60]:[70,58]),-30+s);RA(p,ez(q,k?[60,60,-30,-30]:[58,70]),-30-s);p.roll=ez(q,[6,-6])*D;p.spin=k?ez(q,[-.5,-.5,.5,.5]):0;st(p,9,ez(q,k?[0,0,42,42]:[14,-4]),ez(q,k?[42,42,0,0]:[-4,14]))},
 'Distraction':(t,p)=>K(p,t,.39,kDist),
 'Jackenstein':(t,p)=>K(p,t,.36,kJack),
 'Clipped':(t,p)=>{RA(p,4+sn(t*1.57)*5,6);LA(p,62,-46+sn(t*3.1)*8);p.hy=-.22;p.head=.08;p.roll=sn(t*1.57)*.05;st(p,7)},
 // takes the head off, holds it up, and eats the apple that was under it
 'Apple':(t,p)=>{const c=t%5.87,s=(a,b)=>{const k=clamp((c-a)/(b-a),0,1);return k*k*(3-2*k)},up=s(0,.6)-s(5.2,5.8),off=s(.7,1.3)-s(4.6,5.2),r=s(1.7,2.3)-s(4.1,4.6),bite=s(2.5,3);LA(p,lerp(80,58,up),lerp(-85,62,up));RA(p,lerp(80,-34+bite*20,r),lerp(-85,20+bite*24,r));p.hx=off*.8;p.hh=off*.44;p.hz=off*.1;p.hr=-off*.12+bite*r*sn(t*14)*.1;p.ap=off>.02?[r,bite*r]:null;st(p,3)},
 'Laydown':(t,p)=>{p.tilt=-1.571;sit(p);LA(p,60,24);RA(p,60,24);p.ll=.05;p.rl=-.2+sn(t*2)*.04;p.lw=-.05;p.rw=.05;p.ro=.12},
 'Sit 1':(t,p)=>{sit(p);LL(p,4,18);RL(p,-34,-2);LA(p,-6,-18);RA(p,150,-48);p.tilt=-.08+sn(t*1.5)*.015},
 'Sit 2':(t,p)=>{sit(p);LL(p,-1,4);RL(p,-1,4);LA(p,-14,-26);RA(p,-14,-26);p.tilt=.3+sn(t*1.5)*.02;p.head=.3},
 'Sit 3':(t,p)=>{sit(p);LL(p,2,0);RL(p,2,0);LA(p,140,-52);RA(p,140,-52);p.tilt=-.16+sn(t*1.5)*.015},
 'Play Dead':(t,p)=>{p.tilt=1.571;sit(p);p.ls=1.9;p.rs=-.8;p.ll=.1;p.rl=-.15;p.hr=.5},
 'Almond Water':(t,p)=>{const c=t%8,k=clamp(c<3?(c-1)*2:1-(c-6)*2,0,1),e=k*k*(3-2*k);RA(p,-18+e*-6,-34+e*62);LA(p,66,-72);p.head=-e*.35;p.tilt=-e*.1;st(p,3)},
 'Looping':(t,p)=>{p.dy=.34+sn(t*2.1)*.09;LA(p,62,-34+sn(t*2.1)*8);RA(p,68,-46-sn(t*2.1)*8);p.ll=-.75;p.rl=.12;p.tilt=.1;p.spin=t*.529;p.roll=sn(t*1.6)*.06},
 'Odd Sit 1':(t,p)=>{sit(p);LL(p,1,0);RL(p,1,0);LA(p,-38,-24);RA(p,-38,-24);p.tilt=.3+sn(t*1.4)*.02;p.head=.65},
 'Odd Sit 2':(t,p)=>{sit(p,1.6);LL(p,104,-2);RL(p,104,-2);LA(p,-4,-56);RA(p,-4,-56);p.tilt=.08;p.hr=sn(t*1.2)*.05},
 'Disappointed':(t,p)=>{p.hy=sn(t*4)*.45;p.head=.18;LA(p,82,-74);RA(p,82,-74);st(p,4)},
 'Caramella':(t,p)=>{const q=t/.18,h=ez(q,[1,-1]),e=ez(q,[0,16]);LA(p,34,64+e);RA(p,34,64+e);p.roll=h*.12;st(p,6,h>0?h*14:0,h<0?-h*14:0,ab(sn(q*1.571))*.03)},
 'Snow Angel':(t,p)=>{p.tilt=-1.571;sit(p);const a=.5-.5*cs(t*2.99);p.ls=.3+a*1.7;p.rs=-p.ls;p.lo=a*.42;p.ro=-a*.42},
 'Hot Cocoa':(t,p)=>{const c=t%5.2,k=clamp(c<2.2?(c-.6)*2.5:1-(c-2.2)*2.5,0,1);RA(p,-6-k*30,-4+k*20);LA(p,72,-76);p.head=-k*.16},
 'Chilly':(t,p)=>{const j=sn(t*43)*1.6;LA(p,-62+j,-14);RA(p,-62-j,-20);p.tilt=.14;p.head=.24;p.roll=j*.02;st(p,3)},
 'Shoveling':(t,p)=>{const q=t/.42,e=ez(q,[-72,-66,-18,-24]),y=ez(q,[0,.05,.75,.7]);RA(p,-22,e);LA(p,-34,e-6);p.tilt=ez(q,[.5,.44,.06,.1]);p.spin=y;st(p,10,14,-12)},
 'Giant Cookie':(t,p)=>{const b=t%2<.35?sn(t%2/.35*3.14):0;LA(p,-8,-6);RA(p,-8,-6);p.head=.1+b*.35;p.roll=sn(t*2.4)*.06;st(p,8)},
 'Figurines':(t,p)=>{const a=sn(t*5.9);LA(p,16,-8+a*20);RA(p,16,-8-a*20);p.head=.16;p.hy=a*.3;p.roll=a*.03;st(p,5)},
 'Bell Ringer':(t,p)=>{const a=sn(t*12);RA(p,52,22+a*20);LA(p,66,-40);p.tilt=.2;p.head=.1;p.roll=sn(t*6)*.08;st(p,17,16,16,ab(sn(t*6))*.1)}};
const EMOTES=Object.keys(EM),EM_FREE=['Boat','Best Mates','Glitter','Hot Cocoa','AVGN'],EM_WALK=['Hot Cocoa','Magic Broom'],EM_COST=200,SLOT_COST=400;
// things they hold. g is the matrix of the hand's arm, b the body's
const EMP={
 'Hot Cocoa':(P,g)=>{P(g,'cyl',0,-.63,.13,.17,.17,.2,[.75,.74,.7]);P(g,'cyl',0,-.63,.232,.14,.14,.02,[.2,.08,.03]);P(g,'box',.11,-.63,.13,.05,.03,.12,[.75,.74,.7])},
 'Clipped':(P,g)=>{P(g,'box',0,-.66,.12,.16,.03,.3,[.03,.03,.035]);P(g,'box',0,-.642,.12,.13,.01,.26,[.4,.6,1],1)},
 'Apple':(P,g,b,m,t)=>{const p={};EM.Apple(t,p);if(!p.ap)return;const f=p.ap[0]>.9?g:b,q=f===g?[0,-.74,.02]:[0,.84,0];P(f,'sphere',...q,.3,.28,.3,[.6,.04,.03]);P(f,'box',q[0],q[1]+.16,q[2],.025,.08,.025,[.15,.09,.03])},
 'Almond Water':(P,g)=>{P(g,'cyl',0,-.68,.14,.15,.15,.34,[.75,.7,.6]);P(g,'cyl',0,-.68,.36,.07,.07,.1,[.2,.3,.6])},
 'Shoveling':(P,g,b,m)=>{P(g,'box',0,-.95,-.05,.05,1.1,.05,[.35,.2,.08]);P(g,'box',0,-1.6,-.05,.36,.42,.04,[.3,.32,.36]);P(m,'sphere',0,.02,1.15,1,.6,.7,[.8,.82,.86]);P(m,'sphere',-.36,.02,1.35,.55,.34,.5,[.8,.82,.86])},
 'Mulani':(P,g)=>{P(g,'box',0,-.72,.1,.05,.05,.34,[.45,.27,.1]);P(g,'sphere',0,-.72,.38,.25,.25,.33,[.55,.07,.05]);P(g,'sphere',0,-.72,.4,.26,.26,.12,[.1,.4,.16])},
 'Looping':(P,g,b,m,t,s)=>{if(s<0)return;P(g,'box',0,-.78,.0,.03,.2,.03,[.08,.07,.06]);P(g,'box',0,-1.02,0,.17,.26,.17,[1,.66,.25],1);P(g,'box',0,-.88,0,.22,.04,.22,[.08,.07,.06]);P(g,'box',0,-1.17,0,.22,.04,.22,[.08,.07,.06])},
 'Chilly':(P,g,b,m,t)=>{for(let k=0;k<12;k++){const a=k*2.4,f=(t*.45+k*.083)%1;P(m,'box',Math.cos(a+t*.3)*(.5+k%3*.14),2-f*1.9,Math.sin(a+t*.3)*(.5+k%3*.14),.035,.035,.035,[.9,.93,1],1)}},
 'Giant Cookie':(P,g,b)=>{const c=[.42,.22,.08],w=[.85,.82,.76];P(b,'cyl',0,.62,.72,.5,.5,.1,c);P(b,'cyl',0,1,.72,.34,.34,.1,c);for(const s of[-1,1]){P(b,'cyl',s*.3,.7,.72,.2,.2,.1,c);P(b,'cyl',s*.15,.3,.72,.22,.22,.1,c);P(b,'sphere',s*.07,1.04,.66,.05,.05,.03,w)}},
 'Bell Ringer':(P,g)=>{P(g,'cone',0,-.82,-.02,.26,.28,.26,[.75,.55,.15]);P(g,'cyl',0,-.64,-.02,.05,.16,.05,[.25,.12,.05],1)},
 'Figurines':(P,g,b,m,t,s)=>{const c=s<0?[.6,.08,.07]:[.08,.36,.14];P(g,'box',0,-.74,.16,.13,.09,.22,c);P(g,'sphere',0,-.74,.33,.12,.12,.12,[.7,.5,.36]);P(g,'box',0,-.74,.42,.15,.15,.06,c);P(g,'box',0,-.74,.02,.13,.08,.1,[.06,.05,.05])},
 'Magic Broom':(P,g,b)=>{P(b,'box',0,-.17,0,1.9,.06,.06,[.3,.16,.06]);P(b,'cone',1.05,-.17,0,.34,.5,.34,[.5,.34,.12])}};
for(const k of['Mulani','Figurines','Looping'])EMP[k].two=1;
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
