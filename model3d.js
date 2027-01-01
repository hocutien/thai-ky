// Mô hình phát triển theo tuần 7-40. Lưới từng tuần nằm trong tuan/t<tuần>.js, chỉ tải khi chọn tới.
{
const $=id=>document.getElementById(id),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=(a,b,x)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const D = {7:[12,'<1 g','Đầu to gần nửa thân, có chồi tay chân, đuôi phôi, tim phồng trước ngực.'],8:[16,'~1 g','Bàn tay dẹt như mái chèo, ngón bắt đầu tách. Đuôi thu nhỏ, phôi bắt đầu cựa.'],9:[23,'~2 g','Hết đuôi. Có mí mắt, vành tai, khuỷu tay, đầu gối. Ruột còn phồng ở gốc dây rốn, bình thường.'],10:[31,'~4 g','Hết giai đoạn phôi, gọi là thai. Đủ ngón tay chân. Làm được NIPT.'],11:[41,'~7 g','Xương cứng dần, thấy xương mũi. Đo được độ mờ da gáy.'],12:[54,'~14 g','Phản xạ mút, nắm tay. Ruột về hẳn trong bụng, thận tạo nước tiểu. Bánh nhau hoạt động.'],13:[70,'~23 g','Hết 3 tháng đầu, nguy cơ sảy giảm mạnh. Lưng duỗi thẳng hơn.'],14:[85,'~45 g','Cơ mặt biết nhăn, nheo. Bắt đầu mọc lông tơ.'],15:[100,'~70 g','Tay chân cân đối hơn, cử động nhiều.'],16:[116,'~100 g','Mắt cử động; cử động mạnh nhưng mẹ chưa cảm nhận được.'],17:[130,'~140 g','Bắt đầu tích mỡ dưới da, khung xương cứng hơn.'],18:[140,'~190 g','Siêu âm hình thái: tim 4 buồng, cột sống, não, thận, đủ ngón. Nghe được âm thanh.'],19:[152,'~240 g','Lớp chất gây trắng phủ da. Các giác quan phát triển mạnh.'],20:[256,'~300 g','Nửa chặng đường. Mẹ cảm nhận thai máy rõ hơn.'],21:[267,'~360 g','Nuốt nước ối, vị giác hình thành.'],22:[278,'~430 g','Có lông mày, móng tay; da còn nhăn và đỏ.'],23:[289,'~500 g','Phổi tập thở; nghe được giọng mẹ.'],24:[300,'~600 g','Mốc có thể sống nếu sinh non (cần hồi sức tích cực). Tầm soát đường huyết tuần 24–28.'],25:[346,'~660 g','Tóc mọc, bàn tay nắm chặt.'],26:[356,'~760 g','Mắt bắt đầu mở.'],27:[366,'~875 g','Hết 3 tháng giữa. Ngủ và thức theo chu kỳ.'],28:[376,'~1,0 kg','Vào 3 tháng cuối. Mở mắt, chớp mắt; tích mỡ nhanh.'],29:[386,'~1,15 kg','Đạp mạnh, mẹ thấy rõ.'],30:[399,'~1,3 kg','Não lớn nhanh, bắt đầu có nếp nhăn não.'],31:[411,'~1,5 kg','Tăng cân nhanh. Nhiều thai bắt đầu quay đầu xuống.'],32:[424,'~1,7 kg','Móng chân hoàn chỉnh; phần lớn thai đã hoặc đang quay đầu.'],33:[437,'~1,9 kg','Xương sọ còn mềm để dễ chui qua đường sinh.'],34:[450,'~2,1 kg','Phổi gần hoàn thiện.'],35:[462,'~2,4 kg','Tử cung chật dần; thai xoay, ưỡn nhiều hơn đạp.'],36:[474,'~2,6 kg','Đa số đã quay đầu và tụt dần xuống khung chậu.'],37:[486,'~2,9 kg','Đủ tháng sớm.'],38:[498,'~3,1 kg','Phổi trưởng thành; có thể sinh bất kỳ lúc nào.'],39:[507,'~3,3 kg','Đủ tháng; mỡ dưới da dày, da hồng mịn.'],40:[512,'~3,4 kg','Ngày dự sinh.']};
const lmp=(()=>{const[y,m,d]=window.THAI.lmp.split('-').map(Number);return new Date(y,m-1,d);})();
const fd=w=>{const d=new Date(lmp);d.setDate(d.getDate()+w*7);return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();};
const nowW=cl(7,40,Math.floor((window.GA_DAYS||63)/7));
const NOISE=`
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1+3.)*.28+ns(p*4.3+7.)*.17;}`;
const LIGHT=`
vec3 tone(vec3 c){c*=1.05;return pow(clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.),vec3(1./2.2));}`;
const el=$('w3d'),rd=new THREE.WebGLRenderer({antialias:true,alpha:true});rd.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(rd.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,60),root=new THREE.Group(),turnG=new THREE.Group();sc.add(root);root.add(turnG);
const U={t:{value:0},pulse:{value:0},amp:{value:rm?0:1},tr:{value:1},red:{value:0},pale:{value:0},mmw:{value:new THREE.Matrix4()}};
const skin=new THREE.ShaderMaterial({uniforms:U,vertexShader:`
attribute vec4 a1;attribute vec4 a2;uniform float t,pulse,amp;varying vec3 vN,vP,vO;varying vec4 va,vb;
void main(){vec3 p=position;va=a1;vb=a2;vO=p;float s=sign(p.z+.0001);
p+=a2.y*amp*vec3(.035*sin(t*.9+s*1.3),.028*sin(t*1.2+s*.8),.02*sin(t*.7+s));p+=normal*a2.x*pulse*.016;
vec4 q=modelViewMatrix*vec4(p,1.);vP=q.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*q;}`,
fragmentShader:NOISE+LIGHT+`
uniform float t,pulse,tr,red,pale;uniform mat4 mmw;varying vec3 vN,vP,vO;varying vec4 va,vb;
float bm(vec3 q){return ns(q)+.5*ns(q*2.7);}
void main(){
vec3 V=normalize(-vP),N=normalize(vN);float ao=va.x,th=va.y,ey=va.z,lv=va.w,lip=vb.z,hr=vb.w;
vec3 q=vO*22.;float n0=bm(q);vec3 g=vec3(bm(q+vec3(.2,0,0))-n0,bm(q+vec3(0,.2,0))-n0,bm(q+vec3(0,0,.2))-n0);
vec3 q2=vO*vec3(70.,16.,70.);float h0=ns(q2);vec3 gh=vec3(ns(q2+vec3(.4,0,0))-h0,ns(q2+vec3(0,.4,0))-h0,ns(q2+vec3(0,0,.4))-h0);
N=normalize(N-mat3(viewMatrix)*mat3(mmw)*(g*mix(.16,.09,pale)*(1.-ey)*(1.-hr)+gh*hr*.55));
vec3 vS=vO+9.;float w1=fb(vS*2.3),w2=fb(vS*2.3+11.);
float r1=abs(fb(vS*3.1+vec3(w1,w2,w1)*1.3)-.5),r2=abs(fb(vS*6.5+vec3(w2,w1,w2)*1.1+5.)-.5);
float ves=(1.-smoothstep(0.,.030,r1))*.9+(1.-smoothstep(0.,.020,r2))*.5;ves*=smoothstep(.38,.66,fb(vS*2.2+2.))*smoothstep(.2,.6,th);
vec3 alb=mix(vec3(.70,.30,.22),vec3(.50,.15,.11),smoothstep(.25,.75,fb(vS*3.4)));
alb=mix(alb,vec3(.54,.13,.10),red*.6);
alb=mix(alb,mix(vec3(.69,.37,.265),vec3(.60,.265,.20),smoothstep(.3,.7,fb(vS*2.6))),pale);
alb=mix(alb,vec3(.42,.07,.075),ves*mix(.10,.60,tr));
alb=mix(alb,vec3(.30,.05,.04),lv*.55*tr);alb=mix(alb,vec3(.60,.03,.03),vb.x*tr*(.42+.25*pulse));
alb=mix(alb,vec3(.88,.52,.42),vb.y*.35*tr);alb=mix(alb,vec3(.72,.20,.19),lip*.60);
alb=mix(alb,vec3(.12,.055,.055),ey*.82);alb=mix(alb,mix(vec3(.085,.05,.035),vec3(.17,.10,.065),h0),hr*.88);
vec3 L1=normalize(vec3(-.45,.75,.62)),L2=normalize(vec3(.8,.15,.45)),L3=normalize(vec3(.15,-.35,-.92)),wr=vec3(.42,.20,.14);
vec3 d1=clamp((dot(N,L1)+wr)/(1.+wr),0.,1.);d1*=d1*.35+.65;vec3 d2=clamp((dot(N,L2)+wr)/(1.+wr),0.,1.);
vec3 amb=mix(vec3(.20,.075,.055),vec3(.34,.25,.23),N.y*.5+.5);
vec3 c=alb*(d1*vec3(1.06,.93,.84)*mix(.42,1.,ao)+d2*vec3(.42,.24,.19)+amb*mix(ao*ao,ao,.45)*1.15);
float thin=1.-th,back=pow(clamp(dot(-V,normalize(L3+N*.35))*.5+.5,0.,1.),2.);
c+=vec3(1.05,.28,.15)*thin*thin*(.20+.55*back)*(.4+.6*ao)*(1.-ey)*(1.-hr)*mix(.35,1.,tr);c+=vec3(.55,.10,.05)*(1.-ao)*.10*(1.-hr);
c+=vec3(1.,.55,.42)*pow(1.-clamp(dot(N,V),0.,1.),3.2)*.30*ao*(1.-hr*.7);
vec3 H1=normalize(L1+V),H2=normalize(L2+V);float gls=mix(.65,1.2,ns(vO*30.));
c+=vec3(1.,.95,.9)*(pow(max(dot(N,H1),0.),48.)*.18*gls+pow(max(dot(N,H1),0.),12.)*.05+pow(max(dot(N,H2),0.),30.)*.05)*ao;
c+=vec3(1.)*ey*pow(max(dot(N,H1),0.),90.)*.16;gl_FragColor=vec4(tone(c),1.);}`});
const memV=`varying vec3 vN,vP,vO;void main(){vO=position;vec4 q=modelViewMatrix*vec4(position,1.);vP=q.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*q;}`;
const cz={value:-9};
const wall=new THREE.Mesh(new THREE.SphereGeometry(1,72,54),new THREE.ShaderMaterial({uniforms:{cz},side:THREE.DoubleSide,vertexShader:memV,fragmentShader:NOISE+LIGHT+`uniform float cz;varying vec3 vN,vP,vO;
void main(){if(vP.z>cz)discard;vec3 N=normalize(vN),V=normalize(-vP);if(dot(N,V)<0.)N=-N;vec3 o=vO*2.2+20.;float a=fb(o*3.2),b=fb(o*9.+a*2.),vs=1.-smoothstep(0.,.03,abs(fb(o*1.7+a)-.5));
vec3 c=mix(vec3(.20,.035,.025),vec3(.52,.16,.11),b*a*2.2);c=mix(c,vec3(.20,.01,.015),vs*.6);c*=(.32+.68*max(dot(N,normalize(vec3(-.3,.8,.5))),0.))*(.55+.6*b);gl_FragColor=vec4(tone(c*.85),1.);}`}));
const amn=new THREE.Mesh(new THREE.SphereGeometry(1,64,48),new THREE.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:memV,fragmentShader:`varying vec3 vN,vP,vO;
void main(){vec3 N=normalize(vN),V=normalize(-vP);float f=pow(1.-abs(dot(N,V)),2.6),s=pow(max(dot(reflect(-normalize(vec3(-.45,.75,.62)),N),V),0.),70.);gl_FragColor=vec4(mix(vec3(.95,.72,.64),vec3(1.),s),f*.40+s*.28+.012);}`}));
root.add(wall,amn);
const M=(c,o)=>new THREE.MeshPhongMaterial({color:c,specular:0x664444,shininess:45,transparent:o<1,opacity:o,depthWrite:o===1});
const mV=M(0x7a2436,1),mA=M(0xc2453a,1),mJ=M(0xf3cfc4,.42),mY=M(0xcf9f6e,.72);
sc.add(new THREE.HemisphereLight(0xffe6da,0x3a1410,.75));const kl=new THREE.DirectionalLight(0xfff1e6,.85);kl.position.set(-.45,.75,.62);sc.add(kl);
const extra=new THREE.Group();turnG.add(extra);
let body=null,cur=0,want=0,showSac=true;const cache=new Map(),wait={};
window.BEW=(w,b)=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);cache.set(w,decode(fflate.gunzipSync(u).buffer));if(wait[w])wait[w]();};
function decode(b){const h=new DataView(b),n=h.getUint32(0,true),f=h.getUint32(4,true),m=[];for(let i=0;i<6;i++)m.push(h.getFloat32(8+i*4,true));let o=32;
const p=new Float32Array(n*3);for(let k=0;k<3;k++){let v=0;for(let i=0;i<n;i++,o+=2){v+=h.getInt16(o,true);p[i*3+k]=v/9000;}}
const a=[new Uint8Array(n*4),new Uint8Array(n*4)];for(let j=0;j<8;j++){const t=a[j>>2],k=j&3,s=new Uint8Array(b,o,n);for(let i=0;i<n;i++)t[i*4+k]=s[i];o+=n;}
const x=new Uint32Array(f*3);let v=0;for(let i=0;i<f;i++){v+=h.getInt32(o+i*4,true);x[i*3]=v;x[i*3+1]=v+h.getInt32(o+(f+i)*4,true);x[i*3+2]=v+h.getInt32(o+(2*f+i)*4,true);}
let vol=0;for(let i=0;i<f*3;i+=3){const A=x[i]*3,B=x[i+1]*3,C=x[i+2]*3;vol+=p[A]*(p[B+1]*p[C+2]-p[B+2]*p[C+1])-p[A+1]*(p[B]*p[C+2]-p[B+2]*p[C])+p[A+2]*(p[B]*p[C+1]-p[B+1]*p[C]);}
if(vol<0)for(let i=0;i<f*3;i+=3){const q=x[i+1];x[i+1]=x[i+2];x[i+2]=q;}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setIndex(new THREE.BufferAttribute(x,1));g.computeVertexNormals();
g.setAttribute('a1',new THREE.BufferAttribute(a[0],4,true));g.setAttribute('a2',new THREE.BufferAttribute(a[1],4,true));return{g,ub:V(m[0],m[1],m[2]),hd:V(m[3],m[4],0)};}
function load(w){return cache.has(w)?Promise.resolve():new Promise((ok,no)=>{wait[w]=ok;const s=document.createElement('script');s.src='tuan/t'+w+'.js';s.onerror=()=>{s.remove();no();};s.onload=()=>s.remove();document.head.appendChild(s);});}
function info(w){const d=D[w];$('wkOut').textContent='Tuần '+w+(w===nowW?' (hiện tại)':'');$('lenL').textContent=w<20?'Chiều dài đầu mông':'Chiều dài đầu gót';
$('mLen').textContent=d[0]<100?d[0]+' mm':(d[0]/10).toFixed(1).replace('.',',')+' cm';$('mWt').textContent=d[1];$('mNote').textContent='Tuần '+w+' bắt đầu '+fd(w)+' ('+window.GA_MONTHS((()=>{const d=new Date(lmp);d.setDate(d.getDate()+w*7);return d;})())+'). '+d[2];
$('mGrid').textContent='Mỗi tuần đều được phóng cho vừa khung nên nhìn to bằng nhau; kích thước thật là số ở trên (trung bình chuẩn).'+(w>=31?' Từ tuần 31 mô hình quay dần đầu xuống.':'');}
function show(w){const c=cache.get(w);cur=w;
if(!body){body=new THREE.Mesh(c.g,skin);turnG.add(body);}else body.geometry=c.g;
U.tr.value=w<12?1:w<20?mix(1,.75,(w-12)/8):mix(.75,.08,cl(0,1,(w-20)/12));U.red.value=cl(0,1,(w-15)/6)*(1-cl(0,1,(w-24)/6));U.pale.value=cl(0,1,(w-22)/12);
const fl=w>=33?-1:1;turnG.rotation.set(0,fl<0?Math.PI:0,Math.PI*cl(0,1,(w-30)/6)*fl);
while(extra.children.length){const o=extra.children.pop();o.geometry.dispose();}
const u=c.ub,add=(g,m)=>extra.add(new THREE.Mesh(g,m)),r=mix(.085,.062,cl(0,1,(w-8)/20));
const S=w<=11?[1.95,2.1,1.7]:[mix(1.85,1.62,cl(0,1,(w-12)/28)),mix(2.0,1.78,cl(0,1,(w-12)/28)),mix(1.6,1.28,cl(0,1,(w-12)/28))];
amn.scale.set(...S);wall.scale.set(S[0]*1.07,S[1]*1.07,S[2]*1.12);
const e=V(-.25,-.35,-S[2]*.93*fl),cr=new THREE.CatmullRomCurve3([u,u.clone().add(V(.22,-.02,.0)),u.clone().add(V(.36,.02,-.30*fl)),V(Math.min(u.x+.30,S[0]*.70),u.y-.10,-S[2]*.52*fl),V(.35,-.55,-S[2]*.80*fl),e]);
const F=cr.computeFrenetFrames(140,false),hx=(p0,q)=>{const a=[];for(let i=0;i<=140;i++){const k=i/140,p=cr.getPointAt(k),t=k*Math.PI*10+p0;a.push(p.addScaledVector(F.normals[i],Math.cos(t)*q).addScaledVector(F.binormals[i],Math.sin(t)*q));}return new THREE.CatmullRomCurve3(a);};
add(new THREE.TubeGeometry(hx(0,r*.39),180,r*.39,8),mV);for(const q of[2.1,4.2])add(new THREE.TubeGeometry(hx(q,r*.46),180,r*.22,7),mA);add(new THREE.TubeGeometry(cr,120,r,14),mJ);
if(w<=11){const yr=mix(.27,.14,(w-7)/4),yp=V(1.25,-1.15,.35);const g=new THREE.SphereGeometry(yr,32,24);g.translate(yp.x,yp.y,yp.z);add(g,mY);
add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([u.clone().add(V(.05,0,.02)),V(u.x+.3,-.9,.25),yp]),40,.018,8),mY);}
$('w3dMsg').hidden=true;window.W3_READY=w;
if(!window.BE_PAUSE)for(const k of[w+1,w-1])if(k>=7&&k<=40)load(k).catch(()=>{});
for(const k of[...cache.keys()])if(Math.abs(k-w)>4){cache.get(k).g.dispose();cache.delete(k);}}
let tm=0;function pick(w){want=w;info(w);clearTimeout(tm);tm=setTimeout(()=>{if(!cache.has(w)){$('w3dMsg').textContent='Đang tải tuần '+w+'…';$('w3dMsg').hidden=false;}
load(w).then(()=>{if(want===w)show(w);}).catch(()=>{if(want===w){$('w3dMsg').textContent='Không tải được tuần '+w+'. Kéo thanh trượt để thử lại.';$('w3dMsg').hidden=false;}});},cache.has(w)?0:120);}
const wk=$('wk');wk.value=nowW;wk.oninput=()=>pick(+wk.value);
let rY=-.55,rX=.08,dist=7.6,auto=!rm,sw=0,W=1,H=1;
new ResizeObserver(()=>{W=el.clientWidth;H=el.clientHeight;rd.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix();}).observe(el);
$('bRot').classList.toggle('on',auto);$('bRot').onclick=()=>{auto=!auto;$('bRot').classList.toggle('on',auto);};
$('bSac').onclick=()=>{showSac=!showSac;wall.visible=amn.visible=showSac;$('bSac').classList.toggle('on',showSac);};
$('bNow').onclick=()=>{wk.value=nowW;rY=-.55;rX=.08;dist=7.6;sw=0;pick(nowW);};
const pt=new Map();let pd=0;
el.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId);});
el.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p)return;if(pt.size===1){rY+=(e.clientX-p[0])*.009;rX=cl(-1.4,1.4,rX+(e.clientY-p[1])*.009);}p[0]=e.clientX;p[1]=e.clientY;
if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)dist=cl(3.2,11,dist*pd/d);pd=d;}});
const up=e=>{pt.delete(e.pointerId);pd=0;};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
el.addEventListener('wheel',e=>{e.preventDefault();dist=cl(3.2,11,dist*(1+e.deltaY*.001));},{passive:false});
let vis=false,t0=performance.now(),T=0,begun=false;
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;if(vis&&!begun){begun=true;pick(+wk.value);}},{rootMargin:'300px'}).observe(el);
function draw(n){const dt=Math.min(.05,(n-t0)/1000);t0=n;T+=dt;if(auto&&!pt.size)sw+=dt;
const bpm=mix(170,140,cl(0,1,(cur-9)/20)),ph=(T*bpm/60)%1;U.pulse.value=rm?0:(ph<.3?Math.sin(ph/.3*Math.PI):0);U.t.value=T;
root.rotation.set(rX,rY+Math.sin(sw*.35)*.6,0);root.updateMatrixWorld(true);if(body)U.mmw.value.copy(body.matrixWorld);
cam.position.set(0,.05,dist*Math.max(1,1.05/cam.aspect));cz.value=-cam.position.z-.35;rd.render(sc,cam);}
info(nowW);
function loop(n){if(vis&&!window.BE_PAUSE)draw(n);requestAnimationFrame(loop);}
window.W3={draw,go:(w,a,b,d)=>{rY=a;rX=b;dist=d;auto=false;sw=0;wk.value=w;want=w;info(w);return load(w).then(()=>show(w));}};
requestAnimationFrame(loop);
}
