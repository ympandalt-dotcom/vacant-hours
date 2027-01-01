// ---------- Renderer ----------
const cv=$('gl'),gl=cv.getContext('webgl',{antialias:true,alpha:false,stencil:true,powerPreference:'high-performance'});
const VS=`attribute vec3 aP,aN,aC;attribute float aM;attribute vec2 aU;attribute vec3 aQ,aR,aJ;uniform float uMix,uSkin;uniform mat4 uB[20];uniform mat4 uVP,uM,uSP;uniform float uPass;varying vec3 vP,vN,vC;varying float vM;varying vec2 vU;
void main(){vec3 p0=mix(aP,aQ,uMix),n0=mix(aN,aR,uMix);if(uSkin>.5){float k=aJ.z/255.;mat4 b=uB[int(aJ.x+.5)]*(1.-k)+uB[int(aJ.y+.5)]*k;p0=(b*vec4(p0,1.)).xyz;n0=mat3(b)*n0;}vec4 w=uM*vec4(p0,1.);if(uPass>1.5){w=uSP*w;w/=w.w;}vP=w.xyz;vN=mat3(uM)*n0;vC=aC;vM=aM;vU=aU;gl_Position=uVP*w;}`;
const FS=`precision highp float;varying vec3 vP,vN,vC;varying float vM;varying vec2 vU;
uniform vec4 uGn;uniform sampler2D uL,uTV,uK,uA,uR;uniform vec2 uSz,uRes;uniform vec3 uE,uFog,uAmb,uFP,uFD,uTint,uPl;uniform float uDen,uT,uFl,uMO,uDim,uSelf,uUW,uShot;uniform vec4 uSpk,uQP,uGh;uniform vec3 uQD;uniform sampler2D uS,uF;uniform mat4 uFM;uniform float uPass,uPw,uSh,uFS;
float far(vec2 q){return dot(texture2D(uS,q),vec4(1.,1./255.,1./65025.,1./16581375.))*48.;}
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
uniform float uFlat;void main(){if(uFlat>0.){gl_FragColor=vec4(1.,1.,1.,uFlat);return;}
 // pass 1: distance from the flashlight. pass 2: a figure pressed flat onto the floor
 if(uPass>.5){if(uMO<0.&&vM>19.5&&vM<21.5&&texture2D(uA,vU).a<.45)discard;if(uPass>1.5){gl_FragColor=vec4(0.,0.,0.,uSh*(1.-smoothstep(.5,3.2,length(vP-uPl))));return;}vec4 q=fract(vec4(1.,255.,65025.,16581375.)*min(length(vP-uFP)/48.,.9999));gl_FragColor=q-q.yzww*vec4(1./255.,1./255.,1./255.,0.);return;}
 vec3 N=normalize(vN),V=vP-uE;float d=length(V);V/=d;float m=uMO>=0.?uMO:floor(vM+.5);vec3 c=vC*uTint;
 vec2 p=abs(N.y)>.6?vP.xz:vec2(abs(N.x)>abs(N.z)?vP.z:vP.x,vP.y);float k=clamp(1.2-d/16.,0.,1.),gloss=0.,a=1.;vec3 em=vec3(0.);
 if(m<.5)c*=.94+.1*n(p*14.);
 else if(m<1.5)c*=.86+.14*n(p*vec2(7.,1.3))+.1*n(p*1.1)+(n(p*46.)-.5)*.12*k;
 else if(m<2.5)c*=.74+.2*n(p*.9)+(n(p*44.)*.44+.05*sin(p.x*62.))*mix(.4,1.,k);
 else if(m<3.5){vec2 g=abs(fract(p/1.25)-.5);c*=(.9+.12*n(p*8.))*(1.-.4*smoothstep(.482,.497,max(g.x,g.y))*mix(.3,1.,k));}
 else if(m<4.5){c*=.68+.34*n(p*.7)+(n(p*30.)-.5)*.5*k;c*=1.-.35*smoothstep(.05,.0,abs(n(p*.55+3.)-.5))*k;gloss=.12;}
 else if(m<5.5){float r=floor(p.y/.17),j=floor(p.x/1.7+h(vec2(r,3.)));c*=.68+.5*h(vec2(r,j))+.28*(n(vec2(p.x*2.5,p.y*48.))-.5);c*=1.-.5*smoothstep(.44,.5,abs(fract(p.y/.17)-.5))*k;gloss=.3;}
 else if(m<6.5){vec2 q=p/.5,g=abs(fract(q)-.5);c*=.86+.12*h(floor(q))+.14*n(p*.6);c*=1.-.45*smoothstep(.465,.49,max(g.x,g.y))*mix(.25,1.,k);gloss=.35;if(vP.y<-.28&&vP.y>-3.9)c*=vec3(.45,.95,.82);}
 else if(m<7.5){vec2 q=vP.xz*1.6;float w=n(q+uT*.5)+n(q*1.9-uT*.42);N=normalize(vec3((n(q+uT*.5+vec2(.2,0.))+n(q*1.9-uT*.42+vec2(.2,0.))-w)*1.1,1.,(n(q+uT*.5+vec2(0.,.2))+n(q*1.9-uT*.42+vec2(0.,.2))-w)*1.1));a=.62;gloss=1.;c*=.8+.35*w;}
 else if(m<8.5)em=c;
 else if(m<9.5){em=texture2D(uTV,vU).rgb*(.9+.1*sin(vU.y*700.))*1.05;vec2 e=vU-.5;em*=1.-dot(e,e)*.6;c=vec3(.02);}
 else if(m<10.5){float y=fract(p.y/.21);c*=.8+.2*y+.1*n(p*vec2(3.,30.));c*=1.-.55*smoothstep(.13,.0,y)*mix(.35,1.,k);}
 else if(m<11.5){float y=clamp(vP.y/34.,0.,1.);c*=mix(1.25,.72,y);c+=c.b*vec3(.85,.7,.4)*smoothstep(.56,.8,n(vP.xz*.09+vP.y*.12)*.65+n(vP.xz*.33+vP.y*.4)*.35);em=c*.72;}
 else if(m<12.5)c*=.76+.3*n(p*.8)+.16*n(p*9.)*k;
 else if(m<13.5)c*=.84+.25*n(p*vec2(1.5,40.));
 else if(m<14.5){vec2 q=p*1.15,g=abs(fract(q)-.5);float e=g.x+g.y;c=mix(c,c.r*vec3(1.5,.85,.3),smoothstep(.05,.02,abs(e-.36))*.75);c=mix(c,c*.35,smoothstep(.17,.14,e));c*=.8+.4*n(p*40.)*mix(.4,1.,k);}
 else if(m<15.5){c*=.8+.24*n(p*.8)+.14*n(p*5.);c*=.96+.1*n(p*31.)*k;}
 else if(m<16.5){vec2 q=p*1.7;q.x+=.5*mod(floor(q.y),2.);vec2 g=fract(q)-.5;float a2=atan(g.y,g.x),e=length(g);c*=1.-.2*smoothstep(.03,.0,e-.16-.05*cos(a2*5.))*mix(.3,1.,k);c*=.93+.1*step(.5,fract(p.x*3.4));if(fract(vP.y/4.)<.24&&vP.y<1.&&abs(N.y)<.5)c*=.8;}
 else if(m<17.5)c*=.6+.5*n(p*.7)+.5*n(p*vec2(26.,19.))*mix(.4,1.,k);
 else if(m<18.5)gloss=.3;
 else if(m<19.5){vec3 t=texture2D(uK,vU).rgb;c*=t*t*1.25;gloss=.08;}
 else if(m>24.5){
  // the Lower Lobby: plaster (25), carpet (26) and ceiling tiles (27) with cracks, damp and dark roots spreading over them. The pattern is drawn once, by rotTex
  vec4 t=texture2D(uR,p/8.);float gr=texture2D(uR,p/53.+vec2(m*.37,.2)).a+(m<25.5?smoothstep(-2.,-4.1,vP.y)*.24:.05);
  if(m<25.5){c*=(.6+.5*t.g)*(1.-.45*t.b*k)*(1.-.4*smoothstep(.62,.8,n(p*vec2(1.3,.45)+31.)));}
  else if(m<26.5)c*=.5+.42*t.g+(n(p*44.)*.4+.05*sin(p.x*62.))*mix(.4,1.,k);
  else{vec2 g=abs(fract(p/1.25)-.5);c*=(.75+.3*t.g)*(1.-.4*smoothstep(.482,.497,max(g.x,g.y))*mix(.3,1.,k))*mix(1.,.05,step(.955,h(floor(p/1.25)+3.)));}
  gr=smoothstep(.55,.83,gr);float v=smoothstep(.05+.2*gr,.01,t.r)*smoothstep(0.,.35,gr);c=mix(c,vec3(.055,.06,.018)*(.55+1.1*t.g),v*.93)*(1.-.35*gr);
 }else if(m>21.5){if(m<22.5){vec2 q=p*1.9;q.x+=.5*mod(floor(q.y),2.);vec2 g=fract(q)-.5;float a2=atan(g.y,g.x),e=length(g),st=smoothstep(.05,.0,e-.13-.13*pow(abs(cos(a2*4.)),3.));c=mix(c*.85,c*vec3(1.9,2.6,2.4)+.015,st*mix(.35,.75,k));c*=.86+.28*n(p*22.)*mix(.4,1.,k);}
  else if(m>23.5){vec2 q=p*.95,i=floor(q),f=fract(q);float e=h(i)>.5?step(f.x,f.y):step(f.x,1.-f.y);c*=.5+.95*h(i+e*17.3)+.3*n(p*30.)*mix(.4,1.,k);}
  else{float w=sin(p.x*3.1+sin(p.y*1.7)*1.6+n(p*1.3)*4.)*sin(p.y*7.+sin(p.x*2.3)*1.2);c*=.78+.42*smoothstep(-.1,.75,w)+.2*n(p*vec2(6.,34.))*mix(.4,1.,k);}}
 else{vec4 t=texture2D(uA,vU);if(t.a<.45)discard;if(m>20.5)em=c*t.rgb*t.rgb*1.5+.002;c*=t.rgb*t.rgb*1.35;gloss=.1;}
 vec3 lm=texture2D(uL,(vP.xz+N.xz*.55)/uSz).rgb;lm=lm*lm*4.;float pw=uPw*(1.-uGh.w*smoothstep(uGh.z,uGh.z*.3,length(vP.xz-uGh.xy)));lm*=pw;if(vU.x>8.)lm*=texture2D(uF,vP.xz/uSz).r;if(uMO<0.&&!(em.r>.7&&em.g<.3&&em.b<.2)&&!(em.g>.8&&em.r<.2&&em.b<.4))em*=mix(.015,1.,pw);
 float up=N.y>.6?1.:N.y<-.6?.45:.76+.16*N.y;vec3 L=(lm*up+uAmb*mix(.45,1.,pw))*uDim;
 vec3 q=vP-uFP;float fd=length(q);q/=fd;float sp=dot(q,uFD),fl=smoothstep(.86,.965,sp)*(.72+.28*smoothstep(.97,.995,sp));
 fl*=uFl*(1.-uSelf)*max(.12,dot(N,-q)*.9+.1)*3.1/(1.+fd*fd*.05);if(uFS>.5&&fl>.004&&fd>.5){vec4 q3=uFM*vec4(vP+N*.02,1.);vec2 u3=q3.xy/q3.w*.5+.5;float b3=.05+fd*.012,r3=h(gl_FragCoord.xy)*6.28,s3=0.;vec2 o3=vec2(cos(r3),sin(r3))*.0016;s3+=step(fd-b3,far(u3+o3));s3+=step(fd-b3,far(u3-o3));o3=vec2(-o3.y,o3.x)*.6;s3+=step(fd-b3,far(u3+o3));s3+=step(fd-b3,far(u3-o3));fl*=.06+.235*s3;}vec3 F=vec3(1.,.97,.86)*fl;
 F+=uShot*vec3(.95,1.,1.)*5.*max(.1,dot(N,-V))/(1.+d*d*.05);
 if(uQP.w>.01){vec3 q2=vP-uQP.xyz;float f2=length(q2);q2/=max(f2,.01);F+=vec3(1.,.97,.86)*smoothstep(.86,.965,dot(q2,uQD))*max(.12,dot(N,-q2)*.9+.1)*2.4/(1.+f2*f2*.05)*step(.5,f2)*uQP.w;}
 if(uGn.w>0.){vec3 gq=vP-uGn.xyz;float gd=length(gq),gf=max(0.,1.-gd/12.);L+=uGn.w*vec3(.1,1.,.06)*gf*gf*(.25+.95*max(0.,dot(N,-gq/max(gd,.01))));}
 vec3 sq=vP-uSpk.xyz;float sd=dot(sq,sq);F+=uSpk.w*vec3(1.,.6,.24)*1.7*(.35+.65*max(0.,dot(N,-normalize(sq))))/(1.+sd*.16);L+=F;vec3 o=c*L;float fr=pow(1.-abs(dot(N,V)),3.);o+=gloss*(lm*uDim*.5+F*.12)*(.05+fr*.55);
 if(m>6.5&&m<7.5){vec3 r=reflect(V,N);o+=vec3(.5,.95,.8)*pow(max(0.,n(r.xz*5.+vP.xz*.6)),7.)*lm*1.6;}
 if(N.y>.6&&uSelf<.5)o*=1.-.6*smoothstep(.55,.12,length(vP.xz-uPl.xz))*step(vP.y,uPl.y+.15)*smoothstep(1.6,0.,uPl.y-vP.y);
 o=mix(o,em*mix(1.,uDim,.5),step(.001,dot(em,vec3(1.))));
 float fg=1.-exp(-pow(d*uDen,1.35)*(1.+uUW*7.));o=mix(o,uFog*uDim*mix(.3,1.,uPw),fg);
 if(uUW>.5)o=mix(o,vec3(.01,.16,.13),.35);
 vec2 s=gl_FragCoord.xy/uRes-.5;o*=1.-dot(s,s)*1.15;o=o/(1.+o*.32);o=pow(max(o,0.),vec3(.4545*1.18));o+=(h(gl_FragCoord.xy*.37+fract(uT)*91.)-.5)*.035;gl_FragColor=vec4(o,a);}`;
const PV=`attribute vec4 aA;attribute vec4 aB;uniform mat4 uVP;uniform vec3 uE;uniform float uH,uT;uniform vec4 uGh;varying vec3 vC;void main(){vec3 p=aA.xyz;if(aA.w<-9.){p.y=mod(p.y-uT*1.15+aA.w*7.,15.);p.x+=sin(uT*.8+aA.w*9.)*.7;}float d=distance(p,uE);gl_Position=uVP*vec4(mix(p,uE,min(.5,.3/d)),1.);gl_PointSize=clamp(aB.w*uH/max(gl_Position.w,.3),0.,uH*.5);vC=aB.rgb*exp(-d*.03)*(aA.w<0.?1.:.62+.38*sin(uT*2.+aA.w*3.))*(1.-uGh.w*smoothstep(uGh.z,uGh.z*.3,distance(p.xz,uGh.xy)));}`;
const PF=`precision mediump float;varying vec3 vC;uniform float uDim;void main(){float r=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-r);gl_FragColor=vec4(vC*uDim*(a*a*.24+pow(a,6.)*.45),1.);}`;
function program(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
 gl.linkProgram(p);const u={},a={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const q=gl.getActiveUniform(p,i).name;u[q]=gl.getUniformLocation(p,q)}for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);i++){const q=gl.getActiveAttrib(p,i).name;a[q]=gl.getAttribLocation(p,q)}return{p,u,a}}
const P1=program(VS,FS),P2=program(PV,PF);
const buffer=(d)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
const mesh=v=>({b:buffer(new Float32Array(v)),n:v.length/12});
const DG={};for(const k in G){const g=G[k],v=[];for(let i=0;i<g.length;i+=8)v.push(g[i],g[i+1],g[i+2],g[i+3],g[i+4],g[i+5],1,1,1,0,g[i+6],g[i+7]);DG[k]=mesh(v)}
function bind(b){gl.bindBuffer(gl.ARRAY_BUFFER,b);const a=P1.a,A=(l,n,o)=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,48,o*4)};A(a.aP,3,0);A(a.aN,3,3);A(a.aC,3,6);A(a.aM,1,9);A(a.aU,2,10)}
function texture(){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t}
const tvTex=texture(),ID=T(0,0,0);
// The pictures for the Headhunter, Still Life and Lamp Man, all on one sheet
const modTex=texture();{gl.useProgram(P1.p);gl.uniform1i(P1.u.uA,3);const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,modTex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.activeTexture(gl.TEXTURE0)};im.src=MODELS.tex}
// One 8 m square of the Lower Lobby's skin, repeating: distance to the nearest root, stains, cracks, and big soft patches that say where roots grow
{const S=512,px=new Uint8Array(S*S*4),hs=(x,y,k)=>{let q=Math.imul(x*374761+y*668265263+k*1274126177|0,1103515245);q=Math.imul(q^q>>>13,1274126177);return((q^q>>>16)>>>0)/4294967296},ns=(x,y,P,k)=>{const i=Math.floor(x),j=Math.floor(y),w=v=>((v%P)+P)%P;let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);const a=hs(w(i),w(j),k),b=hs(w(i+1),w(j),k),c=hs(w(i),w(j+1),k),d=hs(w(i+1),w(j+1),k);return a+(b-a)*f+(c-a)*g+(a-b-c+d)*f*g},C=12;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=x/S,v=y/S,i=(y*S+x)*4,qx=u*C+(ns(u*18,v*18,18,1)-.5)*1.5,qy=v*C+(ns(u*18,v*18,18,2)-.5)*1.5,bx=Math.floor(qx),by=Math.floor(qy);let a=9,b=9;for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){const cx=((bx+k)%C+C)%C,cy=((by+j)%C+C)%C,d=Math.hypot(k+hs(cx,cy,3)*.9-qx+bx,j+hs(cx,cy,4)*.9-qy+by);if(d<a){b=a;a=d}else if(d<b)b=d}
  const w=Math.abs(ns(u*25+ns(u*14,v*14,14,5)*2,v*34,1e6,6)-.5);px[i]=Math.min(255,(b-a)*255);px[i+1]=(ns(u*9,v*9,9,7)*.45+ns(u*40,v*11,440,8)*.2+ns(u*128,v*128,128,9)*.35)*255;px[i+2]=Math.max(0,1-w/.04)*Math.min(1,Math.max(0,(ns(u*6,v*6,6,10)-.42)*5))*255;px[i+3]=(ns(u*9,v*9,9,11)*.72+ns(u*29,v*29,29,12)*.4)*228}
 const t=texture();gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,S,S,0,gl.RGBA,gl.UNSIGNED_BYTE,px);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.REPEAT);gl.activeTexture(gl.TEXTURE0);gl.useProgram(P1.p);gl.uniform1i(P1.u.uR,6)}
// The Caroler's skin lives on its own texture unit for the whole game.
const carTex=texture();gl.useProgram(P1.p);gl.uniform1i(P1.u.uK,2);
{const put=img=>{gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,carTex);img?gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img):gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([60,30,20]));gl.activeTexture(gl.TEXTURE0)};put();loadPic(CAROLER.tex,put)}

// Light map: every lamp is traced across the floor plan once, so walls cast real shadows.
function bakeLights(L){const R=2,W=L.W*R,H=L.H*R,a=new Float32Array(W*H*3),op=new Uint8Array(L.W*L.H);for(let i=0;i<op.length;i++)op[i]=!L.s[i]||L.s[i].opaque?1:0;
 for(const l of L.lights){const x0=Math.max(0,(l.x-l.r)*R|0),x1=Math.min(W,(l.x+l.r)*R),z0=Math.max(0,(l.z-l.r)*R|0),z1=Math.min(H,(l.z+l.r)*R);
  for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){const wx=(x+.5)/R,wz=(z+.5)/R;if(op[(wz|0)*L.W+(wx|0)])continue;const dx=wx-l.x,dz=wz-l.z,d=Math.hypot(dx,dz);if(d>l.r)continue;
   const n=Math.ceil(d/.3);let hit=0;for(let k=1;k<n;k++)if(op[((l.z+dz*k/n)|0)*L.W+((l.x+dx*k/n)|0)])hit++;if(hit>0)continue;
   const q=1-(d/l.r)**2,e=l.I*q*q*1.18/(1+d*d*.06),i=(z*W+x)*3;for(let c=0;c<3;c++)a[i+c]+=e*l.col[c]}}
 let b=new Float32Array(a.length);const solid=(x,z)=>op[(z/R|0)*L.W+(x/R|0)];
 for(let it=0;it<(L.lights.length?3:0);it++){for(let z=0;z<H;z++)for(let x=0;x<W;x++){let w=0,s0=0,s1=0,s2=0;const me=solid(x,z);for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const X=x+i,Z=z+j;if(X<0||Z<0||X>=W||Z>=H)continue;const o=(Z*W+X)*3;if(solid(X,Z)&&(!me||a[o]+a[o+1]+a[o+2]===0))continue;w++;s0+=a[o];s1+=a[o+1];s2+=a[o+2]}const o=(z*W+x)*3;w=w||1;b[o]=s0/w;b[o+1]=s1/w;b[o+2]=s2/w}[a.set(b)]}
 const px=new Uint8Array(W*H*4);for(let i=0;i<W*H;i++){for(let c=0;c<3;c++)px[i*4+c]=Math.min(255,Math.sqrt(a[i*3+c]/4)*255);px[i*4+3]=255}
 L.lum=a;L.lm=texture();gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,px)}
