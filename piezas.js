// Goldtown: piezas en 3D. Personajes, trajes, casas y volcán salen del motor de los videos de Simobloky (Three.js).
const V=Math.PI;
let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const mc={};const M=c=>typeof c=='object'?c:mc[c]??=new T.MeshStandardMaterial({color:c,roughness:.78});
function mesh(p,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,M(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const box=(p,w,h,d,c,x,y,z,r=.07)=>mesh(p,new T.RoundedBoxGeometry(w,h,d,1,Math.min(r,w/2.1,h/2.1,d/2.1)),c,x,y,z);
const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
function tex(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t}
const pk={},planks=(c,rx,ry)=>pk[c+rx+'_'+ry]??=new T.MeshStandardMaterial({roughness:.8,map:tex(512,512,g=>{const b=new T.Color(c);for(let i=0;i<8;i++){g.fillStyle='#'+b.clone().offsetHSL(0,0,(rnd()-.5)*.05).getHexString();g.fillRect(0,i*64,512,64);g.fillStyle='rgba(80,40,15,.3)';g.fillRect(0,i*64,512,3);g.fillRect((i*197)%512,i*64,3,64)}},rx,ry)});
function spike(p,m,x,y,z,len,r,dx,dy,dz){const g=new T.ConeGeometry(r,len,4);g.translate(0,len/2,0);const o=mesh(p,g,m,x,y,z);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx,dy,dz).normalize());o.scale.z=.55;return o}

const fc={};function face(m){return fc[m]??=tex(256,256,g=>{g.scale(.5,.5);g.strokeStyle=g.fillStyle='#1c1210';g.lineCap='round';
 for(const[x,d]of[[172,1],[340,-1]]){if(m=='joy'){g.lineWidth=17;g.beginPath();g.arc(x,240,36,V*1.15,V*1.85);g.stroke()}else{g.fillStyle='#fff';g.lineWidth=11;g.beginPath();g.ellipse(x,225,42,m=='angry'?36:48,0,0,7);g.fill();g.stroke();g.fillStyle='#1c1210';g.beginPath();g.arc(x+3,232,19,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+10,224,6,0,7);g.fill()}
  const k=m=='angry'||m=='strain'?-26:m=='sad'?24:14;g.lineWidth=16;g.beginPath();g.moveTo(x-38,155+(d>0?k:-k));g.lineTo(x+38,155+(d>0?-k:k));g.stroke()}
 g.fillStyle='#2a0f0f';g.lineWidth=14;g.beginPath();
 if(m=='wow')g.ellipse(256,362,30,36,0,0,7),g.fill();else if(m=='joy'){g.arc(256,335,62,0,V);g.fill()}else if(m=='smug'){g.arc(256,318,66,.4,V-.9);g.stroke()}else if(m=='sad'||m=='angry'){g.arc(256,392,52,V*1.2,V*1.8);g.stroke()}else{g.fillStyle='#fff';g.rect(200,332,112,48);g.fill();g.stroke();g.moveTo(200,356);g.lineTo(312,356);g.stroke()}})}
