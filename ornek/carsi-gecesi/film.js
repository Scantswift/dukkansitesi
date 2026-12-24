/* Çarşı gecesi: tek plan kamera, önceden pişmiş ışık katmanları, ıslak zemin yansıması. */
(async()=>{
const T=THREE,$=i=>document.getElementById(i),S=window.SAHNE,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),io=x=>(x=cl(x),x*x*(3-2*x)),ara=(p,a,b)=>io((p-a)/(b-a)),mx=(a,b,u)=>a+(b-a)*u;
const yuk=v=>$('yuk').firstElementChild.style.setProperty('--o',v+'%');
let rd;try{rd=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch(e){$('yuk').style.opacity=0;document.querySelector('.orta').style.cssText='opacity:1;visibility:visible';return}
rd.outputColorSpace=T.LinearSRGBColorSpace;rd.autoClear=true;
// ---- veri
const ham=Uint8Array.from(atob(S.veri),c=>c.charCodeAt(0)).buffer,dv=new DataView(ham),nc=dv.getUint32(0,true),nv=dv.getUint32(4,true);
const C=new Uint16Array(ham,8,nc*6),P=new Int16Array(ham,8+nc*12,nv*3),K=new Uint8Array(ham,8+nc*12+nv*6,nc*5);
const pos=new Float32Array(nv*3),uv=new Float32Array(nv*2),col=new Uint8Array(nv*3),em=new Float32Array(nv),idx={};
// ışıma grupları → küçük indeks: 0-5 dükkân, 6 pencere, 7 lamba, 8-10 ampul, 11 yok
const gi=g=>g<0?11:g<6?g:g==8?6:g==9?7:g<13?8+(g-10):g<26?g-20:11;
let b=0;for(let c=0;c<nc;c++){const[nu,nw,x,y,w,h]=C.subarray(c*6,c*6+6),k=c*5,g=K[k+3]-1,dy=K[k+4],ad=g==30?'zemin':dy?'k'+dy:'ana',I=idx[ad]||(idx[ad]=[]);
 for(let j=0;j<=nw;j++)for(let i=0;i<=nu;i++){const v=b+j*(nu+1)+i;pos[v*3]=P[v*3]/300;pos[v*3+1]=P[v*3+2]/300;pos[v*3+2]=-(P[v*3+1]/300+30);uv[v*2]=(x+.5+i/nu*(w-1))/2048;uv[v*2+1]=(y+.5+j/nw*(h-1))/2048;col.set(K.subarray(k,k+3),v*3);em[v]=gi(g)}
 for(let j=0;j<nw;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i;I.push(a,a+1,a+nu+2,a,a+nu+2,a+nu+1)}
 b+=(nu+1)*(nw+1)}
const at={position:new T.BufferAttribute(pos,3),uv:new T.BufferAttribute(uv,2),renk:new T.BufferAttribute(col,3,true),em:new T.BufferAttribute(em,1)};
const geo=i=>{const g=new T.BufferGeometry();for(const k in at)g.setAttribute(k,at[k]);g.setIndex(new T.BufferAttribute(new Uint32Array(i),1));g.boundingSphere=new T.Sphere(new T.Vector3(),1e4);return g};
yuk(25);let n=0;
const tek=await Promise.all([0,1,2].map(i=>new Promise((ok,no)=>new T.TextureLoader().load(`isik${i}.webp`,t=>{t.generateMipmaps=false;t.minFilter=t.magFilter=T.LinearFilter;t.flipY=true;t.colorSpace=T.NoColorSpace;yuk(25+ ++n*20);ok(t)},0,no))));
await Promise.all(['900 40px Bsd','40px Pac','40px Lob','40px Lim','40px Bun','40px Rig','700 40px Fig'].map(f=>document.fonts.load(f,'Şığ')));yuk(95);
// ---- ortak uniformlar
const V=(x,y,z)=>new T.Vector3(x,y,z),hx=h=>{const c=new T.Color().setStyle(h,T.SRGBColorSpace);return V(c.r,c.g,c.b)};
const U={t0:{value:tek[0]},t1:{value:tek[1]},t2:{value:tek[2]},e0:{value:V(...S.en[0])},e1:{value:V(...S.en[1])},e2:{value:V(...S.en[2])},
 gok:{value:V()},lam:{value:V()},gun:{value:V()},d:{value:Array.from({length:6},()=>V())},uem:{value:Array.from({length:12},()=>V())},sis:{value:V()},sisY:{value:.02},z:{value:0},poz:{value:1},yans:{value:null},ek:{value:new T.Vector2()},islak:{value:1},dis:{value:2.2},koy:{value:0},ayna:{value:0}};
const ton=`vec3 ton(vec3 x){x*=poz;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}`;
const ORT=`precision highp float;uniform sampler2D t0,t1,t2;uniform vec3 e0,e1,e2,gok,lam,gun,sis;uniform vec3 d[6];uniform float sisY,poz,z,dis;
varying vec2 vu;varying vec3 vr,ve,vw;varying float vd;${ton}
vec3 isik(vec2 u){vec3 a=pow(texture2D(t0,u).rgb,vec3(2.2))*e0,b=pow(texture2D(t1,u).rgb,vec3(2.2))*e1,c=pow(texture2D(t2,u).rgb,vec3(2.2))*e2;
float o=1.+dis*step(abs(vw.x),2.56)*step(-27.95,vw.z);return a.r*gok+a.g*lam+a.b*gun+(b.r*d[0]+b.g*d[1]+b.b*d[2]+c.r*d[3]+c.g*d[4]+c.b*d[5])*o;}
vec3 sisle(vec3 c){float f=1.-exp(-pow(vd*sisY,1.6));return mix(c,sis,f);}`;
const VS=`uniform vec3 uem[12];uniform float koy;attribute vec3 renk;attribute float em;varying vec2 vu;varying vec3 vr,ve,vw;varying float vd;
void main(){vec3 p=position;p.y+=koy;vec4 w=modelMatrix*vec4(p,1.);vw=vec3(w.x,p.y,w.z);vu=vec2(uv.x,1.-uv.y);vr=pow(renk,vec3(2.2));int i=int(em+.5);ve=vec3(0.);for(int k=0;k<12;k++)if(k==i)ve=uem[k];vec4 m=viewMatrix*w;vd=-m.z;gl_Position=projectionMatrix*m;}`;
// ışık haritası üst satırdan yazıldı → v ters
const anaM=new T.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:ORT+`void main(){vec3 c=vr*isik(vec2(vu.x,vu.y))+vr*ve;gl_FragColor=vec4(ton(sisle(c)),1.);}`,side:T.DoubleSide});
const zemM=new T.ShaderMaterial({uniforms:U,vertexShader:VS,side:T.DoubleSide,fragmentShader:ORT+`uniform sampler2D yans;uniform vec2 ek;uniform float islak;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=vw.xz*vec2(3.1,4.6);float s=floor(q.y);q.x+=mod(s,2.)*.5+h(vec2(s,3.))*.2;vec2 id=vec2(floor(q.x),s),f=fract(q)-.5;
float yak=clamp(1.-(vd-3.)/16.,0.,1.);float r=length(max(abs(f)-vec2(.30,.27),0.));float der=smoothstep(.10,.22,r);
float tas=.62+.5*h(id);float su=smoothstep(.42,.66,n(vw.xz*.55)*.7+n(vw.xz*1.7)*.3)*islak;
vec3 alb=vr*.62*mix(1.,tas*(1.-.62*der),yak);
vec2 g=(vec2(h(id+7.),h(id+3.))-.5)*.030+f*.022*(1.-der);g*=yak*(1.-su*.93);g+=su*.0035*vec2(sin(vw.x*31.+z*3.)*sin(vw.z*23.-z*2.),sin(vw.z*29.+z*4.));
vec2 e=gl_FragCoord.xy/ek;vec3 y=texture2D(yans,e+g).rgb;y=y*.5+.25*(texture2D(yans,e+g*1.8+vec2(0.,.012)).rgb+texture2D(yans,e-g*.8+vec2(0.,.024)).rgb);y=pow(y,vec3(2.2));
vec3 bk=normalize(cameraPosition-vec3(vw.x,0.,vw.z));float fr=.12+.88*pow(1.-clamp(bk.y,0.,1.),2.6);
float k=islak*mix(.8*(1.-.6*der*yak),1.55,su)*mix(.45,1.,fr);
vec3 c=alb*isik(vec2(vu.x,vu.y))*(1.-.45*su);vec3 o=ton(sisle(c));o=pow(o,vec3(2.2))+y*k;gl_FragColor=vec4(pow(o,vec3(1./2.2)),1.);}`});
const kepM=()=>new T.ShaderMaterial({uniforms:{...U,koy:{value:0}},vertexShader:VS,side:T.DoubleSide,fragmentShader:ORT+`void main(){if(vw.y>2.5)discard;float s=.72+.28*sin(vw.y*64.4);vec3 c=vr*s*(isik(vec2(vu.x,vu.y))+gok*.10);gl_FragColor=vec4(ton(sisle(c)),1.);}`});
const sc=new T.Scene(),kok=new T.Group();sc.add(kok);const ekle=(g,m)=>{const o=new T.Mesh(g,m);o.frustumCulled=false;kok.add(o);return o};
ekle(geo(idx.ana),anaM);const zem=ekle(geo(idx.zemin),zemM);const kep=[1,2,3,4,5,6].map(i=>ekle(geo(idx['k'+i]),kepM()));
// gök
const gokM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{a:{value:V()},b:{value:V()},c:{value:V()},yil:{value:1},s:{value:0}},vertexShader:`varying vec3 v;void main(){v=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4((modelMatrix*vec4(position,0.)).xyz,1.);gl_Position=p.xyww;}`,
fragmentShader:`precision highp float;varying vec3 v;uniform vec3 a,b,c;uniform float yil,s;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 d=normalize(v);float y=abs(d.y);vec3 k=mix(b,a,pow(clamp(y*1.9,0.,1.),.55));float g=max(dot(d,normalize(vec3(.25,.06,-1.))),0.);k+=c*(pow(g,5.)*.55+pow(g,60.)*.9)*s;vec3 q=floor(d*190.);float r=h(q);k+=step(.9972,r)*yil*(.35+.65*h(q+3.))*smoothstep(.05,.4,y);gl_FragColor=vec4(pow(k,vec3(1./2.2)),1.);}`});
const gk=new T.Mesh(new T.SphereGeometry(1,40,24),gokM);gk.frustumCulled=false;gk.renderOrder=-1;kok.add(gk);
// ---- tabelalar
const levM=(tx,o={})=>new T.ShaderMaterial({transparent:!!o.say,depthWrite:!o.say,side:T.DoubleSide,uniforms:{t:{value:tx},k:{value:0},los:{value:o.los??.06},sis:U.sis,sisY:U.sisY,a:{value:1}},vertexShader:`varying vec2 u;varying float vd;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);vd=-m.z;gl_Position=projectionMatrix*m;}`,
fragmentShader:`precision highp float;varying vec2 u;varying float vd;uniform sampler2D t;uniform float k,los,sisY,a;uniform vec3 sis;void main(){vec4 c=texture2D(t,u);float f=exp(-pow(vd*sisY,1.6));vec3 r=c.rgb*mix(los,1.,k);r=mix(pow(sis,vec3(1./2.2)),r,f);gl_FragColor=vec4(r,c.a*a);if(c.a*a<.02)discard;}`});
const tuval=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const t=new T.CanvasTexture(c);t.anisotropy=8;t.colorSpace=T.NoColorSpace;t.ciz=(...a)=>{x.clearRect(0,0,w,h);f(x,...a);t.needsUpdate=true};return t};
const yaz=(x,s,fnt,b,X,Y,mw)=>{x.font=fnt.replace('#',b);while(x.measureText(s).width>mw&&b>14){b-=3;x.font=fnt.replace('#',b)}x.textAlign='center';x.textBaseline='middle';const m=x.measureText(s);x.fillText(s,X,Y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);return b};
const yuv=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
const TB=[['Terzi','#px Lob','#f3ead6','#1f5b60'],['Berber','#px Lim','#b3262b','#fff4e0'],['Kahve','#px Rig','#ef9a4c','#2a1710'],['Çiçek','#px Pac','#f6c9d3','#a3234f'],['Fırın','#px Bun','#ffcf5a','#7c2a12']];
const DK=[['R',3.1],['L',7.3],['R',11.5],['L',15.7],['R',19.9],['S',28]];
const RNK=['#ffdcae','#ffe9d2','#ffb56b','#ffd3dc','#ffa04a','#ffcf95'].map(hx);
const isl=[],levha=(w,h,m,x,y,z,ry)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=ry;kok.add(o);return o};
const kutuM=new T.MeshBasicMaterial({color:0x0b1112});
const yanT=(yan,y,m,w=1.0,h=.72,z=3.75)=>{const s=yan=='L'?-1:1,X=s*(2.5-.14-w/2);const k=new T.Mesh(new T.BoxGeometry(w+.07,h+.07,.13),kutuM);k.position.set(X,z,-y);kok.add(k);levha(w,h,m,X,z,-y+.072,0);levha(w,h,m,X,z,-y-.072,Math.PI)};
DK.forEach(([yan,y],i)=>{if(i==5)return;const[ad,f,bg,fg]=TB[i];
 const a=tuval(1024,140,x=>{x.fillStyle=bg;x.fillRect(0,0,1024,140);x.fillStyle=fg;yaz(x,ad,f,112,512,70,900)});a.ciz();const m=levM(a);isl.push([m,i]);
 const t_=i==0||i==2||i==3;levha(3.5,t_?.52:.46,m,(yan=='L'?-1:1)*(t_?2.36:2.425),t_?3.43:2.84,-y,yan=='L'?Math.PI/2:-Math.PI/2);
 const b=tuval(400,288,x=>{x.fillStyle=bg;x.fillRect(0,0,400,288);x.strokeStyle=fg;x.lineWidth=8;x.strokeRect(16,16,368,256);x.fillStyle=fg;yaz(x,ad,f,120,200,146,320)});b.ciz();const n=levM(b);isl.push([n,i]);yanT(yan,y+1.75,n)});