// Sorts the level into 20 m squares so only the ones in view are drawn.
function chunked(L){const C=20,v=L.v,nx=Math.ceil(L.W/C)+2,b=new Map();for(let i=0;i<v.length;i+=36){const x=Math.floor((v[i]+v[i+12]+v[i+24])/3/C)+1,z=Math.floor((v[i+2]+v[i+14]+v[i+26])/3/C)+1,k=z*nx+x;let a=b.get(k);a||b.set(k,a=[]);a.push(i)}
 const o=new Float32Array(v.length),parts=[];let at=0;for(const[k,a]of b){const s=at,box=[1e9,1e9,-1e9,-1e9];for(const i of a){for(let j=0;j<36;j++)o[at++]=v[i+j];for(let j=0;j<36;j+=12){box[0]=Math.min(box[0],v[i+j]);box[1]=Math.min(box[1],v[i+j+2]);box[2]=Math.max(box[2],v[i+j]);box[3]=Math.max(box[3],v[i+j+2])}}parts.push({b:box,s:s/12,n:(at-s)/12,x:(box[0]+box[2])/2,z:(box[1]+box[3])/2,r:Math.hypot(box[2]-box[0],box[3]-box[1])/2})}
 return{b:buffer(o),n:v.length/12,parts}}
const cache={},build={portal:buildPortal,lobby:buildLobby,pools:buildPools,pipes:buildPipes,hotel:buildHotel,home:buildHome,mall:buildMall,dream:buildDream,office:buildOffice,studio:buildStudio,red:buildRed};
function getLevel(k){if(cache[k])return cache[k];const L=build[k]();L.key=k;if(L.lift){const l=L.lift,x=l.x|0;if(Math.hypot(L.start[0]-l.cx,L.start[1]-l.cz)<4)L.start=[l.x+l.face*2.6,l.cz,l.face>0?-Math.PI/2:Math.PI/2];for(let z=Math.floor(l.z0);z<l.z1;z++)L.s[z*L.W+x]=null;L.lift=null}meshGrid(L);bakeLights(L);bakeShade(L);L.mesh=chunked(L);L.water=L.wv.length?mesh(L.wv):null;L.gb=buffer(new Float32Array(L.glows));L.gn=L.glows.length/8;L.v=L.wv=null;const ks=Object.keys(cache);if(ks.length>1){const o=cache[ks[0]];gl.deleteBuffer(o.mesh.b);o.water&&gl.deleteBuffer(o.water.b);gl.deleteBuffer(o.gb);gl.deleteTexture(o.lm);gl.deleteTexture(o.shade);delete cache[ks[0]]}return cache[k]=L}

// ---------- The television loop ----------
const tv=document.createElement('canvas');tv.width=960;tv.height=540;const tx=tv.getContext('2d');let tvBeat=-1;
function drawTV(t){{const b=Math.floor(t*8);if(b===tvBeat)return;tvBeat=b;tx.fillStyle='#0202fb';tx.fillRect(0,0,960,540);
  for(let k=0;k<26;k++){const q=Math.sin(k*91.7+(b%23)*13.1)*4e4,x=Math.floor((q-Math.floor(q))*30)*32,r=q*7.3,y=Math.floor((r-Math.floor(r))*17)*32;tx.fillStyle=k%2?'rgba(0,0,225,.09)':'rgba(22,22,255,.1)';tx.fillRect(x,y,32*(1+k%3),32)}
  [[-112,.19],[-38,.17],[36,.13]].forEach(([x,sh],i)=>{for(const[o,c]of[[4,'#02022e'],[0,'#fff']]){tx.save();tx.translate(480+x+o,298+o);tx.transform(1,0,-sh,1,0,0);tx.scale(.078,-.078);tx.fillStyle=c;tx.fill(GLY[i]);tx.restore()}})}
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tvTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,tv);gl.activeTexture(gl.TEXTURE0)}

// ---------- Saved progress ----------
const DEF={si1:['Spoiler Interest','The yellow town','Very far into the Backrooms, past the holes'],nuthall:['Places','The trail of lights','The Nutcracker\'s halls'],lights1:['Festive','Box of lights','Tree hall'],lights2:['Festive','Box of lights','Pillar hall, up high'],lights3:['Festive','Box of lights','Behind the red fence'],lights4:['Festive','Box of lights','Poolrooms, an alcove'],lights5:['Festive','Box of lights','Poolrooms, upstairs'],
 candy1:['Festive','Box of candy canes','A yard on the street'],candy2:['Festive','Box of candy canes','You will have to crawl'],candy3:['Festive','Box of candy canes','Walk the plank'],candy4:['Festive','Box of candy canes','Poolrooms, the island'],candy5:['Festive','Box of candy canes','Poolrooms, near the elevator'],
 tree:['Places','The lit tree','Tree hall'],signs:['Places','Hanging signs','Wood room'],tv:['Places','No signal','Wood room'],busts:['Places','Two busts','Gallery'],shelves:['Places','Shelf chasm','North of the red fence'],wall:['Places','Wall of televisions','You will have to crawl'],columns:['Places','Branching columns','Poolrooms'],island:['Places','Tree on the island','Poolrooms'],stairs:['Places','Grand stair','Poolrooms'],tv2:['Places','No signal, again','Poolrooms, upstairs'],
 spot1:['Photo spots','Crosswalk','The street'],spot2:['Photo spots','Edge of the chasm','Shelf chasm'],spot3:['Photo spots','By the tree','Tree hall'],spot4:['Photo spots','Alcove row','Poolrooms'],spot5:['Photo spots','Balcony','Poolrooms, upstairs'],
 gift1:['Festive','Golden gift','The Neighborhood, behind the poles'],
 gift2:['Festive','Golden gift','Lobby, far north east'],
 gift3:['Festive','Golden gift','Poolrooms, on the slide deck'],
 gift4:['Festive','Golden gift','Poolrooms, end of the tiled maze'],
 gift5:['Festive','Golden gift','Liminal Home, the attic'],
 gift6:['Festive','Golden gift','Liminal Home, back yard'],
 gift7:['Festive','Golden gift','Liminal Hotel, a guest room'],
 gift8:['Festive','Golden gift','Liminal Hotel, atrium terrace'],
 gift19:['Festive','Golden gift','Liminal Hotel, on the dining stage'],
 gift20:['Festive','Golden gift','Liminal Hotel, a far guest room'],
 sunken:['Places','The sunken hall','Liminal Hotel, off the promenade'],
 dining:['Places','Tables set for nobody','Liminal Hotel, past the sunken hall'],
 hotelpool:['Places','Hotel pool','Liminal Hotel, off the very long corridor'],
 lounge:['Places','Lounge with a fire','Liminal Hotel, off the very long corridor'],
 kitchen:['Places','Hotel kitchen','Liminal Hotel, west end'],
 spot21:['Photo spots','Middle of the platform','Liminal Hotel, the sunken hall'],
 gift9:['Festive','Golden gift','Pipedreams, far corner'],
 gift10:['Festive','Golden gift','Pipedreams, behind the lockers'],
 gift11:['Festive','Golden gift','Dead Mall, the auditorium'],
 gift12:['Festive','Golden gift','Dead Mall, far shop'],
 gift13:['Festive','Golden gift','Dreamcore, on a hill'],
 gift14:['Festive','Golden gift','Dreamcore, the edge'],
 gift15:['Festive','Golden gift','Desolate Office, far corner'],
 gift16:['Festive','Golden gift','Desolate Office, meeting room'],
 gift17:['Festive','Golden gift','Empty Studio, crawl to it'],
 gift18:['Festive','Golden gift','Empty Studio, end of the long hall'],
 speakers:['Places','Room of speakers','Empty Studio'],
 tape:['Places','The pit with blue tape','Backrooms, south, through a small room with a stool'],redstreet:['Places','The red street','Red Neighborhood'],brickhouse:['Places','The last house on the left','Red Neighborhood'],lower:['Places','The Lower Lobby','Over the edge at the end of the long corridor'],exits:['Places','Two exits, no way out','The Lower Lobby'],breakfree:['Places','Break Free','Leave the Lower Lobby through the green light'],rotting:['Places','Rotting away','Lower Lobby, north of the big hall'],deepbelow:['Places','The deep below','Lower Lobby, a pit through many floors'],gallery:['Places','Painting gallery','Lower Lobby, brown walls, roots'],forgotten:['Places','Forgotten','Lower Lobby, an empty room, a round-topped way out'],bacpit:['Photo spots','Bacterial pit','Lower Lobby, next to Rotting away'],centralsun:['Photo spots','Central sun','Lower Lobby, frames inside frames'],overdoor:['Photo spots','Doorway overgrowth','Lower Lobby, a door that will not shut'],tangledtv:['Photo spots','Entangled television','Lower Lobby, a blue light in the dark'],streetsign:['Photo spots','Forgotten street sign','Lower Lobby, follow the arrows'],dontmove:['Photo spots','Don\'t move, stay still','Lower Lobby, a drawing with eyes'],omwindow:['Photo spots','Ominous window','Lower Lobby, green light behind small windows'],hangtile:['Photo spots','Suspended ceiling tile','Lower Lobby, held up by roots'],tilearray:['Photo spots','Tile array','Lower Lobby, an orange room'],warded:['Photo spots','Warded off','Lower Lobby, windows and a dead end sign'],spire:['Photo spots','Cardboard spire','Lower Lobby, in a corner'],drypool:['Places','The empty pool','Lower Lobby, white tiles, no water'],lostroom:['Places','The forgotten home','Lower Lobby, beige walls, wooden floor'],newing:['Places','Northeast Wing','Dead Mall, middle floor'],gallery:['Places','The grey gallery','Empty Studio'],
 spot21:['Photo spots','Middle of the road','Red Neighborhood'],gift21:['Festive','Golden gift','Red Neighborhood, behind a house'],gift22:['Festive','Golden gift','The Lower Lobby, a far corner'],
 fronts:['Places','Red windows','Empty Studio'],
 playroom:['Places','Playroom','Empty Studio'],
 spot16:['Photo spots','Indoor street','Empty Studio'],
 meeting:['Places','Meeting room','Desolate Office'],
 copiers:['Places','Row of copiers','Desolate Office'],
 spot15:['Photo spots','By the office tree','Desolate Office'],
 stops:['Places','Three stop signs','The Neighborhood, in the house you can enter'],
 wallroad:['Places','The road up the wall','The Neighborhood'],poles:['Places','Three sinking poles','The Neighborhood'],homedoor:['Places','A house indoors','Down the stairs from Festive Rooms'],
 captain:['Entities','The Captain','Walks round his furniture store. He hears you. A coat hanger takes his leg off, but he crawls fast'],
 shopfront:['Places','Cap\'n Farts Kaka Empire','Backrooms, south of the arcade room'],caveman:['Places','The caveman','Cap\'n Farts, between the armchairs'],capoffice:['Places','The Captain\'s office','Cap\'n Farts, back left'],mustgo:['Places','Everything must go','Behind the carpet rolls'],
 spot21:['Photo spots','Among the armchairs','Cap\'n Farts'],gift24:['Festive','Golden gift','The Captain\'s office'],
 window:['Places','Window to nothing','Lobby, far east'],threeslides:['Places','Three slides','Backrooms, south of the low maze'],
 gift23:['Festive','Golden gift','At the bottom of the three slides'],spawnroom:['Places','The long mirror room','Empty Studio, where you arrive'],
 icicles:['Places','Icicle lights','The white rooms past the Nutcracker’s halls'],redrug:['Places','The round red rug','The white rooms'],
 chairs:['Places','Circle of chairs','Lobby, wood hall'],
 office:['Places','Stacked boxes','Backrooms, open office'],sunken:['Places','The sunken carpet','Backrooms, east side'],holes:['Places','Hole room','Backrooms, far east'],
 slides:['Places','Tangle of slides','Poolrooms, slide hall'],
 flood:['Places','Tree in the flood','Poolrooms, flooded pillars'],
 living:['Places','Sunken living room','Liminal Home'],
 stairs2:['Places','Stairs between two doors','Liminal Home, basement'],
 porch:['Places','Pile of couches','Liminal Home, blue room'],
 desk:['Places','Front desk','Liminal Hotel'],
 corridor:['Places','The long corridor','Liminal Hotel'],
 ballroom:['Places','The atrium','Liminal Hotel'],
 mailroom:['Places','Mail room','Liminal Hotel, behind the conference hall'],
 stairhall:['Places','Stairs to nowhere','Liminal Hotel, past the lobby'],
 boilers:['Places','Boilers','Pipedreams'],
 catwalk:['Places','Catwalk','Pipedreams'],
 fountain:['Places','Fountain','Dead Mall'],
 arcade:['Places','Arcade','Dead Mall'],tickets:['Places','Ticket booth','Dead Mall, top floor'],
 tvshop:['Places','Television shop','Dead Mall'],
 sun:['Places','The hanging sun','Dreamcore'],
 playground:['Places','Playground','Dreamcore'],
 chess:['Places','Giant chessboard','Dreamcore'],
 ballpit:['Places','Ball pit maze','Dreamcore'],
 relativity:['Places','Stairs that disagree','Dreamcore'],
 farm:['Places','Barn and windmills','Dreamcore'],
 street2:['Places','The pastel street','Dreamcore, the pink side'],
 sunk:['Places','Sunken carousel','Dreamcore, past the clouds'],
 spot17:['Photo spots','Cloud bench','Dreamcore'],
 spot18:['Photo spots','Two lawn chairs','Dreamcore, the pink side'],
 hilltv:['Places','Television on a hill','Dreamcore'],
 bluehouse:['Places','The blue house','Lobby, follow the blue signs by the gold door'],
 spot20:['Photo spots','Clothes on the floor','Lobby, the blue house'],
 redroom:['Places','The Caroler\'s tree','Festive Rooms'],
 canes:['Places','Candy cane hall','Festive Rooms'],
 spot19:['Photo spots','Between the canes','Festive Rooms'],
 spot6:['Photo spots','The corner','The Neighborhood'],
 spot7:['Photo spots','Facing the window','Lobby, far east'],
 spot8:['Photo spots','Slide deck','Poolrooms'],
 spot9:['Photo spots','By the fireplace','Liminal Home'],
 spot10:['Photo spots','The long room','Liminal Home'],
 spot11:['Photo spots','The long corridor','Liminal Hotel'],
 spot12:['Photo spots','Between the boilers','Pipedreams'],
 spot13:['Photo spots','Hey, down there','Dead Mall, top floor'],
 spot14:['Photo spots','Middle of the field','Dreamcore'],
 mimic:['Entities','Mimic','Joins as a friend. It is not one'],
 misremembered:['Entities','Misremembered','A copy of you. Some follow, some wander, some chase'],
 headhunter:['Entities','Headhunter','Arrives after 20 to 40 minutes. Listens and hunts. Wears the head of the last person he killed'],
 caroler:['Entities','Caroler','Festive Rooms. Freezes while you look, but do not stare for long. Light sets it off'],
 nutcracker:['Entities','Nutcracker','Its own halls past Festive Rooms. If he sees you, he shoots'],bacterium:['Entities','Bacterium','The Lower Lobby. Hides in the roots, runs faster than you. Get out of its sight or crawl into a hole'],
 lampman:['Entities','Lamp man','Friendly. Sits in the blue house, flickers when danger is near'],
 chair:['Entities','Following chair','Harmless. Moves when you look away'],
 bellhop:['Entities','Bellhop','Follow the music, take the card, and let him read it'],
 misprint:['Entities','Misprint','Very fast. The camera flash stuns it'],
 still:['Entities','Still life','Empty Studio. You will hear it first. It cannot crawl'],
 giant:['Entities','Rolling giant','Waits, creeps, then charges'],
 mannequin:['Entities','Mannequin','Harmless. Moves when you look away'],
 looker:['Entities','Looker','Gone when you look at it'],
 dice:['Entities','Die dice','Roll it. Never a one']};