const K={papa:{sh:'#4f7ca8',pn:'#3d3d46',hair:'#3a2415',style:'short',s:1.16},dir:{sh:'#f7f7f2',pn:'#e8b08a',sk:'#e8b08a',style:'bald',glasses:1,stache:1,s:1.1},simo:{sh:'#f4b928',pn:'#34507e',hat:1,hood:1,hair:'#f2cf55',style:'short'},mama:{sh:'#c8578f',pn:'#4a3b63',hair:'#5a2f1c',style:'long',s:1.14},abu:{sh:'#6f9c6a',pn:'#6b5a48',hair:'#e8e8e8',style:'bald',glasses:1,stache:1,s:1.08},nina:{sh:'#35b5c9',pn:'#3b3f6b',hair:'#b4461f',style:'buns',s:.98},sis:{sh:'#ef6fa8',pn:'#5a62b0',hair:'#2b1a12',style:'bun',s:.68},a:{sh:'#e0574a',pn:'#2f4a5c',hair:'#6a3d17'},b:{sh:'#6a7fe0',pn:'#54402f',hair:'#d9a53a',style:'long'}};
function guy(S,k,x,z,ry=0,mood='joy',o={}){const c={...K[k],...o},G=grp(S,x,c.y||0,z),sk=c.sk||'#dc9f74';G.rotation.y=ry;G.scale.setScalar(c.s||1);
 for(const s of[-1,1]){const l=grp(G,s*.52,1.9,0);l.rotation.z=s*.07;if(c.sit)l.rotation.x=-V/2;box(l,.98,.95,1,c.pn,0,-.46,0);box(l,.96,.8,.98,c.pn,0,-1.32,0);box(l,1,.26,1.06,'#d8432e',0,-1.77,.03)}
 const U=grp(G,0,1.9,0);U.rotation.x=c.lean||0;box(U,2.05,1.95,1.05,c.sh,0,.98,0,.12);
 if(c.hood){box(U,1.15,.55,.1,'#dda415',0,.55,.55);for(const s of[-1,1])box(U,.07,.62,.05,'#fff7e2',s*.2,1.5,.56,.02);box(U,1.5,.28,1.18,'#dda415',0,1.96,-.02,.13)}
 const arms=[-1,1].map((s,i)=>{const a=grp(U,s*1.5,1.72,0),r=(c.arms||[[-.15,-.12],[-.15,.12]])[i];a.rotation.set(r[0],0,r[1]);box(a,.93,1.15,.95,c.sh,0,-.34,0,.11);box(a,.86,.95,.88,sk,0,-1.36,0,.11);return a});
 const h=grp(U,0,2.68,.08);h.rotation.set(c.hx||0,c.hy||0,.05);box(h,1.36,1.3,1.22,sk,0,0,0,.46);
 const fg=new T.PlaneGeometry(1.2,1.2,12,12),p=fg.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),r=.46,ex=Math.max(Math.abs(X)-.22,0),ey=Math.max(Math.abs(Y)-.19,0);p.setZ(i,.15+Math.sqrt(Math.max(r*r-ex*ex-ey*ey,0))+.008)}fg.computeVertexNormals();const fm=new T.MeshStandardMaterial({map:face(mood),transparent:true,roughness:.8});h.add(new T.Mesh(fg,fm));
 const hr=c.hair||'#2b1a12',st=c.style||'spiky';
 if(st!='bald'){box(h,1.46,.9,.5,hr,0,.12,-.45,.22);if(!c.hat)box(h,1.48,.42,1.36,hr,0,.62,-.05,.2)}else for(const s of[-1,1])box(h,.22,.6,.9,hr,s*.68,0,-.2,.1);
 if(st=='spiky'){for(const s of[-1,1])for(let i=0;i<9;i++)spike(h,hr,s*.66,.42-rnd()*.25,.3-i*.11,.55+rnd()*.35,.19,s*(.45+rnd()*.3),-1+rnd()*.5,(rnd()-.5)*.5);for(let i=0;i<8;i++)spike(h,hr,-.58+i*.165,.52,.6,.2+rnd()*.16,.14,(rnd()-.3)*.9,-1,.12)}
 if(st=='long')for(const s of[-1,1])box(h,.34,1.5,1.1,hr,s*.7,-.25,-.15,.16),box(h,.7,.3,.2,hr,s*.36,.52,.6,.1);
 if(st=='buns')for(const s of[-1,1])mesh(h,new T.SphereGeometry(.36,24,16),hr,s*.72,.72,-.1),box(h,.7,.3,.2,hr,s*.36,.52,.6,.1);
 if(st=='bun'){mesh(h,new T.SphereGeometry(.42,24,16),hr,0,1.02,-.15);box(h,1.3,.3,.2,hr,0,.55,.6,.1)}
 if(st=='short'){for(const s of[-1,1])box(h,.16,.5,1,hr,s*.69,.22,-.08,.06);for(let i=0;i<6;i++)box(h,.2,.16+(i%3)*.07,.14,hr,-.52+i*.21,.46-(i%3)*.035,.61,.04)}
 if(c.hat){const P=['#2f9e4f','#3cb862','#27853f','#55c878'];box(h,1.52,.5,1.4,'#2f9e4f',0,.75,-.04,.08);
  for(let i=0;i<6;i++)for(let j=0;j<5;j++)box(h,.24,.05,.26,P[(i*7+j*3)%4],-.6+i*.24,1.01,-.56+j*.26,.01);
  for(let i=0;i<6;i++)for(let j=0;j<2;j++){const m=P[(i*5+j*2+1)%4];for(const s of[-1,1])box(h,.04,.22,.22,m,s*.765,.63+j*.23,-.6+i*.23,.01)}
  box(h,1.3,.12,.62,'#1d6b33',0,.54,.92,.03);box(h,.66,.5,.05,'#f6f1e8',0,.8,.675,.02);
  ['111','100','111','001','111'].forEach((r,j)=>[...r].forEach((v,i)=>{if(+v)box(h,.11,.085,.05,'#14532a',(i-1)*.11,.97-j*.085,.71,.008)}))}
 if(c.glasses){for(const s of[-1,1])mesh(h,new T.TorusGeometry(.2,.035,10,30),'#333',s*.23,.07,.66);box(h,.1,.04,.04,'#333',0,.07,.67)}
 if(c.stache)box(h,.62,.15,.14,'#eee',0,-.17,.63,.07);
 G.userData={U,arms,fm,h,legs:[G.children[0],G.children[1]]};return G}
function aim(G,i,x,y,z){G.updateMatrixWorld(true);const{U,arms}=G.userData,a=arms[i],t=U.worldToLocal(new T.Vector3(x,y,z)).sub(a.position).normalize();a.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),t)}
const glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const halo=(S,x,y,z,r,c,o=.22)=>{for(let i=1;i<=3;i++){const m=new T.Mesh(new T.SphereGeometry(r*i/2,24,16),new T.MeshBasicMaterial({color:c,transparent:true,opacity:o/i,depthWrite:false,blending:T.AdditiveBlending}));m.position.set(x,y,z);S.add(m)}};
function base(sky){const S=new T.Scene();S.background=new T.Color(sky);S.add(new T.HemisphereLight('#ffffff','#e2b892',2.3));const d=new T.DirectionalLight('#fff1da',1.5);d.position.set(5,14,9);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-14,right:14,top:16,bottom:-10});d.shadow.bias=-.0003;d.shadow.normalBias=.03;S.add(d);return S}
function house(S,x,z,c,h=7){const g=grp(S,x,0,z);box(g,5.6,h,3,planks(c,1,2),0,h/2,0);box(g,6.2,.5,3.6,'#b8503c',0,h+.2,0);box(g,5.8,.25,3.1,'#fbfaf6',0,h-.15,.05);box(g,1.3,2.6,.2,'#7a4a2c',-1.3,1.3,1.5);for(const[a,b]of[[1.2,1.9],[-1.2,4.8],[1.2,4.8]]){box(g,1.7,1.6,.15,'#fbfaf6',a,b,1.52);box(g,1.45,1.35,.1,'#6fa6de',a,b,1.58);box(g,.1,1.35,.1,'#fbfaf6',a,b,1.62)}}
function dirx(S,x,z,ry,mood,o){const g=vec(S,'dir',x,z,ry,mood,o);for(const l of g.userData.legs){box(l,1.04,.75,1.06,'#ffffff',0,-.35,0,.08);for(const[a,b]of[[-.25,-.2],[.22,-.45],[-.1,-.6],[.3,-.12]])box(l,.16,.16,.05,'#e0473c',a,b,.54,.07)}return g}

