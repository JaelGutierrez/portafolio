(() => {
"use strict";
const canvas=document.getElementById("view"), status=document.getElementById("status"), select=document.getElementById("model");
const requested=new URLSearchParams(location.search).get("model");
if(requested && [...select.options].some(o=>o.value===requested))select.value=requested;
const gl=canvas.getContext("webgl",{antialias:true,alpha:true});
if(!gl){status.textContent="WebGL no está disponible en este navegador.";return;}
const shader=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
const prog=gl.createProgram();
gl.attachShader(prog,shader(gl.VERTEX_SHADER,`
attribute vec3 p;attribute vec3 n;uniform mat3 rot;uniform float aspect;uniform float dist;varying vec3 normal;
void main(){vec3 q=rot*p; normal=rot*n;float z=dist-q.z; float f=2.35;gl_Position=vec4(q.x*f/aspect,q.y*f,z*0.98-0.2,z);}`));
gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,`
precision mediump float;varying vec3 normal;uniform bool wire;
void main(){if(wire){gl_FragColor=vec4(.70,.77,.97,1.);return;}
vec3 n=normalize(normal);if(!gl_FrontFacing)n=-n;
float key=max(dot(n,normalize(vec3(-.5,.8,1.))),0.);
float rim=max(dot(n,normalize(vec3(.8,.25,-.5))),0.);
float shine=pow(max(dot(n,normalize(vec3(-.25,.45,1.))),0.),25.);
vec3 col=vec3(.48,.58,.76)*(.32+.62*key)+vec3(.23,.26,.38)*rim+shine*.18;
gl_FragColor=vec4(col,1.);}`));
gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){status.textContent="No se pudo iniciar el visor.";return;}
gl.useProgram(prog);
const loc={p:gl.getAttribLocation(prog,"p"),n:gl.getAttribLocation(prog,"n"),rot:gl.getUniformLocation(prog,"rot"),aspect:gl.getUniformLocation(prog,"aspect"),dist:gl.getUniformLocation(prog,"dist"),wire:gl.getUniformLocation(prog,"wire")};
let yaw=.45,pitch=.16,dist=3.5,wire=false,count=0,lineCount=0,version=0;
const pos=gl.createBuffer(),norm=gl.createBuffer(),idx=gl.createBuffer(),lines=gl.createBuffer();
const uint=gl.getExtension("OES_element_index_uint");
function buffer(target,b,data){gl.bindBuffer(target,b);gl.bufferData(target,data,gl.STATIC_DRAW);}
async function load(){
const v=++version;status.textContent="Cargando modelo…";count=0;
try{
const r=await fetch("media/modelos-3d/"+select.value+".json");if(!r.ok)throw Error();const m=await r.json();if(v!==version)return;
const p=new Float32Array(m.positions), ids=m.indices, n=new Float32Array(p.length);
if(p.length/3>65535&&!uint)throw Error();
let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
for(let i=0;i<p.length;i++){let k=i%3;lo[k]=Math.min(lo[k],p[i]);hi[k]=Math.max(hi[k],p[i]);}
const scale=2/Math.max(...hi.map((x,i)=>x-lo[i]),.001);
for(let i=0;i<p.length;i++)p[i]=(p[i]-(hi[i%3]+lo[i%3])/2)*scale;
const edges=[];
for(let i=0;i<ids.length;i+=3){
const a=ids[i]*3,b=ids[i+1]*3,c=ids[i+2]*3;
const u=[p[b]-p[a],p[b+1]-p[a+1],p[b+2]-p[a+2]],w=[p[c]-p[a],p[c+1]-p[a+1],p[c+2]-p[a+2]];
const q=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
for(const j of [a,b,c])for(let k=0;k<3;k++)n[j+k]+=q[k];
edges.push(ids[i],ids[i+1],ids[i+1],ids[i+2],ids[i+2],ids[i]);
}
for(let i=0;i<n.length;i+=3){let l=Math.hypot(n[i],n[i+1],n[i+2])||1;for(let k=0;k<3;k++)n[i+k]/=l;}
const Index=p.length/3>65535?Uint32Array:Uint16Array;
buffer(gl.ARRAY_BUFFER,pos,p);buffer(gl.ARRAY_BUFFER,norm,n);buffer(gl.ELEMENT_ARRAY_BUFFER,idx,new Index(ids));buffer(gl.ELEMENT_ARRAY_BUFFER,lines,new Index(edges));
indexType=Index===Uint32Array?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT;
count=ids.length;lineCount=edges.length;status.textContent=select.options[select.selectedIndex].text;reset();draw();
}catch(e){status.textContent="No se pudo cargar este modelo.";}
}
let indexType=gl.UNSIGNED_SHORT;
function reset(){yaw=.45;pitch=.16;dist=3.5;}
function draw(){
const d=Math.min(devicePixelRatio||1,2),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d);
if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
if(!count||!h)return;
gl.enable(gl.DEPTH_TEST);
const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),s=Math.sin(pitch);
// Column-major rotation, with yaw followed by pitch.
gl.uniformMatrix3fv(loc.rot,false,new Float32Array([a,s*b,-c*b,0,c,s,b,-s*a,c*a]));
gl.uniform1f(loc.aspect,w/h);gl.uniform1f(loc.dist,dist);gl.uniform1i(loc.wire,wire?1:0);
for(const [l,buf] of [[loc.p,pos],[loc.n,norm]]){gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,0,0);}
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,wire?lines:idx);gl.drawElements(wire?gl.LINES:gl.TRIANGLES,wire?lineCount:count,indexType,0);
}
const pointers=new Map();let pinch=0;
canvas.addEventListener("pointerdown",e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);pinch=0;});
canvas.addEventListener("pointermove",e=>{if(!pointers.has(e.pointerId))return;const old=pointers.get(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
if(pointers.size===1){yaw+=(e.clientX-old[0])*.009;pitch=Math.max(-1.5,Math.min(1.5,pitch+(e.clientY-old[1])*.009));}
else if(pointers.size===2){const [a,b]=[...pointers.values()],v=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch&&v)dist=Math.max(1.8,Math.min(12,dist*pinch/v));pinch=v;}draw();});
for(const event of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(event,e=>{pointers.delete(e.pointerId);pinch=0;});
canvas.addEventListener("wheel",e=>{e.preventDefault();dist=Math.max(1.8,Math.min(12,dist*Math.exp(e.deltaY*.001)));draw();},{passive:false});
canvas.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","=","-"].includes(e.key))return;e.preventDefault();if(e.key==="ArrowLeft")yaw-=.15;if(e.key==="ArrowRight")yaw+=.15;if(e.key==="ArrowUp")pitch=Math.max(-1.5,pitch-.15);if(e.key==="ArrowDown")pitch=Math.min(1.5,pitch+.15);if(e.key==="+"||e.key==="=")dist=Math.max(1.8,dist*.9);if(e.key==="-")dist=Math.min(12,dist*1.1);draw();});
document.getElementById("reset").onclick=()=>{reset();draw();};
document.getElementById("wire").onclick=e=>{wire=!wire;e.currentTarget.textContent=wire?"Mostrar superficie":"Mostrar malla";e.currentTarget.setAttribute("aria-pressed",String(wire));draw();};
select.onchange=load;new ResizeObserver(draw).observe(canvas);load();
})();