const PAY={Festive:25,Places:15,'Photo spots':20,'Spoiler Interest':60,Entities:50},CATS=Object.keys(PAY);
const COATS={green:['My skin',[.012,.52,.04]]};
const KEY='vacant-hours-1';let sv={got:{},pics:[],name:'Player '+(100+Math.random()*900|0),code:'',tok:0,spk:0,coat:'green',rb:'',sens:1,vol:.8,calm:false,skip:false,q:1,scares:true};
try{sv={...sv,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
if(!Object.hasOwn(COATS,sv.coat))sv.coat='green';delete sv.coats;
const save=()=>{let ok=true;try{localStorage.setItem(KEY,JSON.stringify(sv))}catch(e){try{localStorage.setItem(KEY,JSON.stringify({...sv,pics:sv.pics.slice(-6)}))}catch(e){ok=false}}saveCopy(ok)};
const pct=()=>Math.round(Object.keys(sv.got).filter(k=>DEF[k]).length/Object.keys(DEF).length*100);
function award(id,img){if(sv.got[id])return false;sv.got[id]=img||1;const d=DEF[id];sv.tok+=PAY[d[0]];say(`${d[1]} added to the album. +${PAY[d[0]]} shards`);
 save();hud();chime();return true}

// ---------- Sound ----------

// ---------- Player, collisions, camera ----------
let L=null,mode='menu',time=0,view=0,tool=0,torch=true,shotReq=false,shotLight=0,dim=1,stun=0,busy=false,prompt=null,spk=1,spk0=0,diceTop=6;
const pl={x:0,y:0,z:0,vy:0,yaw:0,pitch:0,face:0,h:1.75,duck:false,run:false,sta:1,tired:false,ground:true,wet:false,walk:0,sp:0},inp={x:0,y:0,jump:false},keys={};
const cell=(x,z)=>L.open(x,z)?L.i(x,z):-1;
function floorAt(x,z,y,step,h,rad=.28){let g=-99;for(const[a,b]of[[-rad,-rad],[rad,-rad],[-rad,rad],[rad,rad]]){const i=cell(x+a,z+b);if(i<0||L.s[i].opaque)return null;if(L.f[i]>y+step)return null;if(L.c[i]-Math.max(L.f[i],y)<h)return null;g=Math.max(g,L.f[i])}
 for(const b of L.boxes){if(x+rad<=b.x0||x-rad>=b.x1||z+rad<=b.z0||z-rad>=b.z1)continue;if(b.y1<=y+step){g=Math.max(g,b.y1);continue}if(b.y0<y+h)return null}
 for(const d of L.doors)if(d.o<.6&&Math.abs(x-d.x)<(d.ax==='x'?.1:.5)+rad&&Math.abs(z-d.z)<(d.ax==='x'?.5:.1)+rad&&Math.abs(y-d.y)<1.5)return null;
 return g}
function sight(x0,y0,z0,x1,y1,z1,skip=1.1){const d=Math.hypot(x1-x0,y1-y0,z1-z0),n=Math.ceil(d/.25);for(let k=1;k<n;k++){const t=k/n;if(d*(1-t)<skip)break;const x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,z=z0+(z1-z0)*t,i=cell(x,z);if(i<0||y<L.f[i]||y>L.c[i]&&!(L.s[i].roofed&&y>L.c[i]+.9))return false}
 // a shut door blocks the view
 for(const o of L.doors){if(o.o>.4)continue;const X=o.ax==='x',a=X?x0:z0,b=X?x1:z1,t=((X?o.x:o.z)-a)/(b-a||1e-6);if(t>0&&t<1&&Math.abs((X?z0+(z1-z0)*t-o.z:x0+(x1-x0)*t-o.x))<.5&&y0+(y1-y0)*t<o.y+2.2&&y0+(y1-y0)*t>o.y)return false}return true}
// Festive Rooms is part of the Lobby's map, but it has its own teleport: [level, x, z, facing]
const ZONES={festive:['lobby',82,134.6,Math.PI],home:['lobby',49.5,207.5,Math.PI],lower:['red',188,136.5,Math.PI/2]},homeCell=j=>!!L&&L.key==='lobby'&&(j/L.W|0)>=205&&(j/L.W|0)<NZ&&j%L.W<91,nutCell=j=>!!L&&L.key==='lobby'&&(j/L.W|0)>=NZ,inHome=()=>!!L&&homeCell(L.i(pl.x,pl.z)),inFestive=()=>!!L&&redCell(L.i(pl.x,pl.z)),inWay=()=>!!L&&L.key==='lobby'&&pl.x<64&&pl.z>146&&!inHome(),inTown=()=>!!L&&L.key==='lobby'&&pl.x<62&&pl.z>97&&pl.z<146,inStore=()=>!!L&&storeCell(L.i(pl.x,pl.z)),inBlue=()=>!!L&&L.key==='lobby'&&pl.x>112&&pl.z>139&&pl.z<181,inLower=()=>!!L&&L.key==='red'&&pl.x>=LOWX&&pl.y<.5,placeName=()=>inLower()?'The Lower Lobby':inHome()?'Liminal Home':inFestive()?'Festive Rooms':inWay()?'Under the Festive Rooms':inTown()?'The Neighborhood':inBlue()?'The Blue House':inStore()?STORE_NAME:inSI()?'The Yellow Town':L?L.name:'';let zoneWas='';
let zoomed=false,locked=false;
let sinceLoad=0;function load(k,at){cab=null;sinceLoad=time;const k0=k,zn=ZONES[k],zn0=zn&&!at;if(zn)k=zn[0];L=getLevel(k);const s=at&&!zn0?at:k==='portal'?L.start:spawnAt(zn?k0:k,zn?zn.slice(1):L.start);pl.x=s[0];pl.z=s[1];pl.y=L.f[L.i(s[0],s[1])];pl.vy=0;pl.yaw=pl.face=s[2];pl.pitch=0;deaths.length=0;ents(k);warmList();hud()}
function step(dt){
 const fx=-Math.sin(pl.yaw),fz=-Math.cos(pl.yaw),rx=Math.cos(pl.yaw),rz=-Math.sin(pl.yaw);
 let ix=inp.x+((keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)),iy=inp.y+((keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0));const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}const moving=l>.12;
 const i0=cell(pl.x,pl.z),deep=i0>=0&&L.f[i0]<-1&&pl.y<WATER-.7&&L.s[i0].water;if(deep&&!pl.wet)burst(700,.6,.5,.7);pl.wet=deep;
 const wantDuck=(pl.duck||keys.KeyC||keys.ControlLeft)&&!deep,h=wantDuck||floorAt(pl.x,pl.z,pl.y,.5,1.7,.2)===null?1.05:1.7;pl.low=h<1.5;pl.h=lerp(pl.h,h,Math.min(1,dt*10));
 const run=(pl.run||keys.ShiftLeft)&&!gasIn()&&moving&&!pl.low&&!pl.tired&&!deep;pl.sta=clamp(pl.sta+(run?-dt/9:dt/6),0,1);if(pl.sta<=0)pl.tired=true;if(pl.sta>.3)pl.tired=false;
 const sp=(deep?2.4:pl.low?1.6:run?5.7:3.1);pl.sp=lerp(pl.sp,moving?sp*Math.min(1,l):0,Math.min(1,dt*9));
 let mx=(fx*iy+rx*ix),mz=(fz*iy+rz*ix);if(moving&&l>.2&&!EM_WALK.includes(pl.emote))pl.emote=null;if(moving){pl.mx=mx;pl.mz=mz;const a=Math.atan2(-mx,-mz),w=locked?pl.yaw:tool===0&&torch?pl.yaw+clamp(wrap(a-pl.yaw),-.7,.7):a;pl.face+=wrap(w-pl.face)*Math.min(1,dt*10)}
 if(locked&&!moving&&!pl.emote)pl.face+=wrap(pl.yaw-pl.face)*Math.min(1,dt*14);
 const st=deep?1.75:.55,ml=Math.hypot(pl.mx||0,pl.mz||0)||1,vx=(pl.mx||0)/ml*pl.sp*dt,vz=(pl.mz||0)/ml*pl.sp*dt;
 const go=(x,z)=>{if(cabWall(x,z,.28))return;const g=floorAt(x,z,pl.y,pl.ground||deep?st:.12,h);if(g===null)return;if(deep&&g>pl.y&&g>-.6)pl.vy=0;pl.x=x;pl.z=z;if(g>pl.y&&(g>-.6||!deep)){pl.lift=(pl.lift||0)+pl.y-g;pl.y=g}};
 if(pl.sp>.05){go(pl.x+vx,pl.z);go(pl.x,pl.z+vz)}
 let g=floorAt(pl.x,pl.z,pl.y,.55,h);if(g===null)g=L.f[cell(pl.x,pl.z)]??pl.y;
 if(deep){const tgt=inp.jump||keys.Space?WATER-1.05:WATER-1.28;pl.vy=lerp(pl.vy,(Math.max(tgt,g)-pl.y)*4,Math.min(1,dt*5));pl.y+=pl.vy*dt;pl.ground=false}
 else{if((inp.jump||keys.Space)&&pl.ground&&!pl.low){pl.vy=5.5;pl.ground=false}pl.vy-=15*dt;pl.y+=pl.vy*dt;const cc=L.c[cell(pl.x,pl.z)];if(pl.y+h>cc&&pl.vy>0){pl.y=cc-h;pl.vy=0}
  if(pl.y<=g){if(pl.vy<-6)burst(140,.8,.5,.25,'lowpass');pl.y=g;pl.vy=0;pl.ground=true}else if(pl.y>g+.06)pl.ground=false}
 pl.lift=(pl.lift||0)*Math.exp(-dt*12);
 const pw=pl.walk;pl.walk+=pl.sp*dt*(run?1.75:2.1);if(Math.floor(pl.walk/3.1416)!==Math.floor(pw/3.1416)&&pl.sp>.5){if(deep)burst(500,.7,.12,.35);else if(pl.ground){const m=L.s[cell(pl.x,pl.z)]?.fm,v=(run?.2:.1)*(pl.low?.4:1);m===M.snow?burst(2300,.8,v*.9,.13):[M.carpet,M.grass,M.hotel].includes(m)?burst(230,.7,v*1.3,.12,'lowpass'):m===M.tile?(burst(1500,1.4,v*.6,.06),burst(300,1,v,.12)):burst(700,.8,v*.8,.08)}}
 if(pl.y<-6)lose('The floor was never there.')}
const wrap=a=>{a=(a+Math.PI)%(2*Math.PI);return a<0?a+Math.PI:a-Math.PI};
const cam={x:0,y:0,z:0,d:0};
function camera(){const cy=Math.cos(pl.pitch),dx=-Math.sin(pl.yaw)*cy,dy=Math.sin(pl.pitch),dz=-Math.cos(pl.yaw)*cy,ey=pl.y+(pl.lift||0)+pl.h-.13+(view||tool===1?Math.sin(pl.walk*2)*.025*Math.min(1,pl.sp/3):0);
 cam.dx=dx;cam.dy=dy;cam.dz=dz;const first=!rag&&(view===1||tool===1||inLift());let d=0;
 if(!first){const so=locked?.72:.42,rx=Math.cos(pl.yaw)*so,rz=-Math.sin(pl.yaw)*so;for(let k=.15;k<3.5;k+=.12){const s=Math.min(1,k),x=pl.x+rx*s-dx*k,y=ey+.12-dy*k,z=pl.z+rz*s-dz*k,q=.22;let ok=true;for(const[a,b]of[[q,0],[-q,0],[0,q],[0,-q]]){const i=cell(x+a,z+b);if(i<0||y<L.f[i]+.12||y>L.c[i]-.12&&!(L.s[i].roofed&&y>L.c[i]+1.1))ok=false}if(!ok)break;d=k}
  cam.d=d<cam.d?d:lerp(cam.d,d,.1);d=cam.d;const s=Math.min(1,d);cam.x=pl.x+rx*s-dx*d;cam.y=ey+.12-dy*d;cam.z=pl.z+rz*s-dz*d}
 else{cam.x=pl.x;cam.y=ey;cam.z=pl.z;cam.d=0}
 cam.first=first||d<.7}

// ---------- Entities ----------
let mobs=[],own=[],fieldT=0,shots=[],spawnT=40,ticket=0,rolling=null;
// ai: how it hunts. kill: touching it ends your run. Shared entities are run by one player per floor and copied to the rest.
const KIND={
 headhunter:{ai:'stalk',sp:4.9,walk:1.7,eye:2.2,kill:1},
 nutcracker:{ai:'shoot',area:1,see:22,sp:2.3,walk:1.25,eye:1.6,kill:0,stun:3},
 caroler:{ai:'carol',sp:6.5,walk:1.5,eye:1.6,kill:1,area:1},bacterium:{ai:'nest',sp:7.9,walk:1.9,eye:1.9,kill:1},
 bellhop:{ai:'ticket',see:15,sp:6.6,walk:1.6,eye:1.7,kill:1},misprint:{ai:'hunt',see:17,sp:6.1,walk:2,eye:1.2,kill:1,stun:8},
 captain:{ai:'hunt',see:16,hear:9,sp:4.3,walk:1.3,eye:2.1,kill:1,hit:100,crawl:3.5},still:{ai:'hunt',see:20,hear:13,sp:5.2,walk:1.5,eye:2,kill:1,stun:3},giant:{ai:'giant',sp:6.2,eye:2.4,kill:1},
 mannequin:{ai:'watched',sp:2.2,eye:1.6,kill:0,gap:2.2},chair:{ai:'watched',sp:2.6,eye:.7,kill:0,gap:1.8},lampman:{ai:'sit',eye:1.3,kill:0},
 mimic:{own:1,eye:1.3,kill:1},misremembered:{own:1,eye:1.3,kill:1},looker:{own:1,eye:1.5,kill:0}};
function ents(){mobs=L.mobs.map(e=>({...e,y:L.f[L.i(e.x,e.z)],yaw:e.yaw||0,home:[e.x,e.z],hot:0,chase:0,walk:0,wp:0,st:0,t:0,stun:0,still:0,stare:0}));for(const e of mobs){prepModel(e.k);if(e.k==='headhunter'){leave(e);e.no=sv.hh.head;e.hn=sv.hh.rb||''}}own=[];shots=[];spawnT=25+Math.random()*25;ticket=0;fieldT=0;flows.clear()}
// Steps from every cell to one spot. Which neighbours can be reached is worked out once per level (bits: +x -x +z -z), so this is quick
function flowMap(L){const W=L.W,n=W*L.H,m=new Uint8Array(n),D=[1,-1,W,-W];for(let i=0;i<n;i++){if(!L.s[i])continue;for(let k=0;k<4;k++){const j=i+D[k];if(j<0||j>=n||!L.s[j]||L.s[j].opaque||Math.abs(L.f[i]-L.f[j])>.6||L.c[j]-L.f[j]<1.9||L.s[j]===STY.lift)continue;m[i]|=1<<k}}return m}
let flowQ=new Int32Array(1);
function flow(tx,tz,max=1e5){const W=L.W,n=W*L.H,d=new Int16Array(n).fill(-1),m=L.fm||(L.fm=flowMap(L));if(flowQ.length<n)flowQ=new Int32Array(n);const q=flowQ,s=L.i(tx,tz);if(!(s>=0&&s<n))return d;q[0]=s;d[s]=0;let e=1;for(let h=0;h<e;h++){const i=q[h],v=d[i],b=m[i];if(v>=max)break;if(b&1&&d[i+1]<0){d[i+1]=v+1;q[e++]=i+1}if(b&2&&d[i-1]<0){d[i-1]=v+1;q[e++]=i-1}if(b&4&&d[i+W]<0){d[i+W]=v+1;q[e++]=i+W}if(b&8&&d[i-W]<0){d[i-W]=v+1;q[e++]=i-W}}return d}
let gloom=0;
// only the Caroler may set foot in the red rooms
const redCell=j=>L.key==='lobby'&&((j/L.W|0)>131&&(j/L.W|0)<188&&j%L.W>61&&j%L.W<105||(j/L.W|0)>=188&&j%L.W>=91&&j%L.W<172||(j/L.W|0)>=NZ);
// nothing gets into the blue house
const safeCell=j=>L.key==='lobby'&&(j/L.W|0)>152&&(j/L.W|0)<167&&j%L.W>126&&j%L.W<150,noGo=j=>redCell(j)||safeCell(j)||homeCell(j)||siCell(j);
function follow(e,f,sp,dt){const W=L.W,i=L.i(e.x,e.z);let b=i,bd=f[i]<0?1e4:f[i];for(const j of[i+1,i-1,i+W,i-W,i+W+1,i+W-1,i-W+1,i-W-1])if(f[j]>=0&&f[j]<bd&&(e.k==='nutcracker'?nutCell(j):e.k==='caroler'&&!nutCell(j)||!noGo(j)||homeCell(j)&&homeCell(i))){const dg=j-i,ax=((j%W)-(i%W));if(ax&&Math.abs(dg)>1&&(f[i+ax]<0||f[i+(dg-ax)]<0))continue;bd=f[j];b=j}
 const tx=b%W+.5,tz=(b/W|0)+.5,dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz)||1,s=Math.min(d,sp*dt);e.x+=dx/d*s;e.z+=dz/d*s;e.walk+=s*2;if(d>.05)turnTo(e,dx,dz,dt);e.y=lerp(e.y,L.f[L.i(e.x,e.z)],Math.min(1,dt*9))}
const turnTo=(e,dx,dz,dt)=>e.yaw+=wrap(Math.atan2(dx,dz)-e.yaw)*Math.min(1,dt*7);
const near=e=>Math.hypot(e.x-pl.x,e.z-pl.z),inArea=(p,k)=>L.key!=='lobby'||(k==='nutcracker'?p.z>=NZ-3&&redCell(L.i(p.x,p.z)):(p.z>132.6&&p.x>62&&p.x<104&&p.z<188)||(p.z>=188&&p.x>=91&&p.x<172&&p.z<NZ));
const seen=(e,h)=>{if(!cam.first&&near(e)<4.2){const X=e.x-pl.x,Z=e.z-pl.z;return(X*cam.dx+Z*cam.dz)/(Math.hypot(X,Z)||1)>.25}const dx=e.x-cam.x,dy=e.y+h-cam.y,dz=e.z-cam.z,d=Math.hypot(dx,dy,dz);return(dx*cam.dx+dy*cam.dy+dz*cam.dz)/d>.62&&sight(cam.x,cam.y,cam.z,e.x,e.y+h,e.z)};
function whistle(){if(mode!=='play'||busy)return;tone(2350,.16,.16);tone(2100,.16,.3,.14);wh++;say('You whistle. Something might have heard');if(Math.random()<.0667)setTimeout(()=>{tone(1180,.05,.3);tone(1040,.05,.5,.24);tone(590,.025,.6,.24)},1900+Math.random()*2200)}
let wh=0;const whSeen=new Map(),flows=new Map();
// Everyone on this floor that an entity can go after: you, plus the people you are playing with.
function targets2(){const o=[];if(mode==='play'&&!busy&&!inLift())o.push({id:me(),me:1,x:pl.x,y:pl.y,z:pl.z,low:pl.low,sp:pl.sp,lit:tool===0&&torch,spark:tool===3&&spk>0,a:pl.yaw,p:pl.pitch,tk:ticket,wh,stun:stunOut});
 for(const r of others())if(r.l===L.key&&!r.z&&!r.safe)o.push({id:r.id,x:r.x,y:r.y,z:r.zz,low:r.h<1.4,sp:r.sp,lit:r.t===0&&r.o,spark:r.t===3&&r.o,a:r.a,p:r.p,tk:r.tk,wh:r.wh,stun:r.stun});return o}
function watchedBy(p,e,h){if(p.me)return seen(e,h);const dx=e.x-p.x,dy=e.y+h-p.y-1.5,dz=e.z-p.z,d=Math.hypot(dx,dy,dz)||1,c=Math.cos(p.p);return d<45&&(-Math.sin(p.a)*c*dx+Math.sin(p.p)*dy-Math.cos(p.a)*c*dz)/d>.6&&sight(p.x,p.y+1.5,p.z,e.x,e.y+h,e.z)}
const staring=(p,e)=>{const dx=e.x-p.x,dy=e.y+1.5-p.y-1.5,dz=e.z-p.z,d=Math.hypot(dx,dy,dz)||1,c=Math.cos(p.p||0);return d<26&&(-Math.sin(p.a)*c*dx+Math.sin(p.p||0)*dy-Math.cos(p.a)*c*dz)/d>(d<3?.8:.9)&&sight(p.x,p.y+1.5,p.z,e.x,e.y+1.6,e.z)};
const beam=(p,e)=>{if(!p.lit)return false;const dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz)||1;return d<14&&(-Math.sin(p.a)*dx-Math.cos(p.a)*dz)/d>.94&&sight(p.x,p.y+1.4,p.z,e.x,e.y+1.4,e.z)};
// in front of him, or close enough to hear
const sees=(e,p,r)=>{const dx=p.x-e.x,dz=p.z-e.z,d=Math.hypot(dx,dz)||1;return d<r&&(d<4.5||(dx*Math.sin(e.yaw)+dz*Math.cos(e.yaw))/d>.1||e.trg===p.id)&&spy(e,p,r)};
// the Misprint sees far, but not at all behind it
const ahead=(e,p)=>e.chase>4||(p.x-e.x)*Math.sin(e.yaw)+(p.z-e.z)*Math.cos(e.yaw)>0;
const spy=(e,p,r)=>Math.hypot(e.x-p.x,e.z-p.z)<(p.low?Math.min(r,6):r)&&sight(e.x,e.y+1.6,e.z,p.x,p.y+(p.low?.7:1.2),p.z);
function patrol(e,q,dt){if(!e.way)return;const w=e.way[e.wp%e.way.length];if(!e.f||e.fw!==e.wp){e.f=flow(w[0],w[1]);e.fw=e.wp}const i=L.i(e.x,e.z);if(e.f[i]<0)e.wp=(e.wp+1)%e.way.length;else{follow(e,e.f,q.walk,dt);if(e.f[i]<=1)e.wp=(e.wp+1)%e.way.length}}
// The Headhunter's mind. It never stands and waits: it roams the whole floor, and
//  0 roam: walk to a new place each time, often somewhere near a player. Looks and listens on the way
//  1 stalk: creep after someone for a few seconds, then attack. Attacks at once if you look at it or get close
//  2 hunt: chase what it can see, or can still hear running
//  3 search: go to where it last saw you, check a few spots around there, then give up and leave the area
function roamTo(e,near,lo,hi,far){const f=flow(e.x,e.z),c=[];for(let k=0;k<f.length;k+=7){if(f[k]<4||noGo(k)||L.c[k]-L.f[k]<2.1)continue;const x=k%L.W,z=k/L.W|0;if(near){const d=Math.hypot(x-near.x,z-near.z);if(d<lo||d>hi)continue}else if(f[k]<18||f[k]>80)continue;if(far&&Math.hypot(x-far.x,z-far.z)<28)continue;c.push(k)}
 if(!c.length)return near?roamTo(e):false;const k=c[Math.random()*c.length|0];e.gf=flow(k%L.W,k/L.W|0);return true}
// The Headhunter is not always here. He arrives after 20 to 40 minutes of play, hunts for a while, leaves, and comes back 20 to 40 minutes later.
// sv.hh: t = seconds until he comes, head = the coat colour (counted from 1) of the last person he killed. st 9 = not here
const HH_STAY=1200,newWait=()=>1200+Math.random()*1200,trophy=n=>n>0&&n<=Object.keys(COATS).length?skinOf(Object.keys(COATS)[n-1]).h:null,coatNo=s=>Object.keys(COATS).indexOf(s)+1;
if(!sv.hh||!(sv.hh.t>=0&&sv.hh.t<=2400))sv.hh={t:newWait(),head:sv.hh&&sv.hh.head|0||0};
const hidden=e=>e.away>time||e.k==='headhunter'&&e.st===9;
function leave(e){e.st=9;e.t=0;e.hot=0;e.x=e.z=.5;e.gf=null;e.stay=0;e.calm=0}
function headTaken(){sv.hh={t:newWait(),head:coatNo(sv.coat),rb:sv.rb||''};net.hk=[++net.seq,L.key];save();push()}
// each player counts their own time; whoever runs the level lets him in
let hhSave=0;function hhTick(dt){const e=mobs.find(e=>e.k==='headhunter');if(!e||e.st===9){sv.hh.t=Math.max(0,sv.hh.t-dt);if((hhSave+=dt)>20){hhSave=0;save()}}if(!e)return;
 if(e.was9!==(e.st===9)){if(e.was9===true)say('Something has come looking for you'),tone(46,.5,3.2,0,'sawtooth'),tone(49,.35,3.2,.2,'sawtooth');else if(e.was9===false){sv.hh.t=newWait();save()}e.was9=e.st===9}
 if(e.st!==9&&e.no)sv.hh.head=e.no;if(!isHost()||sv.calm)return;
 if(e.st===9){if(sv.hh.t>0||inLift()||safeCell(L.i(pl.x,pl.z))||inHome())return;const f=flow(pl.x,pl.z,90),c=[];for(let k=0;k<f.length;k++)if(f[k]>26&&f[k]<70&&!noGo(k)&&L.c[k]-L.f[k]>2.1&&!L.boxes.some(b=>k%L.W+.5>b.x0-.3&&k%L.W+.5<b.x1+.3&&(k/L.W|0)+.5>b.z0-.3&&(k/L.W|0)+.5<b.z1+.3))c.push(k);const ok=c.filter(k=>!sight(cam.x,cam.y,cam.z,k%L.W+.5,L.f[k]+2,(k/L.W|0)+.5)),k=(ok.length?ok:c)[Math.random()*(ok.length||c.length)|0];if(k===undefined)return;Object.assign(e,{x:k%L.W+.5,z:(k/L.W|0)+.5,y:L.f[k],st:0,t:0,gf:null,calm:0,stay:0,no:sv.hh.head,gt:undefined});roamTo(e,pl,3,16)}
 else{e.stay=(e.stay||0)+dt;if(e.stay>HH_STAY&&e.st===0&&!targets2().some(p=>watchedBy(p,e,2)))leave(e)}}
