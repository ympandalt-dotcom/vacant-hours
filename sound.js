// ===== YOUR STILL LIFE SOUND =====
// Put a path ('still.mp3', in the same folder as index.html) or a data:audio/... link between the quotes.
// Leave '' to keep the built-in sound.
const MY_STILL_IDLE='still_idle.mp3';     // plays on repeat while Still Life is near
const SCARE_FILES={scream:'scare_scream.mp3',deep:'scare_deep.mp3',wood:'scare_wood.mp3',machine:'scare_machine.mp3'}; // jumpscare sounds
const MY_STILL_SCREECH='still_screech.mp3';  // plays when it chases you ('' = same as idle)
const BELL_FILES={walk:'bell_walk.mp3',run:'bell_run.mp3',task:'bell_task.mp3',kill:'bell_kill.mp3'}; // the Bellhop: steps, running, giving the task, the attack
const STILL_FILES={walk:'still_walk.mp3',run:'still_run.mp3',kill:'still_kill.mp3'}; // Still Life: walking, running, killing
let ac,master,noise,humG,wat,tvG,heart=0;
// Still Life's voice: an original reed-like cry built from odd harmonics, breath and a cracking pitch, barely overdriven.
// keys: [time, pitch Hz, loudness, crack 0-1]
function reed(sr,len,keys,seed,drive){const n=sr*len|0,d=new Float32Array(n);let ph=0,ph2=0,k=0,q=seed,lp=0,bp=0;const R=()=>(q=(q*16807)%2147483647)/1073741823.5-1;
 for(let i=0;i<n;i++){const t=i/sr;while(k<keys.length-2&&t>=keys[k+1][0])k++;const a=keys[k],b=keys[k+1],u=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0]))),s=u*u*(3-2*u),v=a[2]+(b[2]-a[2])*s,c=a[3]+(b[3]-a[3])*s;lp+=(R()-lp)*.0009;
  const f=(a[1]+(b[1]-a[1])*s)*(1+.007*Math.sin(t*33)*(1+c*2)+lp*(.9+c*3));ph+=f/sr;ph2+=f*1.413/sr;const w=6.28318*ph;
  let x=Math.sin(w)+.05*Math.sin(2*w)+.52*Math.sin(3*w)+.3*Math.sin(5*w)+.17*Math.sin(7*w)+.09*Math.sin(9*w)+c*(.55*Math.sin(6.28318*ph2)+.3*Math.sin(3*w+2.4*Math.sin(w*.5)));
  bp+=(R()-bp)*.35;x+=bp*(.28+c*.6);d[i]=Math.tanh(x*v*drive)*.55}
 for(let i=0;i<400;i++){d[i]*=i/400;d[n-1-i]*=i/400}return d}
const IDLE=[[0,196,0,0],[.5,208,.42,0],[2.1,185,.5,.05],[2.9,147,.3,.25],[3.3,139,0,.1],[4.6,311,0,0],[4.8,302,.34,0],[5.6,277,.4,.12],[6.6,165,.36,.3],[7.3,156,0,.2],[9.4,123,0,0],[9.9,131,.4,.1],[11.2,117,.46,.4],[12.1,104,0,.3],[13.6,104,0,0]];
const CRY=[[0,350,0,.2],[.05,415,1,.1],[.42,933,1.15,.55],[.75,1180,1.25,.9],[1.25,1010,1.25,1],[1.5,1290,1.3,1],[2.05,740,1.1,.9],[2.6,392,.6,.7],[2.95,260,0,.4]];
let slG,slF,slP,slCry;
// Loads your own file and distorts it slightly; if it fails the built-in sound stays.
function mySound(path,use){const fail=()=>console.warn('Could not load Still Life sound');const dec=a=>ac.decodeAudioData(a,b=>{let top=.001;for(let c=0;c<b.numberOfChannels;c++)for(const v of b.getChannelData(c))top=Math.max(top,Math.abs(v));for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=Math.tanh(d[i]/top*1.5)*.8}use(b)},fail);
 try{if(path.startsWith('data:')){const t=atob(path.slice(path.indexOf(',')+1)),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);dec(u.buffer)}else fetch(path).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(dec).catch(fail)}catch(e){fail()}}