[['L',3.1,'Eczane'],['R',7.3,'Manav'],['L',11.5,'Tesisat'],['R',15.7,'Kasap'],['L',19.9,'Optik']].forEach(([yan,y,ad])=>{const b=tuval(300,216,x=>{x.fillStyle='#c9c4b4';x.fillRect(0,0,300,216);x.fillStyle='#28302f';yaz(x,ad,'800 #px Bsd',92,150,112,250)});b.ciz();yanT(yan,y+1.5,levM(b,{los:.17}),.9,.65,3.7)});
// senin tabelan: neon
let ad='';try{ad=localStorage.getItem('dukkan')||''}catch(e){}
const nT=tuval(2048,420,(x,s)=>{x.shadowColor='#ff3d6e';x.lineJoin='round';x.fillStyle='#ff3d6e';x.shadowBlur=70;let b=yaz(x,s,'#px Pac',250,1024,200,1880);x.shadowBlur=30;yaz(x,s,'#px Pac',b,1024,200,1880);x.shadowBlur=0;x.fillStyle='#fff0f2';yaz(x,s,'#px Pac',b,1024,200,1880)});
const nM=levM(nT,{say:1,los:.10});const zn=tuval(64,8,x=>{x.fillStyle='#101c1d';x.fillRect(0,0,64,8)});zn.ciz();
levha(4.05,.94,levM(zn,{los:1}),0,3.42,-27.86,0);const neon=levha(4.0,.82,nM,0,3.42,-27.83,0);neon.renderOrder=5;
// ---- telefon
const siteS='#f7c843';
const tT=tuval(620,1280,(x,s)=>{x.fillStyle=siteS;x.fillRect(0,0,620,1280);x.fillStyle='#10201f';x.font='700 30px Fig';x.textAlign='left';x.textBaseline='alphabetic';x.fillText('00:12',44,62);x.fillStyle='#10201f';yaz(x,s,'#px Pac',92,310,210,540);
 x.fillStyle='#10201f';x.font='900 40px Bsd';x.textAlign='center';x.fillText('Şu an 1 kişi sitenizde',310,345);
 const sat=[['Saat seçti','18.30'],['Fiyata baktı','✓'],['Randevu istedi','✓']];sat.forEach(([a,b],i)=>{const y=850+i*128;x.fillStyle='#fff';yuv(x,40,y,540,106,26);x.fill();x.fillStyle='#10201f';x.font='700 34px Fig';x.textAlign='left';x.fillText(a,72,y+65);x.textAlign='right';x.font='900 40px Bsd';x.fillText(b,548,y+67)})});