// someone else on this level lost their head
function headLost(p){sv.hh.head=coatNo(p.s);sv.hh.rb=p.rb||'';for(const e of mobs)if(e.k==='headhunter'){e.no=sv.hh.head;e.hn=sv.hh.rb;if(isHost()&&e.st!==9)leave(e)}}
function huntThink(e,q,P,dt){if(e.st===9)return;const i=L.i(e.x,e.z),go=sp=>{if(!e.gf||e.gf[i]<=0||e.gf[i]===undefined)return true;const x=e.x,z=e.z;follow(e,e.gf,sp,dt);e.jam=Math.hypot(e.x-x,e.z-z)<sp*dt*.2?(e.jam||0)+dt:0;if(e.jam>.8){e.jam=0;return true}return e.gf[i]<=1};
 const set=st=>{e.st=st;e.t=0;e.gf=null;e.jam=0};e.calm=Math.max(0,(e.calm||0)-dt);e.call=Math.max(0,(e.call||0)-dt);
 // what it can sense right now: line of sight, footsteps of someone sprinting, a whistle
 let S=null,sd=1e9,H=null,hd=1e9;for(const p of P){if(noGo(L.i(p.x,p.z)))continue;const d=Math.hypot(p.x-e.x,p.z-e.z),f=flows.get(p.id);if(!f||f[i]<0)continue;if(d<sd&&spy(e,p,e.st===2?30:22)){S=p;sd=d}if(d<hd&&(e.call>0&&d<30||p.sp>4.4&&!p.low&&d<15)){H=p;hd=d}}
 const mark=p=>{e.lx=p.x;e.lz=p.z;e.who=p.id};
 if(e.st===0){e.hot=0;if(S&&(!e.calm||sd<7)){mark(S);set(sd<7?2:1);return}if(H&&!e.calm){mark(H);set(3);e.left2=6;return}
  if(go(q.walk+.5)){const o=P.filter(p=>!noGo(L.i(p.x,p.z))),p=o[Math.random()*o.length|0];p&&!e.calm&&Math.random()<.6?roamTo(e,p,8,24):roamTo(e,null,0,0,e.calm>0?{x:e.lx,z:e.lz}:null)}return}
 if(e.st===1){e.hot=0;if(!S){if(e.t>1.2)set(3),e.left2=6;else go(3)}else{mark(S);const f=flows.get(S.id);if(sd<6||e.t>7||P.some(p=>watchedBy(p,e,2)&&Math.hypot(p.x-e.x,p.z-e.z)<18)&&e.t>1.2){set(2);return}follow(e,f,sd>11?3.6:2.2,dt)}return}
 if(e.st===2){e.hot=1;const p=S||(H&&hd<12?H:null);if(p){mark(p);e.lost=0;follow(e,flows.get(p.id),P.some(o=>watchedBy(o,e,2))?5.4:q.sp,dt)}else{e.lost=(e.lost||0)+dt;if(!e.gf||e.lg!==e.lx+e.lz){e.gf=flow(e.lx,e.lz);e.lg=e.lx+e.lz}if(go(q.sp)||e.lost>5){set(3);e.left2=6;return}}if(p)e.gf=null;if(e.t>40){set(0);e.calm=14}return}
 e.hot=0;if(S&&!e.calm){mark(S);set(2);return}if(H&&!e.calm&&e.t>1)mark(H);
 if(!e.gf&&e.left2===6){e.left2=4;e.gf=flow(e.lx,e.lz);return}if(go(3)){if(e.left2-->0)roamTo(e,{x:e.lx,z:e.lz},3,11);else{set(0);e.calm=12}}if(e.t>24){set(0);e.calm=12}}
function simulate(dt){if(!mobs.length)return;const P=targets2();fieldT-=dt;if(fieldT<0){fieldT=.4;const keep=new Set();for(const p of P.slice(0,8)){flows.set(p.id,flow(p.x,p.z,90));keep.add(p.id)}for(const k of flows.keys())if(!keep.has(k))flows.delete(k)}
 for(const p of P){const o=whSeen.get(p.id);if(o!==undefined&&o!==p.wh)for(const e of mobs)if(Math.hypot(e.x-p.x,e.z-p.z)<26&&['hunt','stalk'].includes(KIND[e.k].ai)){e.call=7}whSeen.set(p.id,p.wh);
  if(p.stun&&p.stun[0]!==stunSeen.get(p.id)){stunSeen.set(p.id,p.stun[0]);const e=mobs[p.stun[1]];if(e&&KIND[e.k].stun&&!(e.k==='misprint'&&e.im>time)){e.stun=KIND[e.k].stun;if(e.k==='misprint'){e.fl=(e.fl||[]).filter(t=>time-t<75);e.fl.push(time);if(e.fl.length>=5){e.im=time+45+e.stun;e.fl=[]}}}if(e&&KIND[e.k].hit){e.stun=KIND[e.k].hit;e.chase=0}}}
 for(const e of mobs){if(e.away>time)continue;const q=KIND[e.k],i=L.i(e.x,e.z);e.t+=dt;if(e.stun>0){e.stun-=dt;e.hot=0;e.chase=0;if(q.hit&&e.stun<q.hit-2.5){// on the floor he is still a little faster than you walk, so you have to get out of the gas and run
    let p=null,b=1e9;for(const o of P){const f=flows.get(o.id),v=f?f[i]:-1;if(v>=0&&v<b&&(spy(e,o,18)||o.id===e.ct&&e.cm>0&&v<45)){b=v;p=o}}if(p){if(spy(e,p,18)){e.ct=p.id;e.cm=5}e.hot=1;follow(e,flows.get(p.id),q.crawl,dt)}e.cm=(e.cm||0)-dt}continue}
  let T=null,r=1e9;for(const p of P){if(q.area&&!inArea(p,e.k))continue;const f=flows.get(p.id),v=f?f[i]:-1;if(v>=0&&v<r){r=v;T=p}}const f=T&&flows.get(T.id),d=T?Math.hypot(e.x-T.x,e.z-T.z):1e9;
  // the Rolling Giant is friendly at first: he stands where he is and does nobody any harm
  if(q.ai==='giant'&&e.t<GIANT_CALM){e.st=0;e.hot=0;continue}
  if(T&&T.spark&&d<4.4&&q.kill&&e.k!=='caroler'){e.hot=0;const a=Math.atan2(e.x-T.x,e.z-T.z),nx=e.x+Math.sin(a)*dt*3,nz=e.z+Math.cos(a)*dt*3;if(L.open(nx,nz)&&Math.abs(L.f[L.i(nx,nz)]-e.y)<.6){e.x=nx;e.z=nz}continue}
  if(q.ai==='sit'){e.hot=mobs.some(m=>m!==e&&KIND[m.k].kill&&Math.hypot(m.x-e.x,m.z-e.z)<14)?1:0;continue}
  if(q.ai==='watched'){const w=P.some(p=>watchedBy(p,e,q.eye)||watchedBy(p,e,.4));e.stare=w?e.stare+dt:0;let go=!w;
   e.hot=0;if(T&&go&&r<60&&(!q.gap||d>q.gap)){follow(e,f,w?2.6:q.sp,dt);e.hot=1;e.tk=(e.tk||0)+dt}continue}
  // The Caroler is a weeping angel: it only moves while nobody looks at it, and then it outruns you.
  // Stare for more than 2 to 4 seconds, or put a flashlight on it, and it runs at you anyway for a while
  if(q.ai==='carol'){const w=P.some(p=>watchedBy(p,e,q.eye)||watchedBy(p,e,.4));e.rage=Math.max(0,(e.rage||0)-dt);if(!T||r>=90){e.in=0;e.hot=0;e.stare=0;e.rage=0;if(!w)patrol(e,q,dt);continue}
   e.in=(e.in||0)+dt;e.stare=clamp(e.stare+(w?dt:-dt*.5),0,9);if(e.stare>(e.lim||(e.lim=2+Math.random()*2))){e.rage=2;e.stare=0;e.lim=0}if(P.some(p=>inArea(p)&&beam(p,e)))e.rage=Math.max(e.rage,5);e.hot=0;
   if(e.in>.9&&(!w||e.rage>0)){e.hot=1;follow(e,f,e.rage>0?q.sp+.6:q.sp,dt)}continue}
  if(q.ai==='giant'){const c=(e.t-GIANT_CALM)%31;e.st=c<9?0:c<24?1:2;e.hot=0;const w=P.some(p=>watchedBy(p,e,1.6));if(T&&r<80&&((e.st===1&&!w)||e.st===2)){follow(e,f,e.st===2?q.sp:3.4,dt);e.hot=1}continue}
  if(q.ai==='nest'){nestThink(e,q,P,dt);continue}
  // The Nutcracker does not care whether you look at him. If he sees you for a moment he levels the gun and fires at where you stand,
  // up to three shots. Keep moving or break his line of sight: then he marches to where you were, looks around and goes back to his round
  if(q.ai==='shoot'){e.hot=0;e.cool=Math.max(0,(e.cool||0)-dt);const vis=P.filter(p=>inArea(p,e.k)&&sees(e,p,q.see)).sort((a,b)=>Math.hypot(a.x-e.x,a.z-e.z)-Math.hypot(b.x-e.x,b.z-e.z));
   if(!e.trg){const w=e.cool?null:vis[0];e.mad=clamp((e.mad||0)+(w?dt:-dt),0,1);if(w){e.chase=0;turnTo(e,w.x-e.x,w.z-e.z,dt);if(e.mad>=.7)Object.assign(e,{trg:w.id,aim:0,left:3,blind:0,to:null});continue}}
   const G2=e.trg&&P.find(p=>p.id===e.trg&&inArea(p,e.k));
   if(e.trg){if(!G2){e.trg=null;e.mad=0;e.chase=0;e.cool=3;continue}const s=vis.includes(G2);e.blind=s?0:e.blind+dt;if(s){turnTo(e,G2.x-e.x,G2.z-e.z,dt*1.6);e.lx=G2.x;e.lz=G2.z}e.aim+=dt;e.chase=1;if(e.aim<1.05)e.at=[G2.x,G2.y,G2.z];
    if(e.left<=0||e.blind>1.4){const lost=e.blind>1.4;e.trg=null;e.mad=0;e.chase=0;e.cool=lost?.6:4;if(lost){e.to=flow(e.lx,e.lz);e.tt=9}continue}
    if(e.aim>1.3){e.aim=-.75;e.left--;const A=e.at,l=Math.hypot(A[0]-e.x,A[2]-e.z)||1,v=46;shots.push({x:e.x+(A[0]-e.x)/l*1.2,y:e.y+1.15,z:e.z+(A[2]-e.z)/l*1.2,vx:(A[0]-e.x)/l*v,vz:(A[2]-e.z)/l*v,vy:(A[1]+1.05-e.y-1.15)/l*v,t:0,n:++shotN})}continue}
   e.chase=0;if(e.to){e.tt-=dt;if(e.tt<0||!(e.to[i]>1))e.to=null;else{follow(e,e.to,q.sp,dt);continue}}patrol(e,q,dt);continue}
  // The Bellhop: 0 walks his round, 4 has seen you and runs up, 5 tips his hat, 1 waits while you look for the card, 3 runs up to collect it, 6 reads it and goes, 2 time is up
  if(q.ai==='ticket'){e.cool=(e.cool||0)-dt;const tp=P.find(p=>p.id===e.tgt),to=(st,left)=>{e.st=st;e.left=left};if(e.st&&!tp){to(0,0);e.tgt=null;e.cool=20}
   if(!e.st){e.hot=0;if(e.cool<0){const s2=P.find(p=>spy(e,p,q.see));if(s2){to(4,14);e.tgt=s2.id;continue}}patrol(e,q,dt);continue}
   const g=flows.get(tp.id),D=Math.hypot(e.x-tp.x,e.z-tp.z),face=()=>turnTo(e,tp.x-e.x,tp.z-e.z,dt),go=(sp,near)=>{if(g&&g[i]>=0&&D>near)follow(e,g,sp,dt);else face()};e.left-=dt;e.hot=0;
   if(e.st===4){go(5.2,2.7);if(D<2.8&&spy(e,tp,6)||e.left<0){to(5,4.4);e.no=1+(Math.random()*1e6|0);const f=flow(tp.x,tp.z),ok=(L.cards||[]).filter(c=>{const v=Math.max(...[0,1,-1].flatMap(a=>[0,1,-1].map(b=>f[L.i(c[0]+a,c[2]+b)]??-1)));return v>12&&v<70}),c=ok[Math.random()*ok.length|0];if(c){e.tx=c[0];e.tz=c[2]}else{e.tx=tp.x;e.tz=tp.z}}}
   else if(e.st===5){face();if(e.left<0)to(1,35)}
   else if(e.st===1){if(tp.tk===e.no){to(3,25);continue}go(D>12?3.4:1.7,6.5);if(e.left<=0)to(2,22)}
   else if(e.st===3){go(5,1.9);if(D<2.1||e.left<0)to(6,5.2)}
   else if(e.st===6){face();if(e.left<0){to(0,0);e.tgt=null;e.cool=300;e.f=null;e.wp=(e.wp+5)%e.way.length}}
   else if(e.left>20.4)face();else{e.hot=1;const nx=e.x+(tp.x-e.x)/(D||1)*Math.min(D,q.sp*dt),nz=e.z+(tp.z-e.z)/(D||1)*Math.min(D,q.sp*dt),ok=(x,z)=>L.open(x,z)&&!noGo(L.i(x,z))&&Math.abs(L.f[L.i(x,z)]-e.y)<.4;if(D<4.5&&!(D<.6)&&spy(e,tp,5)&&[-.3,.3].every(a=>[-.3,.3].every(b=>ok(nx+a,nz+b)))&&(!g||g[i]<8)){e.x=nx;e.z=nz;e.walk+=q.sp*dt*2;e.y=lerp(e.y,L.f[L.i(nx,nz)],Math.min(1,dt*9));face()}else if(g)follow(e,g,q.sp,dt);if(e.left<0){to(0,0);e.tgt=null;e.cool=45}}continue}
  if(q.ai==='stalk'){huntThink(e,q,P,dt);continue}
  // plain hunters
  const s=P.find(p=>(e.k==='misprint'?ahead(e,p)&&spy(e,p,26):spy(e,p,q.see))||(q.hear&&p.sp>4.4&&!p.low&&Math.hypot(e.x-p.x,e.z-p.z)<q.hear&&flows.get(p.id)?.[i]>=0));if(e.call>0){e.call-=dt;if(T)e.chase=Math.max(e.chase,.5)}if(s){if(e.chase<=0)e.wind=.8;e.chase=6}else e.chase-=dt;e.wind=(e.wind||0)-dt;if(e.chase>0&&T){e.hot=1;if(e.wind<0)follow(e,f,q.sp,dt)}else{e.hot=0;patrol(e,q,dt)}}
 flyShots(dt)}
function flyShots(dt){shots=shots.filter(s=>{s.t+=dt;const n=Math.ceil(Math.hypot(s.vx,s.vz)*dt/.3)||1;for(let k=0;k<n;k++){const x=s.x+s.vx*dt/n,y=s.y+s.vy*dt/n,z=s.z+s.vz*dt/n,c=cell(x,z);if(c<0||L.s[c].opaque||y<=L.f[c]||y>=L.c[c]||L.boxes.some(b=>x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&y>b.y0&&y<b.y1))return s.t<.05&&!s.snd;s.x=x;s.y=y;s.z=z}return s.t<2})}
let shotN=0,stunOut=null;const stunSeen=new Map();
// how the Backrooms spell a name
const misspell=s=>{const a=[...s];for(let k=0;k<Math.max(2,a.length*.4);k++){const i=Math.random()*a.length|0,q=Math.random();if(q<.4&&i+1<a.length)[a[i],a[i+1]]=[a[i+1],a[i]];else if(q<.75)a[i]='aeiourstnlhw'[Math.random()*12|0];else a.splice(i,0,a[i])}return a.join('').slice(0,18)};
// sounds from nowhere: knocking in the office, the mall and the red street, an elevator bell in the hotel
let oddT=50;function oddTick(dt){if((oddT-=dt)>0)return;oddT=55+Math.random()*110;if(mode!=='play'||busy||sv.calm)return;if(L.key==='hotel'){tone(1318,.05,1.4);tone(1046,.04,1.8,.35)}else if(L.key==='office'||L.key==='mall'||L.key==='red'&&pl.x<146){if(Math.random()<.65){const n=2+Math.random()*3|0;for(let k=0;k<n;k++)setTimeout(()=>burst(190+Math.random()*40,2,.5,.09,'lowpass'),k*(230+Math.random()*60))}else{burst(110,.8,.8,.5,'lowpass');burst(900,1,.15,.12)}}}
// the Mimic comes once every 15 to 30 minutes of play, and the wait is saved
const mimWait=()=>900+Math.random()*900;if(!(sv.mt>=0&&sv.mt<=1800))sv.mt=mimWait();
const FAKE=['alex_07','m1lo','sunny','rook','JadeFox','tobi','nyx','Pip'];
// Entities that only you see: the fake friend, the copies of players and the shape in the corner.
function ownThink(dt){if(mobs.some(e=>e.k==='bellhop'&&e.st&&e.tgt===me())){spawnT=Math.max(spawnT,15);if(!own.some(e=>e.hot))own=[]}else spawnT-=dt;if(mode==='play'&&sv.mt>0)sv.mt=Math.max(0,sv.mt-dt);if(spawnT<0&&!own.length&&L.key!=='dream'&&L.key!=='portal'&&mode==='play'&&!inLift()&&!pl.wet){spawnT=(L.mobs.length?45:26)+Math.random()*40;const f=flow(pl.x,pl.z,22),c=[];for(let k=0;k<f.length;k++)if((!noGo(k)||homeCell(k)&&inHome())&&f[k]>9&&f[k]<21&&!L.boxes.some(b=>k%L.W+.5>b.x0-.3&&k%L.W+.5<b.x1+.3&&(k/L.W|0)+.5>b.z0-.3&&(k/L.W|0)+.5<b.z1+.3))c.push(k);
  const look=inHome()&&Math.random()<.5,pickC=c.filter(k=>{const v=sight(cam.x,cam.y,cam.z,k%L.W+.5,L.f[k]+1.4,(k/L.W|0)+.5);const e={x:k%L.W+.5,y:L.f[k],z:(k/L.W|0)+.5};return look?v&&!seen(e,1.4):!seen(e,1.4)});const k=(pickC.length?pickC:c)[Math.random()*(pickC.length||c.length)|0];
  if(k!==undefined){const e={x:k%L.W+.5,z:(k/L.W|0)+.5,y:L.f[k],yaw:0,walk:0,t:0,chase:0,hot:0,off:0};if(look)e.k='looker';else if(sv.mt<=0){e.k='mimic';sv.mt=mimWait();save();const o=others();e.name=o.length&&Math.random()<.6?o[Math.random()*o.length|0].n:FAKE[Math.random()*FAKE.length|0];{const l=Object.keys(COATS);e.skin=l[Math.random()*l.length|0]};feed(`${e.name} joined`)}else if(Math.random()<.42||L.key==='red'&&pl.x>=LOWX)return;else{e.k='misremembered';e.type=['follower','wanderer','angry'][Math.random()*3|0];e.name=misspell(others().length&&Math.random()<.5?others()[Math.random()*others().length|0].n:sv.name)}own.push(e)}}
 for(const e of own){e.t+=dt;const d=near(e),i=L.i(e.x,e.z);if(!e.f||(e.ft-=dt)<0){e.ft=.4;e.f=flow(pl.x,pl.z,60)}const ok=e.f[i]>=0&&!inLift();
  if(e.k==='looker'){turnTo(e,pl.x-e.x,pl.z-e.z,1);const c=((e.x-cam.x)*cam.dx+(e.z-cam.z)*cam.dz)/(Math.hypot(e.x-cam.x,e.z-cam.z)||1);if(d<6||(c>.93&&seen(e,1.4)))e.gone=(e.gone||0)+dt;if(e.gone>.55||e.t>40){e.dead=1;if(e.gone)burst(300,.6,.2,.4,'lowpass')}continue}
  if(e.k==='mimic'){if(!e.turned){if(ok&&e.f[i]>4)follow(e,e.f,Math.min(5,2.4+d*.2),dt);else turnTo(e,pl.x-e.x,pl.z-e.z,dt);if(e.t>16&&d<9||e.t>34){e.turned=1;e.t=0;tone(70,.4,1.4,0,'sawtooth');tone(74,.4,1.4,0,'sawtooth')}}else{e.hot=e.t>.8?1:0;if(e.hot&&ok)follow(e,e.f,4.9,dt);if(e.t>15)e.dead=1}}
  else{if(e.type==='wanderer'){if(!e.g||e.g[i]<=0){const c=[];for(let k=0;k<e.f.length;k++)if(e.f[k]>4&&(!noGo(k)||homeCell(k)&&homeCell(i)))c.push(k);const k=c[Math.random()*c.length|0];e.g=k?flow(k%L.W,(k/L.W|0),70):null}e.g&&follow(e,e.g,1.4,dt)}else if(e.type==='follower'){if(ok&&e.f[i]>5)follow(e,e.f,2.8,dt);else turnTo(e,pl.x-e.x,pl.z-e.z,dt)}else{if(d<13&&sight(e.x,e.y+1.4,e.z,pl.x,pl.y+1,pl.z))e.chase=4;else e.chase-=dt;e.hot=e.chase>0?1:0;if(e.hot&&ok)follow(e,e.f,5.6,dt)}if(e.t>42)e.dead=1}}
 own=own.filter(e=>!e.dead)}