const ball=(p,r,c,x,y,z)=>mesh(p,new T.SphereGeometry(r,14,10),c,x,y,z);
const cyl=(p,a,b,h,c,x,y,z,n=18)=>mesh(p,new T.CylinderGeometry(a,b,h,n),c,x,y,z);
const cone=(p,r,h,c,x,y,z,n=12)=>mesh(p,new T.ConeGeometry(r,h,n),c,x,y,z);
const eyes=(p,x,y,z,r=.2)=>{for(const k of[-1,1]){ball(p,r,'#fff',k*x,y,z);ball(p,r*.5,'#111',k*x,y,z+r*.8)}};
function cape(U,c){const m=box(U,2.3,3.1,.12,c,0,.35,-.82,.05);m.rotation.x=.16}
function star(U,c,y,r=.45){const sh=new T.Shape();for(let i=0;i<10;i++){const a=i*V/5+V/2,q=i%2?r*.45:r;sh[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}return mesh(U,new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}),c,0,y,.53)}
const mask=(h,c)=>{box(h,1.66,.7,1.5,c,0,.68,-.02,.3);for(const k of[-1,1])box(h,.25,1.45,1.4,c,k*.77,.05,-.08,.12)};
// Disfraz fijo de cada vecino: [opciones de guy, piezas]. Salen de "Codigo trajes".
const FIT={
a:[{sh:'#4caf50',pn:'#4caf50',style:'short'},(U,h)=>{box(U,1.3,1.5,.08,'#f4e08a',0,.9,.54,.3);box(h,1.66,.75,1.5,'#4caf50',0,.68,-.02,.3);for(const s of[-1,1]){box(h,.25,1.5,1.4,'#4caf50',s*.77,.05,-.08,.12);ball(h,.19,'#fff',s*.4,1.02,.62);ball(h,.09,'#111',s*.4,1.02,.79)}for(let i=0;i<6;i++)cone(h,.12,.22,'#fff',-.62+i*.25,.33,.74,4).rotation.x=V;for(let i=0;i<4;i++)cone(h,.22,.45,'#ff9a2e',0,1.22-i*.05,.3-i*.34,4);const t=cone(U,.45,2.4,'#4caf50',.9,-.3,-1.1,12);t.rotation.x=-V/2-.5;t.rotation.z=-.5}],
nina:[{sh:'#ffd23b',pn:'#23232b'},(U,h)=>{for(const y of[.35,.95,1.55])box(U,2.1,.3,1.1,'#23232b',0,y,0);for(const k of[-1,1]){for(const[y,r]of[[1.9,.8],[1.0,.55]]){const m=ball(U,r,new T.MeshStandardMaterial({color:'#e8f8ff',transparent:true,opacity:.75}),k*(1.6+r*.6),y,-.8);m.scale.set(1.35,.8,.15);m.rotation.z=k*.4}cyl(h,.05,.05,.8,'#23232b',k*.35,1.2,0,8).rotation.z=-k*.4;ball(h,.18,'#23232b',k*.52,1.6,0)}box(h,1.5,.2,1.38,'#23232b',0,.7,-.05,.08)}],
mama:[{sh:'#ffd23b',pn:'#3f8f4a'},(U,h)=>{cyl(h,.6,.7,1.0,'#ffb51f',0,1.15,0);for(let j=0;j<3;j++)for(let i=0;i<10;i++){const a=i/10*V*2+j*.3;ball(h,.09,'#c97a10',Math.sin(a)*.66,.85+j*.3,Math.cos(a)*.66)}for(let i=0;i<7;i++){const a=i/7*V*2;cone(h,.16,.9,'#2f9e4f',Math.sin(a)*.25,2.0,Math.cos(a)*.25,6).rotation.set(Math.cos(a)*.6,0,-Math.sin(a)*.6)}}],
maestra:[{sh:'#3b2f8f',pn:'#2a2168',style:'bun',glasses:1},(U,h)=>{cyl(h,1.15,1.15,.12,'#3b2f8f',0,.78,0);cone(h,.75,2.0,'#3b2f8f',0,1.81,0,24).rotation.z=-.1;for(const[x,y]of[[-.2,1.3],[.2,1.75],[0,2.25]])star(h,'#ffd23b',y,.17).position.set(x,y,.75-(y-.75)*.37);for(const[x,y]of[[-.5,1.3],[.4,.8],[-.2,.45],[.6,1.5]])star(U,'#ffd23b',y,.2).position.x=x}],
papa:[{sh:'#c9472f',pn:'#e3a85a'},(U,h)=>{for(const k of[-1,1])box(U,.7,3.6,1.1,'#e9b063',k*1.0,1.3,-.35,.34);cyl(h,.45,.45,1.2,'#c9472f',0,1.1,-.1);ball(h,.45,'#c9472f',0,1.7,-.1);for(let i=0;i<9;i++)ball(U,.13,'#ffd91f',i%2?.25:-.25,.2+i*.2,.56)}],
dir:[{sh:'#2f6fe0',glasses:0},(U,h)=>{cape(U,'#d8332e');star(U,'#ffd23b',1.15);box(U,2.1,.25,1.1,'#ffd23b',0,.12,0);box(h,1.4,.34,.06,'#d8332e',0,.08,.6,.02);for(const x of[-.27,.27])box(h,.34,.2,.04,'#fff',x,.08,.64,.05),ball(h,.07,'#1c1210',x,.08,.67)}],
abu:[{sh:'#ffd23b',pn:'#ffd23b',glasses:0},(U,h,G)=>{for(const x of[-.34,.34])mesh(h,new T.TorusGeometry(.33,.09,12,30),'#e0473c',x,.08,.72);box(h,1.5,.16,.08,'#e0473c',0,.08,.6,.03);cyl(h,.13,.13,1.9,'#ff8a1f',.9,.75,0);cyl(h,.2,.2,.3,'#e0473c',.9,1.8,0);mesh(U,new T.TorusGeometry(1.35,.42,16,40),'#ff6fa8',0,.55,0).rotation.x=V/2;for(let i=0;i<6;i++){const a=i/6*V*2;ball(U,.3,'#fff',Math.sin(a)*1.38,.55,Math.cos(a)*1.38).scale.set(1,1.45,1)}for(const l of G.userData.legs)box(l,1.1,.2,1.9,'#17b8a6',0,-1.8,.45,.08)}],
sis:[{sh:'#23283a',pn:'#23283a',style:'short'},(U,h,G)=>{mask(h,'#23283a');eyes(h,.3,.85,.68,.13);cone(h,.2,.4,'#ff9a1f',0,.55,.9,4).rotation.x=V/2;ball(U,.95,'#f6f8fb',0,.9,.28).scale.set(.95,1.1,.35);for(const l of G.userData.legs)box(l,1.1,.25,1.6,'#ff9a1f',0,-1.8,.3,.1)}]};
function vec(S,k,x,z,ry,mood,o={}){const[opt,fn]=FIT[k],g=guy(S,k=='maestra'?'mama':k,x,z,ry,mood,{...opt,...o});fn(g.userData.U,g.userData.h,g);return g}
// Simo vestido de rey (look A7)
function me(S,x,z,ry=0,mood='joy',o={}){const g=guy(S,'simo',x,z,ry,mood,{sh:'#7a3fb8',pn:'#4a2a78',hood:0,hat:0,...o}),{U,h}=g.userData,gold=GOLD;cape(U,'#c92f4a');box(U,1.7,.42,1.2,'#fbfaf6',0,1.82,0,.2);for(const q of[-.55,-.18,.18,.55])ball(U,.06,'#222',q,1.82,.62);star(U,'#ffd23b',1.0,.34);cyl(h,.72,.72,.34,gold,0,.82,0);for(let i=0;i<7;i++){const a=i/7*V*2;cone(h,.17,.55,gold,Math.sin(a)*.68,1.2,Math.cos(a)*.68,4);ball(h,.09,i%2?'#e0473c':'#35b5c9',Math.sin(a)*.73,.82,Math.cos(a)*.73)}return g}
const GOLD=new T.MeshStandardMaterial({color:'#ffc928',roughness:.45,metalness:.15});
const arms=(g,a,b)=>{g.userData.arms[0].rotation.set(...a);g.userData.arms[1].rotation.set(...b)};
function globe(S,x,y,z,s){const g=grp(S,x,y,z);g.scale.setScalar(s);mesh(g,new T.CylinderGeometry(3.4,4,1.6,48),'#8f4a2c',0,.8,0);mesh(g,new T.TorusGeometry(3.5,.18,12,60),'#f4b928',0,1.6,0).rotation.x=V/2;
 mesh(g,new T.CylinderGeometry(3.3,3.3,.2,48),'#eef6ff',0,1.7,0);for(const[a,c,h]of[[-1.7,'#9fbf8f',2],[0,'#8fb4dc',3],[1.7,'#d98a80',2.2]]){const q=grp(g,a,1.8,-.9);box(q,1.3,h,1,c,0,h/2,0);const rf=mesh(q,new T.ConeGeometry(1.05,.8,4),'#b8503c',0,h+.4,0);rf.rotation.y=V/4;for(const b of[.5,1.3])box(q,.45,.45,.05,'#ffe27a',0,b,.52,.02)}
 const k=me(g,.3,1.3,0,'wow');k.scale.setScalar(.38);k.position.y=1.8;snow(g,160,0,1.9,0,5,4.2,4,.07);glass(g,0,4.4,0,3.9);return g}
