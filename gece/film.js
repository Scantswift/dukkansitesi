/* Yan yana iki dükkân: müşteri birine gelir, öbürüne gider; sonra aynı gece siteyle baştan oynar. */
(async()=>{
const $=i=>document.getElementById(i),SK=document.body.dataset.sektor,D=window.SEKTORLER[SK],KIM=window.KIM,AD=KIM.ad||'Dükkânınız',TEL='905419722563';
const ornek='../../ornek/'+SK+'/'+KIM.q;
// ---- sayfa metni (3D açılmasa da çalışır)
document.title=KIM.ad?KIM.ad+' için hazırlandı':'Dükkânınız için';
document.querySelectorAll('[data-t]').forEach(e=>{const k=e.dataset.t;e.textContent=k=='ad'?AD:k=='adicin'?(KIM.ad?KIM.ad+' için':'Dükkânınız için'):D[k]});
document.querySelectorAll('[data-ornek]').forEach(e=>e.href=ornek);$('cerceve').dataset.src=ornek;
$('wa').href='https://wa.me/'+TEL+'?text='+encodeURIComponent('Merhaba, '+(KIM.ad?KIM.ad+' için hazırladığınız siteye baktım':'örnek siteye baktım')+'. Bilgi almak istiyorum.');
document.body.style.setProperty('--uz',AD.length>26?.62:AD.length>18?.76:AD.length>12?.9:1);
if(!KIM.ad)document.querySelector('#gun h2').textContent='Günaydın.';$('gelen').innerHTML='';D.gel.forEach((m,i)=>{const d=document.createElement('div');d.innerHTML='<b></b><span></span><time></time>';d.children[0].textContent=['Yeni mesaj','Yeni mesaj','Yeni mesaj'][i];d.children[1].textContent=m;d.children[2].textContent=['23:52','00:18','07:41'][i];$('gelen').append(d)});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){$('cerceve').src=$('cerceve').dataset.src;o.disconnect()}},{rootMargin:'900px'}).observe($('cerceve'));
const duz=()=>{document.body.classList.add('duz')};
const T=window.THREE,S=window.SAHNE,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),io=x=>(x=cl(x),x*x*(3-2*x)),ara=(p,a,b)=>io((p-a)/(b-a)),lin=(p,a,b)=>cl((p-a)/(b-a)),mx=(a,b,u)=>a+(b-a)*u;
const yuk=v=>$('yuk').firstElementChild.style.setProperty('--o',v+'%');
let rd;try{if(!T||!S)throw 0;rd=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch(e){duz();return}
rd.outputColorSpace=T.LinearSRGBColorSpace;$('c').addEventListener('webglcontextlost',e=>{e.preventDefault();duz()});
// ---- sabit sahne
const ham=Uint8Array.from(atob(S.veri),c=>c.charCodeAt(0)).buffer,dv=new DataView(ham),nc=dv.getUint32(0,true),nv=dv.getUint32(4,true);
const C=new Uint16Array(ham,8,nc*6),P=new Int16Array(ham,8+nc*12,nv*3),K=new Uint8Array(ham,8+nc*12+nv*6,nc*5);
const pos=new Float32Array(nv*3),uv=new Float32Array(nv*2),col=new Uint8Array(nv*3),em=new Float32Array(nv),idx={};
const gi=g=>g<0?11:g<6?g:g==8?6:g==9?7:g<13?8+(g-10):g<26?g-20:11;
let b=0;for(let c=0;c<nc;c++){const[nu,nw,x,y,w,h]=C.subarray(c*6,c*6+6),k=c*5,g=K[k+3]-1,dy=K[k+4],ad=g==30?'zemin':dy?'k'+dy:'ana',I=idx[ad]||(idx[ad]=[]);
 for(let j=0;j<=nw;j++)for(let i=0;i<=nu;i++){const v=b+j*(nu+1)+i;pos[v*3]=P[v*3]/300;pos[v*3+1]=P[v*3+2]/300;pos[v*3+2]=-P[v*3+1]/300;uv[v*2]=(x+.5+i/nu*(w-1))/2048;uv[v*2+1]=(y+.5+j/nw*(h-1))/2048;col.set(K.subarray(k,k+3),v*3);em[v]=gi(g)}
 for(let j=0;j<nw;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i;I.push(a,a+1,a+nu+2,a,a+nu+2,a+nu+1)}
 b+=(nu+1)*(nw+1)}
const at={position:new T.BufferAttribute(pos,3),uv:new T.BufferAttribute(uv,2),renk:new T.BufferAttribute(col,3,true),em:new T.BufferAttribute(em,1)};
const geo=i=>{const g=new T.BufferGeometry();for(const k in at)g.setAttribute(k,at[k]);g.setIndex(new T.BufferAttribute(new Uint32Array(i),1));return g};
yuk(35);let n=0;
const tek=await Promise.all([0,1].map(i=>new Promise((ok,no)=>new T.TextureLoader().load(`isik${i}.webp`,t=>{t.generateMipmaps=false;t.minFilter=t.magFilter=T.LinearFilter;t.flipY=true;t.colorSpace=T.NoColorSpace;yuk(35+ ++n*25);ok(t)},0,no))));
await Promise.all([`40px ${D.f}`,'900 40px Bsd','700 40px Fig'].map(f=>document.fonts.load(f,'Şığ')));yuk(92);
const V=(x,y,z)=>new T.Vector3(x,y,z),hx=h=>{const c=new T.Color().setStyle(h,T.SRGBColorSpace);return V(c.r,c.g,c.b)};
const U={t0:{value:tek[0]},t1:{value:tek[1]},e0:{value:V(...S.en[0])},e1:{value:V(...S.en[1])},gok:{value:V()},lam:{value:V()},gun:{value:V()},amp:{value:V()},d:{value:[V(),V()]},uem:{value:Array.from({length:12},()=>V())},sis:{value:V()},sisY:{value:.02},z:{value:0},poz:{value:1},yans:{value:null},ek:{value:new T.Vector2()},islak:{value:1},dis:{value:2},koy:{value:0}};
const ton=`vec3 ton(vec3 x){x*=poz;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}`;
const ORT=`precision highp float;uniform sampler2D t0,t1;uniform vec3 e0,e1,gok,lam,gun,amp,sis;uniform vec3 d[2];uniform float sisY,poz,z,dis;varying vec2 vu;varying vec3 vr,ve,vw;varying float vd;${ton}
vec3 isik(vec2 u){vec3 a=pow(texture2D(t0,u).rgb,vec3(2.2))*e0,b=pow(texture2D(t1,u).rgb,vec3(2.2))*e1;float o=1.+dis*step(.02,vw.z);return a.r*gok+a.g*lam+a.b*gun+(b.r*d[0]+b.g*d[1])*o+b.b*amp;}
vec3 sisle(vec3 c){float f=1.-exp(-pow(max(vd-14.,0.)*sisY,1.5));return mix(c,sis,f);}`;
const VS=`uniform vec3 uem[12];uniform float koy;attribute vec3 renk;attribute float em;varying vec2 vu;varying vec3 vr,ve,vw;varying float vd;
void main(){vec3 p=position;p.y+=koy;vec4 w=modelMatrix*vec4(p,1.);vw=vec3(w.x,p.y,w.z);vu=vec2(uv.x,1.-uv.y);vr=pow(renk,vec3(2.2));int i=int(em+.5);ve=vec3(0.);for(int k=0;k<12;k++)if(k==i)ve=uem[k];vec4 m=viewMatrix*w;vd=-m.z;gl_Position=projectionMatrix*m;}`;
const anaM=new T.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:ORT+`void main(){gl_FragColor=vec4(ton(sisle(vr*isik(vu)+vr*ve)),1.);}`,side:T.DoubleSide});
const zemM=new T.ShaderMaterial({uniforms:U,vertexShader:VS,side:T.DoubleSide,fragmentShader:ORT+`uniform sampler2D yans;uniform vec2 ek;uniform float islak;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=vw.xz*vec2(2.5,3.6);float s=floor(q.y);q.x+=mod(s,2.)*.5+h(vec2(s,3.))*.2;vec2 id=vec2(floor(q.x),s),f=fract(q)-.5;float yak=clamp(1.-(vd-8.)/20.,0.,1.);float r=length(max(abs(f)-vec2(.32,.29),0.));float der=smoothstep(.09,.19,r);
float su=smoothstep(.42,.66,n(vw.xz*.5)*.7+n(vw.xz*1.6)*.3)*islak;vec3 alb=vr*.62*mix(1.,(.66+.44*h(id))*(1.-.55*der),yak);
vec2 g=(vec2(h(id+7.),h(id+3.))-.5)*.022+f*.016*(1.-der);g*=yak*(1.-su*.93);g+=su*.0028*vec2(sin(vw.x*31.+z*3.)*sin(vw.z*23.-z*2.),sin(vw.z*29.+z*4.));
vec2 e=gl_FragCoord.xy/ek;vec3 y=texture2D(yans,e+g).rgb*.5+.25*(texture2D(yans,e+g*1.8+vec2(0.,.010)).rgb+texture2D(yans,e-g*.8+vec2(0.,.020)).rgb);y=pow(y,vec3(2.2));
vec3 bk=normalize(cameraPosition-vec3(vw.x,0.,vw.z));float fr=.12+.88*pow(1.-clamp(bk.y,0.,1.),2.6);float k=islak*mix(.72*(1.-.6*der*yak),1.35,su)*mix(.45,1.,fr);
vec3 o=ton(sisle(alb*isik(vu)*(1.-.4*su)));o=pow(o,vec3(2.2))+y*k;gl_FragColor=vec4(pow(o,vec3(1./2.2)),1.);}`});
const kepM=()=>new T.ShaderMaterial({uniforms:{...U,koy:{value:0}},vertexShader:VS,side:T.DoubleSide,fragmentShader:ORT+`void main(){if(vw.y>2.5)discard;float s=.72+.28*sin(vw.y*64.4);gl_FragColor=vec4(ton(sisle(vr*s*(isik(vu)+gok*.10))),1.);}`});
const sc=new T.Scene(),kok=new T.Group();sc.add(kok);const ekle=(g,m)=>{const o=new T.Mesh(g,m);o.frustumCulled=false;kok.add(o);return o};
ekle(geo(idx.ana),anaM);const zem=ekle(geo(idx.zemin),zemM),kep=[1,2].map(i=>ekle(geo(idx['k'+i]),kepM()));
const gokM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{a:{value:V()},b:{value:V()},c:{value:V()},yil:{value:1},s:{value:0}},vertexShader:`varying vec3 v;void main(){v=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4((modelMatrix*vec4(position,0.)).xyz,1.);gl_Position=p.xyww;}`,
fragmentShader:`precision highp float;varying vec3 v;uniform vec3 a,b,c;uniform float yil,s;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 d=normalize(v);float y=abs(d.y);vec3 k=mix(b,a,pow(clamp(y*1.9,0.,1.),.55));float g=max(dot(d,normalize(vec3(-.5,.12,-1.))),0.);k+=c*(pow(g,5.)*.55+pow(g,60.)*.9)*s;vec3 q=floor(d*190.);float r=h(q);k+=step(.9968,r)*yil*(.35+.65*h(q+3.))*smoothstep(.05,.3,y);gl_FragColor=vec4(pow(k,vec3(1./2.2)),1.);}`});
const gk=new T.Mesh(new T.SphereGeometry(1,40,24),gokM);gk.frustumCulled=false;gk.renderOrder=-1;kok.add(gk);
// ---- tabelalar
const levM=(tx,o={})=>new T.ShaderMaterial({transparent:!!o.say,depthWrite:!o.say,side:T.DoubleSide,uniforms:{t:{value:tx},k:{value:0},los:{value:o.los??.06}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;varying vec2 u;uniform sampler2D t;uniform float k,los;void main(){vec4 c=texture2D(t,u);gl_FragColor=vec4(c.rgb*mix(los,1.,k),c.a);if(c.a<.02)discard;}`});
const tuval=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.anisotropy=8;t.colorSpace=T.NoColorSpace;t.ciz=(...a)=>{x.clearRect(0,0,w,h);f(x,...a);t.needsUpdate=true};return t};
const yaz=(x,s,fnt,b,X,Y,mw,hiza='center')=>{x.font=fnt.replace('#',b);while(x.measureText(s).width>mw&&b>14){b-=2;x.font=fnt.replace('#',b)}x.textAlign=hiza;x.textBaseline='middle';const m=x.measureText(s);x.fillText(s,X,Y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);return b};
const yuv=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
const bol=s=>{if(s.length<17)return[s];const w=s.split(' ');let e=1e9,r=[s];for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),m=Math.max(a.length,c.length);if(m<e){e=m;r=[a,c]}}return r};
const TBL=s=>D.f=='Bun'?s.toLocaleUpperCase('tr'):s,FT=`#px ${D.f}`,neonT=(renk,ic)=>tuval(2048,540,(x,s)=>{const L=bol(s);x.lineJoin='round';const ciz=()=>L.map((l,i)=>yaz(x,l,FT,L.length>1?200:290,1024,L.length>1?160+i*225:270,1860));x.fillStyle=x.shadowColor=renk;x.shadowBlur=70;ciz();x.shadowBlur=28;ciz();x.shadowBlur=0;x.fillStyle=ic;ciz()});
const zn=tuval(64,8,x=>{x.fillStyle='#101c1d';x.fillRect(0,0,64,8)});zn.ciz();
const XA=-2.24,XB=2.24,tab=[[XA,neonT('#ff3d6e','#fff0f2'),AD],[XB,neonT('#19c9c0','#effffd'),'Yan '+D.tur]].map(([x,t,s],i)=>{t.ciz(TBL(s));const m=levM(t,{say:1,los:i?.2:.46});for(const[w,h,mm,z,ro]of[[4.05,1.0,levM(zn,{los:1}),.15,0],[3.8,1.0,m,.185,5]]){const o=new T.Mesh(new T.PlaneGeometry(w,h),mm);o.position.set(x,3.355,z);o.renderOrder=ro;kok.add(o)}return m});
// ---- insanlar
const birles=L=>{const p=[],no=[],c=[];L.forEach(([g,r,m])=>{g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);p.push(...g.attributes.position.array);no.push(...g.attributes.normal.array);const q=new T.Color().setStyle(r,T.SRGBColorSpace);for(let i=0;i<g.attributes.position.count;i++)c.push(q.r,q.g,q.b)});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(no,3));g.setAttribute('renk',new T.Float32BufferAttribute(c,3));return g};
const M4=(x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(sx,sy,sz));
const top=(r,x,y,z,sx=1,sy=1,sz=1,n=20)=>[new T.SphereGeometry(r,n,Math.round(n*.7)),0,M4(x,y,z,sx,sy,sz)],kap=(r,l,x,y,z,rx=0,rz=0)=>[new T.CapsuleGeometry(r,l,5,12),0,M4(x,y,z,1,1,1,rx,0,rz)],R_=(a,r)=>(a[1]=r,a);
const insU={...U,ph:{value:0},sak:{value:1}};
const insM=o=>new T.ShaderMaterial({uniforms:{...U,ph:{value:0},sak:{value:1},phY:{value:V()},...o},vertexShader:`attribute vec3 renk;varying vec3 vr,vn,vw;varying float vd;void main(){vr=renk;vec4 w=modelMatrix*vec4(position,1.);vw=w.xyz;vn=normalize(mat3(modelMatrix)*normal);vec4 m=viewMatrix*w;vd=-m.z;gl_Position=projectionMatrix*m;}`,
fragmentShader:`precision highp float;varying vec3 vr,vn,vw;varying float vd;uniform vec3 gok,lam,gun,amp,phY;uniform vec3 d[2];uniform float ph,sak,poz;${ton}
vec3 nk(vec3 n,vec3 p,vec3 c,float g,float s){vec3 l=p-vw;float q=dot(l,l);return c*g*(s+(1.-s)*max(dot(n,l*inversesqrt(q)),0.))/(1.+q*.42);}
void main(){if(sak<.999&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.0058))))>sak)discard;vec3 n=normalize(vn);if(!gl_FrontFacing)n=-n;
vec3 e=gok*(.62+.38*n.y)*1.15+gun*max(dot(n,normalize(vec3(-13.,15.,20.))),0.)*.32;
e+=nk(n,vec3(-4.2,3.7,1.7),lam,5.2,.18)+nk(n,vec3(4.2,3.7,1.7),lam,5.2,.18)+nk(n,vec3(-2.24,1.7,.2),d[0],7.,.12)+nk(n,vec3(2.24,1.7,.2),d[1],7.,.12)+nk(n,vec3(-2.4,4.4,1.5),amp,2.2,.25)+nk(n,vec3(2.4,4.4,1.5),amp,2.2,.25);
e+=ph*vec3(.55,.85,1.)*1.5*max(dot(n,normalize(phY-vw)),0.)/(1.+30.*dot(phY-vw,phY-vw));
vec3 v=normalize(cameraPosition-vw);float r=pow(1.-max(dot(n,v),0.),3.);e+=(gok*.9+lam*.10)*r;e*=.55+.45*smoothstep(-.1,.9,vw.y);gl_FragColor=vec4(ton(vr*e),1.);}`});
const golT=tuval(128,128,x=>{const g=x.createRadialGradient(64,64,6,64,64,62);g.addColorStop(0,'#000000b0');g.addColorStop(1,'#00000000');x.fillStyle=g;x.fillRect(0,0,128,128)});golT.ciz();const golM=new T.MeshBasicMaterial({map:golT,transparent:true,depthWrite:false,toneMapped:false});
const telG=new T.BoxGeometry(.105,.2,.016),isM=new T.MeshBasicMaterial({color:0xd8f1ff});
function adam(o){const g=new T.Group(),m=insM(),ten=o.ten||'#e8b48c',w=[];const L=(p,r)=>new T.LatheGeometry(p.map(([a,y])=>new T.Vector2(a,y)),22);
 const et=o.uzun?.40:.60;w.push([L([[.001,et],[o.uzun?.255:.215,et],[.225,.78],[.215,1.0],[.215,1.14],[.17,1.26],[.075,1.335],[.001,1.34]]),o.ust,M4(0,0,0,1,1,.80)]);
 w.push(R_(kap(.055,.06,0,1.36,0),ten),R_(top(.172,0,1.535,0,1,1.06,1),ten),R_(top(.028,0,1.52,.172),ten));for(const s of[-1,1])w.push(R_(top(.034,s*.168,1.53,-.005,.6,1,1),ten),R_(top(.017,s*.062,1.555,.157,1,1.25,.6),'#1b1512'),R_(top(.024,s*.105,1.498,.128,1,.6,.5),o.yan||'#dc9079'));
 w.push([new T.SphereGeometry(.186,22,14,0,Math.PI*2,0,Math.PI*.56),o.sac,M4(0,1.555,-.022,1,1.05,1.02,-.42)]);
 if(o.kisi=='uzun')w.push(R_(top(.165,0,1.42,-.085,1.05,1.35,.62),o.sac));if(o.kisi=='topuz')w.push(R_(top(.085,0,1.73,-.10),o.sac));
 if(o.bere)w.push([new T.SphereGeometry(.197,22,14,0,Math.PI*2,0,Math.PI*.5),o.bere,M4(0,1.575,-.012,1,1.12,1.02,-.16)],[new T.TorusGeometry(.187,.026,8,26),o.bere,M4(0,1.583,-.012,1,1,1,Math.PI/2-.16)],R_(top(.045,0,1.80,-.045),'#f4efe4'));
 if(o.atki)w.push([new T.TorusGeometry(.115,.05,10,24),o.atki,M4(0,1.325,0,1,.95,1,Math.PI/2)],R_(kap(.045,.2,.09,1.17,.165,.12),o.atki));
 if(o.onluk)w.push([L([[.222,.62],[.232,.80],[.222,1.0],[.222,1.12]]),o.onluk,M4(0,0,.012,1,1,.82)]);
 if(o.canta)w.push([new T.BoxGeometry(.1,.24,.26),o.canta,M4(-.27,.72,0)],[new T.TorusGeometry(.27,.013,6,26,Math.PI),o.canta,M4(-.08,.86,0,.85,1.35,1,0,0,.42)]);
 const gv=new T.Mesh(birles(w),m);g.add(gv);
 const uz=(l,x,y)=>{const q=new T.Group();q.position.set(x,y,0);q.add(new T.Mesh(birles(l),m));g.add(q);return q};
 const bac=[-1,1].map(s=>uz([R_(kap(.078,.46,0,-.33,0),o.alt),[new T.SphereGeometry(.095,14,9),o.ayk||'#2a211d',M4(0,-.655,.045,.9,.62,1.45)]],s*.1,.71));
 const kol=[-1,1].map(s=>{const q=uz([R_(kap(.062,.2,0,-.13,0),o.ust)],s*.225,1.20);const a=new T.Group();a.position.y=-.27;a.add(new T.Mesh(birles([R_(kap(.056,.17,0,-.10,0),o.ust),R_(top(.058,0,-.235,0),ten)]),m));q.add(a);q.alt=a;q.rotation.z=s*.10;return q});
 const t=new T.Group();t.add(new T.Mesh(telG,new T.MeshBasicMaterial({color:0x07090b})));const e=new T.Mesh(new T.PlaneGeometry(.09,.18),isM);e.position.z=.0095;t.add(e);t.position.set(0,-.27,.045);t.rotation.set(-1.25,0,0);t.scale.setScalar(1.25);kol[1].alt.add(t);
 const gl=new T.Mesh(new T.PlaneGeometry(1.05,.85),golM);gl.rotation.x=-Math.PI/2;gl.position.y=.012;gl.renderOrder=1;g.add(gl);
 g.scale.setScalar(o.boy||1.18);kok.add(g);return Object.assign(g,{m,gv,bac,kol,tel:t,gl})}
const poz=(g,x,z,yon,yol,hiz,tel,sak,zt,el=0)=>{g.visible=sak>.02;if(!g.visible)return;g.position.set(x,0,z);g.rotation.y=yon;const f=yol*3.3,s=Math.sin(f)*.62*hiz;g.bac[0].rotation.x=s;g.bac[1].rotation.x=-s;g.position.y=Math.abs(Math.cos(f))*.035*hiz;g.gv.rotation.z=Math.sin(f)*.03*hiz;g.gv.rotation.x=.05*hiz+tel*.05;
 g.kol[0].rotation.x=-s*.8;g.kol[0].alt.rotation.x=-.25-.25*hiz;g.kol[1].rotation.x=mx(s*.8,-.62,tel);g.kol[1].alt.rotation.x=mx(-.3,-1.62,tel);g.kol[1].rotation.z=mx(.10,-.16,tel);if(el){g.kol[0].rotation.x=-2.7;g.kol[0].rotation.z=-.35+Math.sin(zt*7)*.28;g.kol[0].alt.rotation.x=-.25}
 g.tel.visible=tel>.05;g.m.uniforms.ph.value=tel*(1-sabah*.8);g.m.uniforms.phY.value.set(x+Math.sin(yon)*.52+Math.cos(yon)*.12,1.52,z+Math.cos(yon)*.52);g.m.uniforms.sak.value=sak;g.gl.visible=sak>.6};
let sabah=0;
const IN=[{ust:'#e2a13a',alt:'#2c3a55',sac:'#2b1a12',atki:'#c2402f',boy:1.2},{ust:'#b8475a',alt:'#3a2b3c',sac:'#5a2e18',kisi:'uzun',uzun:1,canta:'#e8c27a',ten:'#f0c3a0',boy:1.12},{ust:'#3f7d77',alt:'#40362e',sac:'#8b8a86',boy:1.17,ten:'#dda079',bere:'#d9d2c2'},{ust:'#e9dcc4',alt:'#5b3b33',sac:'#1d1412',kisi:'topuz',boy:1.10,atki:'#3f7d77',ten:'#e9b28c',uzun:1},{ust:'#4c6fae',alt:'#26262b',sac:'#1f1713',boy:1.22,bere:'#e06a3c',ten:'#cf9468'}].map(adam);
const usta=adam({ust:'#f1ece0',alt:'#2c2f38',sac:'#2b1a12',onluk:'#b8433b',ten:'#e3ac83',boy:1.2});
// yollar: [zaman, x, z] · A: yandakine gider, B: size gelir
const YA=[[[0,-9,3.2],[.21,-2.24,2.35],[.665,-2.24,2.35],[.79,1.75,1.75]],[[.665,-8,3.1],[.765,-2.9,2.2],[.80,-2.9,2.2],[.89,2.9,1.6]],[[.69,-2.6,11],[.79,-1.7,2.7],[.825,-1.7,2.7],[.92,1.0,2.6]],[[.735,-8,2.5],[.845,-3.2,2.0],[.875,-3.2,2.0],[.965,3.5,2.6]],[[.78,.4,11],[.88,-1.6,2.5],[.91,-1.6,2.5],[1,2.15,3.1]]];
const YB=[[[0,-2.24,2.35],[.46,-2.24,2.35],[.54,-2.55,1.65]],[[.46,-8,3.1],[.64,-3.85,1.95]],[[.52,-2.4,11],[.71,-2.0,2.95]],[[.58,-8,2.6],[.80,-3.2,2.75]],[[.62,8,3.0],[.88,-.35,2.3]]];
const yolda=(Y,t)=>{const s=Y[0],e=Y[Y.length-1];if(t<=s[0])return{x:s[1],z:s[2],d:0,h:0,y:Math.atan2(Y[1][1]-s[1],Y[1][2]-s[2]),n:Y===YA[0]||Y===YB[0]?1:0};let d=0;for(let i=0;i<Y.length-1;i++){const A=Y[i],B=Y[i+1],dx=B[1]-A[1],dz=B[2]-A[2],L=Math.hypot(dx,dz);if(t<=B[0]||i==Y.length-2){const q=lin(t,A[0],B[0]),u=q<1?q:1,v=L>.05?Math.min(1,Math.min(u,1-u)*9):0,yy=L>.05?Math.atan2(dx,dz):Math.PI;let k=yy;if(v<1){let f=Math.PI-yy;f=Math.atan2(Math.sin(f),Math.cos(f));const bas=u>.5||i>0||L<=.05;k=bas?yy+f*(1-v):yy}return{x:A[1]+dx*u,z:A[2]+dz*u,d:d+L*u,h:v,y:k,n:cl((t-s[0])/.02)}}d+=L}};
// ---- eldeki telefon (müşterinin gözünden)
const EKR=tuval(660,1360,(x,e,a)=>EK[e](x,a)),yaziF='700 #px Fig',kalinF='900 #px Bsd';
const zemin=(x,c)=>{x.fillStyle=c;x.fillRect(0,0,660,1360)},bar=(x,c,s='23:47')=>{x.fillStyle=c;yaz(x,s,yaziF,36,50,50,200,'left');yuv(x,560,36,50,26,8);x.fill()};
const aramaK=(x,s,im)=>{x.fillStyle='#fff';yuv(x,30,100,600,104,52);x.fill();x.strokeStyle='#d5dadd';x.lineWidth=3;x.stroke();x.strokeStyle='#38464d';x.lineWidth=7;x.beginPath();x.arc(84,148,17,0,7);x.moveTo(97,161);x.lineTo(110,174);x.stroke();x.fillStyle='#17252b';yaz(x,s+(im?'|':''),yaziF,42,134,152,470,'left')};
const cips=(x,X,Y,L,ok)=>{L.forEach(s=>{x.font='700 32px Fig';const w=x.measureText(s).width+82;x.fillStyle=ok?'#d9f5e3':'#f6e0dc';yuv(x,X,Y,w,62,31);x.fill();x.fillStyle=x.strokeStyle=ok?'#0c7a43':'#b3301f';x.lineWidth=6;x.beginPath();if(ok){x.moveTo(X+22,Y+32);x.lineTo(X+31,Y+41);x.lineTo(X+46,Y+22)}else{x.moveTo(X+24,Y+22);x.lineTo(X+43,Y+41);x.moveTo(X+43,Y+22);x.lineTo(X+24,Y+41)}x.stroke();yaz(x,s,'700 #px Fig',32,X+58,Y+33,400,'left');X+=w+14;if(X>430&&s!==L[L.length-1]){X=62;Y+=76}})};
const kart=(x,Y,ad,L,ok,sec)=>{x.fillStyle='#fff';yuv(x,30,Y,600,392,34);x.fill();if(sec){x.strokeStyle='#1f6fe0';x.lineWidth=8;x.stroke()}x.fillStyle='#17252b';const S=bol(ad);S.forEach((s,i)=>yaz(x,s,kalinF,S.length>1?50:62,62,Y+(S.length>1?50+i*56:66),536,'left'));x.fillStyle='#5a686e';yaz(x,'Kapalı, sabah açılır',yaziF,34,62,Y+(S.length>1?164:142),536,'left');cips(x,62,Y+212,L,ok)};
const siteE=(x,ad,r,sec,bas)=>{zemin(x,r[0]);bar(x,r[1]);x.fillStyle=r[1];const S=bol(TBL(ad));S.forEach((s,i)=>yaz(x,s,FT,S.length>1?74:104,330,S.length>1?160+i*92:200,580));x.fillStyle=r[2];x.fillRect(290,322,80,8);
 D.fy.forEach(([a,c],i)=>{const y=372+i*112;x.fillStyle=r[1];x.globalAlpha=.09;yuv(x,34,y,592,96,24);x.fill();x.globalAlpha=1;yaz(x,a,yaziF,37,62,y+50,350,'left');yaz(x,c,kalinF,46,598,y+50,210,'right')});
 x.fillStyle=r[1];yaz(x,D.sat,yaziF,36,40,762,400,'left');D.cip.forEach((s,i)=>{const X=34+i*202;x.fillStyle=r[1];x.globalAlpha=sec&&i==1?1:.09;if(sec&&i==1)x.fillStyle=r[2];yuv(x,X,802,188,98,24);x.fill();x.globalAlpha=1;x.fillStyle=sec&&i==1?r[0]:r[1];yaz(x,s,yaziF,36,X+94,852,168)});
 x.fillStyle=bas?'#11622f':'#1b8a4a';yuv(x,34,944,592,128,34);x.fill();x.fillStyle='#fff';yaz(x,D.dug,yaziF,42,330,1010,540);if(bas){x.strokeStyle='#ffffffcc';x.lineWidth=8;yuv(x,34,944,592,128,34);x.stroke()}
 x.globalAlpha=.6;x.fillStyle=r[1];yaz(x,'Örnek fiyatlar',yaziF,28,330,1126,500);x.globalAlpha=1};
const RY=['#0f3b3a','#effffd','#5fe0d4'],YN='Yan '+D.tur;
const gonder=(x,ad)=>{zemin(x,'#e9e4da');x.fillStyle='#12584a';x.fillRect(0,0,660,250);bar(x,'#fff','23:52');x.fillStyle='#fff';yaz(x,ad,yaziF,46,50,150,560,'left');x.fillStyle='#bfe5da';yaz(x,'Sabah görecek',yaziF,32,50,206,500,'left');x.fillStyle='#d7f8c9';yuv(x,76,330,550,330,34);x.fill();x.fillStyle='#17252b';yaz(x,'Merhaba,',yaziF,42,112,392,480,'left');const S=bol(D.msj+' istiyorum.');S.forEach((s,i)=>yaz(x,s,yaziF,42,112,456+i*60,480,'left'));x.fillStyle='#1f6fe0';yaz(x,'23:52  ✓✓',yaziF,34,592,618,300,'right');x.fillStyle='#1b8a4a';yuv(x,120,760,420,110,55);x.fill();x.fillStyle='#fff';yaz(x,'Gönderildi',yaziF,44,330,817,380)};
const AR='yakınımda '+D.tur.toLocaleLowerCase('tr');
const EK={yaz:(x,a)=>{zemin(x,'#eef2f3');bar(x,'#17252b');aramaK(x,AR.slice(0,Math.round(a*AR.length)),1);x.fillStyle='#c9d1d5';for(let r=0;r<4;r++)for(let i=0;i<(r==3?1:10-r);i++){yuv(x,r==3?170:30+r*31+i*60.6,900+r*106,r==3?320:52,88,12);x.fill()}},
 bul:(x,a)=>{zemin(x,'#eef2f3');bar(x,'#17252b');aramaK(x,AR);kart(x,240,AD,['Site yok','Fiyat yok'],0,a==1);kart(x,656,YN,['Site var','Fiyat var'],1,a==2)},
 yok:(x,a)=>{zemin(x,'#fff');bar(x,'#17252b');x.fillStyle='#17252b';const S=bol(AD);S.forEach((s,i)=>yaz(x,s,kalinF,S.length>1?66:84,44,S.length>1?150+i*76:176,570,'left'));x.fillStyle='#5a686e';yaz(x,'Kapalı, sabah açılır',yaziF,36,44,290,560,'left');[['Web sitesi','Yok'],['Fiyat listesi','Yok'],[D.sat,'Yok']].forEach(([k,v],i)=>{if(i>=a)return;const y=356+i*156;x.fillStyle='#f8e4e0';yuv(x,34,y,592,134,28);x.fill();x.fillStyle='#17252b';yaz(x,k,yaziF,44,70,y+69,330,'left');x.fillStyle='#b3301f';yaz(x,v,kalinF,64,590,y+69,200,'right')});if(a>3){x.fillStyle='#17252b';yaz(x,'Yandakine bakayım',yaziF,42,330,890,560)}},
 yan:(x,a)=>siteE(x,YN,RY,a>0,a>1),bul2:(x,a)=>{zemin(x,'#eef2f3');bar(x,'#17252b');aramaK(x,AR);kart(x,240,AD,['Site var','Fiyat var'],1,a==1);kart(x,656,YN,['Site var','Fiyat var'],1,0)},siz:(x,a)=>siteE(x,AD,D.r,a>0,a>1),git:x=>gonder(x,AD),git2:x=>gonder(x,YN)};
const TW=.236,TH=.486,tel=new T.Group();{const s=new T.Shape(),w=TW/2+.007,h=TH/2+.007,r=.034;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);const g=new T.ExtrudeGeometry(s,{depth:.018,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:3});g.translate(0,0,-.024);tel.add(new T.Mesh(g,new T.MeshBasicMaterial({color:0x0a0d10})))}
const eM=new T.ShaderMaterial({uniforms:{t:{value:EKR}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;varying vec2 u;uniform sampler2D t;void main(){vec2 q=abs(u-.5)*vec2(${TW},${TH});vec2 k=q-vec2(${TW/2-.03},${TH/2-.03});if(k.x>0.&&k.y>0.&&length(k)>.03)discard;gl_FragColor=vec4(texture2D(t,u).rgb,1.);}`});
{const e=new T.Mesh(new T.PlaneGeometry(TW,TH),eM);e.position.z=.0015;tel.add(e)}
const elM=insM({lam:{value:V(.16,.13,.10)},gok:{value:V(.50,.50,.52)}});{const t='#e8b48c',L=[R_(top(.10,.055,-.20,-.085,1.15,1.5,.55),t),[new T.CapsuleGeometry(.055,.42,6,16),'#e2a13a',M4(.175,-.50,-.06,1.35,1,1.1,.1,0,.42)],[new T.TorusGeometry(.066,.02,8,20),'#c98a28',M4(.095,-.325,-.075,1.12,1,1,Math.PI/2-.15,0,.42)]];for(let i=0;i<4;i++)L.push(R_(kap(.0165,.05,-.128+[.004,0,.001,.007][i],-.150-i*.031,.002,0,Math.PI/2+.10),t),R_(top(.0105,-.098+[.004,0,.001,.007][i],-.147-i*.031,.0125,1.1,.75,.5),'#f6cfae'));L.push(R_(kap(.0185,.085,.126,-.140,.004,.10,.22),t),R_(top(.0115,.111,-.082,.0195,.8,1.25,.5),'#f6cfae'));tel.add(new T.Mesh(birles(L),elM))}
tel.visible=false;kok.add(tel);
// ---- haleler, yağmur
const HL=[];S.lamba.forEach(p=>HL.push([p[0],p[2]+.12,-p[1],2.8,2]));S.amp.forEach((p,i)=>HL.push([p[0],p[2],-p[1],.62,3]));HL.push([XA,3.36,.5,6.2,0],[XB,3.36,.5,6.2,1]);
const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(HL.flatMap(h=>h.slice(0,3)),3));hg.setAttribute('b',new T.Float32BufferAttribute(HL.flatMap(h=>h.slice(3)),2));
const hM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{r:{value:[V(),V(),V(),V()]},ol:{value:1}},vertexShader:`uniform vec3 r[4];uniform float ol;attribute vec2 b;varying vec3 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);int i=int(b.y+.5);c=vec3(0.);for(int k=0;k<4;k++)if(k==i)c=r[k];c*=smoothstep(.4,2.5,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=min(ol*b.x/-m.z,ol*.6);}`,fragmentShader:`precision mediump float;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*pow(max(1.-d,0.),2.6),1.);}`});
const hp=new T.Points(hg,hM);hp.frustumCulled=false;hp.renderOrder=7;kok.add(hp);
const YN_=innerWidth<800?380:800,ya=[],yb=[];for(let i=0;i<YN_;i++){const x=Math.random(),y=Math.random(),z=Math.random(),h=Math.random();ya.push(x,y,z,x,y,z);yb.push(0,h,1,h)}
const yg=new T.BufferGeometry();yg.setAttribute('position',new T.Float32BufferAttribute(ya,3));yg.setAttribute('b',new T.Float32BufferAttribute(yb,2));
const yM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{z:U.z,a:{value:1}},vertexShader:`uniform float z;attribute vec2 b;varying float o;void main(){vec3 p=position*vec3(18.,11.,13.);p.y=mod(p.y-z*(7.+b.y*3.),11.);p.xz-=vec2(9.,0.);p.y+=b.x*.26;p.x+=b.x*.014;vec4 m=viewMatrix*vec4(p,1.);o=(.35+.65*b.x)*smoothstep(.8,2.5,-m.z);gl_Position=projectionMatrix*m;}`,fragmentShader:`precision mediump float;varying float o;uniform float a;void main(){gl_FragColor=vec4(vec3(.62,.78,.78)*.30*o*a,1.);}`});
const yag=new T.LineSegments(yg,yM);yag.frustumCulled=false;yag.renderOrder=8;sc.add(yag);
// ---- kamera: çerçeve olarak yazılır (bakış, yarım genişlik, yarım yükseklik, yatay açı, dikey açı) → her ekranda sığar
let W,H,DPR,rt,dar,YOL,TELK;const cam=new T.PerspectiveCamera(50,1,.03,300);
const KEY=()=>dar?[[0,[0,4.5,0],4.9,0,-.16,.08],[.075,[-1.5,3.6,0],3.6,0,-.12,.06],[.135,'g0'],[.16,'g'],[.35,'g'],[.385,'g0'],[.43,[1.3,3.5,.4],3.5,0,.14,.06],[.49,[.2,4.2,.4],4.75,0,.05,.09],[.55,[0,4.3,.4],4.85,0,-.04,.10],[.60,[-.5,4.1,.3],4.6,0,-.08,.08],[.638,'g0'],[.66,'g'],[.76,'g'],[.79,'g0'],[.818,[-1.9,3.7,.6],3.4,0,-.16,.07],[.90,[-1.1,4.0,.4],4.2,0,-.05,.10],[1,[-1.6,5.1,.2],3.7,0,.08,.08]]
 :[[0,[0,3.0,0],4,4.2,-.16,.10],[.075,[-1.6,2.7,0],4,3.4,-.12,.08],[.135,'g0'],[.16,'g'],[.35,'g'],[.385,'g0'],[.43,[1.0,2.6,.4],4,3.4,.14,.08],[.49,[.1,2.9,.4],4,4.0,.05,.11],[.55,[0,2.9,.4],4,4.1,-.04,.12],[.60,[-.5,2.8,.3],4,3.8,-.08,.10],[.638,'g0'],[.66,'g'],[.76,'g'],[.79,'g0'],[.818,[-1.9,2.5,.6],3,3.3,-.16,.09],[.90,[-.8,2.8,.4],3,3.9,-.05,.12],[1,[-1.4,2.8,.2],3,3.6,.08,.12]];
const olc=()=>{W=$('sahne').clientWidth;H=$('sahne').clientHeight;dar=W<H*1.05;rd.setPixelRatio(DPR);rd.setSize(W,H,false);cam.aspect=W/H;cam.fov=dar?44:38;dar?cam.clearViewOffset():cam.setViewOffset(W,H,-W*.19,0,W,H);cam.updateProjectionMatrix();rt?.dispose();rt=new T.WebGLRenderTarget(Math.round(W*DPR*.5),Math.round(H*DPR*.5));rt.texture.minFilter=T.LinearFilter;U.yans.value=rt.texture;U.ek.value.set(W*DPR,H*DPR);const t=Math.tan(cam.fov*Math.PI/360);hM.uniforms.ol.value=H*DPR/2/t;
 const G=[XA,1.62,2.05],hed=[XA,1.52,0];
 YOL=KEY().map(([p,q,hw,hh,az,el])=>{if(q=='g')return[p,G,hed];if(q=='g0')return[p,[XA+.1,2.05,5.2],[XA,1.75,0]];const d=Math.max(hw/(t*cam.aspect),(hh||0)/t);return[p,[q[0]+Math.sin(az)*Math.cos(el)*d,q[1]+Math.sin(el)*d,q[2]+Math.cos(az)*Math.cos(el)*d],q]});
 // telefon: dar ekranda alt-orta, geniş ekranda sağda
 const pay=dar?.63:.86,d=Math.max(TH/(2*t*pay),dar?TW/(2*t*cam.aspect*.68):0);TELK={d,x:0,y:dar?-d*t*.285:-d*t*.02}};
DPR=Math.min(devicePixelRatio||1,innerWidth<800?2:1.75)||1;olc();let gW=innerWidth;addEventListener('resize',()=>{if(innerWidth!=gW||Math.abs($('sahne').clientHeight-H)>2){gW=innerWidth;olc()}});
const oku=(p,k)=>{let i=0;while(i<YOL.length-2&&p>YOL[i+1][0])i++;const A=YOL[Math.max(0,i-1)],B=YOL[i],C=YOL[i+1],E=YOL[Math.min(YOL.length-1,i+2)],h=C[0]-B[0],u=cl((p-B[0])/h),o=[];for(let j=0;j<3;j++){const a=A[k][j],q=B[k][j],r=C[k][j],e=E[k][j],es=(x,y,z)=>(y-x)*(z-y)<=0?0:1,m1=es(a,q,r)*(C===A?0:(r-a)/Math.max(1e-6,C[0]-A[0])*h),m2=es(q,r,e)*(e-q)/Math.max(1e-6,E[0]-B[0])*h,u2=u*u,u3=u2*u;o.push((2*u3-3*u2+1)*q+(u3-2*u2+u)*m1+(-2*u3+3*u2)*r+(u3-u2)*m2)}return o};
// ---- ekran üstü: balonlar ve sayaçlar
const kat=$('kat'),BL=IN.map(()=>{const e=document.createElement('div');e.className='bal';kat.append(e);return e}),SY=[0,1].map(()=>{const e=document.createElement('div');e.className='say';e.innerHTML='<b>0</b><span>müşteri</span>';kat.append(e);return e}),w3=V();
const yer=(e,x,y,z,o,s=1)=>{w3.set(x,y,z).project(cam);if(o<.03||w3.z>1){e.style.opacity=0;return}const g=e.offsetWidth/2*s+8;e.style.opacity=o;e.style.transform=`translate(${cl((w3.x+1)/2*W,g,W-g).toFixed(1)}px,${Math.max(64+e.offsetHeight*s,(1-w3.y)/2*H).toFixed(1)}px) translate(-50%,-100%) scale(${s.toFixed(3)})`};
const met=(e,s,c)=>{if(e._s!==s+c){e._s=s+c;e.textContent=s;e.className='bal '+c}};
let sa=[-1,-1];const say=(i,n,c)=>{if(sa[i]!==n+c){sa[i]=n+c;SY[i].firstChild.textContent=n;SY[i].className='say '+c}};
// ---- akış
const yol=$('yol');let hed=0,p=0;const kay=()=>hed=cl((scrollY-yol.offsetTop)/(yol.offsetHeight-innerHeight));addEventListener('scroll',kay,{passive:true});kay();p=hed;
const sm=(v,a,b,u)=>v.set(mx(a.x,b.x,u),mx(a.y,b.y,u),mx(a.z,b.z,u)),Y=[...document.querySelectorAll('.y')];
const R={gokG:hx('#2f6a72'),gokS:hx('#b9d3de'),lam:hx('#ffb35c'),gun:hx('#ffb878'),sG:hx('#0f343a'),sS:hx('#f0cdb0'),aG:hx('#041417'),aS:hx('#5b9fbd'),A:hx('#ffd9a6'),B:hx('#ffe0b4'),nA:hx('#ff3d6e'),nB:hx('#19c9c0')};
const tit=(i,z,a)=>a<=0?0:a>=1?1:(Math.sin(z*47+i*9)+Math.sin(z*31+i)>.2?1:.25)*mx(.3,1,a);
let son=0,ort=16,sayac=0,ekS='';
const ekran=(e,a=0)=>{const k=e+a;if(k!==ekS){ekS=k;EKR.ciz(e,a)}};
function ciz(t){requestAnimationFrame(ciz);const dt=Math.min(60,t-son||16);son=t;if(scrollY>yol.offsetTop+yol.offsetHeight||document.hidden)return;
 ort+=(dt-ort)*.04;if(++sayac>70&&ort>27&&DPR>1){DPR=Math.max(1,DPR*.8);olc();sayac=0}
 p+=(hed-p)*(sakin?1:1-Math.pow(.0016,dt/1000));if(Math.abs(hed-p)<4e-5)p=hed;const z=sakin?0:t/1000;U.z.value=z;
 sabah=ara(p,.895,.95);const geri=lin(p,.556,.625),tA=p<.556?p/.55:mx(1,.3,io(geri)),ikinci=p>=.625,tB=lin(p,.625,.90);
 const k=oku(p,1),bk=oku(p,2);cam.position.set(k[0],k[1]+Math.sin(z*.9)*.01,k[2]);cam.lookAt(...bk);
 // dükkân ışıkları
 const aA=ikinci?ara(p,.772,.815):0,aB=ara(tA,.655,.73)*(ikinci?0:1),nA=ikinci?1:geri>.6?tit(1,z,(geri-.6)/.35):0,nB=ikinci?0:tit(2,z,cl((tA-.60)/.06));
 const gA=Math.max(aA,sabah),gB=Math.max(aB,sabah);[gA,gB].forEach((a,i)=>{kep[i].material.uniforms.koy.value=a*2.46;kep[i].visible=a<.995});
 const iA=gA*mx(1,.42,sabah),iB=gB*mx(1,.42,sabah);U.d.value[0].copy(R.A).multiplyScalar(iA*.80);U.d.value[1].copy(R.B).multiplyScalar(iB*.80);U.uem.value[0].copy(R.A).multiplyScalar(gA*2.2);U.uem.value[1].copy(R.B).multiplyScalar(gB*2.2);
 tab[0].uniforms.k.value=Math.max(nA,sabah*.95);tab[1].uniforms.k.value=Math.max(nB,sabah*.8);
 const la=mx(1,.10,sabah),ip=mx(.25,1,Math.max(ara(p,.77,.83),0))*(1-sabah*.7);
 sm(U.gok.value,R.gokG,R.gokS,sabah).multiplyScalar(mx(.27,.98,sabah));U.lam.value.copy(R.lam).multiplyScalar(.80*la);U.gun.value.copy(R.gun).multiplyScalar(sabah*2.1);U.amp.value.copy(R.lam).multiplyScalar(1.1*ip);
 U.uem.value[8].copy(R.lam).multiplyScalar(3.6*ip);U.uem.value[9].copy(R.lam).multiplyScalar(3.6*ip);U.uem.value[7].copy(R.lam).multiplyScalar(4*mx(1,.3,sabah));U.uem.value[6].copy(R.lam).multiplyScalar(.9*mx(1,.10,sabah));
 const r=hM.uniforms.r.value;r[0].copy(R.nA).multiplyScalar(nA*.13*(1-sabah));r[1].copy(R.nB).multiplyScalar(nB*.11*(1-sabah));r[2].copy(R.lam).multiplyScalar(.36*la);r[3].copy(R.lam).multiplyScalar(.30*ip);
 sm(U.sis.value,R.sG,R.sS,sabah).multiplyScalar(mx(.55,.95,sabah));U.sisY.value=mx(.022,.013,sabah);U.poz.value=mx(1.35,1.10,sabah);U.dis.value=mx(2.0,.6,sabah);
 gokM.uniforms.b.value.copy(U.sis.value);sm(gokM.uniforms.a.value,R.aG,R.aS,sabah).multiplyScalar(mx(.9,.9,sabah));gokM.uniforms.c.value.copy(R.gun);gokM.uniforms.yil.value=(1-sabah)*.9;gokM.uniforms.s.value=sabah;U.islak.value=mx(1,.45,sabah);yM.uniforms.a.value=1-sabah;yag.visible=sabah<.98;
 // telefon
 const g1=ara(p,.150,.172)*(1-ara(p,.350,.370)),g2=ara(p,.652,.670)*(1-ara(p,.758,.776)),gT=Math.max(g1,g2);tel.visible=gT>.01;
 if(tel.visible){tel.position.set(TELK.x,TELK.y-(1-gT)*TELK.d*1.15,-TELK.d).applyMatrix4(cam.matrixWorld.compose(cam.position,cam.quaternion,cam.scale));tel.quaternion.copy(cam.quaternion);tel.rotateX(-.05-(1-gT)*.7);tel.rotateY(dar?0:-.10);tel.rotateZ(Math.sin(z*.8)*.008);elM.uniforms.ph.value=.6;elM.uniforms.phY.value.copy(cam.position);
  if(p<.5){const q=p;q<.195?ekran('yaz',Math.round(lin(q,.170,.192)*20)/20):q<.225?ekran('bul',0):q<.238?ekran('bul',1):q<.300?ekran('yok',q<.246?0:q<.256?1:q<.266?2:q<.282?3:4):q<.312?ekran('bul',2):q<.322?ekran('yan',0):q<.332?ekran('yan',1):q<.338?ekran('yan',2):ekran('git2')}
  else p<.678?ekran('bul2',0):p<.688?ekran('bul2',1):p<.706?ekran('siz',0):p<.722?ekran('siz',1):p<.732?ekran('siz',2):ekran('git')}
 // insanlar
 const once=ikinci?YB:YA,tt=ikinci?tB:tA;let nn=0;IN.forEach((g,i)=>{const q=yolda(once[i],tt),u=Math.hypot(q.x-cam.position.x,q.z-cam.position.z),yk=cl((u-1.1)/1.4);poz(g,q.x,q.z,q.y,q.d*(ikinci?1:1),q.h,i==0?(p<.05?ara(p,.03,.05):1-(sabah*1)):(1-q.h)*(1-sabah),(i==0?1:q.n)*yk,z);
  const son_=once[i][once[i].length-1][0],vardi=tt>=son_-.004;if(vardi)nn++;
  let o=0,s='',c='';if(!ikinci&&geri<=0){if(i==0){if(p<.13){o=ara(p,.095,.11)*(1-ara(p,.128,.138));s=D.soru[0]}else if(vardi){o=1-ara(tt,.86,.885);s=D.yaz+' ✓';c='ok'}}else{const Q=once[i];if(tt>Q[1][0]-.01&&tt<Q[2][0]+.012){o=1;s=D.soru[i%4]}else if(vardi){o=1-ara(tt,son_+(i==4?1:.045),son_+(i==4?2:.06));s=D.yaz+' ✓';c='ok'}}}else if(ikinci&&vardi){o=Math.min(1-ara(p,.892,.905),i==4?1:1-ara(tt,son_+.06,son_+.085));s=D.yaz+' ✓';c='ok'}
  if(s)met(BL[i],s,c);g._o=(g._o||0)+((o>0?1:0)-(g._o||0))*(sakin?1:.22);yer(BL[i],q.x,(g.scale.y*1.85)+.14+(i%2)*.42,q.z,Math.min(o||0,1)*g._o,.8+.2*g._o)});
 const us=ara(p,.925,.945);poz(usta,XA+(SK=='cicekci'?.35:.98),{kafe:1.5,cicekci:1.0,firin:1.05,'oto-yikama':1.05}[SK]||.85,.12,0,0,0,us,z,1);
 const sO=Math.max(ara(p,.40,.425)*(1-ara(p,.622,.640)),ara(p,.795,.815)*(1-ara(p,.892,.91)));say(0,ikinci?nn:0,ikinci&&nn?'ok':'yok');say(1,ikinci?0:nn,!ikinci&&nn?'ok':'yok');yer(SY[0],XA,4.45,.5,sO);yer(SY[1],XB,4.45,.5,sO);
 // yansıma
 if(gT<.98){zem.visible=false;kok.scale.y=-1;const y=yag.visible,tv=tel.visible,gl=[...IN,usta].map(g=>{const v=g.gl.visible;g.gl.visible=false;return v});yag.visible=tel.visible=false;rd.setRenderTarget(rt);rd.render(sc,cam);rd.setRenderTarget(null);kok.scale.y=1;zem.visible=true;yag.visible=y;tel.visible=tv;[...IN,usta].forEach((g,i)=>g.gl.visible=gl[i])}
 rd.render(sc,cam);
 Y.forEach(e=>{const a=+e.dataset.a,b=+e.dataset.b,g=a<0?1:ara(p,a,a+.016),c=1-ara(p,b-.010,b+.004),o=g*c;e.style.opacity=o;e.style.visibility=o>.02?'visible':'hidden';e.style.transform=`translateY(${(1-g)*36-(1-c)*30}px)`});
 $('ipucu').style.opacity=1-ara(p,.004,.03);$('sahne').classList.toggle('gunduz',sabah>.5);$('sahne').classList.toggle('telde',gT>.5);$('sahne').classList.toggle('geri',geri>0&&geri<1);
 [...$('gelen').children].forEach((e,i)=>{const v=ara(p,.950+i*.013,.963+i*.013);e.style.opacity=v;e.style.transform=`translateY(${(1-v)*30}px)`});
 const dk=ikinci?(sabah>0?mx(31,523,sabah):mx(0,5,lin(p,.66,.755))+26*lin(p,.77,.89)):p<.55?lin(p,.16,.34)*6+38*lin(p,.38,.55):44*(1-geri),m=(23*60+47+Math.round(dk))%1440;$('saat').textContent=String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
requestAnimationFrame(t=>{ciz(t);yuk(100);$('yuk').style.opacity=0;setTimeout(()=>$('yuk').remove(),700);window.HAZIR=1});
})().catch(e=>{console.error(e);document.body.classList.add('duz')});