function audio(){if(ac){ac.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();ac.resume();master=ac.createGain();master.gain.value=sv.vol;master.connect(ac.destination);
 noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 humG=ac.createGain();humG.gain.value=0;humG.connect(master);for(const[f,g,t]of[[60,.05,'sine'],[120,.05,'sawtooth'],[241,.014,'square'],[43,.07,'sine']]){const o=ac.createOscillator(),q=ac.createGain();o.type=t;o.frequency.value=f;q.gain.value=g;o.connect(q);q.connect(humG);o.start()}
 const w=ac.createBufferSource(),wf=ac.createBiquadFilter();w.buffer=noise;w.loop=true;wf.type='lowpass';wf.frequency.value=420;wat=ac.createGain();wat.gain.value=0;w.connect(wf);wf.connect(wat);wat.connect(master);w.start();
 tvG=ac.createGain();tvG.gain.value=0;tvG.connect(master);
 const wb=(len,k,sd,dr)=>{const sr=24000,d=reed(sr,len,k,sd,dr),b=ac.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);return b};slF=ac.createBiquadFilter();slF.type='lowpass';slF.frequency.value=900;slP=ac.createStereoPanner?ac.createStereoPanner():null;slG=ac.createGain();slG.gain.value=0;const ws=ac.createBufferSource(),echo=ac.createDelay(1),eg=ac.createGain();ws.buffer=wb(13.6,IDLE,77,1.25);ws.loop=true;slCry=wb(2.95,CRY,41,1.35);
 echo.delayTime.value=.19;eg.gain.value=.34;ws.connect(slG);slG.connect(slF);slF.connect(echo);echo.connect(eg);eg.connect(echo);if(slP){slF.connect(slP);eg.connect(slP);slP.connect(master)}else{slF.connect(master);eg.connect(master)}ws.start();
 const idle=MY_STILL_IDLE,cry=MY_STILL_SCREECH||idle;if(idle)mySound(idle,b=>{const n=ac.createBufferSource();n.buffer=b;n.loop=true;n.connect(slG);ws.stop();n.start()});if(cry)mySound(cry,b=>{slCry=b});for(const k in STILL_FILES)mySound(STILL_FILES[k],b=>{stillBuf[k]=b;if(k!=='kill'){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.05;s.loopEnd=.05+STILL_LOOP[k];g.gain.value=0;s.connect(g);g.connect(slF);s.start();stillG[k]=[g,s]}});for(const k in SCARE_FILES)mySound(SCARE_FILES[k],b=>{scareBuf[k]=b});bellP=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();bellF=ac.createBiquadFilter();bellF.type='lowpass';bellF.frequency.value=6000;bellF.connect(bellP);bellP.connect(master);for(const k in BELL_FILES)mySound(BELL_FILES[k],b=>{bellBuf[k]=b;if(k==='walk'||k==='run'){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.08;s.loopEnd=.08+BELL_LOOP[k];g.gain.value=0;s.connect(g);g.connect(bellF);s.start();bellG[k]=[g,s]}});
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
const stillBuf={},stillG={},STILL_LOOP={walk:3.82,run:3.47};
function stillKill(){if(!ac||!stillBuf.kill)return false;const s=ac.createBufferSource();s.buffer=stillBuf.kill;s.connect(master);s.start();return true}
// his steps: walking or running, by how fast he really moves
function stillSteps(e,v,dt){const t=ac.currentTime,m=Math.hypot(e.x-(e.bx??e.x),e.z-(e.bz??e.z))/Math.max(dt,.001);e.bx=e.x;e.bz=e.z;e.bs=lerp(e.bs||0,Math.min(m,9),Math.min(1,dt*6));const run=clamp((e.bs-2.4)/1.2,0,1),go=clamp((e.bs-.3)/.5,0,1);stillStep(v*go*(1-run)*1.1,v*go*run*1.1,t);if(stillG.walk)stillG.walk[1].playbackRate.setTargetAtTime(clamp(e.bs/1.5,.85,1.3),t,.2)}
function stillStep(w,r,t){if(stillG.walk)stillG.walk[0].gain.setTargetAtTime(w,t,.08);if(stillG.run)stillG.run[0].gain.setTargetAtTime(r,t,.08)}
function scareSound(k){if(!ac)return;if(k==='still'&&stillKill())return;const b=k==='still'?slCry:scareBuf[k]||slCry;if(!b)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;g.gain.setValueAtTime(1,t);g.gain.setValueAtTime(1,t+1.4);g.gain.linearRampToValueAtTime(0,t+1.55);s.connect(g);g.connect(master);s.start(0,0,1.6);tone(46,.6,1.3,0,'sawtooth')}
function stillVoice(dt){if(!ac||!slG)return;const e=mobs.find(m=>m.k==='still'),t=ac.currentTime;if(!e||sv.calm||mode==='menu'||mode==='tv'||busy){slG.gain.setTargetAtTime(0,t,.2);stillStep(0,0,t);return}
 const d=near(e),v=Math.max(0,1-d/48)**1.7,clear=sight(cam.x,cam.y,cam.z,e.x,e.y+2,e.z),dx=e.x-pl.x,dz=e.z-pl.z;
 stillSteps(e,Math.max(0,1-d/34)**1.5,dt);slG.gain.setTargetAtTime(e.hot||e.stun>0?0:v*.6,t,.15);slF.frequency.setTargetAtTime((clear?5200:1300)*(.35+.65*Math.max(0,1-d/48)),t,.2);if(slP)slP.pan.setTargetAtTime(clamp((dx*Math.cos(pl.yaw)-dz*Math.sin(pl.yaw))/(d+2),-.85,.85),t,.1);
 e.cry=(e.cry||0)-dt;if(e.hot&&e.cry<=0&&d<60){e.cry=5+Math.random()*3;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=slCry;s.playbackRate.value=.94+Math.random()*.12;g.gain.value=Math.max(0,1-d/60)**1.3*.8;s.connect(g);g.connect(slF);s.start(0,0,3.2)}if(!e.hot)e.cry=Math.min(e.cry,.0)}