function glass(S,x,y,z,r){const m=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.5);vec3 r=normalize(n);float s=smoothstep(.94,.975,dot(r,normalize(vec3(-.55,.55,.62))));gl_FragColor=vec4(mix(vec3(.75,.9,1.),vec3(1.),s),clamp(.07+f*.8+s*.7,0.,1.));}'});const o=new T.Mesh(new T.SphereGeometry(r,64,48),m);o.position.set(x,y,z);o.renderOrder=5;S.add(o)}
function snow(S,n,x,y,z,w,h,d,r=.09){const m=new T.MeshBasicMaterial({color:'#ffffff',toneMapped:false});for(let i=0;i<n;i++){const s=mesh(S,new T.SphereGeometry(r*(.5+rnd()),8,6),m,x+(rnd()-.5)*w,y+rnd()*h,z+(rnd()-.5)*d);s.castShadow=false}}
function night(S){S.children[0].intensity=1.25;S.children[1].color.set('#b9c8ff');S.children[1].intensity=1.1}
function bigeye(S,x,y,z,s){const g=grp(S,x,y,z);g.scale.setScalar(s);const sk=new T.MeshStandardMaterial({color:'#dc9f74',roughness:.8,side:T.DoubleSide}),R1=2.5;
 // cuenca de piel, globo ocular y parpados de verdad, con luz propia
 const so=mesh(g,new T.SphereGeometry(1,64,40),sk,0,0,-.35);so.scale.set(4.1,3.35,1.5);
 mesh(g,new T.SphereGeometry(R1,64,48),new T.MeshStandardMaterial({color:'#ffffff',roughness:.3}));
 const iris=tex(512,512,c=>{c.fillStyle='#17324f';c.fillRect(0,0,512,512);const q=c.createRadialGradient(256,256,60,256,256,245);q.addColorStop(0,'#a9dcf5');q.addColorStop(.45,'#5b9bd0');q.addColorStop(.85,'#2f659c');q.addColorStop(1,'#17324f');c.fillStyle=q;c.beginPath();c.arc(256,256,245,0,7);c.fill();for(let i=0;i<90;i++){const a=i/90*V*2,r=150+rnd()*75;c.strokeStyle=i%2?'rgba(255,255,255,.22)':'rgba(10,35,70,.28)';c.lineWidth=5;c.beginPath();c.moveTo(256+Math.cos(a)*105,256+Math.sin(a)*105);c.lineTo(256+Math.cos(a)*r,256+Math.sin(a)*r);c.stroke()}c.fillStyle='#0b0b10';c.beginPath();c.arc(256,256,118,0,7);c.fill()});
 const ir=grp(g),cap=new T.SphereGeometry(R1+.03,48,24,0,V*2,0,.6);{const p=cap.attributes.position,u=cap.attributes.uv,m=(R1+.03)*Math.sin(.6)*2;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/m,.5-p.getZ(i)/m)}cap.rotateX(V/2);
 mesh(ir,cap,new T.MeshStandardMaterial({map:iris,roughness:.22}));
 for(const[a,b,r]of[[.5,.55,.3],[-.5,-.5,.13]]){const m=new T.Mesh(new T.SphereGeometry(r,24,16),new T.MeshBasicMaterial({color:'#fff',toneMapped:false}));m.position.set(a,b,Math.sqrt(R1*R1-a*a-b*b)+.02);m.scale.z=.25;ir.add(m)}
 const lid=(up)=>{const l=grp(g),r=R1+.16;mesh(l,new T.SphereGeometry(r,64,24,0,V*2,up?0:V/2,V/2),sk);mesh(l,new T.TorusGeometry(r,up?.15:.09,12,80),up?'#3a2415':'#b97a55').rotation.x=V/2;
  if(up)for(let i=-3;i<=3;i++){const a=i*.27,m=box(l,.2,.17,.75,'#3a2415',Math.sin(a)*(r+.3),.1,Math.cos(a)*(r+.3),.06);m.rotation.set(-.35,a,0,'YXZ')}return l};
 const U=lid(1),D=lid(0);
 for(let i=0;i<7;i++){const k=(i-3)/3,m=box(g,.98,.8,.75,i%2?'#f2cf55':'#e8c040',k*2.75,3.45-k*k*.55,1.05-k*k*.35,.16);m.rotation.z=-k*.3}
 const li=new T.PointLight('#fff0dc',70,16,1.6);li.position.set(-2.5,4.5,8);g.add(li);
 g.userData={open:k=>{U.rotation.x=mix(.2,-.62,k);D.rotation.x=mix(.2,.62,k)},look:(a,b)=>ir.rotation.set(b,a,0)};g.userData.open(0);return g}

