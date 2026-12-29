// ===== STILL LIFE'S SOUNDS =====
// All cut from the owner's recordings. A path is a file in the same folder as index.html.
const STILL_CRIES=['still_cry1.mp3','still_cry2.mp3','still_cry3.mp3','still_cry4.mp3','still_cry5.mp3']; // screams while it chases you
const SCARE_FILES={scream:'scare_scream.mp3',deep:'scare_deep.mp3',wood:'scare_wood.mp3',machine:'scare_machine.mp3'}; // jumpscare sounds
const BELL_FILES={walk:'bell_walk.mp3',run:'bell_run.mp3',task:'bell_task.mp3',kill:'bell_kill.mp3'}; // the Bellhop: steps, running, giving the task, the attack
const STILL_FILES={walk:'still_walk.mp3',run:'still_run.mp3',kill:'still_kill.mp3'}; // Still Life: walking, running, killing
const CAR_FILES={step:'car_step.mp3',kill:'car_kill.mp3',music:'car_music.mp3'}; // the Caroler: moving, killing, and its music box
let ac,master,noise,humG,wat,tvG,heart=0;
let slF,slP,slCry;const stillCry=[];
// Loads one of the files
// one at a time, with a breath in between, so the game does not stop when sound starts
let sndQ=Promise.resolve();
function mySound(path,use){sndQ=sndQ.then(()=>new Promise(ok=>{const go=()=>setTimeout(ok,45);setTimeout(go,4000);mySound1(path,b=>{use(b);go()},go)}))}
function mySound1(path,use,done){const fail=()=>{console.warn('Could not load a sound');done()};const dec=a=>ac.decodeAudioData(a,b=>{let top=.001;for(let c=0;c<b.numberOfChannels;c++)for(const v of b.getChannelData(c))top=Math.max(top,Math.abs(v));for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=Math.tanh(d[i]/top*1.5)*.8}use(b)},fail);
 try{if(path.startsWith('data:')){const t=atob(path.slice(path.indexOf(',')+1)),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);dec(u.buffer)}else fetch(path).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(dec).catch(fail)}catch(e){fail()}}
function audio(){if(ac){ac.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();ac.resume();master=ac.createGain();master.gain.value=sv.vol;master.connect(ac.destination);
 noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 humG=ac.createGain();humG.gain.value=0;humG.connect(master);for(const[f,g,t]of[[60,.05,'sine'],[120,.05,'sawtooth'],[241,.014,'square'],[43,.07,'sine']]){const o=ac.createOscillator(),q=ac.createGain();o.type=t;o.frequency.value=f;q.gain.value=g;o.connect(q);q.connect(humG);o.start()}
 const w=ac.createBufferSource(),wf=ac.createBiquadFilter();w.buffer=noise;w.loop=true;wf.type='lowpass';wf.frequency.value=420;wat=ac.createGain();wat.gain.value=0;w.connect(wf);wf.connect(wat);wat.connect(master);w.start();
 tvG=ac.createGain();tvG.gain.value=0;tvG.connect(master);
 slF=ac.createBiquadFilter();slF.type='lowpass';slF.frequency.value=900;slP=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();slF.connect(slP);slP.connect(master);
 STILL_CRIES.forEach((f,i)=>mySound(f,b=>{stillCry[i]=b;if(!i)slCry=b}));carP=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();carF=ac.createBiquadFilter();carF.type='lowpass';carF.frequency.value=6000;carF.connect(carP);carP.connect(master);for(const k in CAR_FILES)mySound(CAR_FILES[k],b=>{carBuf[k]=b;if(k!=='kill'){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.05;s.loopEnd=.05+(k==='step'?3.06:15);g.gain.value=0;s.connect(g);g.connect(carF);s.start();carG[k]=[g,s]}});for(const k in STILL_FILES)mySound(STILL_FILES[k],b=>{stillBuf[k]=b;if(k!=='kill'){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.05;s.loopEnd=.05+STILL_LOOP[k];g.gain.value=0;s.connect(g);g.connect(slF);s.start();stillG[k]=[g,s];if(k==='run')stillG.src=s}});for(const k in SCARE_FILES)mySound(SCARE_FILES[k],b=>{scareBuf[k]=b});bellP=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();bellF=ac.createBiquadFilter();bellF.type='lowpass';bellF.frequency.value=6000;bellF.connect(bellP);bellP.connect(master);for(const k in BELL_FILES)mySound(BELL_FILES[k],b=>{bellBuf[k]=b;if(k==='walk'||k==='run'){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.08;s.loopEnd=.08+BELL_LOOP[k];g.gain.value=0;s.connect(g);g.connect(bellF);s.start();bellG[k]=[g,s]}});
const raw=atob(CLIP),u8=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u8[i]=raw.charCodeAt(i);
 ac.decodeAudioData(u8.buffer,b=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.connect(tvG);s.start()},()=>{})}