const tel=new T.Group();{const s=new T.Shape(),w=.225,h=.455,r=.045;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);const g=new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false});g.translate(0,0,-.03);tel.add(new T.Mesh(g,new T.MeshBasicMaterial({color:0x05090a})))}
const tM=levM(tT,{los:.0}),ek=new T.Mesh(new T.PlaneGeometry(.42,.867),tM);ek.position.z=.003;tel.add(ek);tel.position.set(0,1.465,-29.86);tel.rotation.x=-.06;kok.add(tel);
const adYaz=()=>{const s=ad.trim()||'Sizin Dükkân';nT.ciz(s);tT.ciz(s);$('gunaydin').textContent=ad.trim()?`Günaydın, ${ad.trim()}.`:'Günaydın.';$('ad2').textContent=ad.trim()||'Dükkânınız'};
$('ad').value=ad;adYaz();$('ad').addEventListener('input',e=>{ad=e.target.value;try{localStorage.setItem('dukkan',ad)}catch(e){}adYaz();titre=1});$('ad').addEventListener('keydown',e=>{if(e.key=='Enter')e.target.blur()});let titre=0;
// ---- mesaj balonları
const BL=[[-1.35,1.75,-3.3,'Açık mısınız?'],[1.4,2.15,-5.2,'Fiyat ne kadar?'],[-1.15,2.7,-6.7,'Yarın yer var mı?'],[1.25,1.35,-7.9,'Kaça kadar açıksınız?'],[-1.5,1.5,-9.8,'Alo?'],[.95,2.75,-10.4,'Konum atar mısınız?'],[-.6,2.0,-13,'Neyse, başka yere bakarım.']].map(([x,y,z,s])=>{const t=tuval(720,190,c=>{c.font='700 54px Fig';const w=Math.min(690,c.measureText(s).width+92);c.fillStyle='#f4fff2';yuv(c,360-w/2,14,w,128,40);c.fill();c.beginPath();c.moveTo(360-w/2+34,130);c.lineTo(360-w/2+20,182);c.lineTo(360-w/2+88,138);c.fill();c.fillStyle='#0d2a22';yaz(c,s,'700 #px Fig',54,360,80,640)});t.ciz();const m=levM(t,{say:1});m.depthTest=false;m.uniforms.k.value=1;m.uniforms.a.value=0;const o=levha(1.75,.46,m,x,y,z,0);o.renderOrder=6;o.y0=y;return o});
// ---- ışık haleleri
const HL=[];S.lamba.forEach(p=>HL.push([p[0],p[2]+.1,-p[1],2.6,7]));S.amp.forEach((p,i)=>HL.push([p[0],p[2],-p[1],.62,8]));DK.forEach(([y,z],i)=>{if(i<5){const x=y=='L'?-1.86:1.86;HL.push([x,3.75,-z-1.75+.1,2.3,i],[x,3.75,-z-1.75-.1,2.3,i])}});
const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(HL.flatMap(h=>h.slice(0,3)),3));hg.setAttribute('b',new T.Float32BufferAttribute(HL.flatMap(h=>h.slice(3)),2));
const hM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{r:{value:Array.from({length:12},()=>V())},ol:{value:1}},vertexShader:`uniform vec3 r[12];uniform float ol;attribute vec2 b;varying vec3 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);int i=int(b.y+.5);c=vec3(0.);for(int k=0;k<12;k++)if(k==i)c=r[k];c*=smoothstep(.4,2.5,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=min(ol*b.x/-m.z,ol*.5);}`,
fragmentShader:`precision mediump float;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),2.6);gl_FragColor=vec4(c*a,1.);}`});
const hp=new T.Points(hg,hM);hp.frustumCulled=false;hp.renderOrder=7;kok.add(hp);
// ---- yağmur
const YN=innerWidth<800?420:900,ya=[],yb=[];for(let i=0;i<YN;i++){const x=Math.random(),y=Math.random(),z=Math.random(),h=Math.random();ya.push(x,y,z,x,y,z);yb.push(0,h,1,h)}
const yg=new T.BufferGeometry();yg.setAttribute('position',new T.Float32BufferAttribute(ya,3));yg.setAttribute('b',new T.Float32BufferAttribute(yb,2));
const yM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{z:U.z,a:{value:1},k:{value:V()}},vertexShader:`uniform float z;uniform vec3 k;attribute vec2 b;varying float o;void main(){vec3 B=vec3(9.,8.,14.);vec3 p=position*B;p.y=mod(p.y-z*(7.+b.y*3.),B.y);p.xz=mod(p.xz-k.xz,B.xz)-B.xz*.5+k.xz;p.y=p.y-B.y*.5+max(k.y,3.6);p.y+=b.x*.24;p.x+=b.x*.012;vec4 m=viewMatrix*vec4(p,1.);o=(.35+.65*b.x)*smoothstep(.5,2.,-m.z)*step(0.,p.y);gl_Position=projectionMatrix*m;}`,
fragmentShader:`precision mediump float;varying float o;uniform float a;void main(){gl_FragColor=vec4(vec3(.62,.78,.78)*.34*o*a,1.);}`});
const yag=new T.LineSegments(yg,yM);yag.frustumCulled=false;yag.renderOrder=8;sc.add(yag);
// ---- kamera yolu: [p, konum, bakış] (x, yükseklik, sokak boyunca ileri)
const dar=innerWidth<innerHeight,DUK=[[.445,1,3.1],[.505,-1,7.3],[.565,1,11.5],[.625,-1,15.7],[.685,1,19.9]].map(([p,s,y])=>[p,dar?[-1.85*s,1.6,y-2.1]:[-1.5*s,1.55,y-2.3],dar?[2.9*s,1.62,y+.35]:[2.6*s,1.62,y+.75]]);
const YOL=[[0,[0,19,-15],[0,0,11]],[.07,[0,18.4,-14.4],[0,0,11]],[.17,[0,7.2,-9.5],[0,1.2,8]],[.24,[0,2.0,-3.6],[0,2.2,8]],[.31,[-.2,1.6,-.4],[.25,2.0,9]],[.385,[-.3,1.6,.2],[.2,2.0,8]],...DUK,[.745,[0,1.62,20.6],[.1,2.1,27]],[.79,[0,1.55,'s'],['sx','sb',28]],[.86,[0,1.55,'s'],['sx','sb',28]],[.90,[0,1.5,27.6],[0,1.46,29.86]],[.932,[0,1.465,'d'],[0,1.465,29.86]]];
const ILK=[[.932,[0,10.5,-7],[0,2.5,14]],[1,[0,8.2,-3],[0,4.6,20]]];
const oku=(Y,p,k)=>{let i=0;while(i<Y.length-2&&p>Y[i+1][0])i++;const A=Y[Math.max(0,i-1)],B=Y[i],C=Y[i+1],D=Y[Math.min(Y.length-1,i+2)],h=C[0]-B[0],u=cl((p-B[0])/h),o=[];for(let j=0;j<3;j++){const g=q=>{const v=q[k][j];return v==='d'?dal:v==='s'?(dar?19.6:21.6):v==='sb'?(dar?3.0:2.55):v==='sx'?(dar?0:-1.35):v},m1=C===A?0:(g(C)-g(A))/Math.max(1e-6,C[0]-A[0])*h,m2=(g(D)-g(B))/Math.max(1e-6,D[0]-B[0])*h,u2=u*u,u3=u2*u;o.push((2*u3-3*u2+1)*g(B)+(u3-2*u2+u)*m1+(-2*u3+3*u2)*g(C)+(u3-u2)*m2)}return o};
let dal=29.4,W,H,DPR,rt;const cam=new T.PerspectiveCamera(50,1,.03,400);
const olc=()=>{W=$('sahne').clientWidth;H=$('sahne').clientHeight;rd.setPixelRatio(DPR);rd.setSize(W,H,false);cam.aspect=W/H;cam.fov=W<H?66:cl(66-(W/H-1)*22,46,60);cam.updateProjectionMatrix();rt?.dispose();rt=new T.WebGLRenderTarget(Math.round(W*DPR*.5),Math.round(H*DPR*.5));rt.texture.minFilter=T.LinearFilter;U.yans.value=rt.texture;U.ek.value.set(W*DPR,H*DPR);hM.uniforms.ol.value=H*DPR/2/Math.tan(cam.fov*Math.PI/360);
 const tt=Math.tan(cam.fov*Math.PI/360);dal=29.86-Math.max(.045,Math.min(.19/(tt*cam.aspect),.40/tt)*.96)};
