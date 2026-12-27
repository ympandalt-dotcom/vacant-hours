// "The oldest view - The Rolling Giant v1" by MakakaObami (https://sketchfab.com/makakaobami), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/),
// from https://sketchfab.com/3d-models/the-oldest-view-the-rolling-giant-v1-4c5c993f84fe41a2872d9c3858b983f5. The character is from The Oldest View by Kane Pixels.
// Changes: joined into one mesh with one smaller texture and rescaled (rolling_giant.glb). The single-file build puts the .glb in GIANT_GLB
let giantTex=null,giantAsked=0;
function giantParse(buf){const d=new DataView(buf),n=d.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,n))),bin=28+n;
 const view=i=>{const v=j.bufferViews[i];return buf.slice(bin+(v.byteOffset||0),bin+(v.byteOffset||0)+v.byteLength)};
 const acc=i=>{const a=j.accessors[i];return new({5126:Float32Array,5123:Uint16Array}[a.componentType])(view(a.bufferView))};
 const pr=j.meshes[0].primitives[0],P=acc(pr.attributes.POSITION),N=acc(pr.attributes.NORMAL),U=acc(pr.attributes.TEXCOORD_0),I=acc(pr.indices),v=new Float32Array(I.length*12);
 for(let k=0,o=0;k<I.length;k++,o+=12){const a=I[k];v.set([P[a*3],P[a*3+1],P[a*3+2],N[a*3],N[a*3+1],N[a*3+2],1,1,1,20,U[a*2],U[a*2+1]],o)}
 DG.Mgiantman={b:buffer(v),n:I.length};
 const im=new Image(),url=URL.createObjectURL(new Blob([view(j.images[0].bufferView)],{type:'image/png'})),data=()=>{let s='';for(const c of new Uint8Array(view(j.images[0].bufferView)))s+=String.fromCharCode(c);return'data:image/png;base64,'+btoa(s)};
 im.onload=()=>{URL.revokeObjectURL(url);giantTex=texture();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,giantTex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.bindTexture(gl.TEXTURE_2D,modTex);gl.activeTexture(gl.TEXTURE0)};
 im.onerror=()=>{im.onerror=null;im.src=data()};im.src=url}
function giantLoad(){if(giantAsked)return;giantAsked=1;
 if(window.GIANT_GLB)giantParse(Uint8Array.from(atob(window.GIANT_GLB),c=>c.charCodeAt(0)).buffer);
 else fetch('rolling_giant.glb').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(giantParse).catch(()=>setTimeout(()=>{giantAsked=0},10000))}
function giantDraw(m,tint){giantLoad();if(!giantTex||part.dry)return;gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,giantTex);gl.activeTexture(gl.TEXTURE0);part('Mgiantman',m,tint,-1);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,modTex);gl.activeTexture(gl.TEXTURE0)}