const clamp=v=>Math.max(0,Math.min(1,v)),eo=v=>1-Math.pow(1-clamp(v),3),ei=v=>Math.pow(clamp(v),2.4),back=v=>{v=clamp(v)-1;return 1+v*v*(2.7*v+1.7)},mix=(a,b,k)=>a+(b-a)*k;
const mood=(g,m)=>g.userData.fm.map=face(m);
const walk=(g,t,a=.55,f=10)=>g.userData.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*f+i*V)*a);
function burst(S,x,y,z,n,r,cols,sz=.16){for(let i=0;i<n;i++){const a=rnd()*7,e=rnd()*2-1,d=r*(.4+rnd()*.7),m=mesh(S,new T.BoxGeometry(sz,sz,sz),cols[i%cols.length],x+Math.cos(a)*d,y+e*d*.7,z+Math.sin(a)*d*.6);m.rotation.set(rnd()*3,rnd()*3,0);m.scale.setScalar(.4+rnd())}}
const LAVA=new T.MeshStandardMaterial({color:'#e23405',emissive:'#ff2a00',emissiveIntensity:.22,roughness:.35});
const LHOT=new T.MeshStandardMaterial({color:'#ff9410',emissive:'#ff8000',emissiveIntensity:.3,roughness:.4});
const JEL=new T.MeshStandardMaterial({color:'#ff3566',emissive:'#ff1f50',emissiveIntensity:.18,roughness:.12,transparent:true,opacity:.86});
const FLAN=JEL.clone();FLAN.opacity=.95;
const lavaTex=()=>tex(512,512,g=>{g.scale(.5,.5);g.fillStyle='#f23c04';g.fillRect(0,0,1024,1024);const bl=(n,c,a,b)=>{g.fillStyle=c;for(let i=0;i<n;i++){const x=rnd()*1024,y=rnd()*1024,r=a+rnd()*b,q=.45+rnd()*.4;for(const X of[-1024,0,1024])for(const Y of[-1024,0,1024]){g.beginPath();g.ellipse(x+X,y+Y,r,r*q,0,0,7);g.fill()}}};bl(26,'#b81f04',50,70);bl(24,'#ff6a08',35,60);bl(22,'#ffa414',14,34);bl(16,'#ffe060',5,12)},5,5);
function berry(P,x,y,z,s=.4){const g=grp(P,x,y,z);g.scale.setScalar(s);g.rotation.set(rnd()*2-1,rnd()*6,rnd()*2-1);const c=cone(g,.75,1.4,'#e3213c',0,0,0,18);c.rotation.x=V;ball(g,.75,'#e3213c',0,.68,0).scale.y=.45;for(let i=0;i<5;i++){const a=i/5*V*2;box(g,.5,.08,.22,'#3fae4e',Math.cos(a)*.35,1.02,Math.sin(a)*.35,.03).rotation.y=-a}return g}
const mats={};
function rock(P,rt,rb,h,x,y,z,c='#7a5546',j=.35){const g0=new T.CylinderGeometry(rt,rb,h,16,7),p=g0.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),d=p.getZ(i),k=Math.sin(Math.round(a*50)*.37+Math.round(b*50)*.71+Math.round(d*50)*.53);if(Math.abs(b)<h/2-.01){p.setX(i,a*(1+k*j*.22));p.setZ(i,d*(1+k*j*.22))}}
 const geo=g0.toNonIndexed();geo.computeVertexNormals();return mesh(P,geo,mats[c]??=new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.9}),x,y+h/2,z)}