function burst(f,q,g,len,type='bandpass'){if(!ac)return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),v=ac.createGain(),t=ac.currentTime;s.buffer=noise;b.type=type;b.frequency.value=f;b.Q.value=q;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0005,t+len);s.connect(b);b.connect(v);v.connect(master);s.start(t,Math.random());s.stop(t+len)}
function tone(f,g,len,at=0,type='sine'){if(!ac)return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.value=f;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.01);v.gain.exponentialRampToValueAtTime(.0005,t+len);o.connect(v);v.connect(master);o.start(t);o.stop(t+len)}
const chime=()=>{[659,880,1175].forEach((f,i)=>tone(f,.09,.7,i*.09))};
const scareBuf={},bellBuf={},bellG={},BELL_LOOP={walk:1.44,run:1.45};let bellP,bellF;
// one of his recordings, once
function bellPlay(k,v=1,at=0){if(!ac||!bellBuf[k])return false;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=bellBuf[k];g.gain.value=v;s.connect(g);g.connect(k==='kill'?master:bellF);s.start(ac.currentTime+at);return true}
// his steps follow how fast he really moves, and get duller behind walls
function bellSteps(dt){if(!ac||!bellF)return;const e=mobs.find(m=>m.k==='bellhop'),t=ac.currentTime;let w=0,r=0;if(e&&!busy&&!sv.calm&&mode!=='menu'&&mode!=='tv'){const m=Math.hypot(e.x-(e.bx??e.x),e.z-(e.bz??e.z))/Math.max(dt,.001);e.bx=e.x;e.bz=e.z;e.bs=lerp(e.bs||0,Math.min(m,9),Math.min(1,dt*6));const d=near(e),v=Math.max(0,1-d/30)**1.6,run=clamp((e.bs-2.6)/1.4,0,1),go=clamp((e.bs-.3)/.5,0,1);w=v*go*(1-run);r=v*go*run;const clear=sight(cam.x,cam.y,cam.z,e.x,e.y+1.6,e.z);bellF.frequency.setTargetAtTime(clear?9000:900,t,.2);if(bellP.pan)bellP.pan.setTargetAtTime(clamp(((e.x-pl.x)*Math.cos(pl.yaw)-(e.z-pl.z)*Math.sin(pl.yaw))/(d+2),-.85,.85),t,.1);if(bellG.walk)bellG.walk[1].playbackRate.setTargetAtTime(clamp(e.bs/1.6,.8,1.5),t,.2);if(bellG.run)bellG.run[1].playbackRate.setTargetAtTime(clamp(e.bs/5.6,.85,1.2),t,.2)}if(bellG.walk)bellG.walk[0].gain.setTargetAtTime(w*.9,t,.08);if(bellG.run)bellG.run[0].gain.setTargetAtTime(r,t,.08)}
const carBuf={},carG={};let carP,carF;
function carKill(){if(!ac||!carBuf.kill)return false;const s=ac.createBufferSource();s.buffer=carBuf.kill;s.connect(master);s.start();return true}
// its rattling steps stop dead when it freezes; the music box plays all through the red rooms, louder the closer it is
function carSound(dt){if(!ac||!carF)return;const e=mobs.find(m=>m.k==='caroler'),t=ac.currentTime;let st=0,mu=0;if(e&&!busy&&!sv.calm&&mode!=='menu'&&mode!=='tv'){const m=Math.hypot(e.x-(e.bx??e.x),e.z-(e.bz??e.z))/Math.max(dt,.001);e.bx=e.x;e.bz=e.z;e.bs=lerp(e.bs||0,Math.min(m,9),Math.min(1,dt*14));const d=near(e),clear=sight(cam.x,cam.y,cam.z,e.x,e.y+1.5,e.z);st=Math.max(0,1-d/28)**1.5*clamp((e.bs-.3)/.6,0,1);mu=Math.max(inFestive()?.16:0,Math.max(0,1-d/38)**1.6*.75);carF.frequency.setTargetAtTime(clear?9000:1500,t,.2);if(carP.pan)carP.pan.setTargetAtTime(clamp(((e.x-pl.x)*Math.cos(pl.yaw)-(e.z-pl.z)*Math.sin(pl.yaw))/(d+2),-.8,.8),t,.1);if(carG.step)carG.step[1].playbackRate.setTargetAtTime(clamp(.72+e.bs*.055,.75,1.12),t,.1)}
 if(carG.step)carG.step[0].gain.setTargetAtTime(st,t,.04);if(carG.music)carG.music[0].gain.setTargetAtTime(mu,t,.5)}
