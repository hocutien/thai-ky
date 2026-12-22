{
const $=id=>document.getElementById(id),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=$('be3d'),BPM=175,CX=2.5,CY=-2.75;
const V=(x,y,z)=>new THREE.Vector3(x-CX,y-CY,z);
const rd=new THREE.WebGLRenderer({antialias:true,alpha:true});rd.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(rd.domElement);
const sc=new THREE.Scene(),persp=new THREE.PerspectiveCamera(30,1,.1,60),ortho=new THREE.OrthographicCamera(-3,3,2.25,-2.25,-20,20);
ortho.position.set(3-CX,-2.25-CY,0);                      // trung khop khung anh 600x450
const root=new THREE.Group();sc.add(root);
const U={t:{value:0},pulse:{value:0},op:{value:1},amp:{value:rm?0:1}};
const NOISE=`
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1+3.)*.28+ns(p*4.3+7.)*.17;}`;
const LIGHT=`
vec3 tone(vec3 c){c*=1.05;return pow(clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.),vec3(1./2.2));}`;
const skin=new THREE.ShaderMaterial({uniforms:U,transparent:true,vertexShader:`
attribute vec4 a1;attribute vec4 a2;uniform float t,pulse,amp;varying vec3 vN,vP,vO;varying vec4 va,vb;
void main(){vec3 p=position;va=a1;vb=a2;vO=p;
float s=sign(p.z+.0001),m=a2.y*amp;
p+=m*vec3(.045*sin(t*.9+s*1.3+p.x),.035*sin(t*1.25+s*.8+p.x*.6),.03*sin(t*.7+s));
p+=normal*a2.x*pulse*.022;
vec4 q=modelViewMatrix*vec4(p,1.);vP=q.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*q;}`,
fragmentShader:NOISE+LIGHT+`
uniform float t,pulse,op;varying vec3 vN,vP,vO;varying vec4 va,vb;
void main(){
vec3 V=isOrthographic?vec3(0,0,1):normalize(-vP),N=normalize(vN);
float ao=va.x,th=va.y,ey=va.z,lv=va.w;
vec3 e=vec3(.012,0,0),q=vO*17.;float n0=ns(q)+.5*ns(q*2.7);
vec3 g=vec3(ns(q+e.xyy*17.)+.5*ns((q+e.xyy*17.)*2.7)-n0,ns(q+e.yxy*17.)+.5*ns((q+e.yxy*17.)*2.7)-n0,ns(q+e.yyx*17.)+.5*ns((q+e.yyx*17.)*2.7)-n0);
N=normalize(N-normalMatrix_(g)*.20*(1.-ey));
float w1=fb(vO*2.3),w2=fb(vO*2.3+11.);
float r1=abs(fb(vO*3.1+vec3(w1,w2,w1)*1.3)-.5),r2=abs(fb(vO*6.5+vec3(w2,w1,w2)*1.1+5.)-.5);
float ves=(1.-smoothstep(.0,.030,r1))*.9+(1.-smoothstep(.0,.020,r2))*.5;
ves*=smoothstep(.38,.66,fb(vO*2.2+2.))*smoothstep(.25,.7,th);
vec3 alb=mix(vec3(.80,.40,.30),vec3(.66,.25,.18),smoothstep(.25,.75,fb(vO*3.4)));
alb=mix(alb,vec3(.42,.07,.075),ves*.46);
alb=mix(alb,vec3(.26,.035,.03),lv*.72);
alb=mix(alb,vec3(.60,.03,.03),vb.x*(.50+.30*pulse));
alb=mix(alb,vec3(.88,.52,.42),vb.y*.45);
alb=mix(alb,vec3(.16,.075,.075),ey*.80);
vec3 L1=normalize(vec3(-.45,.75,.62)),L2=normalize(vec3(.8,.15,.45)),L3=normalize(vec3(.15,-.35,-.92));
vec3 wr=vec3(.42,.20,.14);
vec3 d1=clamp((dot(N,L1)+wr)/(1.+wr),0.,1.);d1*=d1*.35+.65;
vec3 d2=clamp((dot(N,L2)+wr)/(1.+wr),0.,1.);
float a2_=mix(ao*ao,ao,.45);
vec3 amb=mix(vec3(.20,.075,.055),vec3(.34,.25,.23),N.y*.5+.5);
vec3 c=alb*(d1*vec3(1.30,1.14,1.02)*mix(.45,1.,ao)+d2*vec3(.42,.24,.19)+amb*a2_*1.15);
float thin=1.-th;float back=pow(clamp(dot(-V,normalize(L3+N*.35))*.5+.5,0.,1.),2.);
c+=vec3(1.05,.28,.15)*thin*thin*(.20+.55*back)*(.4+.6*ao)*(1.-ey);
c+=vec3(.55,.10,.05)*(1.-ao)*.10;
float fr=pow(1.-clamp(dot(N,V),0.,1.),3.2);
c+=vec3(1.,.55,.42)*fr*.34*ao;
vec3 H1=normalize(L1+V),H2=normalize(L2+V);float gls=mix(.65,1.2,ns(vO*30.));
c+=vec3(1.,.95,.9)*(pow(max(dot(N,H1),0.),48.)*.20*gls+pow(max(dot(N,H1),0.),12.)*.055+pow(max(dot(N,H2),0.),30.)*.05)*ao;
c+=vec3(1.)*ey*pow(max(dot(N,H1),0.),90.)*.16;
gl_FragColor=vec4(tone(c),op);}`.replace('normalMatrix_(g)','(mat3(viewMatrix)*mat3(mmw)*g)').replace('uniform float t,pulse,op;','uniform float t,pulse,op;uniform mat4 mmw;')});
U.mmw={value:new THREE.Matrix4()};
// ---- tui oi theo duong vien that tren khung hinh
const C2=[[.78,-1.45],[1.05,-1.27],[2.0,-1.2],[3.3,-1.05],[4.6,-.72],[5.5,-.42],[5.62,-.95],[5.4,-1.7],[4.85,-2.3],[4.2,-2.85],[3.5,-3.45],[2.8,-3.86],[2.1,-4.06],[1.45,-3.92],[1.0,-3.55],[.8,-2.9],[.72,-2.1]];
const cc=[2.75,-2.3],crv=new THREE.CatmullRomCurve3(C2.map(p=>new THREE.Vector3(p[0],p[1],0)),true);
function shell(sx,rz){const A=120,B=48,p=[],ix=[];const cp=crv.getPoints(A);
for(let j=0;j<=B;j++){const f=-Math.PI/2+Math.PI*j/B,c=Math.cos(f),s=Math.sin(f);for(let i=0;i<=A;i++){const q=cp[i];p.push(cc[0]+(q.x-cc[0])*c*sx-CX,cc[1]+(q.y-cc[1])*c*sx-CY,s*rz);}}
for(let j=0;j<B;j++)for(let i=0;i<A;i++){const a=j*(A+1)+i,b=a+A+1;ix.push(a,a+1,b,b,a+1,b+1);}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g;}
const memV=`varying vec3 vN,vP,vO;void main(){vO=position;vec4 q=modelViewMatrix*vec4(position,1.);vP=q.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*q;}`;
const wall=new THREE.Mesh(shell(1.07,1.72),new THREE.ShaderMaterial({side:THREE.DoubleSide,vertexShader:memV,fragmentShader:NOISE+LIGHT+`varying vec3 vN,vP,vO;
void main(){vec3 N=normalize(vN),V=normalize(-vP);if(dot(N,V)<0.)N=-N;float a=fb(vO*3.2),b=fb(vO*9.+a*2.);
float vs=1.-smoothstep(0.,.03,abs(fb(vO*1.7+a)-.5));
vec3 c=mix(vec3(.20,.035,.025),vec3(.52,.16,.11),b*a*2.2);c=mix(c,vec3(.20,.01,.015),vs*.6);
float d=.32+.68*max(dot(N,normalize(vec3(-.3,.8,.5))),0.);c*=d*(.55+.6*b);
gl_FragColor=vec4(tone(c*.85),1.);}`}));
// chi giu nua sau cua thanh tu cung de nhin vao trong
wall.material.fragmentShader=wall.material.fragmentShader.replace('void main(){','void main(){if(vP.z>cz)discard;').replace('varying vec3 vN,vP,vO;','uniform float cz;varying vec3 vN,vP,vO;');
wall.material.uniforms={cz:{value:-9}};
const amn=new THREE.Mesh(shell(1.0,1.55),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,vertexShader:memV,fragmentShader:NOISE+`varying vec3 vN,vP,vO;
void main(){vec3 N=normalize(vN),V=normalize(-vP);float f=pow(1.-abs(dot(N,V)),2.6);float s=pow(max(dot(reflect(-normalize(vec3(-.45,.75,.62)),N),V),0.),70.);
float a=f*.42+s*.35+.015;vec3 c=mix(vec3(.95,.72,.64),vec3(1.),s);gl_FragColor=vec4(c,a);}`}));
root.add(wall,amn);
// ---- day ron xoan: 1 tinh mach, 2 dong mach trong lop thach
const cordM=(col,op)=>new THREE.MeshPhongMaterial({color:col,specular:0x664444,shininess:50,transparent:op<1,opacity:op,depthWrite:op===1});
const cordG=new THREE.Group();root.add(cordG);
{const cr=new THREE.CatmullRomCurve3([V(3.12,-2.56,0),V(3.15,-2.28,0),V(3.12,-1.98,-.10),V(2.86,-1.74,-.36),V(2.44,-1.72,-.72),V(2.2,-1.98,-1.05),V(2.42,-2.2,-1.38),V(2.6,-2.1,-1.6)]);
const fr=cr.computeFrenetFrames(140,false),hx=(ph,r)=>{const a=[];for(let i=0;i<=140;i++){const u=i/140,p=cr.getPointAt(u),k=u*Math.PI*9+ph;a.push(p.addScaledVector(fr.normals[i],Math.cos(k)*r).addScaledVector(fr.binormals[i],Math.sin(k)*r));}return new THREE.CatmullRomCurve3(a);};
cordG.add(new THREE.Mesh(new THREE.TubeGeometry(hx(0,.034),200,.034,8),cordM(0x7a2436,1)));
for(const q of[2.1,4.2])cordG.add(new THREE.Mesh(new THREE.TubeGeometry(hx(q,.040),200,.019,7),cordM(0xc2453a,1)));
cordG.add(new THREE.Mesh(new THREE.TubeGeometry(cr,140,.088,14),cordM(0xf3cfc4,.42)));}
sc.add(new THREE.HemisphereLight(0xffe6da,0x3a1410,.75));const kl=new THREE.DirectionalLight(0xfff1e6,.85);kl.position.set(-.45,.75,.62);sc.add(kl);
// ---- hat li ti trong nuoc oi
{const p=[];for(let i=0;i<150;i++)p.push((Math.random()-.5)*4,(Math.random()-.4)*2.4,(Math.random()-.5)*2);
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));var dust=new THREE.Points(g,new THREE.PointsMaterial({color:0xffd9c8,size:.013,transparent:true,opacity:.35,depthWrite:false}));root.add(dust);}
let body=null,mode='free';
Promise.resolve().then(()=>{const s=atob(window.BE_B64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);window.BE_B64=null;return u.buffer;}).then(b=>{
const h=new DataView(b),n=h.getUint32(0,true),f=h.getUint32(4,true);let o=8;const g=new THREE.BufferGeometry();
const q=new Int16Array(b,o,n*4);o+=n*8;const p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)p[i*3+k]=q[i*4+k]/12000;
g.setAttribute('position',new THREE.BufferAttribute(p,3));
const nb=new THREE.InterleavedBuffer(new Int8Array(b,o,n*4),4);o+=n*4;g.setAttribute('normal',new THREE.InterleavedBufferAttribute(nb,3,0,true));
g.setAttribute('a1',new THREE.BufferAttribute(new Uint8Array(b,o,n*4),4,true));o+=n*4;
g.setAttribute('a2',new THREE.BufferAttribute(new Uint8Array(b,o,n*4),4,true));o+=n*4;
g.setIndex(new THREE.BufferAttribute(new Uint16Array(b,o,f*3),1));
body=new THREE.Mesh(g,skin);root.add(body);$('beLoad').remove();window.BE_READY=1;
}).catch(()=>{$('beLoad').textContent='Không tải được mô hình. Hãy tải lại trang.'});
let rY=0,rX=0,dist=7.4,auto=!rm,W=1,Hh=1;
function size(){W=el.clientWidth;Hh=el.clientHeight;rd.setSize(W,Hh);persp.aspect=W/Hh;persp.updateProjectionMatrix();}
const roB=new ResizeObserver(size);roB.observe(el);size();
function setMode(m){mode=m;const o=m==='us';el.classList.toggle('us',o);$('mFree').classList.toggle('on',!o);$('mUs').classList.toggle('on',o);$('beOp').parentElement.hidden=!o;$('beTools').hidden=o;
wall.visible=amn.visible=dust.visible=!o;if(o){rX=rY=0;U.op.value=$('beOp').value/100;}else{U.op.value=1;}cordG.visible=!o;}
$('mFree').onclick=()=>setMode('free');$('mUs').onclick=()=>setMode('us');
$('beOp').oninput=e=>{U.op.value=e.target.value/100;};
$('beSpin').onclick=()=>{auto=!auto;$('beSpin').classList.toggle('on',auto);};$('beSpin').classList.toggle('on',auto);
$('beWall').onclick=()=>{wall.visible=amn.visible=!wall.visible;$('beWall').classList.toggle('on',wall.visible);};
$('beFace').onclick=()=>{rY=-.18;rX=1.12;dist=5.4;auto=false;$('beSpin').classList.remove('on');};
$('beHome').onclick=()=>{rY=rX=0;dist=7.4;};
const pt=new Map();let pd=0;
el.addEventListener('pointerdown',e=>{if(mode==='us')return;pt.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId);});
el.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p)return;
if(pt.size===1){rY+=(e.clientX-p[0])*.009;rX=Math.max(-1.5,Math.min(1.5,rX+(e.clientY-p[1])*.009));}
p[0]=e.clientX;p[1]=e.clientY;
if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)dist=Math.max(3,Math.min(11,dist*pd/d));pd=d;}});
const upF=e=>{pt.delete(e.pointerId);pd=0;};el.addEventListener('pointerup',upF);el.addEventListener('pointercancel',upF);
el.addEventListener('wheel',e=>{if(mode==='us')return;e.preventDefault();dist=Math.max(3,Math.min(11,dist*(1+e.deltaY*.001)));},{passive:false});
let vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting;}).observe(el);
let t0=performance.now(),T=0,sw=0;
function draw(now){const dt=Math.min(.05,(now-t0)/1000);t0=now;T+=dt;
if(auto&&!pt.size&&mode==='free'){sw+=dt;}
const ph=(T*BPM/60)%1;U.pulse.value=rm?0:(ph<.3?Math.sin(ph/.3*Math.PI):0);U.t.value=T;U.amp.value=(mode==='us'||rm)?0:1;
$('beHb').style.opacity=.45+.55*U.pulse.value;
const o=mode==='us',ay=o?0:rY+Math.sin(sw*.35)*.55;root.rotation.set(o?0:rX,ay,0);root.updateMatrixWorld();U.mmw.value.copy(root.matrixWorld);
const cam=o?ortho:persp;if(!o)persp.position.set(0,.12,dist*Math.max(1,1.25/persp.aspect));
wall.material.uniforms.cz.value=-persp.position.z-.35;
rd.render(sc,cam);}
function loop(n){if(vis&&!window.BE_PAUSE)draw(n);requestAnimationFrame(loop);}
window.BE={draw,set:(a,b,d)=>{rY=a;rX=b;if(d)dist=d;auto=false;sw=0},mode:setMode};
setMode('free');requestAnimationFrame(loop);
}