const tube=(P,pts,r,m)=>{const o=mesh(P,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),40,r,12),m);return o};
// volcan con chorretones; m = material de la lava
function volcano(P,x,y,z,s=1,m=LAVA,o={}){const g=grp(P,x,y,z);g.scale.setScalar(s);rock(g,2.6,9,14,0,0,0,o.c||'#7d5647',.5);const rim=mesh(g,new T.TorusGeometry(2.6,.55,6,16),mats[o.c2||'#5f3f35']??=new T.MeshStandardMaterial({color:o.c2||'#5f3f35',flatShading:true}),0,14,0);rim.rotation.x=V/2;cyl(g,2.5,2.5,.4,m,0,14.1,0);
 if(!o.dry)for(let i=0;i<9;i++){const a=-1.5+i*.375+(rnd()-.5)*.15,L0=.35+rnd()*.55,pts=[];for(let k=0;k<=6;k++){const q=k/6*L0,r=2.5+6.4*q+.35,w=a+Math.sin(k*1.4+i)*.05;pts.push([Math.sin(w)*r,14.5-14*q-(k?0:.1),Math.cos(w)*r])}const r=.32+rnd()*.35;tube(g,pts,r,m);ball(g,r*1.45,m,...pts[6])}
 return g}
function smoke(P,x,y,z,n,s,c='#8d8792'){for(let i=0;i<n;i++){const k=i/n;ball(P,s*(.6+k*1.1+rnd()*.3),c,x+(rnd()-.5)*s*(1+k*4),y+k*s*5,z+(rnd()-.5)*s)}}
const clouds=(S,c='#eef6ff',y=18)=>{for(let i=0;i<7;i++)ball(S,1.2+rnd(),c,-14+rnd()*28,y+rnd()*8,-30).scale.set(2.2,.7,1)};
function sign(P,txt,x,y,z,w=3.6,bg='#fff3d6',fg='#8f3a22'){const m=new T.MeshStandardMaterial({map:tex(512,150,g=>{g.fillStyle=bg;g.fillRect(0,0,512,150);g.fillStyle=fg;g.font='900 88px Montserrat';g.textAlign='center';let q=g.measureText(txt).width;if(q>470)g.font=`900 ${88*470/q|0}px Montserrat`;g.fillText(txt,256,106)})});box(P,w+.25,w*.3+.25,.2,fg,x,y,z);const p=mesh(P,new T.PlaneGeometry(w,w*.3),m,x,y,z+.12);return p}
function H2(S,x,y,z,c,h,txt,rz=0,ry=0){const g=grp(S,x,y,z);g.rotation.set(0,ry,rz);house(g,0,0,c,h);if(txt)sign(g,txt,0,h-1.05,1.75,3.5);return g}
function tub(P,x,y,z,ry=0){const g=grp(P,x,y,z);g.rotation.y=ry;const w='#fbfaf6';box(g,3.4,.4,5,w,0,.2,0,.18);for(const s of[-1,1]){box(g,.4,2.1,5,w,s*1.7,1.1,0,.18);box(g,3.4,2.1,.4,w,0,1.1,s*2.4,.18);box(g,.65,.3,5.5,'#e6eef5',s*1.75,2.15,0,.14);box(g,4,.3,.6,'#e6eef5',0,2.15,s*2.5,.14)}box(g,3.1,.2,4.6,'#9fd8f2',0,1.55,0);for(let i=0;i<16;i++)ball(g,.25+rnd()*.25,'#ffffff',(rnd()-.5)*2.8,1.7,(rnd()-.5)*4);cyl(g,.12,.12,1.2,'#c9ced6',-1.2,2.7,-2.5);box(g,.24,.24,.9,'#c9ced6',-1.2,3.3,-2.2);return g}
function board(P,x,y,z,ry=0){const g=grp(P,x,y,z);g.rotation.y=ry;box(g,5.2,.35,6.4,'#8f5328',0,0,0,.1);box(g,4.6,.1,5.8,'#2f5c46',0,.18,0);for(let i=0;i<3;i++)box(g,1.5,.03,.14,'#dfeee4',-1.3,.25,1.4+i*.5);return g}
function door(P,x,y,z,ry=0){const g=grp(P,x,y,z);g.rotation.y=ry;box(g,3.4,.35,6.4,'#a8623a',0,0,0,.08);for(const s of[-1,1])for(const q of[-.8,.8])box(g,1.1,.12,2.5,'#8a4c2a',q,.17,s*1.5,.05);ball(g,.24,'#ffd23b',1.3,.35,.1);return g}
function flan(P,x,y,z,s=1,m=FLAN){const g=grp(P,x,y,z);g.scale.setScalar(s);cyl(g,.62,1,1.1,m,0,.6,0,12);for(let i=0;i<12;i++){const a=i/12*V*2,c=box(g,.28,1.05,.28,m,Math.cos(a)*.78,.55,Math.sin(a)*.78,.12);c.rotation.set(-Math.sin(a)*.32,0,Math.cos(a)*.32)}ball(g,.3,'#fff',0,1.25,0);ball(g,.2,'#e3213c',0,1.5,0);return g}
function cake(P,x,y,z,s=1){const g=grp(P,x,y,z);g.scale.setScalar(s);cyl(g,1,1,.55,'#8a5a34',0,.3,0);cyl(g,1.03,1.03,.25,'#fff0d8',0,.65,0);cyl(g,.95,1,.5,'#4a2c1c',0,1,0);ball(g,.2,'#e3213c',.2,1.4,0);return g}