const stillBuf={},stillG={},STILL_LOOP={walk:3.82,run:3.47};
function stillKill(){if(!ac||!stillBuf.kill)return false;const s=ac.createBufferSource();s.buffer=stillBuf.kill;s.connect(master);s.start();return true}
// his steps: walking or running, by how fast he really moves
function stillSteps(e,v,dt){const t=ac.currentTime,m=Math.hypot(e.x-(e.bx??e.x),e.z-(e.bz??e.z))/Math.max(dt,.001);e.bx=e.x;e.bz=e.z;e.bs=lerp(e.bs||0,Math.min(m,9),Math.min(1,dt*6));const run=clamp((e.bs-2.4)/1.2,0,1),go=clamp((e.bs-.3)/.5,0,1);stillStep(v*go*(1-run)*1.1,v*go*run*1.1,t);if(stillG.walk)stillG.walk[1].playbackRate.setTargetAtTime(clamp(e.bs/1.5,.85,1.3),t,.2)}
// a chase: the running loop starts over on its first step and the scream starts with it. Every next scream waits for a step too
const RUN_BEAT=STILL_LOOP.run/8;let runT0=0,cryEnd=0,cryLast=-1,cryG=null;
function chaseStart(){const g=stillG.run,t=ac.currentTime;if(g){try{g[1].stop()}catch(e){}const s=ac.createBufferSource();s.buffer=stillBuf.run;s.loop=true;s.loopStart=.05;s.loopEnd=.05+STILL_LOOP.run;s.connect(g[0]);s.start(t,.05);g[1]=s;g[0].gain.cancelScheduledValues(t)}runT0=t;cryEnd=0}
function chaseCry(v){const l=stillCry.map((b,i)=>b?i:-1).filter(i=>i>=0&&(i!==cryLast||stillCry.length<2)),t=ac.currentTime;if(!l.length||t<cryEnd)return;const i=l[Math.random()*l.length|0],n=Math.max(0,Math.ceil((t-runT0-.03)/RUN_BEAT)),at=Math.max(t,runT0+n*RUN_BEAT),s=ac.createBufferSource();s.buffer=stillCry[i];cryG=ac.createGain();cryG.gain.value=v;s.connect(cryG);cryG.connect(slF);s.start(at);cryLast=i;cryEnd=at+s.buffer.duration+RUN_BEAT*(1+(Math.random()*3|0))}
function stillStep(w,r,t){if(stillG.walk)stillG.walk[0].gain.setTargetAtTime(w,t,.08);if(stillG.run)stillG.run[0].gain.setTargetAtTime(r,t,.08)}
function scareSound(k){if(!ac)return;if(k==='still'&&stillKill())return;const b=k==='still'?slCry:scareBuf[k]||slCry;if(!b)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;g.gain.setValueAtTime(1,t);g.gain.setValueAtTime(1,t+1.4);g.gain.linearRampToValueAtTime(0,t+1.55);s.connect(g);g.connect(master);s.start(0,0,1.6);tone(46,.6,1.3,0,'sawtooth')}
// silent until it moves; it only screams while it runs after someone
function stillVoice(dt){if(!ac||!slF)return;const e=mobs.find(m=>m.k==='still'),t=ac.currentTime,hush=()=>{if(cryG){cryG.gain.setTargetAtTime(0,t,.12);cryG=null}cryEnd=0};if(!e||sv.calm||mode==='menu'||mode==='tv'||busy){hush();stillStep(0,0,t);if(e)e.vo=0;return}
 const d=near(e),clear=sight(cam.x,cam.y,cam.z,e.x,e.y+2,e.z),dx=e.x-pl.x,dz=e.z-pl.z,go=e.hot&&!(e.stun>0)&&!scare;
 if(go&&!e.vo&&d<60)chaseStart();else if(!go&&e.vo)hush();e.vo=go?1:0;
 stillSteps(e,Math.max(0,1-d/34)**1.5,dt);slF.frequency.setTargetAtTime((clear?6500:1500)*(.35+.65*Math.max(0,1-d/48)),t,.2);if(slP.pan)slP.pan.setTargetAtTime(clamp((dx*Math.cos(pl.yaw)-dz*Math.sin(pl.yaw))/(d+2),-.85,.85),t,.1);
 const v=Math.max(0,1-d/60)**1.3*.95;if(go&&d<60){chaseCry(v);if(cryG)cryG.gain.setTargetAtTime(v,t,.15)}}