function think(dt){if(sv.calm)return;const host=isHost();if(host)simulate(dt);else pull(dt);hhTick(dt);ownThink(dt);
 if(rolling){rolling.t+=dt;if(rolling.t>1.7){const n=rolling.n;rolling=null;if(n===1)return lose('dice');sv.tok+=n===6?40:n*3;save();hud();say(n===6?'A six. +40 shards':`You rolled a ${n}. +${n*3} shards`);chime()}}
 if(mode!=='play'||busy)return;let fear=0;const safe=inLift();
 for(const e of[...mobs,...own]){if(hidden(e))continue;const q=KIND[e.k],d=near(e);
  if(d<16&&q.kill){const lv=e.walk-(e.lw||0);e.lw=e.walk;e.stp=(e.stp||0)+Math.max(0,lv);if(e.stp>2.2){e.stp=0;const v=.4*(1-d/17);e.k==='caroler'||e.k==='bacterium'?0:e.k==='captain'?(e.stun>0?burst(420,1,v*.7,.2,'lowpass'):(e.peg=!e.peg)?burst(820,3,v*1.3,.07):burst(170,1,v*1.2,.13,'lowpass')):e.k==='misprint'?burst(1900,5,v,.06):e.k==='giant'?burst(170,1,v*1.4,.2,'lowpass'):burst(260,1,v,.12,'lowpass')}}
  if(e.hot&&!e.was&&d<20&&q.kill){if(e.k==='still'||e.k==='bacterium'){}else if(q.ai!=='watched'){tone(98,.25,1.6,0,'sawtooth');tone(104,.2,1.6,0,'sawtooth')}}e.was=e.hot;
  if(q.kill&&(e.hot||q.ai==='watched'))fear=Math.max(fear,e.hot?1.05-d/17:.6-d/16);
  if(q.kill&&e.hot&&d<(q.hit||e.k==='bacterium'?1.15:.95)&&Math.abs(e.y-pl.y)<1.6&&!safe&&(e.k!=='bellhop'||e.tgt===me()))return lose(e.k,e);
  if(e.k==='bellhop'){if(e.st!==e.seen){e.seen=e.st;if(e.tgt===me()){if(e.st===5)setTimeout(()=>{if(e.st!==5||mode!=='play')return;say('Follow the music');if(!bellPlay('task',1)){tone(880,.2,.5);tone(1108,.16,.5,.16);tone(1318,.14,.7,.32)}},800);if(e.st===3)say('He is coming for the card. Stay where you are');if(e.st===6){tone(660,.14,.4);tone(880,.12,.6,.2)}if(e.st===2){say('Time is up. Run');tone(70,.4,1.4,0,'sawtooth')}}}
   if(e.tgt===me()&&(e.st===1||e.st===5)){const t=$('tick');t.hidden=false;t.textContent=e.st===5?'Follow the music':`Follow the music: ${Math.max(0,Math.ceil(e.left))}`;const D=Math.hypot(e.tx-pl.x,e.tz-pl.z);e.mt=(e.mt||0)-dt;if(e.mt<0&&ticket!==e.no){e.mt=.27;e.mn=(e.mn||0)+1;const N2=[659,587,494,587,659,784,659,0,587,523,440,523,587,659,494,0][e.mn%16];if(N2)tone(N2,.2*Math.max(.04,1-D/34)**1.4,.5,0,'triangle')}}else if(e.tgt===me())$('tick').hidden=true}}
 if(!mobs.some(e=>e.k==='bellhop'&&e.tgt===me()&&(e.st===1||e.st===5)))$('tick').hidden=true;
 for(const e of mobs)if(e.k==='nutcracker'){if(e.chase>0&&!e.cocked&&near(e)<26){burst(2400,3,.3,.05);setTimeout(()=>burst(1700,3,.35,.06),130)}e.cocked=e.chase>0}
 
 for(const s of shots){if(!s.snd){s.snd=1;const by=mobs.filter(m=>m.k==='nutcracker').sort((a,b)=>Math.hypot(a.x-s.x,a.z-s.z)-Math.hypot(b.x-s.x,b.z-s.z))[0];if(by)by.kick=time;const d=Math.hypot(s.x-pl.x,s.z-pl.z);if(d<40){const v=1-d/42;burst(1500,.5,.9*v,.12);burst(140,.7,1.1*v,.55,'lowpass')}}{const ax=s.hx??s.x-s.vx*.03,az=s.hz??s.z-s.vz*.03,bx=s.x-ax,bz=s.z-az,L2=bx*bx+bz*bz||1,q=clamp(((pl.x-ax)*bx+(pl.z-az)*bz)/L2,0,1);s.hx=s.x;s.hz=s.z;if(!safe&&!s.done&&Math.hypot(ax+bx*q-pl.x,az+bz*q-pl.z)<.5&&s.y>pl.y-.2&&s.y<pl.y+pl.h+.2&&sight(ax,s.y,az,pl.x,s.y,pl.z,.4)){s.done=1;return shotDown(s)}}}
 heart-=dt;if(fear>.15&&heart<0){heart=1.1-Math.min(1,fear)*.6;tone(52,.5*fear,.2);tone(46,.4*fear,.22,.16)}}

// ---------- Playing together ----------
const net={on:false,room:null,rs:null,code:'',status:'',peers:new Map(),t:0,seq:0,joined:Date.now(),chat:null,door:null,err:false};
// Inside Claude the game uses Claude's own rooms. On the website it uses online.js
const WEB=!window.claude,INVITED=WEB&&(/^#([A-Z2-9]{5})$/.exec(location.hash.toUpperCase())||[])[1]||'';
let invite=INVITED;if(WEB)setTimeout(()=>{if(!net.code&&!solo&&!document.hidden)connect(invite||'public')},900);if(invite)setTimeout(()=>{$('m-play').textContent='Join friends'});
const roomReady=(async()=>{if(WEB)return window.isSecureContext&&crypto.subtle?online:null;try{return window.claude.use?await window.claude.use('room'):null}catch(e){return null}})();
// Strangers on the website's public server can only send these. Typing is for private rooms
const QUICK=['Hi!','Follow me','Over here','Wait for me','Run!','Monster!','Don\'t look away','Hide','Which way?','Good game'],quick=()=>WEB&&net.code==='public';
const N=(v,a,b)=>{v=+v;return Number.isFinite(v)?clamp(v,a,b):0},clean=(s,n)=>String(s??'').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f]/g,'').slice(0,n);
const me=()=>net.on&&net.id||'me',others=()=>net.on?[...net.peers.values()].filter(p=>p.ok):[];
const isHost=()=>{if(!net.on)return true;const a=others().filter(p=>p.l===L.key&&!p.z&&!p.calm&&time-p.at<5);if(sv.calm||document.hidden)return!a.length;return a.every(p=>net.joined<p.j||(net.joined===p.j&&me()<p.id))};
let retryT=0;function retry(c,ms){clearTimeout(retryT);retryT=setTimeout(()=>{if(!net.on&&net.code===c&&!document.hidden)connect(c);else if(net.code===c&&!net.on)retry(c,4000)},ms)}
async function connect(code){leaveRoom();net.code=code;net.status='Connecting';badge();const my=net.try=(net.try||0)+1;let slow=setTimeout(()=>{if(net.try===my&&!net.on){net.status='Playing alone';badge();feed('Still looking for the server. You can play while it connects')}},7000);
 const r=await roomReady;if(net.try!==my)return;if(!r){clearTimeout(slow);net.err=true;net.status='Playing alone';badge();feed('Multiplayer is not available in this view, so you are playing alone');return}
 try{const g=await r.join(code==='public'?'public-1':'code-'+code.toLowerCase());if(net.try!==my){g.leave();return}clearTimeout(slow);net.rs=g;net.on=true;net.joined=Date.now();net.status='';if(g.onTell)g.onTell(avTell);g.onPeers(onPeers,()=>drop('Connection lost. You are playing alone'));push(true);badge();feed(code==='public'?'You joined the public server':`You joined room ${code}`)}
 catch(e){clearTimeout(slow);if(net.try!==my)return;net.status='Playing alone';badge();feed(e&&e.code==='limit_reached'?'That server is full right now. Try again soon':e&&e.code==='no_path'?'Found the room, but this internet or VPN blocks the connection. You are playing alone':'Could not join. You are playing alone');if(WEB)retry(code,20000)}}
function drop(t){if(!net.on)return;const back=WEB&&net.code;if(back)retry(back,700);net.on=false;net.rs=null;net.peers.clear();net.status='Playing alone';badge();feed(t)}
function leaveRoom(){net.try=(net.try||0)+1;const g=net.rs;net.on=false;net.rs=null;net.peers.clear();net.code='';net.status='';if(g)g.leave().catch(()=>{});badge()}
function onPeers(c){const live=new Set();for(const q of c.peers){if(q.kind!=='viewer')continue;if(q.sameTab){net.id=q.peer;continue}live.add(q.peer);const d=q.presence||{};let p=net.peers.get(q.peer);if(d.v!==3)continue;
  if(!p){p={id:q.peer,ok:false,x:+d.x||0,y:+d.y||0,z:+d.z||0,face:0,walk:0};net.peers.set(q.peer,p)}if(p.raw===d)continue;const first=!p.ok;p.raw=d;p.at=time;p.ok=true;p.n=clean(d.n,16)||'Player';p.s=Object.hasOwn(COATS,d.s)?d.s:'green';p.rb=RB.ok(d.rb)?d.rb:'';p.av=typeof d.av==='string'&&/^[0-9a-f]{24}$/.test(d.av)?d.av:'';p.l=typeof d.l==='string'&&Object.hasOwn(build,d.l)?d.l:'';p.j=+d.j||0;p.z=d.z?1:0;p.calm=d.q?1:0;p.safe=d.f?1:0;
  {const X=N(d.x,-5,400),Z=N(d.zz,-5,400),g=clamp(time-(p.mt2??time),.03,.4),far=first||Math.hypot(X-p.X,Z-p.Z)>5;if(d.vx!==undefined){p.vx=N(d.vx,-8,8);p.vz=N(d.vz,-8,8)}else{p.vx=far?0:lerp(p.vx||0,clamp((X-p.X)/g,-8,8),.6);p.vz=far?0:lerp(p.vz||0,clamp((Z-p.Z)/g,-8,8),.6)}p.X=X;p.Z=Z;p.mt2=time;p.sent=typeof d._sent==='number'?d._sent:null}p.Y=N(d.y,-12,40);if(!d.sp)p.vx=p.vz=0;p.a=N(d.a,-1e5,1e5);p.p=N(d.p,-1.6,1.6);p.F=N(d.fc,-1e5,1e5);p.sp=N(d.sp,0,9);p.h=N(d.h,.9,1.8)||1.7;p.t=N(d.t,0,3);p.o=d.o?1:0;p.wet=d.w?1:0;p.ground=!d.g;p.tk=+d.tk||0;{const w=+d.wh||0,f=+d.ph||0,D=Math.hypot(p.X-pl.x,p.Z-pl.z),v=p.l===L.key&&!first?Math.max(0,1-D/32):0;if(w!==p.wh&&v){tone(2350,.16*v,.16);tone(2100,.16*v,.3,.14)}if(f!==p.ph&&!first){p.pf=time;if(v){burst(3200,2,.3*v,.05);burst(1800,2,.2*v,.09)}}if(w!==p.wh&&!first)p.whT=time;p.wh=w;p.ph=f}p.stun=Array.isArray(d.st)?[+d.st[0]||0,d.st[1]|0]:null;
  const em=EMOTES.includes(d.e)?d.e:null;if(em!==p.emote){p.emote=em;p.et=time}
  if(first||Math.hypot(p.X-p.x,p.Z-p.zz)>6||p.lv!==p.l){p.x=p.X;p.y=p.Y;p.z3=p.Z;p.z0=p.Z;p.zz=p.Z;p.face=p.F}p.lv=p.l;if(first)feed(`${p.n} joined`);
  if(Array.isArray(d.c)&&+d.c[0]!==p.cs){if(!first&&(!quick()||QUICK.includes(d.c[1])))feed(clean(d.c[1],80),p.n);p.cs=+d.c[0]}
  if(Array.isArray(d.d)&&+d.d[0]!==p.ds){if(p.l===L.key&&!first&&d.d[1]===L.key){const o=L.doors[d.d[2]|0];if(o)o.want=d.d[3]?1:0}p.ds=+d.d[0]}
  if(Array.isArray(d.hk)&&+d.hk[0]!==p.hk){if(p.hk!==undefined&&L&&d.hk[1]===L.key)headLost(p);p.hk=+d.hk[0]}else if(p.hk===undefined)p.hk=0;
  if(Array.isArray(d.kd)&&+d.kd[0]!==p.kd){if(p.kd!==undefined&&L)seeDeath(p,d.kd);p.kd=+d.kd[0]}else if(p.kd===undefined)p.kd=0;
  if(p.ml!==p.l){p.m=null;p.ml=p.l}if(Array.isArray(d.m)){const g=clamp(time-(p.mt??time),.02,.5),o=p.m||[];p.mv=d.m.map((a,i)=>{const b=o[i];return Array.isArray(a)&&Array.isArray(b)&&Math.hypot(a[0]-b[0],a[2]-b[2])<4?[clamp((a[0]-b[0])/g,-8,8),clamp((a[2]-b[2])/g,-8,8)]:[0,0]});p.m=d.m.map((a,i)=>Array.isArray(a)?a:o[i]);p.mt=time;p.ms=typeof d._sent==='number'?d._sent:null}p.shots=Array.isArray(d.b)?d.b.slice(0,8):[];0}
 for(const[k,p]of net.peers)if(!live.has(k)){net.peers.delete(k);if(p.ok)feed(`${p.n} left`)}badge()}
const R2=v=>Math.round(v*100)/100;
function push(force){if(!net.on)return;const host=isHost();const d={v:3,n:sv.name,s:sv.coat,rb:sv.rb||'',av:avHash(),l:L.key,x:R2(pl.x),y:R2(pl.y+(pl.lift||0)),zz:R2(pl.z),a:R2(pl.yaw),p:R2(pl.pitch),fc:R2(pl.face),sp:R2(pl.sp),h:R2(pl.h),t:tool,o:tool===3?(spk>0?1:0):torch?1:0,w:pl.wet?1:0,g:pl.ground?0:1,e:pl.emote||null,j:net.joined,z:mode==='menu'||document.hidden||busy?1:0,q:sv.calm?1:0,f:inLift()||sv.calm?1:0,tk:ticket,wh,vx:R2(net.vx||0),vz:R2(net.vz||0),ph:net.ph||0,st:stunOut,c:net.chat,d:net.door,hk:net.hk||null,kd:net.kd||null,hb:(time*1|0),
  m:host?mobs.map((e,i)=>{const a=[R2(e.x),R2(e.y),R2(e.z),R2(e.yaw),e.hot?1:0,R2(e.walk%1000),e.st|0,R2(e.stun),e.tgt||0,R2(e.left||0),e.tx||0,e.tz||0,e.no||0,e.chase>0?1:0,e.hn||''],k=a.join();if(!e.sent)e.sent={};if(e.sent.k===k&&time%1>.2&&time-e.sent.t>.5)return 0;if(e.sent.k!==k)e.sent={k,t:time};return a}):null,b:host&&shots.length?shots.map(s=>[R2(s.x),R2(s.y),R2(s.z),R2(s.vx),R2(s.vy),R2(s.vz),s.n]):null};
 net.rs.presence(d).catch(()=>{})}
// Copy the entities from whoever runs this floor.
function pull(dt){const h=others().filter(p=>p.l===L.key&&!p.z&&!p.calm).sort((a,b)=>a.j-b.j||(a.id<b.id?-1:1))[0];if(!h||!h.m)return;h.m.slice(0,mobs.length).forEach((a,i)=>{if(!Array.isArray(a))return;const e=mobs[i],k=Math.min(1,dt*13),V=h.mv&&h.mv[i]||[0,0],q=h.ms?clamp((performance.now()-h.ms)/1000,0,.3):.08;let x=N(a[0]+V[0]*q,0,L.W-1),z=N(a[2]+V[1]*q,0,L.H-1);if(!L.open(x,z)||Math.abs(L.f[L.i(x,z)]-N(a[1],-10,40))>1.2){x=N(a[0],0,L.W-1);z=N(a[2],0,L.H-1)}const far=Math.hypot(x-e.x,z-e.z)>5;e.x=far?x:lerp(e.x,x,k);e.z=far?z:lerp(e.z,z,k);e.y=lerp(e.y,N(a[1],-10,40),k);e.yaw+=wrap(N(a[3],-1e5,1e5)-e.yaw)*k;e.hot=a[4]?1:0;const w=N(a[5],0,1000);e.walk=Math.abs(w-e.walk)>20?w:lerp(e.walk,w,k);e.st=a[6]|0;e.stun=N(a[7],0,120);e.tgt=a[8]||null;e.left=N(a[9],0,60);e.tx=N(a[10],0,L.W-1);e.tz=N(a[11],0,L.H-1);e.no=+a[12]||0;e.chase=a[13]?1:0;e.hn=RB.ok(a[14])?a[14]:''});
 const have=new Map(shots.map(s=>[s.n,s]));for(const s of h.shots){if(!Array.isArray(s)||have.has(+s[6])||shotOld.has(+s[6]))continue;shotOld.add(+s[6]);shots.push({x:N(s[0],0,400),y:N(s[1],-5,40),z:N(s[2],0,400),vx:N(s[3],-60,60),vy:N(s[4],-60,60),vz:N(s[5],-60,60),t:0,n:+s[6]})}flyShots(dt)}
const shotOld=new Set();
// ----- the whistle outline -----
// Whoever whistles shows up as a white outline for a few seconds, through walls, so friends can find them. The stencil marks the body once,
// then the body is drawn again a few pixels to each side, and only the pixels outside it are painted
const WH_SHOW=3.5;
function whistleGlow(VP,w,h){const list=mode==='menu'?[]:others().filter(p=>p.l===L.key&&!p.z&&time-(p.whT??-99)<WH_SHOW);if(!list.length)return;const u=P1.u,r=Math.max(2,h/240),edge=list.map(p=>[p,Math.min(1,(WH_SHOW-(time-p.whT))/.8,(time-p.whT)/.12)]);
 gl.enable(gl.STENCIL_TEST);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);bind.last=null;
 for(const[p,a]of edge){if(!(a>0))continue;gl.clearStencil(0);gl.clear(gl.STENCIL_BUFFER_BIT);gl.stencilFunc(gl.ALWAYS,1,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.REPLACE);gl.uniform1f(u.uFlat,.1*a+.001);friendly(p);
  gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.uniform1f(u.uFlat,.95*a);for(let k=0;k<8;k++){const q=k*.785398;gl.uniformMatrix4fv(u.uVP,false,mul(T(Math.cos(q)*r*2/w,Math.sin(q)*r*2/h,0),VP));friendly(p)}gl.uniformMatrix4fv(u.uVP,false,VP)}
 gl.uniform1f(u.uFlat,0);gl.disable(gl.STENCIL_TEST);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND)}
// Other players are drawn where they are now, not where they were when the message left: position + speed x (delay + age)
function netTick(dt){if(!net.on)return;net.t-=dt;if(dt>0){const c=(a,b)=>{const v=(a-(b??a))/dt;return Math.abs(v)>12?0:v},k=Math.min(1,dt*30);net.vx=lerp(net.vx||0,c(pl.x,net.lx),k);net.vz=lerp(net.vz||0,c(pl.z,net.lz),k);if(Math.hypot(net.vx,net.vz)<.08)net.vx=net.vz=0;net.lx=pl.x;net.lz=pl.z;if(WEB&&Math.hypot(net.vx-(net.sx||0),net.vz-(net.sz||0))>.7&&net.t<.028)net.t=-1}if(net.t<0){net.t=WEB?(mode==='menu'?.5:.034):.085;net.sx=net.vx;net.sz=net.vz;push()}for(const p of net.peers.values()){if(!p.ok)continue;const k=Math.min(1,dt*15),ox=p.x,oz=p.zz,q=p.sent!==null&&p.sent!==undefined?clamp((performance.now()-p.sent)/1000,0,.4):Math.min(.35,time-(p.mt2??time)+(WEB?.05:.09)),ok=(x,z)=>p.l!==L.key||L.open(x,z)&&Math.abs(L.f[L.i(x,z)]-p.y)<1.2;let tx=p.X+(p.vx||0)*q,tz=p.Z+(p.vz||0)*q;if(!ok(tx,p.Z))tx=p.X;if(!ok(tx,tz))tz=p.Z;p.x+=(p.vx||0)*dt;p.zz+=(p.vz||0)*dt;p.x=lerp(p.x,tx,k);p.zz=lerp(p.zz,tz,k);p.y=lerp(p.y,p.Y,Math.min(1,dt*18));p.face+=wrap(p.F-p.face)*k;p.walk+=Math.min(9,Math.hypot(p.x-ox,p.zz-oz)/Math.max(dt,.001))*dt*2;p.pitch=p.p}}
const LINES=[];function feed(t,who){LINES.push({t,who,at:Date.now()});if(LINES.length>40)LINES.shift();const f=$('feed'),e=document.createElement('p');if(who){const b=document.createElement('b');b.textContent=who+': ';e.append(b)}e.append(t);f.append(e);while(f.children.length>5)f.firstChild.remove();setTimeout(()=>e.remove(),who?12000:6000)}
function badge(){const n=others().length+1,b=$('srv');b.textContent=net.on?`${net.code==='public'?'Public server':'Room '+net.code}, ${n} ${n===1?'player':'players'}`:net.status||'Playing alone';const sig=b.textContent+net.code+others().map(p=>p.id+p.n+p.l).join();if(sig!==net.sig){net.sig=sig;if(mode==='panel'&&draw.v==='mp'&&!/INPUT/.test(document.activeElement.tagName))draw('mp')}}
function sendChat(t){t=clean(t,80).trim();if(!t||quick()&&!QUICK.includes(t))return;net.chat=[++net.seq,t];feed(t,sv.name);push()}
const newCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),v=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[v%31]).join('');