DPR=Math.min(devicePixelRatio||1,W<800?2:1.75)||1;olc();let gW=innerWidth;addEventListener('resize',()=>{if(innerWidth!=gW||Math.abs($('sahne').clientHeight-H)>2){gW=innerWidth;olc()}});
// ---- akış
const yol=$('yol');let hed=0,p=0,fx=0,fy=0,mX=0,mY=0;const kay=()=>hed=cl((scrollY-yol.offsetTop)/(yol.offsetHeight-innerHeight));addEventListener('scroll',kay,{passive:true});kay();p=hed;
if(!sakin&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{mX=e.clientX/W-.5;mY=e.clientY/H-.5});
const AC=[.405,.462,.522,.582,.642,.745],ac=AC.map(()=>0),sm=(v,a,b,u)=>v.set(mx(a.x,b.x,u),mx(a.y,b.y,u),mx(a.z,b.z,u)),Y=[...document.querySelectorAll('.y')];
const R={gokG:hx('#2f6a72'),gokS:hx('#b9d3de'),lam:hx('#ffb35c'),gun:hx('#ffb878'),sG:hx('#0c2e33'),sS:hx('#f4cfae'),aG:hx('#041417'),aS:hx('#5b9fbd')};
const tit=(i,z,a)=>a<=0?0:a>=1?1:(Math.sin(z*47+i*9)+Math.sin(z*31+i)>.2?1:.25)*mx(.3,1,a);
let son=0,ort=16,sayac=0;
function ciz(t){requestAnimationFrame(ciz);const dt=Math.min(60,t-son||16);son=t;if(scrollY>yol.offsetTop+yol.offsetHeight||document.hidden)return;
 // yavaş cihazda çözünürlüğü düşür
 ort+=(dt-ort)*.04;if(++sayac>70&&ort>27&&DPR>1){DPR=Math.max(1,DPR*.8);olc();sayac=0}
 p+=(hed-p)*(sakin?1:1-Math.pow(.0016,dt/1000));if(Math.abs(hed-p)<4e-5)p=hed;fx+=(mX-fx)*.05;fy+=(mY-fy)*.05;const z=sakin?0:t/1000;U.z.value=z;
 const sabah=p>.936?ara(p,.936,1)*.55+.45:0,Q=p>.936?ILK:YOL,k=oku(Q,p,1),b=oku(Q,p,2),di=1-ara(p,.86,.91)*(p<.936);
 cam.position.set(k[0]+fx*.35*di,k[1]-fy*.18*di+Math.sin(z*.9)*.012*di,-k[2]);cam.lookAt(b[0]+fx*.9*di,b[1]-fy*.5*di,-b[2]);
 const once=t=>p>.936?1:t;
 AC.forEach((a,i)=>{ac[i]=ara(p,a,a+.045);const u=once(tit(i,z,cl((p-a-.008)/.028)));kep[i].material.uniforms.koy.value=ac[i]*2.46;kep[i].visible=ac[i]<.995;const g=u*mx(1,.42,sabah);U.d.value[i].copy(RNK[i]).multiplyScalar(g*(i==5?.85:.80));U.uem.value[i].copy(RNK[i]).multiplyScalar(g*3.2);hM.uniforms.r.value[i].copy(RNK[i]).multiplyScalar(u*.17*(1-sabah*.6));isl.forEach(([m,j])=>{if(j==i)m.uniforms.k.value=u})});
 titre*=.9;const ny=once(tit(7,z,cl((p-.752)/.03)))*(titre>.15?.55+.45*Math.sin(z*60):1);nM.uniforms.k.value=ny;tM.uniforms.k.value=once(ara(p,.765,.79));
 const ip=ara(p,.38,.62),la=mx(1,.12,sabah);
 sm(U.gok.value,R.gokG,R.gokS,sabah).multiplyScalar(mx(.24,.95,sabah));U.lam.value.copy(R.lam).multiplyScalar(.95*la);U.gun.value.copy(R.gun).multiplyScalar(sabah*2.3);
 for(let i=0;i<3;i++){const y=(.8+.2*Math.sin(z*1.3+i*2))*mx(.75,1,ip);U.uem.value[8+i].copy(R.lam).multiplyScalar(3.4*y)}hM.uniforms.r.value[8].copy(R.lam).multiplyScalar(.30*la);U.uem.value[7].copy(R.lam).multiplyScalar(4);hM.uniforms.r.value[7].copy(R.lam).multiplyScalar(.34*la);U.uem.value[6].copy(R.lam).multiplyScalar(.9*mx(1,.10,sabah));
 sm(U.sis.value,R.sG,R.sS,sabah);U.sis.value.multiplyScalar(mx(.5,.95,sabah));U.sisY.value=mx(.017,.0125,sabah);U.poz.value=mx(1.3,1.12,sabah);U.dis.value=mx(2.6,.6,sabah);$('golge').style.opacity=1-sabah*.4;
 gokM.uniforms.b.value.copy(U.sis.value);sm(gokM.uniforms.a.value,R.aG,R.aS,sabah).multiplyScalar(mx(.8,.9,sabah));gokM.uniforms.c.value.copy(R.gun);gokM.uniforms.yil.value=(1-sabah)*.9;gokM.uniforms.s.value=sabah;
 U.islak.value=mx(1,.55,sabah);yM.uniforms.a.value=(1-sabah)*(1-ara(p,.87,.90));yM.uniforms.k.value.copy(cam.position);yag.visible=yM.uniforms.a.value>.01;
 BL.forEach((o,i)=>{const a=.215+i*.019,v=ara(p,a,a+.022)*(1-ara(p,.385+i*.006,.41+i*.006));o.visible=v>.01;o.material.uniforms.a.value=v;const s=.5+.5*v+.12*Math.sin(Math.PI*cl((p-a)/.03));o.scale.setScalar(s*(W<H?.92:1.05)*mx(1,1.5,cl((-o.position.z-3)/9)));o.position.x=[-1.35,1.4,-1.15,1.25,-1.5,.95,-.6][i]*(W<H?.62:1);o.position.y=o.y0+Math.sin(z*1.1+i*1.7)*.05;o.quaternion.copy(cam.quaternion)});
 // yansıma: sahneyi yere göre ters çevirip aynı kamerayla çek
 if(p<.9||p>.936){zem.visible=false;kok.scale.y=-1;const y=yag.visible,bv=BL.map(o=>o.visible);yag.visible=false;BL.forEach(o=>o.visible=false);rd.setRenderTarget(rt);rd.render(sc,cam);rd.setRenderTarget(null);kok.scale.y=1;zem.visible=true;yag.visible=y;BL.forEach((o,i)=>o.visible=bv[i])}
 rd.render(sc,cam);
 // yazılar
 Y.forEach(e=>{const a=+e.dataset.a,b=+e.dataset.b,g=a<0?1:ara(p,a,a+.022),c=1-ara(p,b-.012,b+.012),o=g*c;e.style.opacity=o;e.style.visibility=o>.02?'visible':'hidden';e.style.transform=`translateY(${(1-g)*46-(1-c)*46}px)`});
 $('ipucu').style.opacity=1-ara(p,.004,.03);
 const kp=$('kepenk'),kv=ara(p,.921,.931);kp.style.opacity=kv;kp.style.visibility=kv>0&&p<.999?'visible':'hidden';kp.style.transform=`translateY(${-104*ara(p,.945,.985)}%)`;
 const dk=Math.round(p<.2?p/.2*13:p<.9?13+(p-.2)/.7*250:263+(p-.9)/.09*200),m=(23*60+47+Math.min(dk,463))%1440;$('saat').textContent=String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
 document.querySelector('header').style.color=kv>.5&&p<.965?'#10201f':'#fff'}
requestAnimationFrame(t=>{ciz(t);yuk(100);$('yuk').style.opacity=0;setTimeout(()=>$('yuk').remove(),800);window.HAZIR=1});
})().catch(e=>{console.error(e);document.getElementById('yuk').style.opacity=0});