// ===== Lo que añade el juego =====
const J = {}; // lo que comparten el pueblo, las historias y el mando; lo rellena juego.js
const PINTA = new T.MeshStandardMaterial({ vertexColors: true, roughness: .78 });
const BRILLA = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
// Junta las cajitas de cada parte en una sola malla, para que el celular dibuje mucho menos.
// «partes» son los grupos que se tienen que seguir moviendo por separado.
// «celda» parte lo que no se mueve en cuadros de ese tamaño, para no dibujar lo que queda fuera de la pantalla.
const _pc = new T.Vector3();
function funde(raiz, partes = [], celda = 0) {
  raiz.updateMatrixWorld(true);
  const fijos = new Set([raiz, ...partes]), montones = new Map(), fuera = [];
  raiz.traverse(m => {
    if (!m.isMesh) return;
    let ancla = m, ver = true; while (!fijos.has(ancla)) { ver &&= ancla.visible; ancla = ancla.parent; }
    if (!ver) { fuera.push(m); return; }
    const q = m.material, liso = !q.transparent && !q.map && !q.userData.propio && q !== GOLD;
    const mat = liso && q.isMeshBasicMaterial ? BRILLA : liso && q.isMeshStandardMaterial && !q.emissiveMap && q !== LAVA && q !== LHOT ? PINTA : q;
    let k = ancla.uuid + mat.uuid; if (celda) { m.geometry.boundingSphere || m.geometry.computeBoundingSphere(); _pc.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld); if (m.geometry.boundingSphere.radius < celda) k += [Math.floor(_pc.x / celda), Math.floor(_pc.z / celda)]; } if (!montones.has(k)) montones.set(k, { ancla, mat, l: [] }); montones.get(k).l.push(m);
  });
  for (const { ancla, mat, l } of montones.values()) {
    if (l.length < 2 && mat === l[0].material) continue;
    const inv = ancla.matrixWorld.clone().invert();
    const geos = l.map(m => {
      let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, m.matrixWorld));
      for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a);
      if (mat.vertexColors) { g.deleteAttribute('uv'); const n = g.attributes.position.count, c = new Float32Array(n * 3), k = m.material.color; for (let i = 0; i < n; i++) k.toArray(c, i * 3); g.setAttribute('color', new T.BufferAttribute(c, 3)); }
      return g;
    });
    const o = new T.Mesh(T.mergeGeometries(geos), mat); o.castShadow = l.some(m => m.castShadow); o.receiveShadow = true; ancla.add(o); fuera.push(...l);
  }
  fuera.forEach(m => m.removeFromParent());
  return raiz;
}
// Un personaje listo para moverse: 'simo' o la clave de un vecino
function persona(P, k, x = 0, z = 0, ry = 0, m = 'joy') {
  const g = k === 'simo' ? me(P, x, z, ry, m) : k === 'dir' ? dirx(P, x, z, ry, m) : vec(P, k, x, z, ry, m);
  const { U, h, arms: A, legs } = g.userData; funde(g, [U, h, ...A, ...legs]); g.userData.k = k; return g;
}
// El paso del pez: una mano tapa los ojos y la otra ondula al frente
function baila(g, t) { const { legs, arms: A, U, h } = g.userData, b = Math.abs(Math.sin(t * 6)); U.position.y = 1.9 - b * .12; U.rotation.x = .14; h.rotation.x = .22; legs[0].rotation.x = -.3 * b; legs[1].rotation.x = .25 * b; A[1].rotation.set(-2.35, 0, -.55); A[0].rotation.set(-1.5 + Math.sin(t * 12) * .28, Math.cos(t * 12) * .35, 0); }
const giraA = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
const suave = (v, dt) => 1 - Math.exp(-v * dt);
// Posturas
function anda(g, t, v = 1) { const s = Math.sin(t * 10) * .7 * v; const { legs, arms: A, U } = g.userData; legs[0].rotation.x = s; legs[1].rotation.x = -s; A[0].rotation.set(-s * .8 - .1, 0, -.12); A[1].rotation.set(s * .8 - .1, 0, .12); U.rotation.x = .07 * v; U.position.y = 1.9 + Math.abs(Math.cos(t * 10)) * .12 * v; }
function quieto(g, t) { const { legs, arms: A, U } = g.userData; legs[0].rotation.x = legs[1].rotation.x = 0; const s = Math.sin(t * 2.4) * .05; A[0].rotation.set(-.12, 0, -.14 - s); A[1].rotation.set(-.12, 0, .14 + s); U.rotation.x = 0; U.position.y = 1.9 + s * .5; }
function saluda(g, t) { quieto(g, t); g.userData.arms[1].rotation.set(-2.75, 0, .35 + Math.sin(t * 11) * .3); }
function vuela(g, t) { const { legs, arms: A, U } = g.userData; const s = Math.sin(t * 16) * .15; A[0].rotation.set(-2.7, 0, -.55 + s); A[1].rotation.set(-2.7, 0, .55 - s); legs[0].rotation.x = -.7; legs[1].rotation.x = .45; U.rotation.x = 0; U.position.y = 1.9; }
function tapado(g) { const { arms: A, h, U, legs } = g.userData; legs[0].rotation.x = legs[1].rotation.x = 0; U.rotation.x = .1; A[0].rotation.set(-2.45, 0, .5); A[1].rotation.set(-2.45, 0, -.5); h.rotation.x = .3; }
// Monedas: todas las de una escena salen de una sola malla repetida
const MONEDA = (() => { const a = new T.CylinderGeometry(.62, .62, .2, 20), b = new T.BoxGeometry(.24, .26, .62); return T.mergeGeometries([a, b].map(g => { const q = g.toNonIndexed(); q.rotateX(Math.PI / 2); return q; })); })();
function Monedas(P, n) {
  const m = new T.InstancedMesh(MONEDA, GOLD, n), o = new T.Object3D(); m.castShadow = true; m.frustumCulled = false; P.add(m);
  const l = Array.from({ length: n }, () => ({ x: 0, y: -99, z: 0, ver: false }));
  return { l, malla: m, pinta(t) { l.forEach((c, i) => { o.position.set(c.x, c.ver ? c.y + Math.sin(t * 3 + i) * .12 : -99, c.z); o.rotation.y = t * 3 + i * .4; o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; } };
}
// Chispas de colores que saltan y se apagan
function Chispas(P, n = 90) {
  const m = new T.InstancedMesh(new T.BoxGeometry(.26, .26, .26), new T.MeshBasicMaterial({ toneMapped: false }), n), o = new T.Object3D(), c = new T.Color(); m.frustumCulled = false; P.add(m);
  const l = Array.from({ length: n }, () => ({ v: 0 })); let q = 0; for (let i = 0; i < n; i++) m.setColorAt(i, c.set('#fff'));
  return {
    suelta(x, y, z, k = 12, f = 7, cols = ['#ffd23b', '#ffffff', '#ff6fa8']) { for (let i = 0; i < k; i++) { const p = l[q], a = Math.random() * 7; Object.assign(p, { v: 1, x, y, z, a: Math.cos(a) * f * Math.random(), b: f * (.5 + Math.random()), c: Math.sin(a) * f * Math.random() }); m.setColorAt(q, c.set(cols[i % cols.length])); q = (q + 1) % n; } m.instanceColor.needsUpdate = true; },
    avanza(dt) { l.forEach((p, i) => { if (p.v > 0) { p.v -= dt * 1.3; p.b -= 18 * dt; p.x += p.a * dt; p.y += p.b * dt; p.z += p.c * dt; } o.position.set(p.x || 0, p.v > 0 ? p.y : -99, p.z || 0); o.rotation.set(p.v * 9, p.v * 7, 0); o.scale.setScalar(Math.max(.01, p.v)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; }
  };
}
function Nieve(P, n = 260, w = 34, h = 24) {
  const g = new T.BufferGeometry(), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([(rnd() - .5) * w, rnd() * h, (rnd() - .5) * w], i * 3);
  g.setAttribute('position', new T.BufferAttribute(a, 3));
  const m = new T.Points(g, new T.PointsMaterial({ color: '#ffffff', size: .32, map: tex(32, 32, c => { c.fillStyle = '#fff'; c.beginPath(); c.arc(16, 16, 13, 0, 7); c.fill(); }), alphaTest: .5, toneMapped: false })); m.frustumCulled = false; P.add(m);
  return { malla: m, avanza(dt, x = 0, y = 0, z = 0) { m.position.set(x, y, z); for (let i = 0; i < n; i++) { a[i * 3 + 1] -= dt * (2.2 + i % 5 * .5); a[i * 3] += Math.sin(a[i * 3 + 1] + i) * dt * .6; if (a[i * 3 + 1] < 0) a[i * 3 + 1] += h; } g.attributes.position.needsUpdate = true; } };
}
// Letras doradas de bloques
const LETRA = { G: ['1111', '1000', '1011', '1001', '1111'], O: ['1111', '1001', '1001', '1001', '1111'], L: ['1000', '1000', '1000', '1000', '1111'], D: ['1110', '1001', '1001', '1001', '1110'], T: ['1111', '0110', '0110', '0110', '0110'], W: ['10001', '10001', '10101', '11111', '01010'], N: ['1001', '1101', '1111', '1011', '1001'] };
function letrero(P) {
  const g = grp(P), sombra = new T.MeshStandardMaterial({ color: '#5a2a86', roughness: .8 });
  ['GOLD', 'TOWN'].forEach((w, f) => {
    let x = -w.split('').reduce((n, c) => n + LETRA[c][0].length + .8, -.8) / 2 + .5;
    for (const c of w) { LETRA[c].forEach((r, j) => [...r].forEach((v, i) => { if (+v) { const X = x + i, Y = 10.4 - f * 6 - j; box(g, 1, 1, 1.3, GOLD, X, Y, 0, .12); box(g, 1.3, 1.3, .8, sombra, X + .14, Y - .2, -.8, .05); } })); x += LETRA[c][0].length + .8; }
  });
  return funde(g);
}