function dark(o,t){$('dark').style.opacity=o;if(t!==undefined)$('dark').textContent=t}

// ---------- Drawing ----------
const part=(g,m,c,mat=0)=>{if(part.dry)return;const b=DG[g];if(bind.last!==b){bind(b.b);bind.last=b}gl.uniformMatrix4fv(P1.u.uM,false,m);gl.uniform3f(P1.u.uTint,...c);gl.uniform1f(P1.u.uMO,mat);gl.drawArrays(gl.TRIANGLES,0,b.n)};
function limb(m,x,y,z,ang,len,w,c,side=0){const a=mul(m,mul(mul(T(x,y,z),RZ(side)),RX(ang)));part('cap',mul(a,mul(T(0,-len/2,0),S(w,len/2,w))),c);return a}
// The player: a square-shouldered block figure, matched to the recording. u is one arm width.
const skinOf=k=>{if(!Object.hasOwn(COATS,k))k='green';const c=COATS[k][1];return k==='green'?{t:c,l:[.115,.42,.028],h:[.095,.38,.03],s:[.6,.45,.24]}:{t:c,l:c.map(v=>v*.8),h:c.map(v=>v*.74),s:[.6,.45,.24]}};
const HEAD=(()=>{const q=.17,p=[[0,-.5,0,-1],...Array.from({length:6},(_,i)=>{const a=-1.5708+i/5*1.5708;return[.5-q+Math.cos(a)*q,-.5+q+Math.sin(a)*q,Math.cos(a),Math.sin(a)]}),...Array.from({length:6},(_,i)=>{const a=i/5*1.5708;return[.5-q+Math.cos(a)*q,.5-q+Math.sin(a)*q,Math.cos(a),Math.sin(a)]}),[0,.5,0,1]],g=lathe(p,20),v=[];for(let i=0;i<g.length;i+=8)v.push(g[i],g[i+1],g[i+2],g[i+3],g[i+4],g[i+5],1,1,1,0,0,0);return DG.head=mesh(v)})();
function blocky(o,k,held=true){const u=.335,low=1-clamp(((o.h||1.7)-1.05)/.65,0,1),mv=Math.min(1,o.sp/3),sw=o.wet?Math.sin(time*4)*.6:Math.sin(o.walk)*mv*(o.sp>4?1.05:.75),em=o.emote||null,look=o===pl||o.friend,TL=o===pl?tool:o.t,ON=o===pl?torch:o.o,et=time-(o.et||0);
 let la=-sw,ra=sw,ll=(o.ground!==false||o.wet?sw:-.5)-low*1.1,rl=(o.ground!==false||o.wet?-sw:.5)-low*1.1,ls=.03+Math.sin(time*1.6)*.02,rs=-ls,head=0,dy=Math.abs(Math.cos(o.walk))*.05*mv-low*.36,tilt=(o.sp>4.4?.12:.03)*mv+low*.3+(o.wet?.75:0),roll=0,spin=0;
 const main=look;if(main&&TL===0&&!em)ra=-1.85-(o.pitch||0)*.7;if(main&&(TL===3||TL===1)&&!em)ra=-1.9;if(o.ground===false&&!o.wet&&!em){la=-2.5;if(!(main&&TL!==2))ra=-2.5;ls=.25}if(o.odd){la=-.5;ls=.35}
 const sn=Math.sin,cs=Math.cos,ab=Math.abs;
 const ef=em&&EM[em];let hr=0,hy=0,ly=0,ry=0,lo=0,ro=0,lw=0,rw=0,hx=0,hh=0,hz=0;if(ef){const p={la:0,ra:0,ll:0,rl:0,ls:.05,rs:-.05,head:0,dy:0,tilt:0,roll:0,spin:0,hr:0,hy:0,ly:0,ry:0,lo:0,ro:0,lw:0,rw:0,hx:0,hh:0,hz:0};ef(et,p);if(o.sp>.4&&EM_WALK.includes(em)){p.ll=ll;p.rl=rl}if(o.sp>.4&&EM_WALK.includes(em))p.lo=p.ro=p.lw=p.rw=0;({la,ra,ll,rl,ls,rs,head,dy,tilt,roll,spin,hr,hy,ly,ry,lo,ro,lw,rw,hx,hh,hz}=p)}
 if(o.sm){({la,ra,ll,rl,ls,rs,head,tilt,roll,dy}=o.sm);spin=0}
 // ease every joint towards its pose, so walking, stopping, jumping and emotes flow into each other
 if(o.J){const j=o.J.jt||(o.J.jt={v:[la,ra,ll,rl,ls,rs,dy,tilt,roll,spin,head,ly,ry,lo,ro,lw,rw],t:time,em}),d2=clamp(time-j.t,0,.1),w=[la,ra,ll,rl,ls,rs,dy,tilt,roll,spin,head,ly,ry,lo,ro,lw,rw];if(j.em!==em){j.v[0]=wrap(j.v[0]);j.v[1]=wrap(j.v[1]);j.v[7]=wrap(j.v[7]);j.v[9]=wrap(j.v[9]);j.em=em;j.c=time}const fl=em==='Looping',r=1-Math.exp(-d2*(time-(j.c??-9)<.35?11:26));for(let k=0;k<17;k++)j.v[k]=(k===7||k===9)&&fl&&time-j.c>.3?w[k]:lerp(j.v[k],w[k],r);j.t=time;[la,ra,ll,rl,ls,rs,dy,tilt,roll,spin,head,ly,ry,lo,ro,lw,rw]=j.v}
 const HP=k.rig?k.rig.hip:u*2,m=mul(T(o.x,o.y+(o.lift||0)+dy,o.z),RY(o.face+Math.PI+spin)),RG=o===pl&&rag?ragPose(HP,(k.rig?k.rig.neck:u*4.62)-HP):null,b=RG?RG.b:mul(m,mul(T(0,HP,0),mul(RZ(roll),RX(tilt)))),LD=em&&Math.abs(tilt)>1.2,B=(q,x,y,z,w,h,d,c,mt)=>part('box',mul(q,mul(T(x,y,z),S(w,h,d))),c,mt);
 for(const s of[1,-1]){const q=em==='Best Mates'?clamp((s>0?ll:rl)/.6,0,1)*u*(k.rig?.55:1):0,g=RG?RG.l(s):mul(LD?b:m,mul(T(s*((k.rig?k.rig.hx:u*.5)+q*.24),(LD?0:HP)+q*.5,(k.rig?k.rig.hz:0)+q*.6),mul(RY(s>0?lw:rw),mul(RZ(s>0?lo:ro),RX(s>0?ll:rl))))),w=u*.985;if(k.rb){rbPart(k,k.rig?(s>0?'gl':'gr'):'g',g);continue}B(g,0,-u*.27,0,w,u*.54,w,k.s);B(g,0,-u*.575,0,w*1.004,u*.09,w*1.004,k.t);B(g,0,-u*1.31,0,w,u*1.38,w,k.l)}
 const hm=RG?RG.h:mul(b,mul(T(hx,(k.rig?k.rig.neck-HP:u*2.62)+hh,(k.rig?k.rig.nz:0)+hz),mul(mul(RY(hy),RZ(hr)),RX(em||o.wet||o.sm?head:-(o.pitch||0)*.35-tilt*.6))));if(k.rb){rbPart(k,'t',b);if(!k.nh)rbPart(k,'h',hm)}else{B(b,0,u*1,0,u*2,u*2,u,k.t);if(!k.nh)part('head',mul(hm,S(u*1.2,u*1.24,u*1.2)),k.h)}
 for(const s of[1,-1]){if(o.gone===s)continue;const g=RG?RG.a(s):mul(b,mul(k.rig?T(s*k.rig.ax,k.rig.ay-HP,k.rig.az):T(s*u*1.5,u*1.72,0),mul(RY(s>0?ly:ry),mul(RZ(s>0?ls:rs),RX(s>0?la:ra)))));k.rb?rbPart(k,s>0?'l':'r',g):B(g,0,-u*.72,0,u*.99,u*1.99,u*.99,k.l);
  if(em&&EMP[em]&&(s<0||EMP[em].two))EMP[em]((q,n,x,y,z,w,h,d,c,mt)=>part(n,mul(q,mul(T(x,y,z),n==='cyl'&&!mt||n==='cone'&&em==='Magic Broom'?mul(RX(n==='cone'?0:1.5708),n==='cone'?mul(RZ(1.5708),S(w,h,d)):S(w,d,h)):S(w,h,d))),c,mt===1&&em!=='Bell Ringer'?M.glow:0),g,b,m,et,s);
  if(s<0&&main&&!em&&!RG){if(TL===0){const f=mul(g,mul(T(0,-u*1.78,-u*.1),RX(pl.pitch*.0)));part('cyl',mul(f,mul(T(0,-.08,-.02),S(.085,.34,.085))),[.012,.012,.012]);part('cyl',mul(f,mul(T(0,-.28,-.02),S(.15,.12,.15))),[.015,.015,.015]);part('cyl',mul(f,mul(T(0,-.345,-.02),S(.12,.015,.12))),ON?[1,.97,.85]:[.2,.2,.2],ON?M.glow:0)}
   if(TL===1){part('box',mul(g,mul(T(0,-u*1.85,0),S(.2,.12,.15))),[.03,.03,.03]);part('cyl',mul(g,mul(T(0,-u*1.85-.1,0),S(.1,.1,.1))),[.1,.1,.12]);if(o.pf&&time-o.pf<.16)part('sphere',mul(g,mul(T(0,-u*1.85-.2,.05),S(.5,.5,.5))),[3,3,2.8],M.glow)}
   if(TL===3){part('cyl',mul(g,mul(T(0,-u*1.9,0),S(.02,.5,.02))),[.3,.3,.3]);if(o===pl?spk>0:ON)for(let q=0;q<9;q++)part('sphere',mul(g,mul(T((Math.random()-.5)*.3,-u*1.9-.25+(Math.random()-.5)*.3,(Math.random()-.5)*.3),S(.035,.035,.035))),[1,.8,.35],M.glow)}}}}
function figure(e,o){const ch=e.hot,s=Math.sin(e.walk)*.5,h=o.h,m=mul(T(e.x,e.y,e.z),RY(e.yaw)),b=mul(m,mul(T(0,h*.47,0),RX(ch?.28:o.lean||.06))),w=o.w||1;for(const q of[-1,1]){limb(m,q*.11*w,h*.49,0,s*q,h*.49,.14*w,o.leg||o.c);limb(b,q*.25*w,h*.33,0,ch&&!o.keep?-1.25+s*q*.3:o.arm!==undefined?o.arm:-s*q*.7,h*(o.al||.42),.11*w,o.c,q*.07)}
 part('cap',mul(b,mul(T(0,h*.18,0),S(.42*w,h*.2,.27*w))),o.c);const hd=mul(b,T(0,h*.36+.2,.03));if(!o.headless)part('sphere',mul(hd,S(.32,.38,.32)),o.skin||[.7,.66,.55]);return{m,b,hd,at:(f,g,x,y,z,a,c,d,q,mt)=>part(g,mul(f,mul(T(x,y,z),S(a,c,d))),q,mt)}}
const pen=m=>(g,x,y,z,a,b,c,q,mt)=>part(g,mul(m,mul(T(x,y,z),S(a,b,c))),q,mt),at0=e=>mul(T(e.x,e.y,e.z),RY(e.yaw));
const moved=e=>{const m=e.walk!==e.w0;e.w0=e.walk;if(m)e.wm=time;return time-(e.wm??-9)<.2};
const cardAt=b=>{const c=(L.cards||[]).find(c=>Math.abs(c[0]-b.tx)<.06&&Math.abs(c[2]-b.tz)<.06);return c?c[1]:(L.f[L.i(b.tx,b.tz)]||0)+.05};
function cardMesh(m){part('box',mul(m,mul(T(0,-.01,0),S(.34,.01,.24))),[.5,.02,.03]);part('box',mul(m,S(.34,.012,.24)),[.86,.83,.74]);part('box',mul(m,mul(T(-.13,.004,0),S(.085,.014,.245))),[.6,.03,.03]);for(let q=0;q<4;q++)part('box',mul(m,mul(T(.03,.008,-.07+q*.045),S(q?.2:.12,.006,.012))),[.12,.1,.09])}
const oops=new Set();function whoops(w,e){part.dry=false;if(!oops.has(w)){oops.add(w);console.error(w,e)}}
function drawSafe(e){if(e.broken)return;try{DRAW[e.k](e)}catch(x){e.broken=1;whoops('draw '+e.k,x)}}
function drawEnts(){if(!sv.calm&&!smash)for(const e of[...mobs,...own])if(!hidden(e)&&Math.hypot(e.x-cam.x,e.z-cam.z)<60&&seenAt(e.x,e.z))drawSafe(e);
 for(const s of shots)for(let k=0;k<4;k++)part('sphere',mul(T(s.x-s.vx*k*.008,s.y-s.vy*k*.008,s.z-s.vz*k*.008),S(.11-k*.02,.11-k*.02,.11-k*.02)),[1,.8-k*.12,.35],M.glow);
 for(const b of mobs)if(b.k==='bellhop'&&b.st===1&&b.tgt===me()&&ticket!==b.no){const c=cardAt(b),m=mul(T(b.tx,c+.02,b.tz),mul(RY(.5),S(.75,.75,.75)));cardMesh(m);for(let q=0;q<4;q++){const a=time*1.3+q*1.57;part('sphere',mul(T(b.tx+Math.cos(a)*.24,c+.12+Math.sin(time*2+q)*.07,b.tz+Math.sin(a)*.24),S(.02,.02,.02)),[1,.85,.4],M.glow)}}
 if(L.dice){const r=rolling,m=mul(T(L.dice.x,L.f[L.i(L.dice.x,L.dice.z)]+.2+(r?Math.abs(Math.sin(r.t*7))*.5*(1.7-r.t):0),L.dice.z),r?mul(RX(r.t*13),RZ(r.t*9)):ID),p=pen(m);p('box',0,0,0,.36,.36,.36,[.85,.84,.8]);const n=r?r.n:diceTop,D=[[0,0],[-.1,-.1],[.1,.1],[-.1,.1],[.1,-.1],[-.1,0],[.1,0]];for(const i of[[],[0],[1,2],[0,1,2],[1,2,3,4],[0,1,2,3,4],[1,2,3,4,5,6]][n])p('sphere',D[i][0],.18,D[i][1],.065,.03,.065,[.02,.02,.02]);for(const s of[-1,1]){p('sphere',0,0,s*.18,.07,.07,.03,[.02,.02,.02]);for(const q of[-.09,.09])p('sphere',s*.18,q,q,.03,.07,.07,[.02,.02,.02])}}
 for(const d of L.doors){if(Math.hypot(d.x-cam.x,d.z-cam.z)>45)continue;const m=mul(T(d.x,d.y,d.z),mul(d.ax==='x'?RY(1.571):ID,mul(T(-.48,0,0),RY(-d.o*1.65))));if(L.hotelDoors){hotelLeaf((a,y,z,w,h,t,c,mt)=>part('box',mul(m,mul(T(.48+a,y,z),S(w,h,t))),c,mt));continue}part('box',mul(m,mul(T(.48,1.1,0),S(.96,2.2,.07))),d.c);for(const y of[.62,1.6])for(const x of[.27,.69])part('box',mul(m,mul(T(x,y,0),S(.31,.74,.1))),d.c.map(v=>v*.84));for(const y of d.k?[.78,1.12,1.42]:[1.02])part('sphere',mul(m,mul(T(.87,y,0),S(.08,.08,.26))),[.7,.55,.2])}
 for(const i of L.items){if(sv.got[i.id])continue;const m=mul(T(i.x,i.y+.04+Math.sin(time*2)*.03,i.z),RY(time*.5)),lt=i.id[0]==='l',go=i.id[0]==='g';part('box',mul(m,mul(T(0,.2,0),S(.52,.38,.4))),go?[.85,.58,.12]:lt?[.08,.3,.15]:[.72,.1,.1]);part('box',mul(m,mul(T(0,.4,0),S(.56,.06,.44))),go?[.7,.08,.08]:[.85,.78,.55]);if(go){part('box',mul(m,mul(T(0,.2,0),S(.1,.39,.41))),[.7,.08,.08]);for(const s of[-1,1])part('sphere',mul(m,mul(T(s*.09,.47,0),S(.18,.12,.1))),[.7,.08,.08])}else for(let k=0;k<5;k++)lt?part('sphere',mul(m,mul(T(-.2+k*.1,.46,(k%2)*.12-.06),S(.08,.1,.08))),BULB[k%4],M.glow):part('cap',mul(m,mul(mul(T(-.2+k*.1,.48,0),RX(k%2?.5:-.5)),S(.05,.12,.05))),k%2?[.8,.1,.1]:[.9,.88,.84])}
 drawCab();greenDraw();trailDraw();decoyDraw();fanDraw();storeDraw();
 if(prompt&&prompt.d&&mode==='play'){const d=prompt.d,m=mul(T(d.x,d.y,d.z),mul(d.ax==='x'?RY(1.571):ID,mul(T(-.48,0,0),RY(-d.o*1.65)))),w=[.85,.85,.82];for(const[x,y,a,b]of[[.48,2.2,.96,.014],[.48,.01,.96,.014],[0,1.1,.014,2.2],[.96,1.1,.014,2.2]])part('box',mul(m,mul(T(x,y,0),S(a,b,.1))),w,M.glow)}
 if(mode==='menu'&&L.key==='lobby')DRAW.nutcracker(menuNut)}
