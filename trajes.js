// Goldtown: disfraces de los vecinos nuevos. Salen de los looks de Simobloky ("Codigo trajes").
const F=(sh,pn,x={})=>({sh,pn,hood:0,hat:0,...x});
const neon=glow;
const shades=(h,c,f='#111')=>{for(const x of[-.3,.3])box(h,.5,.3,.08,c,x,.09,.68,.06);box(h,1.3,.07,.06,f,0,.2,.68,.02)};
const phones=(h,c)=>{const t=mesh(h,new T.TorusGeometry(.82,.11,8,18,V),c,0,.15,0);for(const k of[-1,1]){cyl(h,.36,.36,.3,c,k*.82,.05,0).rotation.z=V/2;cyl(h,.2,.2,.34,'#222',k*.86,.05,0).rotation.z=V/2}};
const hood=(h,c)=>{box(h,1.66,.45,1.5,c,0,.72,-.05,.2);box(h,1.66,1.5,.45,c,0,.05,-.62,.2);for(const k of[-1,1])box(h,.22,1.4,1.3,c,k*.77,.08,-.1,.1)};
function wings(U,c,k2){for(const k of[-1,1])for(let i=0;i<5;i++){const w=box(U,2.0-i*.2,.34,.1,i%2?k2:c,k*(1.75+(2.0-i*.2)/4),1.9-i*.34,-.75,.12);w.rotation.z=k*(.55-i*.18)}}
// Astronauta
FIT.astronauta=[{sh:'#eef1f5',pn:'#e2e6ec',hood:0,hat:0},(U,h,G)=>{box(U,.9,.7,.12,'#9aa6b8',0,1.05,.56);for(const[x,c]of[[-.22,'#e0473c'],[0,'#ffd23b'],[.22,'#3cb862']])ball(U,.08,c,x,1.08,.64);box(U,1.7,1.7,.6,'#c9d0da',0,1.15,-.8,.2);const g=ball(h,1.18,new T.MeshStandardMaterial({color:'#cfeaff',transparent:true,opacity:.22,roughness:.1,depthWrite:false}),0,.1,0);g.castShadow=false;const r=mesh(h,new T.TorusGeometry(.85,.16,12,40),'#9aa6b8',0,-.72,0);r.rotation.x=V/2}];K.astronauta=K.a;
// Pirata
FIT.pirata=[{sh:'#f4f1ea',pn:'#2b2b33',hood:0,hat:0},(U,h,G)=>{for(const y of[.35,.85,1.35])box(U,2.08,.22,1.08,'#d8332e',0,y,0);box(U,2.12,.3,1.12,'#3a2415',0,.05,0);box(U,.4,.3,.1,'#ffd23b',0,.05,.57);box(h,1.6,.3,1.4,'#23232b',0,.68,0,.12);box(h,1.1,.6,.3,'#23232b',0,1.0,.45,.2);ball(h,.14,'#fff',0,1.02,.64);box(h,.36,.3,.06,'#111',.27,.08,.64,.08);box(h,1.4,.06,.05,'#111',0,.22,.63,.01).rotation.z=-.12}];K.pirata=K.b;
// Ninja
FIT.ninja=[{sh:'#262a36',pn:'#262a36',hood:0,hat:0},(U,h,G)=>{box(U,2.1,.3,1.12,'#d8332e',0,.12,0);box(h,1.46,.55,1.32,'#262a36',0,.62,0,.2);box(h,1.46,.55,1.32,'#262a36',0,-.45,.01,.2);box(h,1.5,.2,1.36,'#d8332e',0,.5,0,.06);for(const a of[-.2,.3]){const t=box(h,.2,.8,.08,'#d8332e',.55+a*.4,.2,-.75,.03);t.rotation.z=.5+a}}];K.ninja=K.a;
// Chef
FIT.chef=[{sh:'#fbfaf6',pn:'#3d3d46',hood:0,hat:0},(U,h,G)=>{for(const x of[-.3,.3])for(const y of[.6,1.05,1.5])ball(U,.09,'#555',x,y,.55);box(U,1.0,.25,.12,'#e0473c',0,1.88,.53);cyl(h,.72,.72,.55,'#fff',0,.85,0);for(const[x,z]of[[-.45,0],[.45,0],[0,.35],[0,-.35],[0,0]])ball(h,.52,'#fff',x,1.35,z)}];K.chef=K.mama;
// El desatascador
FIT.eldesatascador=[{sh:'#17b8a6',pn:'#2b3a67',hood:0,hat:0},(U,h,G)=>{const p=grp(h,.05,.88,0);p.rotation.z=-.12;cyl(p,.38,.74,.52,'#d8432e',0,.18,0);cyl(p,.77,.77,.12,'#b93424',0,-.06,0);cyl(p,.13,.13,1.5,'#d9a65a',0,1.15,0);ball(p,.2,'#d9a65a',0,1.92,0);for(const x of[-.5,.5])box(U,.24,1.95,.1,'#ff8a1f',x,1.0,.54,.04);for(const x of[-.5,.5])ball(U,.13,'#fff',x,.55,.6)}];K.eldesatascador=K.a;
// Huevo frito
FIT.huevofrito=[{sh:'#ff7a1a',pn:'#33333d',hood:0,hat:0},(U,h,G)=>{const w=grp(h,0,.86,0);w.rotation.z=.1;w.rotation.x=.55;w.position.y=1.0;for(const[x,z,r]of[[0,0,.95],[-.7,.3,.55],[.72,-.1,.6],[.3,.6,.48],[-.35,-.55,.6]])cyl(w,r,r,.14,'#fffdf5',x,0,z);ball(w,.5,'#ffbe0b',.05,.12,.1).scale.set(1,.65,1);ball(w,.1,'#fff6c8',-.12,.42,.3);box(U,1.2,1.0,.08,'#fffdf5',0,1.0,.54,.4);ball(U,.3,'#ffbe0b',0,1.02,.58).scale.z=.35}];K.huevofrito=K.b;
// Caballero de cartón
FIT.caballerodecarton=[{sh:'#c89156',pn:'#5b4636',hood:0,hat:0},(U,h,G)=>{const k='#c89156',d='#a9743d';box(h,1.75,.85,1.6,k,0,.82,0,.04);box(h,1.75,.14,.06,'#e8d7a8',0,.95,.81,.01);box(h,.3,.86,1.62,'#e8d7a8',.3,.84,0,.01);for(const x of[-.86,.86])box(h,.16,1.3,1.5,d,x,.05,0,.03);const f=box(h,1.6,.07,.8,d,0,1.55,-.55,.01);f.rotation.x=-.7;box(U,2.2,1.9,1.2,k,0,.98,0,.04);box(U,.34,1.92,1.22,'#e8d7a8',0,.98,.01,.01);star(U,'#e0473c',1.15,.45);U.children[U.children.length-1].position.z=.63}];K.caballerodecarton=K.a;
// Hélice
FIT.helice=[{sh:'#2f6fe0',pn:'#f2f2f2',hood:0,hat:0},(U,h,G)=>{const c=['#e0473c','#ffd23b','#2f6fe0','#3cb862'];for(let i=0;i<4;i++){const m=mesh(h,new T.SphereGeometry(.85,12,8,i*V/2+V/4,V/2,0,V/2),c[i],0,.55,0);m.scale.y=.8}cyl(h,.07,.07,.5,'#333',0,1.42,0);for(let i=0;i<3;i++){const g=grp(h,0,1.66,0);g.rotation.y=i*V*2/3+.3;box(g,1.15,.07,.38,c[i],.62,0,0,.03)}ball(h,.16,'#ffd23b',0,1.68,0);for(const y of[.5,1.0,1.5])box(U,2.08,.2,1.08,'#fff',0,y,0)}];K.helice=K.b;
// Buzo de secano
FIT.buzodesecano=[{sh:'#ffd23b',pn:'#ffd23b',hood:0,hat:0},(U,h,G)=>{for(const x of[-.34,.34]){const r=mesh(h,new T.TorusGeometry(.33,.09,12,30),'#e0473c',x,.08,.72)}box(h,1.5,.16,.08,'#e0473c',0,.08,.6,.03);cyl(h,.13,.13,1.9,'#ff8a1f',.9,.75,0);cyl(h,.2,.2,.3,'#e0473c',.9,1.8,0);const t=mesh(U,new T.TorusGeometry(1.35,.42,16,40),'#ff6fa8',0,.55,0);t.rotation.x=V/2;for(let i=0;i<6;i++){const a=i/6*V*2;ball(U,.3,'#fff',Math.sin(a)*1.38,.55,Math.cos(a)*1.38).scale.set(1,1.45,1)}for(const l of G.userData.legs){const f=box(l,1.1,.2,1.9,'#17b8a6',0,-1.8,.45,.08)}}];K.buzodesecano=K.papa;
// Pato jefe
FIT.patojefe=[F('#2f6fe0','#f2f2f2'),(U,h)=>{ball(h,.62,'#ffd60a',0,1.12,0).scale.set(1.15,.75,1.2);ball(h,.42,'#ffd60a',0,1.7,.3);box(h,.42,.14,.36,'#ff7a1a',0,1.62,.75,.06);eyes(h,.17,1.82,.64,.09);cone(h,.2,.45,'#ffd60a',0,1.3,-.75).rotation.x=-1.1}];K.patojefe=K.a;
// Nube con lluvia
FIT.nubeconlluvia=[F('#5b6b8c','#39415c'),(U,h)=>{for(const[x,y,r]of[[0,2.05,.65],[-.7,1.9,.48],[.7,1.9,.5],[.3,2.35,.45],[-.35,2.3,.4]])ball(h,r,'#f4f7fb',x,y,0);for(const[x,y,z]of[[-.8,1.2,.3],[.85,1.1,.3],[-.95,.6,.3],[.95,.45,.3],[.75,1.55,.5],[-.7,1.6,.5]])ball(h,.1,'#3aa0ff',x,y,z).scale.y=1.8}];K.nubeconlluvia=K.mama;
// Nido con pájaro
FIT.nidoconpajaro=[F('#8a5a35','#5b4636'),(U,h)=>{for(let i=0;i<3;i++){const t=mesh(h,new T.TorusGeometry(.72-i*.07,.18,8,26),['#a9743d','#8f5f2f','#b9854c'][i],0,.82+i*.17,0);t.rotation.x=V/2}for(const x of[-.3,.32])ball(h,.2,'#fff',x,1.2,.25).scale.y=1.25;ball(h,.34,'#35b5c9',0,1.55,-.1);eyes(h,.13,1.65,.18,.09);cone(h,.1,.3,'#ffb020',0,1.5,.34).rotation.x=V/2}];K.nidoconpajaro=K.b;
// Pulpo pegado
FIT.pulpopegado=[F('#1f8a8a','#234a5c'),(U,h)=>{ball(h,.85,'#ff5d8f',0,1.15,-.05).scale.y=.9;eyes(h,.3,1.2,.72,.2);for(const k of[-1,1])for(let i=0;i<6;i++){ball(h,.21-i*.02,'#ff5d8f',k*(.78+Math.sin(i*.9)*.12),.8-i*.3,.3-i*.02)}for(const x of[-.35,.35])for(let i=0;i<2;i++)ball(h,.18-i*.03,'#ff5d8f',x,.72-i*.1,.68+i*.05)}];K.pulpopegado=K.nina;
// Tiburón
FIT.tiburon=[F('#6b7f99','#6b7f99'),(U,h)=>{box(h,1.75,.85,1.65,'#6b7f99',0,.82,-.03,.38);for(const k of[-1,1])box(h,.26,1.5,1.5,'#6b7f99',k*.78,0,-.08,.12);for(let i=0;i<7;i++){cone(h,.11,.26,'#fff',-.66+i*.22,.34,.78,4).rotation.x=V}eyes(h,.55,1.02,.7,.14);cone(h,.4,.9,'#6b7f99',0,1.6,-.1,4).scale.x=.3;box(U,1.3,1.6,.08,'#eef3f8',0,.9,.54,.3)}];K.tiburon=K.a;
// Plátano
FIT.platano=[F('#ffd92e','#ffd92e'),(U,h)=>{box(h,1.62,.6,1.45,'#ffd92e',0,.68,-.03,.28);for(const k of[-1,1])box(h,.22,1.4,1.3,'#ffd92e',k*.74,0,-.1,.1);cyl(h,.3,.5,.9,'#ffd92e',.08,1.38,0).rotation.z=-.18;cyl(h,.16,.22,.3,'#6b4a1e',.2,1.93,0).rotation.z=-.18;for(const k of[-1,1]){const p=box(U,.6,1.5,.14,'#fff3b0',k*1.0,1.3,.5,.06);p.rotation.z=k*.35}}];K.platano=K.papa;
// Champiñón
FIT.champinon=[F('#f4ead7','#8a5a35'),(U,h)=>{cyl(h,.55,.65,.45,'#f4ead7',0,.85,0);const m=mesh(h,new T.SphereGeometry(1.3,32,18,0,V*2,0,V/2),'#e0342c',0,.95,0);m.scale.y=.8;for(const[x,y,z,r]of[[0,2.0,.1,.22],[-.75,1.55,.7,.2],[.7,1.5,.75,.24],[.1,1.3,1.22,.14],[-1.1,1.25,.2,.16]])ball(h,r,'#fff',x,y,z).scale.z=.6}];K.champinon=K.sis;
// Sandía
FIT.sandia=[F('#ff4d5e','#2f9e4f'),(U,h)=>{const m=ball(h,1.0,'#2f9e4f',0,1.08,0);m.scale.y=.72;for(let i=0;i<8;i++){const a=i/8*V*2;const t=mesh(h,new T.TorusGeometry(1.0,.07,6,30,V/2),'#14532a',0,1.08,0);t.rotation.set(0,a,0);t.scale.y=.73}box(h,1.45,.22,1.35,'#ff4d5e',0,.62,.05,.1);for(const[x,y]of[[-.6,.5],[0,.45],[.55,.6],[-.3,1.1],[.35,1.25],[0,.85]])ball(U,.09,'#1c1210',x,y,.55).scale.y=1.5}];K.sandia=K.nina;
// Cabeza tele
FIT.cabezatele=[F('#3a3f6b','#2b2b33'),(U,h)=>{box(h,2.1,.9,1.8,'#d8552e',0,1.1,0,.2);box(h,1.6,.6,.06,'#8fe3d0',-.1,1.1,.9,.1);for(const y of[1.25,.98])ball(h,.09,'#ffd23b',.88,y,.92);for(const k of[-1,1])box(h,.22,1.3,1.7,'#d8552e',k*.93,.1,-.08,.08);for(const k of[-1,1]){cyl(h,.04,.04,1.1,'#333',k*.35,2.0,0,8).rotation.z=-k*.5;ball(h,.12,'#e0473c',k*.62,2.48,0)}}];K.cabezatele=K.a;
// Gamer
FIT.gamer=[F('#23232b','#3d3d46'),(U,h)=>{phones(h,'#8a4dff');box(U,1.3,.9,.08,neon('#8a4dff'),0,1.1,.54,.1);for(const x of[-.3,.3])box(U,.22,.22,.06,'#fff',x,1.1,.6,.1)}];K.gamer=K.b;
// Ángel
FIT.angel=[F('#ffffff','#f1eee6'),(U,h)=>{wings(U,'#ffffff','#e3edf7');const t=mesh(h,new T.TorusGeometry(.6,.11,10,36),neon('#ffd23b'),0,1.35,0);t.rotation.x=V/2-.2}];K.angel=K.nina;
// Diablillo
FIT.diablillo=[F('#2b2030','#2b2030'),(U,h)=>{hood(h,'#2b2030');for(const k of[-1,1]){const c=mesh(h,new T.ConeGeometry(.2,.75,10),'#e0342c',k*.55,1.22,0);c.rotation.z=-k*.4}wings(U,'#b0232c','#7d1820');star(U,'#e0342c',1.1,.4)}];K.diablillo=K.sis;
// Gatito
FIT.gatito=[F('#ff8fc2','#3b3f6b'),(U,h)=>{for(const k of[-1,1]){mesh(h,new T.ConeGeometry(.36,.65,4),'#ff8fc2',k*.45,1.08,0);mesh(h,new T.ConeGeometry(.18,.34,4),'#fff',k*.45,1.02,.22)}box(h,1.5,.14,.5,'#ff8fc2',0,.72,-.1,.05);ball(U,.36,'#fff',0,1.05,.52).scale.z=.2;for(const x of[-.3,0,.3])ball(U,.13,'#fff',x,1.48,.55).scale.z=.3}];K.gatito=K.sis;
// Robot
FIT.robot=[F('#9aa6b8','#6b7585'),(U,h)=>{box(h,1.56,.6,1.4,'#c4ccd6',0,.72,-.03,.14);for(const k of[-1,1])box(h,.3,1.3,1.3,'#9aa6b8',k*.75,.05,-.08,.08);box(h,1.34,.38,.1,neon('#22e6ff'),0,.09,.68,.06);cyl(h,.05,.05,.6,'#333',0,1.3,0,8);ball(h,.16,neon('#ff4d6d'),0,1.65,0);box(U,.9,.7,.1,'#2b2b33',0,1.1,.55,.08);box(U,.6,.14,.05,neon('#22e6ff'),0,1.2,.62,.02)}];K.robot=K.papa;
// Vaquero
FIT.vaquero=[F('#d8433a','#34507e'),(U,h)=>{cyl(h,1.35,1.35,.14,'#8a5a35',0,.72,0);cyl(h,.6,.75,.8,'#8a5a35',0,1.15,0);cyl(h,.76,.77,.18,'#3a2415',0,.88,0);for(const k of[-1,1])box(U,.6,1.9,.1,'#6b4a1e',k*.74,.98,.54,.04);star(U,'#ffc928',1.35,.25);U.children[U.children.length-1].position.x=-.7;const n=mesh(U,new T.ConeGeometry(.55,.7,3),'#ffd23b',0,1.65,.55);n.rotation.x=V;n.scale.z=.3}];K.vaquero=K.papa;
// Vikingo
FIT.vikingo=[F('#8a5a35','#4a3b2a'),(U,h)=>{const m=ball(h,.86,'#aab3bf',0,.68,0);m.scale.y=.68;cyl(h,.88,.88,.18,'#6b7585',0,.7,0);for(const k of[-1,1]){const c=mesh(h,new T.ConeGeometry(.22,.9,10),'#f4ead7',k*.98,1.2,0);c.rotation.z=-k*.75}box(U,2.15,.35,1.15,'#3a2415',0,.25,0);box(U,2.2,.6,1.2,'#d9c8a8',0,1.7,0,.25)}];K.vikingo=K.papa;
// Vampiro
FIT.vampiro=[F('#f4f1ea','#1d1d26',{sk:'#d9dee8'}),(U,h)=>{cape(U,'#1d1d26');for(const k of[-1,1]){const c=box(U,.7,1.0,.14,'#c92f4a',k*.85,2.2,-.4,.05);c.rotation.z=-k*.35;box(U,.65,1.95,.1,'#1d1d26',k*.72,.98,.53,.04);cone(h,.07,.22,'#fff',k*.13,-.4,.7,6).rotation.x=V}box(U,.4,.22,.12,'#c92f4a',0,1.8,.56,.05);box(h,1.5,.25,1.4,'#1d1d26',0,.74,-.05,.08);cone(h,.25,.4,'#1d1d26',0,.5,.62,4).rotation.x=V}];K.vampiro=K.a;
// Momia
FIT.momia=[F('#e8e0cc','#e8e0cc',{sk:'#e8e0cc'}),(U,h,G)=>{for(let i=0;i<7;i++){const m=box(U,2.1,.13,1.1,'#bfb49a',0,.2+i*.27,0,.04);m.rotation.z=(i%2?1:-1)*.07}for(const y of[.62,-.45]){const m=box(h,1.44,.2,1.3,'#d9d0ba',0,y,0,.06);m.rotation.z=.08}for(const l of G.userData.legs)for(let i=0;i<4;i++)box(l,1.04,.11,1.06,'#bfb49a',0,-.3-i*.4,0,.03).rotation.z=(i%2?1:-1)*.1;const t=box(U,.22,1.6,.06,'#d9d0ba',1.1,.1,.55,.02);t.rotation.z=.4}];K.momia=K.b;
// Marciano
FIT.marciano=[F('#7ed957','#4aa63a',{sk:'#9be870',hair:'#4aa63a'}),(U,h)=>{for(const k of[-1,1]){const m=cyl(h,.05,.05,1.0,'#4aa63a',k*.38,1.25,0,8);m.rotation.z=-k*.45;ball(h,.22,neon('#ff5ad1'),k*.62,1.72,0)}box(U,2.1,.3,1.12,'#c4ccd6',0,.15,0);ball(U,.35,neon('#8fe3ff'),0,1.15,.45).scale.z=.4}];K.marciano=K.nina;
// Bombero
FIT.bombero=[F('#c92f2f','#2b2b33'),(U,h)=>{const m=ball(h,.9,'#d8332e',0,.68,0);m.scale.y=.7;cyl(h,1.05,1.05,.14,'#d8332e',0,.66,0);box(h,.5,.5,.1,'#ffc928',0,.95,.82,.12);box(h,.18,.2,1.5,'#b02520',0,1.3,0,.08);for(const y of[.45,.9])box(U,2.1,.2,1.1,'#ffe44d',0,y,0);const g=grp(U,1.2,.3,-.7);g.rotation.z=-.3;cyl(g,.4,.4,1.8,'#c4ccd6',0,.9,0)}];K.bombero=K.papa;
// Muñeco de nieve
FIT.munecodenieve=[F('#f8fbff','#f8fbff'),(U,h,G)=>{cyl(h,.95,.95,.14,'#222',0,.74,0);cyl(h,.62,.62,1.0,'#222',0,1.3,0);cyl(h,.63,.63,.22,'#d8332e',0,.95,0);cone(h,.14,.8,'#ff8a1f',0,-.08,1.0,10).rotation.x=V/2;for(const y of[.45,.9,1.35])ball(U,.12,'#222',0,y,.55);box(U,1.9,.42,1.3,'#2f9e4f',0,1.92,0,.18);box(U,.45,1.1,.14,'#2f9e4f',.5,1.3,.62,.05)}];K.munecodenieve=K.mama;
// Dragón
FIT.dragon=[F('#c93a2a','#a52c20'),(U,h)=>{box(h,1.66,.7,1.5,'#c93a2a',0,.68,-.02,.3);for(const k of[-1,1]){box(h,.25,1.4,1.4,'#c93a2a',k*.77,.05,-.08,.12);const c=mesh(h,new T.ConeGeometry(.18,.8,8),'#ffd23b',k*.55,1.3,-.2);c.rotation.z=-k*.35}eyes(h,.36,1.0,.66,.17);for(let i=0;i<6;i++)cone(h,.11,.24,'#fff',-.6+i*.24,.33,.74,4).rotation.x=V;wings(U,'#ff8a1f','#e0601a');box(U,1.3,1.5,.08,'#ffd23b',0,.9,.54,.3)}];K.dragon=K.a;
// Fantasma
FIT.fantasma=[F('#f4f7fb','#f4f7fb'),(U,h,G)=>{box(h,1.75,.7,1.6,'#f4f7fb',0,.72,-.03,.32);box(h,1.75,1.6,.5,'#f4f7fb',0,0,-.6,.22);for(const k of[-1,1])box(h,.3,1.6,1.3,'#f4f7fb',k*.8,0,-.1,.14);eyes(h,.3,1.0,.7,.15);cyl(U,1.25,1.75,2.3,'#f4f7fb',0,-.1,-.15);for(let i=0;i<9;i++){const a=i/9*V*2;ball(U,.42,'#f4f7fb',Math.sin(a)*1.55,-1.25,Math.cos(a)*1.55-.15)}}];K.fantasma=K.b;
// Unicornio
FIT.unicornio=[F('#ffffff','#e9d8ff'),(U,h)=>{mask(h,'#ffffff');cone(h,.17,1.1,'#ffc928',0,1.55,.45,8).rotation.x=.25;for(const k of[-1,1])cone(h,.2,.45,'#ff9ad0',k*.55,1.18,0,4);['#ff6fa8','#ffb03a','#ffe44d','#7ee36b','#4fc3ff','#a77bff'].forEach((c,i)=>ball(h,.25,c,.3-i*.02,1.15-i*.33,-.35-i*.12));eyes(h,.36,.82,.68,.12);star(U,'#ff6fa8',1.1,.4)}];K.unicornio=K.sis;
// Panda
FIT.panda=[F('#f8f8f4','#222226'),(U,h)=>{mask(h,'#f8f8f4');for(const k of[-1,1]){ball(h,.34,'#222226',k*.68,1.12,-.05);ball(h,.24,'#222226',k*.34,.78,.64).scale.set(1,1.25,.4);ball(h,.09,'#fff',k*.32,.8,.76)}ball(h,.11,'#222226',0,.52,.75);box(U,2.08,.6,1.08,'#222226',0,1.65,0,.15)}];K.panda=K.mama;
// Rana
FIT.rana=[F('#62c23f','#4aa62f'),(U,h)=>{mask(h,'#62c23f');for(const k of[-1,1]){ball(h,.36,'#62c23f',k*.45,1.15,.25);eyes(h,.45,1.22,.56,.19)}ball(U,.8,'#d9f59a',0,.95,.3).scale.set(1,1.1,.35)}];K.rana=K.nina;
// Porción de pizza
FIT.porciondepizza=[F('#ffcf4d','#34507e'),(U,h)=>{const sh=new T.Shape();sh.moveTo(-1.9,3.4);sh.lineTo(1.9,3.4);sh.lineTo(0,-.2);mesh(U,new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false}),'#ffcf4d',0,0,-.95);box(U,4.0,.55,.55,'#c98a45',0,3.55,-.8,.25);for(const[x,y]of[[-1.3,2.9],[1.35,2.8],[0,.5]])cyl(U,.3,.3,.1,'#d8332e',x,y,-.6).rotation.x=V/2;for(const[x,y]of[[-.4,1.4],[.45,.8],[.1,.3]])cyl(U,.24,.24,.1,'#d8332e',x,y,.55).rotation.x=V/2}];K.porciondepizza=K.a;
// Helado
FIT.helado=[F('#d9a35a','#b9803f'),(U,h)=>{ball(h,.85,'#ff8fc2',0,.95,0).scale.y=.72;ball(h,.68,'#fff1c9',0,1.55,0).scale.y=.8;ball(h,.5,'#8a5a35',0,2.05,0);ball(h,.19,'#e0242c',0,2.55,0);for(let i=0;i<5;i++)ball(h,.17,'#ff8fc2',-.7+i*.35,.66-(i%2)*.14,.7);for(const k of[-1,1])box(U,.07,2.3,.05,'#8f5f2a',0,1.0,.54,.01).rotation.z=k*.7}];K.helado=K.mama;
// Cactus
FIT.cactus=[F('#3f9e4f','#2f7f3d'),(U,h)=>{mask(h,'#3f9e4f');ball(h,.55,'#3f9e4f',0,1.0,-.05);for(const[x,y]of[[0,1.6],[.45,1.3]])ball(h,.2,'#ff5d8f',x,y,0);for(let i=0;i<16;i++){const x=-.8+(i%4)*.53,y=.3+Math.floor(i/4)*.42;cone(U,.05,.28,'#fff7c2',x,y,.65,5).rotation.x=V/2}cyl(U,.3,.3,1.2,'#3f9e4f',1.9,2.4,-.6);cyl(U,.3,.3,.9,'#3f9e4f',1.55,1.9,-.6).rotation.z=V/2}];K.cactus=K.b;
// Detective
FIT.detective=[F('#a8804f','#4a3b2a'),(U,h)=>{const m=ball(h,.8,'#8a6a42',0,.68,0);m.scale.y=.6;box(h,1.0,.1,.55,'#7a5a35',0,.68,.82,.04);box(h,1.0,.1,.55,'#7a5a35',0,.68,-.85,.04);for(const k of[-1,1])box(U,.55,1.0,.1,'#8a6a42',k*.6,1.5,.56,.04).rotation.z=k*.4;box(U,2.12,.26,1.12,'#4a3b2a',0,.35,0);const g=grp(U,1.75,.55,.8);mesh(g,new T.TorusGeometry(.52,.11,10,30),'#333',0,.55,0);ball(g,.48,new T.MeshStandardMaterial({color:'#bfe8ff',transparent:true,opacity:.5}),0,.55,0).scale.z=.12;cyl(g,.11,.11,.7,'#6b4a1e',0,-.3,0)}];K.detective=K.papa;
// Rockero
FIT.rockero=[F('#17171d','#2b2b45'),(U,h)=>{for(let i=0;i<9;i++)cone(h,.17,.7+(4-Math.abs(4-i))*.14,'#ff2f7a',0,.95,.55-i*.14,5);shades(h,'#111');const g=grp(U,.3,.6,1.0);g.rotation.z=-.9;ball(g,.62,'#e0242c',0,0,0).scale.z=.3;box(g,.22,2.2,.16,'#d9a65a',0,1.3,0,.04);box(g,.45,.4,.18,'#e0242c',0,2.5,0,.06)}];K.rockero=K.a;
// Futbolista
FIT.futbolista=[F('#f8fbff','#2f6fe0'),(U,h,G)=>{for(const x of[-.6,0,.6])box(U,.28,1.96,1.08,'#2f6fe0',x,.98,0,.04);box(h,1.5,.18,1.38,'#e0342c',0,.68,-.05,.06);const g=grp(U,1.85,.1,.8);ball(g,.62,'#ffffff',0,0,0);for(const[x,y,z]of[[0,0,.6],[.45,.35,.25],[-.45,.3,.3],[0,-.5,.35]])ball(g,.17,'#1c1c22',x,y,z);for(const l of G.userData.legs)box(l,1.02,.6,1.04,'#e0342c',0,-1.3,0,.08)}];K.futbolista=K.b;
// Chihuahua
FIT.chihuahua=[F('#d99a55','#d99a55'),(U,h,G)=>{const tan='#d99a55',cr='#fbe9cf',pk='#f2a0a8';
 mask(h,tan);box(h,1.5,1.3,.45,tan,0,0,-.6,.2);
 for(const k of[-1,1]){const e=grp(h,k*.68,.92,-.05);e.rotation.z=-k*.66;
  const leaf=(w,t,d,c,y,z)=>{const q=new T.Shape();q.moveTo(-w*.6,0);q.bezierCurveTo(-w*1.25,t*.45,-w*.45,t,0,t);q.bezierCurveTo(w*.45,t,w*1.25,t*.45,w*.6,0);q.quadraticCurveTo(0,-.18,-w*.6,0);
   mesh(e,new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelThickness:.09,bevelSize:.09,bevelSegments:5,curveSegments:24}),c,0,y,z)};
  leaf(.52,1.4,.14,tan,0,-.1);leaf(.32,.98,.04,pk,.14,.11);
  ball(h,.3,'#fff',k*.36,.83,.62);ball(h,.21,'#2a1710',k*.36,.83,.82);ball(h,.07,'#fff',k*.3,.91,1.01);ball(h,.11,cr,k*.34,1.16,.66).scale.set(1.3,.7,.5)}
 ball(h,.3,cr,0,.47,.72).scale.set(1.35,.75,.9);ball(h,.11,'#1c1210',0,.56,1.02);
 ball(U,.75,cr,0,.85,.3).scale.set(1,1.15,.4);
 box(U,1.6,.24,1.25,'#e0342c',0,1.9,.03,.1);cyl(U,.24,.24,.08,'#ffc928',0,1.6,.67).rotation.x=V/2;
 const t=grp(U,.85,.2,-.7);t.rotation.z=-.8;const tl=mesh(t,new T.ConeGeometry(.22,1.7,10),tan,0,.85,0);
 for(const l of G.userData.legs)box(l,1.06,.34,1.18,cr,0,-1.72,.06,.14)}];K.chihuahua=K.sis;
