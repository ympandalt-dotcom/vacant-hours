// ---------- Maths and shapes ----------
const $=id=>document.getElementById(id);
function mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
function T(x,y,z){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1])}
function S(x,y,z){return new Float32Array([x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1])}
function RX(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1])}
function RY(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])}
function RZ(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1])}
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const lathe=(pts,n)=>{const o=[];for(let k=0;k+1<pts.length;k++)for(let i=0;i<n;i++){const q=(j,a)=>{const p=pts[j],c=Math.cos(a),s=Math.sin(a);return[p[0]*c,p[1],p[0]*s,p[2]*c,p[3],p[2]*s,0,0]},a=i/n*6.2832,b=(i+1)/n*6.2832,A=q(k,a),B=q(k,b),C=q(k+1,b),D=q(k+1,a);o.push(...A,...B,...C,...A,...C,...D)}return new Float32Array(o)};
const arc=(r,cy,a0,a1,n)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[Math.cos(a)*r,cy+Math.sin(a)*r,Math.cos(a),Math.sin(a)]});
const G={box:(()=>{const o=[];for(const[n,u,v]of[[[1,0,0],[0,0,1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[1,0,0],[0,1,0]]])for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])o.push(...[0,1,2].map(i=>(n[i]+u[i]*a+v[i]*b)/2),...n,0,0);return new Float32Array(o)})(),
 cyl:lathe([[0,-.5,0,-1],[.5,-.5,0,-1],[.5,-.5,1,0],[.5,.5,1,0],[.5,.5,0,1],[0,.5,0,1]],12),oct:lathe([[0,-.5,0,-1],[.5,-.5,0,-1],[.5,-.5,1,0],[.5,.5,1,0],[.5,.5,0,1],[0,.5,0,1]],8),
 cone:lathe([[0,-.5,0,-1],[.5,-.5,0,-1],[.5,-.5,.8,.6],[0,.5,.8,.6]],10),sphere:lathe(arc(.5,0,-1.5708,1.5708,7),10),
 cap:lathe([...arc(.5,-.5,-1.5708,0,5),...arc(.5,.5,0,1.5708,5)],14), // radius .5, total height 2
 screen:new Float32Array([[-.5,-.5,0,1],[.5,-.5,1,1],[.5,.5,1,0],[-.5,-.5,0,1],[.5,.5,1,0],[-.5,.5,0,0]].flatMap(p=>[p[0],p[1],0,0,0,1,p[2],p[3]]))};