const menuNut={k:'nutcracker',x:99.95,y:0,z:301.75,yaw:-.62,walk:0,chase:0,home:[2,0],menu:1};
function persp(f,a,n,r){const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])}
let fov=1.15,scale=1,lastVP=null;
function size(){const r=Math.min(window.devicePixelRatio||1,1.6)*scale*sv.q,w=Math.max(2,cv.clientWidth*r|0),h=Math.max(2,cv.clientHeight*r|0);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
function render(){size();if(smash)smashCam();try{deathTick()}catch(x){deaths.length=0;whoops('death',x)}if(L.fogAt)L.fog=L.fogAt(cam.x,cam.z);if(scare)return renderScare();const w=cv.width,h=cv.height,u=P1.u;gl.useProgram(P1.p);lookAround();lampPass();powerUniforms(u,mode!=='menu');gl.viewport(0,0,w,h);const uw=cam.y<WATER&&L.s[cell(cam.x,cam.z)]?.water?1:0,fg=L.fog.map(v=>Math.pow(v*dim*(mode==='menu'?1:.3+.7*power),.45));gl.clearColor(...fg,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
 fov=lerp(fov,smash||rag?1.06:zoomed&&mode==='play'?.46:tool===1&&mode==='play'?.78:pl.sp>4.5?1.24:1.12,.12);const f=w<h?fov*1.18:fov,yw=Math.atan2(-cam.dx,-cam.dz),pt=Math.asin(clamp(cam.dy,-1,1)),sh=cab&&cab.st==='ride'?Math.sin(time*47)*.004:0;
 const VP=mul(persp(f,w/h,.07,L.day?300:L.key==='lobby'?190:130),mul(RZ(smash?smash.roll:0),mul(RX(-pt+sh),mul(RY(-yw),T(-cam.x,-cam.y,-cam.z)))));
 gl.useProgram(P1.p);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform1i(u.uL,0);gl.uniform1i(u.uTV,1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,L.lm);
 gl.uniform2f(u.uSz,L.W,L.H);gl.uniform2f(u.uRes,w,h);gl.uniform3f(u.uE,cam.x,cam.y,cam.z);gloom=lerp(gloom,mode!=='menu'&&redCell(L.i(cam.x,cam.z))?(cam.x>156&&cam.z>=NZ?.42:1):0,.07);const gm=(a,b)=>a.map((v,i)=>lerp(v,b[i],gloom));gl.uniform3f(u.uFog,...gm(L.fog,[.005,.001,.001]));gl.uniform3f(u.uAmb,...gm(L.amb,[.0045,.0025,.002]));gl.uniform1f(u.uDen,lerp(L.dens,.05,gloom));gl.uniform1f(u.uT,time%600);gl.uniform1f(u.uUW,uw);gl.uniform1f(u.uShot,shotLight);gl.uniform1f(u.uDim,smash?smash.hurt:dim);gl.uniform1f(u.uSelf,0);
 const on=mode!=='menu'&&torch&&tool!==1;gl.uniform1f(u.uFl,on&&tool===0?1:0);const sk=mode!=='menu'&&tool===3&&spk>0?.8+Math.random()*.35:0;greenLight(u);gl.uniform4f(u.uSpk,pl.x-Math.sin(pl.face)*.6+Math.cos(pl.face)*.4,pl.y+1.45,pl.z-Math.cos(pl.face)*.6-Math.sin(pl.face)*.4,sk);if(smash)gl.uniform4f(u.uSpk,smash.g[0]+(cam.x-smash.g[0])*.4,smash.y+1.9,smash.g[1]+(cam.z-smash.g[1])*.4,.34);let nf=null,nd=26;if(mode!=='menu')for(const p of others())if(p.l===L.key&&!p.z&&p.t===0&&p.o){const d=Math.hypot(p.x-cam.x,p.zz-cam.z);if(d<nd){nd=d;nf=p}}if(nf){const c=Math.cos(nf.p);gl.uniform4f(u.uQP,nf.x,nf.y+1.35,nf.zz,1);gl.uniform3f(u.uQD,-Math.sin(nf.a)*c,Math.sin(nf.p),-Math.cos(nf.a)*c)}else gl.uniform4f(u.uQP,0,0,0,0);gl.uniform3f(u.uFP,pl.x+Math.cos(pl.yaw)*.25,pl.y+pl.h-.35,pl.z-Math.sin(pl.yaw)*.25);const dy=cam.dy+.02,dl=Math.hypot(cam.dx,dy,cam.dz);gl.uniform3f(u.uFD,cam.dx/dl,dy/dl,cam.dz/dl);gl.uniform3f(u.uPl,mode==='menu'?-99:pl.x,pl.y,pl.z);
 bind(L.mesh.b);bind.last=null;gl.uniformMatrix4fv(u.uM,false,ID);gl.uniform3f(u.uTint,1,1,1);gl.uniform1f(u.uMO,-1);const far=L.day?260:2.1/L.dens,fl2=Math.hypot(cam.dx,cam.dz),hfov=Math.atan(Math.tan(f/2)*w/h)*1.12+.12;for(const c of L.mesh.parts){const x=c.x-cam.x,z=c.z-cam.z,d=Math.hypot(x,z);if(d-c.r>far)continue;if(fl2>.92&&d>c.r*1.2&&Math.acos(clamp((x*cam.dx+z*cam.dz)/fl2/d,-1,1))>hfov+Math.asin(c.r/d))continue;if(fl2>.75&&d>c.r+2&&(x*cam.dx+z*cam.dz)/fl2<-c.r)continue;if(!partSeen(c))continue;gl.drawArrays(gl.TRIANGLES,c.s,c.n)}
 sparks.length=shade.length=0;drawEnts();try{deathDraw()}catch(x){deaths.length=0;whoops('death',x)}if(smash)drawSmash();if(mode!=='menu'&&!cam.first&&!smash){gl.uniform1f(u.uSelf,1);blocky(Object.assign(pl,{J:pl}),mySkin());gl.uniform1f(u.uSelf,0)}
 if(mode!=='menu')for(const p of others())if(p.l===L.key&&!p.z&&Math.hypot(p.x-cam.x,p.zz-cam.z)<70)friendly(p);
 floorShadows();lastVP=VP;if(L.water){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);bind(L.water.b);bind.last=null;gl.uniformMatrix4fv(u.uM,false,ID);gl.uniform3f(u.uTint,1,1,1);gl.uniform1f(u.uMO,-1);gl.drawArrays(gl.TRIANGLES,0,L.water.n);gl.depthMask(true)}
 whistleGlow(VP,w,h);
 for(const k in P1.a)gl.disableVertexAttribArray(P1.a[k]);gl.useProgram(P2.p);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.bindBuffer(gl.ARRAY_BUFFER,L.gb);
 const a=P2.a;gl.enableVertexAttribArray(a.aA);gl.enableVertexAttribArray(a.aB);gl.vertexAttribPointer(a.aA,4,gl.FLOAT,false,32,0);gl.vertexAttribPointer(a.aB,4,gl.FLOAT,false,32,16);gl.uniformMatrix4fv(P2.u.uVP,false,VP);gl.uniform3f(P2.u.uE,cam.x,cam.y,cam.z);gl.uniform1f(P2.u.uH,h);gl.uniform1f(P2.u.uT,time%600);gl.uniform1f(P2.u.uDim,1);drawSparks(shade,1);gl.bindBuffer(gl.ARRAY_BUFFER,L.gb);gl.vertexAttribPointer(a.aA,4,gl.FLOAT,false,32,0);gl.vertexAttribPointer(a.aB,4,gl.FLOAT,false,32,16);gl.uniform1f(P2.u.uDim,dim*(uw?.3:1)*(mode==='menu'?1:power));powerUniforms({uPw:null,uGh:P2.u.uGh});gl.drawArrays(gl.POINTS,0,L.gn);gl.uniform1f(P2.u.uDim,1);gl.uniform4f(P2.u.uGh,0,0,0,0);drawSparks(sparks,0);gl.disableVertexAttribArray(a.aA);gl.disableVertexAttribArray(a.aB);gl.depthMask(true);gl.disable(gl.BLEND)}

// ---------- Camera and album ----------
function targets(){const o=[];for(const s of L.subjects)o.push([s.id,s.x,s.y,s.z,s.r]);if(!sv.calm)for(const e of[...mobs,...own])o.push([e.k,e.x,e.y+(KIND[e.k].eye||1.3),e.z,18]);if(L.dice)o.push(['dice',L.dice.x,L.f[L.i(L.dice.x,L.dice.z)]+.2,L.dice.z,7]);
 return o.filter(([,x,y,z,r])=>{const dx=x-cam.x,dy=y-cam.y,dz=z-cam.z,d=Math.hypot(dx,dy,dz);return d<r&&(dx*cam.dx+dy*cam.dy+dz*cam.dz)/d>.93&&sight(cam.x,cam.y,cam.z,x,y,z,1.8)}).map(e=>e[0])}
const onSpot=()=>L.spots.find(s=>Math.hypot(s.x-pl.x,s.z-pl.z)<.95&&Math.abs(s.y-pl.y)<.6);
const thumb=document.createElement('canvas');thumb.width=240;thumb.height=160;
function snap(){const c=thumb.getContext('2d'),w=cv.width,h=cv.height,s=Math.min(w/240,h/160)*.86;c.drawImage(cv,(w-240*s)/2,(h-160*s)/2,240*s,160*s,0,0,240,160);const img=thumb.toDataURL('image/jpeg',.72);
 const t=targets(),s1=onSpot();if(s1)t.push(s1.id);let fresh=0;for(const id of t)if(award(id,img))fresh++;sv.pics.push(img);if(sv.pics.length>24)sv.pics.shift();save();if(!fresh)say(t.length?'Another one for the album':'Photo saved');
 mobs.forEach((e,i)=>{if(t.includes(e.k)&&KIND[e.k].stun&&near(e)<14){stunOut=[(stunOut?stunOut[0]:0)+1,i];setTimeout(()=>say('The flash stunned it'),fresh?3000:900)}});for(const e of own)if(e.k==='mimic'&&t.includes('mimic')&&!e.turned){e.turned=1;e.t=0}}
function shoot(){if(tool!==1||mode!=='play'||shotLight>.05||busy)return;shotReq=true;shotLight=1;net.ph=(net.ph||0)+1;burst(3200,2,.4,.05);burst(1800,2,.3,.09)}
let msgT;function say(t){const m=$('msg');m.textContent=t;m.classList.add('on');clearTimeout(msgT);msgT=setTimeout(()=>m.classList.remove('on'),2800)}

// ---------- Interaction ----------
// A door to another level. Dark, load, light.
function portal(to,at){if(busy)return;busy=true;burst(220,2,.3,.4);dark(1,'');setTimeout(()=>{load(to,at);cam.d=0;say(zoneWas=placeName());hud();push();dark(0);busy=false},520)}
function look(){const zn=placeName();if(zn!==zoneWas){zoneWas=zn;hud();say(zn)}let b=null,bd=2.1;for(const e of mobs)if(e.k==='bellhop'&&e.st===1&&e.tgt===me()&&ticket!==e.no&&Math.hypot(e.tx-pl.x,e.tz-pl.z)<2)b={t:'Take the card',f:()=>{ticket=e.no;push();chime();$('tick').hidden=true}};b=b||hangerPrompt();for(const p of L.portals||[]){const d=Math.hypot(p.x-pl.x,p.z-pl.z);if(p.auto){if(d<p.auto&&!busy)portal(p.to,p.at)}else if(d<1.8&&(!b||d<bd)){bd=d;b={t:p.t,f:()=>portal(p.to,p.at)}}}for(const i of L.items)if(!sv.got[i.id]){const d=Math.hypot(i.x-pl.x,i.z-pl.z);if(d<bd&&Math.abs(i.y-pl.y)<1.6){bd=d;b={t:'Take '+DEF[i.id][1].toLowerCase(),f:()=>award(i.id)}}}
 if(!b)for(const t of L.tvs){const dx=t.x-pl.x,dz=t.z-pl.z,d=Math.hypot(dx,dz);if(d<2.3&&(dx*cam.dx+dz*cam.dz)/d>.5&&-(dx*t.dx+dz*t.dz)/d>.1){b={t:'Watch television',f:watch};break}}
 if(!b&&L.rack&&!sv.spk&&Math.hypot(L.rack.x-pl.x,L.rack.z-pl.z)<2)b={t:'Search the coat rack',f:()=>{sv.spk=1;save();hud();chime();say('You found sparklers. They keep things away')}};
 if(!b){let q=1.7;for(const d of L.doors){const e=Math.hypot(d.x-pl.x,d.z-pl.z);if(e<q&&Math.abs(d.y-pl.y)<1){q=e;b={t:'Door',d,f:()=>{d.want=d.want?0:1;net.door=[++net.seq,L.key,L.doors.indexOf(d),d.want];push();burst(d.want?500:220,2,.25,.25);d.want||burst(120,1,.4,.15,'lowpass')}}}}}
 if(!b&&L.dice&&!rolling&&Math.hypot(L.dice.x-pl.x,L.dice.z-pl.z)<1.9)b={t:'Roll the dice',f:()=>{const n=1+(Math.random()*6|0);diceTop=n;rolling={t:0,n};for(let k=0;k<5;k++)setTimeout(()=>burst(1400,3,.25,.05),k*260)}};
 prompt=busy||rag||cab&&cab.st==='ride'?null:b;const a=$('act');a.hidden=!prompt;if(prompt&&$('actt').textContent!==prompt.t)$('actt').textContent=prompt.t}
function watch(){mode='tv';$('tvv').hidden=false;release()}
const release=()=>{inp.x=inp.y=0;inp.jump=false;for(const k in keys)keys[k]=false;if(document.pointerLockElement)document.exitPointerLock()};

// ---------- Panels ----------
// pages inside Claude cannot reach other sites, so avatars only load on the website
const RB_WEB=typeof WEB==='undefined'||WEB,rbSay=a=>!RB_WEB?'This only works on the website version of the game':!sv.rb?'Type your username. It is looked up through roproxy.com, and other players can see it':!a?'That is not a Roblox username':a.state==='ok'?`Wearing ${esc(a.name)}`:a.state==='wait'?`Looking for ${esc(a.name)}...`:a.why==='none'?`No Roblox player is called ${esc(a.name)}`:a.why==='blocked'?'Roblox will not show that avatar':'Could not reach Roblox. Try again in a moment';
RB.on=a=>{if(sv.rb&&rbKey(sv.rb)===rbKey(a.name)){if(mode==='panel'&&draw.v==='shop'){const m=$('rb-msg');if(m)m.innerHTML=rbSay(a)}meShow()}};
function rbUse(n){n=n.trim().replace(/^@/,'');if(!RB.ok(n))return false;const old=RB.list.get(rbKey(n));if(old&&(old.state==='bad'||old.state==='ok'))RB.list.delete(rbKey(n));if(rbKey(n)!==rbKey(sv.rb||''))sv.rbp='';RB.fresh=true;sv.rb=n;rigDrop();save();push();rbWant(n);meShow();return true}
function rbWear(){if(!rbUse($('s-rbx').value)){$('rb-msg').textContent='That is not a Roblox username';return}draw('shop')}
// the username box on the main menu
function meShow(){const f=$('me');f.hidden=!RB_WEB;if(!RB_WEB)return;const a=sv.rb&&!myRig()?rbWant(sv.rb):null,i=$('me-pic');if(document.activeElement!==$('me-in'))$('me-in').value=sv.rb||'';$('me-msg').textContent=myRig()?'Wearing your 3D model':!sv.rb?'Play as your Roblox avatar':!a?'':a.state==='ok'?`Wearing ${a.name}. Saved`:a.state==='wait'?`Getting ${a.name}...`:a.why==='none'?'Nobody has that username':a.why==='blocked'?'Roblox will not show that avatar':'Could not reach Roblox, try again';i.hidden=!sv.rbp;if(sv.rbp&&i.src!==sv.rbp&&/^data:image\/png;base64,/.test(sv.rbp))i.src=sv.rbp}
$('me').addEventListener('submit',e=>{e.preventDefault();if(!rbUse($('me-in').value))$('me-msg').textContent='That is not a username';else $('me-in').blur()});setTimeout(meShow,60);
let swapAt=0,back='menu',tab='Festive';const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function open(v){if(mode!=='panel')back=mode;mode='panel';release();$('pan').hidden=false;draw(v)}
function close(){$('pan').hidden=true;mode=back;save()}
function draw(v){const h=$('in'),t=$('pt');h.scrollTop=0;
 if(v==='album'){t.textContent=`Album, ${pct()}% complete`;const ids=Object.keys(DEF).filter(i=>DEF[i][0]===tab),n=ids.filter(i=>sv.got[i]).length;
  h.innerHTML=`<div class="tabs">${['Pictures',...CATS].map(c=>`<button data-tab="${c}" class="${c===tab?'on ':''}${c==='Festive'?'f':''}">${c}</button>`).join('')}</div>`+(tab==='Pictures'?(sv.pics.length?`<div class="pics">${sv.pics.slice().reverse().map(p=>`<img alt="Photo you took" src="${esc(p)}">`).join('')}</div>`:'<p class="hint">No photos yet. Pick the camera and press the shutter.</p>'):`<div class="prog"><i style="width:${n/ids.length*100}%"></i></div>`+(tab==='Festive'?'<p class="hint">Find the boxes of lights, the boxes of candy and all the golden gifts.</p>':tab==='Photo spots'?'<p class="hint">Stand inside a glowing ring and take a photo.</p>':tab==='Spoiler Interest'?'<p class="hint">Places from the Backrooms films, hidden very far away. Spoilers!</p>':'<p class="hint">Get close, fill the frame and press the shutter.</p>')+ids.map(i=>{const g=sv.got[i],d=DEF[i];return`<div class="row"><span class="q">${typeof g==='string'?`<img alt="" src="${esc(g)}">`:g?'Found':'???'}</span><span>${g||tab==='Festive'?d[1]:'???'}<small>${d[2]}</small></span><span>${g?'✓':'–'}</span></div>`}).join(''))}
 else if(v==='levels'){t.textContent='Levels';h.innerHTML=`<div class="cards">${LV.map(([k,n])=>`<button data-go="${k}" style="background-image:linear-gradient(#0000 45%,#000d),url(${IMG[k]||''})"><b>${n}</b></button>`).join('')}</div><label class="row"><span></span><span>Skip elevator sequence<small>Go straight to the level instead of the Portal Room.</small></span><input type="checkbox" id="s-direct" ${sv.direct?'checked':''}></label><label class="row"><span></span><span>Shorter elevator ride</span><input type="checkbox" id="s-skip" ${sv.skip?'checked':''}></label>`}
 else if(v==='store'){t.textContent='Store';const own=emOwn();h.innerHTML=`<p class="wal">${$('cnt').querySelector('svg').outerHTML}<b>${sv.tok}</b> shards<small>Earn them by taking pictures and finding boxes. Nothing here costs real money.</small></p><div class="row"><span></span><span>Random emote<small id="st-msg">${own.length} of ${EMOTES.length} emotes found</small></span><button class="act" id="st-buy" ${own.length>=EMOTES.length?'disabled':''}>${EM_COST} shards</button></div><div class="row"><span></span><span>4 more emote slots<small>${(sv.slots||4)>=8?'You have them':'8 emotes in the bar instead of 4'}</small></span><button class="act" id="st-more" ${(sv.slots||4)>=8?'disabled':''}>${SLOT_COST} shards</button></div><div class="emg">${EMOTES.map(e=>own.includes(e)?`<button data-em="${esc(e)}"><canvas width="132" height="124"></canvas><b>${esc(e)}</b></button>`:`<button class="no" disabled><i>?</i><b>???</b></button>`).join('')}</div>`}
 else if(v==='notes'){t.textContent='Patch notes';h.innerHTML='<div class="notes">'+$('note').innerHTML+'</div>'}
 else if(v==='help'){t.textContent='Help and credits';h.innerHTML='<div class="notes">'+$('helpt').innerHTML+'</div>'}
 else if(v==='quick'){t.textContent='Say something';h.innerHTML=`<div class="quick">${QUICK.map((q,i)=>`<button class="act" data-q="${i}">${q}</button>`).join('')}</div><p class="hint">On the public server you can pick a phrase. In a private room you can type.</p>`}
 else if(v==='mp'){t.textContent='Multiplayer';const l=others();h.innerHTML=`<label class="row"><span></span><span>Your name<small>Other players see this</small></span><input type="text" id="s-name" maxlength="16" value="${esc(sv.name)}"></label>
  <div class="row"><span></span><span>Public server<small>Everyone who presses Play meets here</small></span><button class="act" data-mp="public" ${net.on&&net.code==='public'?'disabled':''}>${net.on&&net.code==='public'?'You are here':'Join'}</button></div>
  <div class="row"><span></span><span>Private room<small>Make a code and send it to friends</small></span><button class="act" data-mp="new">Make a code</button></div>
  <form class="row" id="cf"><span></span><span>Have a code?<small id="cm">5 letters or numbers</small></span><input type="text" id="s-code" maxlength="5" autocapitalize="characters" autocomplete="off" placeholder="ABCDE"><button class="act">Join</button></form>
  ${net.code&&net.code!=='public'?`<p class="code">Your room code: <b>${esc(net.code)}</b> <button class="act" data-mp="go">Start playing</button>${WEB?' <button class="act" data-link>Send invite link</button>':''}</p>`:''}
  <p class="hint">${net.on?`${l.length+1} here now. `:net.err?'Multiplayer is not available in this view. ':''}${WEB?'Friends can open this same website on any phone or computer. Players connect through free public services, so do not share private things. A private room connects your devices straight to each other, which is fastest but lets the others in it find your internet address. Only share the code with people you know.':'Friends need this page shared with them, and to be signed in to Claude. <claude-share></claude-share>'}</p>
  ${l.map(p=>`<div class="row"><i class="sw" style="background:rgb(${COATS[p.s][1].map(q=>Math.pow(q,.45)*255|0)})"></i><span>${esc(p.n)}<small>${esc(p.l==='portal'?'The Portal Room':(LV.find(q=>q[0]===p.l)||['','In the menu'])[1])}${net.rs&&net.rs.info?(q=>q.ms===null?'':`, ${q.line?'straight line':'through a server'}, ${q.ms} ms`)(net.rs.info(p.id)):''}</small></span>${p.l&&back==='play'?`<button class="act" data-to="${esc(p.id)}">Go to</button>`:''}</div>`).join('')}
  <div class="row"><span></span><span>Play alone<small>No other players</small></span><button class="act" data-mp="solo">Play alone</button></div>`;const f=$('cf');f.addEventListener('submit',e=>{e.preventDefault();const c=$('s-code').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==5){$('cm').textContent='A code has 5 letters or numbers';return}goRoom(c)})}
 else if(v==='emote'){t.textContent='Swap emotes';const own=emOwn(),sl=emSlots(),n=sv.slots||4;swapAt=Math.min(swapAt,n-1);h.innerHTML=`<p class="hint">Pick a slot, then the emote you want in it.</p><div class="emg slots">${Array.from({length:n},(_,i)=>`<button data-at="${i}" class="${i===swapAt?'on':''}" ${sl[i]?`data-slot="${esc(sl[i])}"`:''}>${sl[i]?'<canvas width="132" height="124"></canvas>':'<i>+</i>'}<b>${sl[i]?esc(sl[i]):'Empty'}</b></button>`).join('')}</div><h3>Your emotes, ${own.length} of ${EMOTES.length}</h3><div class="emg">${own.map(e=>`<button data-put="${esc(e)}" data-em="${esc(e)}" class="${sl.includes(e)?'in':''}"><canvas width="132" height="124"></canvas><b>${esc(e)}</b></button>`).join('')}</div>`}
 else if(v==='shop'){t.textContent='Skins';const R=myRig(),a=sv.rb&&!R&&rbWant(sv.rb);h.innerHTML=`<div class="row"><i class="sw" style="background:rgb(${COATS.green[1].map(q=>Math.pow(q,.45)*255|0)})"></i><span>My skin<small>The original</small></span><button class="act" id="rb-off" ${sv.rb||R?'':'disabled'}>${sv.rb||R?'Wear':'Wearing'}</button></div>`+
  (RB_WEB?`<div class="row rbx"><span>Your Roblox avatar<small id="rb-msg">${R?'Wearing your 3D model':rbSay(a)}</small></span><input type="text" id="s-rbx" maxlength="20" placeholder="Roblox username" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(sv.rb||'')}"><button class="act" id="rb-go">Wear</button></div>`:'')+
  `<div class="row rbx"><span>Your real 3D model<small id="rig-msg">${rigMsg||(R?'Loaded and rigged. Friends in your private room can see it':'Every side exact, hats and all')}</small></span><a class="act" id="rig-get" href="https://avatar-obj--vantablues.on.websim.com/" target="_blank" rel="noopener">1. Get it</a><label class="act" for="s-rig">2. Load it</label><input type="file" id="s-rig" accept=".zip,.obj,application/zip,model/obj"></div><p class="hint">Get it opens an avatar site made by someone else${sv.rb?' and copies your profile link':''}. Paste your Roblox profile link there, choose <b>Download OBJ + textures (.ZIP)</b>, then come back and press Load it.</p>`}
 else{t.textContent='Settings';h.innerHTML=(back==='menu'?'':'<div class="row"><span></span><span>Your album<small>Pictures, places and things you found</small></span><button class="act" id="s-alb">Open</button></div>')+[['sens','Look speed',.3,2.5],['vol','Volume',0,1],['q','Picture sharpness',.5,1]].map(a=>`<label class="row"><span></span><span>${a[1]}</span><input type="range" id="s-${a[0]}" min="${a[2]}" max="${a[3]}" step=".05" value="${sv[a[0]]}"></label>`).join('')+`<label class="row"><span></span><span>Calm mode<small>No entities. Just the empty rooms.</small></span><input type="checkbox" id="s-calm" ${sv.calm?'checked':''}></label>
  <label class="row"><span></span><span>First person<small>See through your own eyes. V on a keyboard.</small></span><input type="checkbox" id="s-first" ${view?'checked':''}></label>
  <label class="row"><span></span><span>Shadows<small>Turn off if the game feels slow.</small></span><input type="checkbox" id="s-shadow" ${sv.shadow!==false?'checked':''}></label>
  <label class="row"><span></span><span>Flickering lights<small>Off makes them fade slowly instead.</small></span><input type="checkbox" id="s-flick" ${sv.flick!==false?'checked':''}></label>
  ${WEB?`<label class="row"><span></span><span>Fastest public server<small>Connects you straight to other players. They could find your internet address, so it is off unless you want it. Private rooms always do this.</small></span><input type="checkbox" id="s-direct" ${sv.direct?'checked':''}></label>`:''}
  <label class="row"><span></span><span>Jumpscares<small>Loud and sudden. Turn off for a quiet fade.</small></span><input type="checkbox" id="s-scares" ${sv.scares!==false?'checked':''}></label>
  <div class="row"><span></span><span>Start over<small id="rs">Clears the album, shards and emotes.</small></span><button class="act" id="s-wipe">Erase</button></div>`+saveRows()}
 draw.v=v}