// ---------- emote music ----------
// Plays while you, or a friend near you, do the emote. One loop is 16 beats, and the dance moves on the same beat
const MATES_FILE='emote_mates.mp3';
const MATES_LEN=8.89179;let matesBuf=null,matesAsked=false,mates=null;
function emoteSound(){if(!ac)return;const t=ac.currentTime;
 if(!matesAsked){matesAsked=true;const dec=a=>ac.decodeAudioData(a,b=>{matesBuf=b},()=>{});try{if(MATES_FILE.startsWith('data:')){const s=atob(MATES_FILE.slice(MATES_FILE.indexOf(',')+1)),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);dec(u.buffer)}else fetch(MATES_FILE).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(dec).catch(()=>{matesAsked=false})}catch(e){}}
 let who=null,v=0,et=0;if(mode!=='menu'&&mode!=='tv'&&!busy){if(pl.emote==='Best Mates'){who=pl;v=1;et=pl.et}else for(const p of others()){if(p.l!==L.key||p.z||p.emote!=='Best Mates')continue;const k=Math.max(0,1-Math.hypot(p.x-pl.x,p.zz-pl.z)/22)**1.5;if(k>v){v=k;who=p;et=p.et}}}
 if(mates&&(mates.who!==who||mates.et!==et)){mates.g.gain.setTargetAtTime(0,t,.04);mates.s.stop(t+.25);mates=null}
 if(!who||!matesBuf)return;
 if(!mates){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=matesBuf;s.loop=true;s.loopStart=.05;s.loopEnd=.05+MATES_LEN;g.gain.value=0;s.connect(g);g.connect(master);s.start(t,.05+Math.max(0,time-et)%MATES_LEN);mates={who,et,s,g}}
 mates.g.gain.setTargetAtTime(v*.8,t,.05)}
