// ---------- Bad wiring ----------
// Only in the Backrooms. A patch of failing lamps drifts through the halls, and sometimes all the power goes for one to five minutes.
// The timetable comes from the clock, so everybody in the same place loses the light at the same moment.
const SLOT=600;
function outage(k,now=Date.now()/1000){if(k!=='lobby')return null; // only the Backrooms lose power
 const s=Math.floor(now/SLOT);let h=2166136261;for(const c of k+s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}const r=()=>{h=Math.imul(h^h>>>15,2246822519);h^=h>>>13;return(h>>>0)/4294967296};r();if(r()>.6)return null;const a=s*SLOT+50+r()*220,b=a+60+r()*240;return{a,b,now}}
// Liminal Home and the furniture store have their own power
const noCuts=()=>inHome()||inStore();
let power=1,out=false,outT=9,gh=null,ghT=25+Math.random()*30,seenKey='';
const soft=()=>sv.flick===false;
// Slow, uneven stutter: never more than about two flashes a second
const stut=(t,seed=0)=>{const q=t*2.7+seed,i=Math.floor(q),f=q-i,n=j=>{const v=Math.sin(j*127.1+seed*3.7)*43758.5;return v-Math.floor(v)},w=clamp(f*4,0,1);return lerp(n(i-1),n(i),w)};
function powerTick(dt){if(mode==='menu'||mode==='tv'||sv.calm){power+=(1-power)*Math.min(1,dt*4);gh=null;return}
 const o=noCuts()?null:outage(L.key),on=!!o&&o.now>=o.a&&o.now<o.b,pre=!!o&&o.now>=o.a-16&&o.now<o.a,fresh=seenKey!==L.key;outT+=dt;
 if(on!==out||fresh){if(on&&!busy){say(fresh?'The power is out here':'The lights are out. Use your flashlight');if(!fresh){burst(90,1,1.1,.9,'lowpass');burst(2600,1,.4,.12);tone(120,.5,1.4,0,'sawtooth');tone(60,.6,2)}}else if(!on&&out&&!fresh&&!noCuts()){say('The power is back');burst(1800,2,.35,.1);tone(120,.25,.8,0,'square')}if(on!==out||fresh)outT=fresh?9:0;if(on!==out)ghT=60+Math.random()*80;out=on;seenKey=L.key;if(fresh){gh=null;power=on?0:1}}
 const goal=out?0:1;power=outT<1.8&&!soft()?lerp(1-goal,goal,clamp(outT/1.8,0,1)>.8?1:stut(outT,5)>.55?1:.12):power+(goal-power)*Math.min(1,dt*(soft()?1.2:9));
 // the patch of failing lamps
 if(!gh&&L.key==='lobby'&&!noCuts()){ghT-=dt*(pre?30:1);if(ghT<0&&!out&&!inLift()&&!busy){const f=flow(pl.x,pl.z,20),c=[];for(let k=0;k<f.length;k++)if(f[k]>8&&f[k]<19)c.push(k);const k=c[Math.random()*c.length|0];if(k===undefined)ghT=10;else{gh={x:k%L.W+.5,z:(k/L.W|0)+.5,y:L.f[k],yaw:0,walk:0,t:0,life:20+Math.random()*24,ft:0,s:0,sd:Math.random()*50}}}}
 if(gh){gh.t+=dt;gh.ft-=dt;if(gh.ft<0){gh.ft=.6;gh.f=flow(pl.x,pl.z,45)}const D=near(gh);if(D>7)follow(gh,gh.f,1.2,dt);if(pre)gh.life=Math.max(gh.life,gh.t+2);const env=clamp(gh.t/2.5,0,1)*clamp((gh.life-gh.t)/2,0,1),n=stut(time,gh.sd),w=soft()?.45+.2*Math.sin(time*.8):n>.52?.93:n*.35,was=gh.s;gh.s=env*w;
  if(was<.5&&gh.s>=.5&&D<22){const v=1-D/23;burst(3400,7,.16*v,.05);tone(118+Math.random()*6,.07*v,.22,0,'sawtooth')}
  if(gh.t>gh.life||out&&outT>2){gh=null;ghT=60+Math.random()*80}}}
function powerUniforms(u,on=1){gl.uniform1f(u.uPw,on?power:1);if(on&&gh)gl.uniform4f(u.uGh,gh.x,gh.z,13,gh.s);else gl.uniform4f(u.uGh,0,0,1,0)}