$('in').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.tab){tab=d.tab;draw('album')}if(d.go){travel(d.go);return}if(d.at!==undefined){swapAt=+d.at;draw('emote');return}if(d.put){const l=emSlots(),i=l.indexOf(d.put);if(i>=0&&i!==swapAt&&l[swapAt])l[i]=l[swapAt];else if(i>=0&&i!==swapAt)l.splice(i,1);l[Math.min(swapAt,l.length)]=d.put;swapAt=Math.min((sv.slots||4)-1,swapAt+1);save();const y=$('in').scrollTop;draw('emote');$('in').scrollTop=y;return}if(b.id==='st-buy'||b.id==='st-more'){let m='';(b.id==='st-buy'?emBuy:emMore)(x=>m=x);draw('store');$('st-msg').textContent=m;return}if(d.q){close();sendChat(QUICK[d.q|0])}if(d.link!==undefined){const u=location.origin+location.pathname+'#'+net.code;const done=()=>{b.textContent='Copied'};navigator.share?navigator.share({url:u}).catch(()=>{}):navigator.clipboard?navigator.clipboard.writeText(u).then(done,()=>prompt2(u)):prompt2(u)}if(d.mp==='go')goPlay();else if(d.mp){if(d.mp==='solo'){leaveRoom();solo=true;goPlay()}else goRoom(d.mp==='new'?newCode():'public',d.mp==='new')}if(d.to){const p=net.peers.get(d.to);if(p&&p.l){close();const at=[p.x,p.zz,p.a];load(p.l,at);pl.y=p.y;cam.d=0;hud();push()}}if(d.em&&back==='play'){close();emPlay(d.em)}if(b.id==='s-alb'){draw('album');return}if(b.id==='rb-go'){rbWear();return}if(b.id==='rb-off'){sv.rb='';sv.rbp='';meShow();rigDrop();save();push();draw('shop');return}
 if(b.id==='s-wipe'){if(b.textContent==='Erase')b.textContent='Sure?';else{sv={...sv,got:{},pics:[],tok:0,spk:0,coat:'green',em:null,slot:null,slots:4,last:null};if(tool===3)tool=0;save();hud();b.textContent='Erased'}}});
$('in').addEventListener('click',e=>{const a=e.target.closest('#rig-get');if(a&&sv.rb)try{navigator.clipboard.writeText('https://www.roblox.com/users/profile?username='+sv.rb).catch(()=>{})}catch(x){}});
$('in').addEventListener('change',e=>{if(e.target.id==='s-rig'&&e.target.files[0])rigFile(e.target.files[0])});
$('in').addEventListener('keydown',e=>{if(e.target.id==='s-rbx'&&e.key==='Enter'){e.preventDefault();rbWear()}});
$('in').addEventListener('input',e=>{const i=e.target,k=i.id.slice(2);if(k==='name'){sv.name=clean(i.value,16)||'Player';}else if(k==='code'||k==='rbx'||k==='rig'){return}else if(i.type==='range'){sv[k]=+i.value;if(k==='vol'&&master)master.gain.value=sv.vol}else if(k==='first'){view=i.checked?1:0;return}else if(i.type==='checkbox')sv[k]=i.checked;save()});
function hud(){$('tok').textContent=sv.tok;$('pct').textContent=`Completion | ${pct()}%`;$('sver').textContent=`${net.on&&net.code!=='public'?'Private Server':net.on?'Normal Server':'Solo'} | V3.0`;$('i3').hidden=!sv.spk;[0,1,3].forEach(k=>$('i'+k).classList.toggle('on',tool===k&&(k||torch)));$('shot').hidden=$('finder').hidden=tool!==1;$('run').classList.toggle('on',pl.run);$('duck').classList.toggle('on',pl.duck);$('zoom').classList.toggle('on',zoomed);$('lock').classList.toggle('on',locked)}
// everyone here and how long they have been playing
let plHide=false,plSig='';const joinedAt=Date.now(),rgb=c=>`rgb(${c.map(q=>Math.pow(q,.45)*255|0)})`;function players(){if(mode!=='play'&&mode!=='panel')return;const mins=j=>Math.max(0,Math.floor((Date.now()-j)/60000)),l=[{n:sv.name,m:mins(net.on?net.joined:joinedAt),me:1},...others().map(p=>({n:p.n,m:p.j?mins(p.j):0}))].sort((a,b)=>b.m-a.m),sig=plHide+JSON.stringify(l);if(sig===plSig)return;plSig=sig;$('pll').innerHTML=l.map(p=>`<div class="${p.me?'me':''}"><i style="background:${rgb(COATS.green[1])}"></i><span>${esc(p.n)}</span><span>${p.m}</span></div>`).join('');$('pls').classList.toggle('shut',plHide)}
// where you left off, for the next time you press Play
function remember(){if(mode==='play'&&!busy&&L&&L.key!=='portal'&&!inLift()&&pl.ground&&!pl.wet){sv.last=[L.key,R2(pl.x),R2(pl.z),R2(pl.yaw)];save()}}
const lastSpot=()=>{const l=sv.last;return Array.isArray(l)&&l[0]!=='portal'&&Object.hasOwn(build,l[0])&&[1,2,3].every(i=>Number.isFinite(l[i]))?l:null},contShow=()=>{$('cont').hidden=!(keep||lastSpot())};
function play(k,at,then){if(!net.code&&!solo)connect(invite||'public');audio();$('pan').hidden=true;$('menu').hidden=true;$('hud').hidden=false;dark(1,'');setTimeout(()=>{load(k||(L&&L.key)||'lobby');if(at&&L.open(at[0],at[1])&&!L.s[L.i(at[0],at[1])].opaque){pl.x=at[0];pl.z=at[1];pl.y=L.f[L.i(pl.x,pl.z)];pl.yaw=pl.face=at[2]}then&&then();cam.d=0;mode='play';hud();dark(0);say(zoneWas=placeName());cv.focus()},520)}
// Levels: first the Portal Room, then the elevator. It can be switched off to go straight there
function travel(k){sv.direct?play(k):play('portal',null,()=>cabCall(k))}
function menu(){remember();emBar(false);release();mode='menu';$('menu').hidden=false;$('hud').hidden=true;tool=0;zoomed=false;keep=[pl.x,pl.z,pl.yaw];contShow()}
let keep=null;
let solo=false;
function goPlay(){if(back==='menu'){if(!keep){const l=lastSpot();l?play(l[0],l.slice(1)):play('lobby')}else{$('pan').hidden=true;audio();$('menu').hidden=true;$('hud').hidden=false;pl.x=keep[0];pl.z=keep[1];pl.yaw=keep[2];mode='play';cam.d=0;hud()}}else close()}
const prompt2=u=>window.prompt('Send this link to your friends',u);
function goRoom(c,made){solo=false;invite='';$('m-play').textContent='Play';connect(c);if(made){draw('mp')}else goPlay()}
// tool: 0 flashlight, 1 camera, 2 empty hands, 3 sparkler. Putting the flashlight away takes it out of your hand
let hand=0;
function pick(k){if(busy)return;if(tool===0||tool===2)hand=tool;if(k===3){if(sv.spk){tool=tool===3?hand:3;torch=true;hud()}return}if(k===2)return open('album');torch=true;if(k===0){tool=tool===0?2:0;burst(2600,3,.2,.03)}else tool=tool===1?hand:1;hud()}

// ---------- Controls ----------
const tap=(id,f)=>$(id).addEventListener('click',e=>{e.stopPropagation();f()});
tap('m-play',()=>{solo=false;if(net.code!==(invite||'public'))connect(invite||'public');back='menu';goPlay()});tap('cont',()=>$('m-play').click());tap('m-store',()=>open('store'));tap('m-help',()=>open('help'));tap('b-bag',()=>open('store'));tap('b-next',()=>open('notes'));tap('plx',()=>{plHide=!plHide;players()});tap('lock',()=>{locked=!locked;view=0;hud()});tap('emx',()=>emBar(false));
const emSay=t=>{$('emm').textContent=t;clearTimeout(emSay.t);emSay.t=setTimeout(()=>$('emm').textContent='',3500)};tap('em-swap',()=>{emBar(false);open('emote')});tap('em-buy',()=>{emBuy(emSay);emDraw()});tap('em-more',()=>{emMore(emSay);emDraw()});$('emt').addEventListener('click',e=>{const b=e.target.closest('button');if(b)emPlay(b.dataset.em)});
tap('m-code',()=>open('mp'));tap('srv',()=>open('mp'));tap('b-chat',()=>{if(quick()){release();open('quick');return}release();$('say').hidden=false;$('sayt').focus()});$('say').addEventListener('submit',e=>{e.preventDefault();sendChat($('sayt').value);$('sayt').value='';$('sayt').blur();$('say').hidden=true;cv.focus()});$('sayt').addEventListener('blur',()=>setTimeout(()=>{$('say').hidden=true},150));tap('m-lev',()=>open('levels'));tap('m-alb',()=>open('album'));tap('m-shop',()=>open('shop'));tap('m-set',()=>open('set'));tap('x',close);tap('b-menu',menu);tap('b-set',()=>open('set'));tap('b-shop',()=>open('shop'));
tap('i0',()=>pick(0));tap('i1',()=>pick(1));tap('i2',()=>pick(2));tap('i3',()=>pick(3));tap('whis',whistle);tap('emo',()=>emBar(!emOn));tap('zoom',()=>{zoomed=!zoomed;hud()});tap('run',()=>{pl.run=!pl.run;hud()});tap('duck',()=>{pl.duck=!pl.duck;hud()});tap('shot',shoot);tap('act',()=>prompt&&prompt.f());tap('tvx',()=>{$('tvv').hidden=true;mode='play'});
$('jump').addEventListener('pointerdown',()=>inp.jump=true);for(const k of['pointerup','pointercancel','pointerleave'])$('jump').addEventListener(k,()=>inp.jump=false);
let sid=null,lid=null,sx=0,sy=0,lx=0,ly=0;const turn=(x,y,k)=>{k*=sv.sens*(zoomed?.45:tool===1?.6:1);pl.yaw-=x*k;pl.pitch=clamp(pl.pitch-y*k,-1.35,1.3)};
const pos=(el,x,y)=>{el.style.left=x+'px';el.style.top=y+'px';el.style.opacity=1};
cv.addEventListener('pointerdown',e=>{if(mode!=='play')return;audio();if(e.pointerType==='mouse'){if(document.pointerLockElement===cv){if(tool===1)shoot();return}try{const p=cv.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(x){}lid=e.pointerId;lx=e.clientX;ly=e.clientY;return}
 try{cv.setPointerCapture(e.pointerId)}catch(x){}if(e.clientX<innerWidth*.45&&sid===null){sid=e.pointerId;sx=e.clientX;sy=e.clientY;pos($('stick'),sx,sy);pos($('knob'),sx,sy)}else if(lid===null){lid=e.pointerId;lx=e.clientX;ly=e.clientY}});
addEventListener('pointermove',e=>{if(mode!=='play')return;if(document.pointerLockElement===cv){turn(e.movementX,e.movementY,.0023);return}if(e.pointerId===sid){let x=e.clientX-sx,y=e.clientY-sy;const d=Math.hypot(x,y),m=52;if(d>m){x*=m/d;y*=m/d}pos($('knob'),sx+x,sy+y);inp.x=x/m;inp.y=-y/m}else if(e.pointerId===lid){turn(e.clientX-lx,e.clientY-ly,.0052);lx=e.clientX;ly=e.clientY}});
const up=e=>{if(e.pointerId===sid){sid=null;inp.x=inp.y=0;$('stick').style.opacity=$('knob').style.opacity=0}if(e.pointerId===lid)lid=null};addEventListener('pointerup',up);addEventListener('pointercancel',up);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'){if(e.code==='Escape')e.target.blur();return}if(mode==='panel'){if(e.code==='Escape')close();return}if(mode==='tv'){if(['KeyE','Escape'].includes(e.code)){$('tvv').hidden=true;mode='play'}return}if(mode!=='play')return;keys[e.code]=true;if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();if(e.repeat)return;
 if(e.code==='KeyE'&&prompt)prompt.f();if(e.code==='KeyF'||e.code==='Digit1')pick(0);if(e.code==='Digit2')pick(1);if(e.code==='Digit4')pick(3);if(e.code==='KeyQ')whistle();if(e.code==='KeyG')emBar(!emOn);if(e.code==='KeyZ'){zoomed=!zoomed;hud()}if(e.code==='KeyL'){locked=!locked;hud()};if(e.code==='KeyT'){e.preventDefault();$('b-chat').click()}if(e.code==='Digit3'||e.code==='Tab'){e.preventDefault();pick(2)}if(e.code==='KeyV'){view^=1;hud()}if(e.code==='KeyP'||e.code==='Enter')shoot()});
addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',release);document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();if(document.hidden)remember();push()});
document.addEventListener('gesturestart',e=>e.preventDefault());

// Names over heads
const TAG=[];function tags(){let n=0;if(mode==='play'||mode==='panel'){const w=innerWidth,h=innerHeight,l=[...others().filter(p=>p.l===L.key&&!p.z).map(p=>[p.n,p.x,p.y+p.h+.35,p.zz]),...own.filter(e=>(e.k==='mimic'&&!e.turned||e.k==='misremembered'&&e.name)).map(e=>[e.name,e.x,e.y+2.05,e.z])];
 for(const[t,x,y,z]of l){const m=lastVP;if(!m)break;const q=m[3]*x+m[7]*y+m[11]*z+m[15];if(q<.5||q>26||!sight(cam.x,cam.y,cam.z,x,y-.3,z,.5))continue;let e=TAG[n];if(!e){e=TAG[n]=document.createElement('span');e.className='tag';$('hud').prepend(e)}e.hidden=false;if(e.textContent!==t)e.textContent=t;e.style.transform=`translate(-50%,-100%) translate(${((m[0]*x+m[4]*y+m[8]*z+m[12])/q*.5+.5)*w}px,${(.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/q*.5)*h}px)`;n++}}for(;n<TAG.length;n++)TAG[n].hidden=true}
// ---------- Loop ----------
let last=0,slow=0,tvv=$('tvc').getContext('2d');
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;if(raw>.5||document.hidden)return;tick(Math.min(raw,.05));slow=slow*.97+Math.min(raw,.06)*.03;if(slow>.025&&scale>.55&&time-sinceLoad>4){scale-=.1;slow=.012}warm()}
let plT=0,rmT=0;function tick(dt){if((plT-=dt)<0){plT=1;players()}if((rmT-=dt)<0){rmT=8;remember()}const ico=emOn&&mode==='play'||mode==='panel'&&['store','emote'].includes(draw.v);if(ico)emIcons(dt);
 if(rag)ragTick(dt);if(mode==='panel'&&(!net.on||back!=='play')){if(ico)render();if(net.on){time+=dt;netTick(dt)}return}time+=dt;try{netTick(dt)}catch(x){whoops('net',x)}if(tvBeat<0||mode==='tv'||L.tvs.some(t=>Math.hypot(t.x-cam.x,t.z-cam.z)<32&&seenAt(t.x,t.z)))drawTV(mode==='tv'||L.tvs.some(t=>Math.hypot(t.x-cam.x,t.z-cam.z)<7)?time:time*.4);
 if(mode==='menu'){const q=L.menu,a=Math.sin(time*.07)*(L.key==='lobby'?.16:L.key==='portal'?.6:1.6);cam.x=q[0]+a;cam.y=q[1];cam.z=q[2];const dx=q[3]-cam.x,dy=q[4]-cam.y,dz=q[5]-cam.z,d=Math.hypot(dx,dy,dz);cam.dx=dx/d;cam.dy=dy/d;cam.dz=dz/d;dim=L.key==='lobby'?1:.75}
 else{dim=lerp(dim,1,.1);if(mode==='play'&&!busy){if(!slideTick(dt))step(dt);for(const d of L.doors){if(!d.want&&!noGo(L.i(d.x,d.z))&&[...mobs,...own].some(e=>Math.hypot(e.x-d.x,e.z-d.z)<1.2))d.want=1;d.o+=clamp(d.want-d.o,-dt*2.6,dt*2.6)}if(tool===3){spk=Math.max(0,spk-dt/28);if(!spk&&!spk0){spk0=1;say('The sparkler went out. Put it away to light another')}}else{spk=Math.min(1,spk+dt/12);spk0=0}cabTick(dt);camera();try{think(dt)}catch(x){whoops('think',x)}try{stillVoice(dt);bellSteps(dt);carSound(dt);bactSound(dt);emoteSound()}catch(x){whoops('sound',x)}storeTick(dt);siTick(dt);oddTick(dt);powerTick(dt);greenTick(dt);look();if(tool===1){const t=targets(),s=onSpot();$('finder').classList.toggle('lock',!!(t.length||s));$('ft').textContent=t.length?(sv.got[t[0]]?DEF[t[0]][1]:'Something worth keeping'):s?'Photo spot':'Find something worth keeping'}
   $('sta').style.width=pl.sta*100+'%';$('sta').style.background=pl.tired?'#e0342c':'';if([...mobs,...own].some(e=>e.hot&&KIND[e.k].kill&&near(e)<16))dim=.72+Math.sin(time*9)*.1}
  else{if(net.on&&!busy)think(dt);stillVoice(dt);bellSteps(dt);carSound(dt);bactSound(dt);emoteSound();if(mode!=='menu')powerTick(dt);camera()}}
 tags();
 render();if(shotReq){shotReq=false;snap();$('flash').style.transition='none';$('flash').style.opacity=.75;requestAnimationFrame(()=>requestAnimationFrame(()=>{$('flash').style.transition='opacity .5s';$('flash').style.opacity=0}))}shotLight=Math.max(0,shotLight-dt*4);
 if(mode==='tv')tvv.drawImage(tv,0,0);
 if(ac){let n=0;for(const t of L.tvs){const d=Math.hypot(t.x-pl.x,t.z-pl.z);if(d<17){const v=(1-d/17)**2*(sight(t.x,t.y,t.z,pl.x,pl.y+1.4,pl.z)?1:.3);n=Math.max(n,v)}}if(mode==='menu')n=0;if(mode==='tv')n=1;const t=ac.currentTime;tvG.gain.setTargetAtTime(n*.6,t,.12);const quiet=L.key==='red'&&pl.x>=LOWX-14,street=L.key==='red'&&pl.x<70||L.key==='lobby'&&(pl.x<24||(pl.z>97&&pl.x<62));humG.gain.setTargetAtTime((mode==='menu'?1:.08+.92*power)*(quiet?0:street?.1:({pools:.15,home:.12,hotel:.16,dream:0,pipes:.6,mall:.2,office:.34,studio:.2})[L.key]??.42),t,.4);wat.gain.setTargetAtTime(L.wet?.09+(pl.wet?.12:0):L.day?.05:street?.03:.004,t,.4)}}
function start(d){load(d&&build[d.k]?d.k:'lobby');if(d&&d.on){pl.x=d.x;pl.z=d.z;pl.yaw=d.yaw;pl.y=L.f[L.i(pl.x,pl.z)]||0;keep=[pl.x,pl.z,pl.yaw];}contShow();requestAnimationFrame(t=>{last=t;frame(t)})}
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({k:L.key,on:mode!=='menu'||!!keep,x:pl.x,z:pl.z,yaw:pl.yaw}));

if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data);
