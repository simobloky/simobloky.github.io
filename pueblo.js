// Goldtown: el pueblo por el que se pasea
const FRASES = {
  nina: { n: 'Nina', g: 1.35, l: ['¡Hola, Simo! ¿Una carrera hasta el volcán?', 'Hoy soy abeja. Mañana, no sé.', 'Si el piso tiembla, tápate los ojos. ¡Va en serio!', 'Vi una moneda detrás de la escuela.'] },
  papa: { n: 'El panadero', g: .75, l: ['¿El volcán? Yo solo tiro ahí los postres que me salen mal…', '¡Pan calentito! Bueno… calentito de lava.', 'Quizás tiré demasiadas gelatinas. Quizás.', 'Hoy abracé mi horno dos veces.'] },
  maestra: { n: 'La maestra', g: 1.15, l: ['Tarea para hoy: no caer en la lava.', 'Mi pizarrón también flota. Lo probé.', 'Dos más dos son cuatro. Aunque tiemble.', 'Cuando tiembla, me amarro al pizarrón.'] },
  dir: { n: 'El alcalde', g: .65, l: ['No son calzones. Es mi traje de gala.', '¡Mi estatua sería más elegante si fuera de oro!', 'Como alcalde, declaro que hoy no pasa nada. Creo.', 'Mi puerta navega muy bien, gracias por preguntar.'] },
  abu: { n: 'El abuelo', g: .6, l: ['Yo siempre llevo el flotador. Nunca se sabe.', '¡Mi bañera es el barco más rápido del pueblo!', 'En mis tiempos la lava era de limón.', 'Ven, nieto, que te cuento… ay, se me olvidó.'] },
  mama: { n: 'Mamá', g: 1.2, l: ['¡Simo, la corona derecha!', '¿Ya merendaste? Hay gelatina. Mucha.', 'No subas a la torre sin suéter.', 'Soy una piña muy orgullosa de su rey.'] },
  sis: { n: 'La pingüina', g: 1.7, l: ['¡Quiero que nieve!', 'Aquí nieva hasta en verano. ¡Lo mejor!', '¡Cárgame! ¡Cárgame!', 'La torre toca el cielo. ¿Y si tocas tú?'] },
  a: { n: 'El cocodrilo', g: .9, l: ['Grrr… perdón, es la costumbre.', 'Este disfraz no tiene bolsillos.', '¿Has visto mis dientes? Se me caen al correr.', 'Con cien monedas me compro un lago.'] }
};
const META = 150; // monedas para que la estatua sea de oro

function Pueblo() {
  const S = base('#8fd0ff'), sol = S.children[1]; S.fog = new T.Fog('#bfe4fb', 60, 150);
  Object.assign(sol.shadow.camera, { left: -17, right: 17, top: 22, bottom: -14, near: 1, far: 60 }); S.add(sol.target);
  const E = grp(S), choca = []; // choca: círculos por donde no se pasa
  // suelo
  const plano = (w, d, c, x, y, z) => { const m = mesh(E, new T.PlaneGeometry(w, d), c, x, y, z); m.rotation.x = -V / 2; m.castShadow = false; return m; };
  plano(260, 220, '#86c95f', 0, -.06, -30); const disco = mesh(E, new T.CircleGeometry(15, 40), '#8a8f99', 0, 0, 0); disco.rotation.x = -V / 2;
  plano(78, 8, '#8a8f99', 0, -.02, -8); plano(9, 34, '#8a8f99', 0, -.01, -14);
  const losa = (x, z) => { const m = mesh(E, new T.BoxGeometry(.9 + rnd() * .6, .08, .7 + rnd() * .5), ['#9aa0aa', '#848a95', '#a8adb6'][rnd() * 3 | 0], x, .02, z); m.castShadow = false; };
  for (let i = 0; i < 170; i++) { const a = rnd() * 7, r = Math.sqrt(rnd()) * 14; losa(Math.cos(a) * r, Math.sin(a) * r); }
  for (let i = 0; i < 110; i++) losa((rnd() - .5) * 76, -8 + (rnd() - .5) * 7); for (let i = 0; i < 40; i++) losa((rnd() - .5) * 8, -13 - rnd() * 16);
  // casas
  const casa = (x, z, c, h, txt, ry = 0) => { H2(E, x, 0, z, c, h, txt, 0, ry); choca.push({ x: x - 1.8, z: z + .2, r: 2.6 }, { x: x + 1.8, z: z + .2, r: 2.6 }); };
  casa(-10.5, -15.5, '#e0b06a', 7.4, 'PANADERÍA', .12); casa(10.5, -15.5, '#8fb4dc', 8, 'ESCUELA', -.12); casa(-19.5, -15, '#d98a80', 8.8, 'ALCALDÍA', .1); casa(-29, -14.5, '#9fbf8f', 7, 'CASA DE SIMO', .1); casa(19, -15.5, '#c9a8e0', 7.2, 'TIENDA', -.08);
  // árboles, vallas y nubes
  const arbol = (x, z, s = 1) => { const g = grp(E, x, 0, z); g.scale.setScalar(s); box(g, .9, 2.4, .9, '#8f5328', 0, 1.2, 0); box(g, 3.4, 2.4, 3.4, '#4fae4b', 0, 3.2, 0, .3); box(g, 2.3, 1.7, 2.3, '#66c25a', .1, 4.9, 0, .3); };
  for (const [x, z, s] of [[-15, -12.5, .8], [15, -12.3, .8], [-35, -13, 1.2], [36, -13, 1.1], [-22, 11.5, .7], [23, 11.8, .75], [-34, 6, 1], [36, 7, 1]]) { arbol(x, z, s); choca.push({ x, z, r: 1.3 * s }); }
  for (let i = 0; i < 26; i++) arbol(-62 + i * 5 + rnd() * 2, -27 - rnd() * 12, 1 + rnd() * .6);
  for (let x = -40; x <= 42; x += 4) { box(E, .4, 1.2, .4, '#fbfaf6', x, .6, 14.6, .06); box(E, 4, .25, .16, '#fbfaf6', x + 2, .85, 14.6, .04); }
  for (let i = 0; i < 26; i++) { const x = -38 + rnd() * 78, z = 13.2 + rnd() * .8, f = ['#ff6fa8', '#ffd23b', '#fff'][i % 3]; ball(E, .22, f, x, .55, z); cyl(E, .05, .05, .5, '#3f8f4a', x, .25, z, 5); }
  // farolas doradas
  for (const [x, z] of [[-6, -9.5], [6, -9.5], [-13, 4], [13, 4]]) { cyl(E, .16, .22, 5, '#5a2a86', x, 2.5, z, 8); ball(E, .55, glow('#ffe9a0'), x, 5.3, z); choca.push({ x, z, r: .6 }); }
  const nubes = grp(S); for (let i = 0; i < 11; i++) { const m = ball(nubes, 3 + rnd() * 2, '#ffffff', -70 + i * 14, 34 + rnd() * 16, -95); m.scale.set(2.2, .7, 1); m.castShadow = false; } funde(nubes);
  // volcán y su muelle
  volcano(E, 0, -2, -84, 2.1, LAVA, { dry: 1 }); choca.push({ x: -8, z: -22, r: 4 }, { x: 8, z: -22, r: 4 });
  const humo = grp(S, 0, 29, -84); for (let i = 0; i < 9; i++) ball(humo, 2.4 + i * .45, i % 2 ? '#a79aa0' : '#8d8792', (rnd() - .5) * 5, i * 2.6, 0).castShadow = false; funde(humo);
  cyl(E, 4.4, 4.8, .5, '#7d5647', 0, .1, -21.5, 24); cyl(E, 3.7, 3.7, .2, LAVA, 0, .32, -21.5, 24); board(E, 0, .75, -21.5, .3).scale.setScalar(.75);
  const poste = (x, z, txt, bg, fg) => { for (const s of [-1, 1]) cyl(E, .2, .2, 7, '#8f5328', x + s * 3.2, 3.5, z, 8); sign(E, txt, x, 6.5, z, 6.4, bg, fg); };
  poste(0, -24, 'EL VOLCÁN', '#ff5a2a', '#ffffff');
  // torre de la bola de nieve
  const tx = 28; cyl(E, 4.6, 5.2, 44, '#a9b4c4', tx, 22, -17, 20); for (let y = 2; y < 44; y += 3) for (let i = 0; i < 5; i++) { const a = -1.1 + i * .55 + (y % 2) * .2, r = 5.2 - y * .0137; const b = box(E, 1.3, .8, .3, ['#97a3b5', '#bcc6d4', '#8a96a8'][(i + y) % 3], tx + Math.sin(a) * r, y, -17 + Math.cos(a) * r, .06); b.rotation.y = a; }
  cyl(E, 5.6, 5.6, 1.2, '#f3f7fb', tx, 44, -17, 20); for (const s of [-.7, .7]) box(E, .22, 43, .22, '#c98a45', tx + s, 21.5, -11.5, .05); for (let y = 1; y < 43; y += 1.2) box(E, 1.6, .18, .18, '#e0a860', tx, y, -11.4, .05);
  const nv = mesh(E, new T.CircleGeometry(8.5, 28), '#f6fbff', tx, .05, -10); nv.rotation.x = -V / 2; nv.castShadow = false; for (let i = 0; i < 9; i++) { const a = i * .5 - .5; ball(E, .8 + rnd() * .6, '#f6fbff', tx + Math.cos(a) * 8, .1, -9.5 - Math.sin(a) * 6).scale.y = .6; }
  choca.push({ x: tx, z: -17, r: 6.2 }); poste(tx - 9.4, -9.4 - 2.6, 'BOLA DE NIEVE', '#5b9bd0', '#ffffff');
  // letras del pueblo sobre su colina
  const col = ball(E, 1, '#74b852', 0, -7, -46); col.scale.set(34, 14, 12); const letras = letrero(S); letras.position.set(0, 6.6, -40);
  // estatua del alcalde
  const est = grp(S, 0, 0, -1.5); box(est, 4.6, .6, 4.6, '#d9cbb4', 0, .3, 0, .1); box(est, 3.2, 2.2, 3, '#cbc6bc', 0, 1.6, 0, .1); sign(est, 'ALCALDE', 0, 1.7, 1.6, 2.6, '#ffd23b', '#5a4a20'); funde(est);
  const piedra = new T.MeshStandardMaterial({ color: '#c4c0b6', roughness: .9 }); piedra.userData.propio = true; const ORO = new T.Color('#ffc928'), GRIS = new T.Color('#b9b5ac');
  const es = grp(est, 0, 2.7, 0), eg = dirx(es, 0, 0, 0, 'smug'); eg.traverse(m => { if (m.isMesh && m.material !== eg.userData.fm) m.material = piedra; }); arms(eg, [-.1, 0, -.5], [-2.7, 0, .5]); funde(es); choca.push({ x: 0, z: -1.5, r: 3.4 });
  funde(E);
  // flanes para rebotar: salen cuando la lava ya es gelatina
  const flanes = grp(S), rebota = [[-9, 7], [9, 7.5], [-24, -4], [18, 0]].map(([x, z]) => { const g = flan(flanes, x, 0, z, 1.7); funde(g); return { x, z, g, k: 0 }; });
  const nieve = Nieve(S), mon = Monedas(S, 44), chi = Chispas(S);
  const sitios = []; for (let i = 0; i < 12; i++) { const a = i / 12 * V * 2; sitios.push([Math.cos(a) * 9.5, Math.sin(a) * 9 - .5]); }
  for (let i = 0; i < 8; i++) sitios.push([-14 - i * 2.4, -8], [15 + i * 1.9, -6.5]); for (let i = 0; i < 4; i++) sitios.push([0, -11 - i * 1.9]);
  sitios.push([-24, 7], [-26, 7], [-28, 7], [26, 8], [28, 8], [30, 8], [14.6, -17.5], [-14.8, -17.5], [-30, 2], [31, 2], [-18, 3], [20, 5]);
  const siembra = () => mon.l.forEach((c, i) => { const s = sitios[i]; Object.assign(c, s ? { x: s[0], y: 1.3, z: s[1], ver: true } : { ver: false }); });
  // vecinos paseando
  const gente = Object.keys(FRASES).map((k, i) => { const a = i / 8 * V * 2 + .4, g = persona(S, k, Math.cos(a) * 12, Math.sin(a) * 9); return { k, g, x: g.position.x, z: g.position.z, vel: 2.2 + i % 3 * .7, meta: null, espera: i * .4, mira: 0, dice: 0, n: i % 4, sal: 0, prem: false }; });
  const libre = (x, z, r = 1) => x > -36 && x < 37 && z > -18.5 && z < 12.6 && !choca.some(c => Math.hypot(c.x - x, c.z - z) < c.r + r);
  const destino = () => { for (let i = 0; i < 20; i++) { const cerca = Math.random() < .55, x = cerca ? P.x + (Math.random() - .5) * 26 : -34 + Math.random() * 68, z = -11 + Math.random() * 22; if (libre(x, z)) return { x, z }; } return null; };
  const simo = persona(S, 'simo', 0, 8), P = { x: 0, z: 8, y: 0, vy: 0, ry: 0, v: 0, meta: null, suelo: true, paso: 0 };
  const cam = new T.PerspectiveCamera(52, .5, .5, 260), ojo = new T.Vector3(0, 9, 28), a3 = new T.Vector3(); let t = 0, menu = true, accion = null, sale = 0;
  const PUERTAS = [{ x: 0, z: -16.6, r: 3.6, id: 'volcan', t: 'El volcán de gelatina' }, { x: tx, z: -8.6, r: 4, id: 'bola', t: 'La bola de nieve' }];
  function habla(q, txt) { q.dice = 3.6; q.espera = 3.8; q.meta = null; J.globo(q.k, FRASES[q.k].n, txt); Sonido.habla(FRASES[q.k].g); }
  function charla(q) {
    if (Math.hypot(q.x - P.x, q.z - P.z) > 9) { habla(q, '¡Acércate, que no te oigo!'); return; }
    habla(q, FRASES[q.k].l[q.n++ % 4]); mood(q.g, 'joy'); q.sal = 2.5;
    if (!q.prem) { q.prem = true; J.gana(3); chi.suelta(q.x, 5, q.z, 14); Sonido.moneda(); }
  }
  const pant = (x, y, z) => { a3.set(x, y, z).project(cam); return { x: (a3.x + 1) / 2 * J.ancho, y: (1 - a3.y) / 2 * J.alto, z: a3.z }; };
  const rayo = new T.Raycaster(), piso = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const Q = {
    S, cam, gente, P, tema: 0, pant,
    menu(si) { menu = si; est.visible = !si; mon.malla.visible = !si; flanes.visible = !si && !!J.datos.volcan; nieve.malla.visible = !!J.datos.bola; if (si) { letras.position.set(0, 7.2, 1); letras.scale.setScalar(.62); Object.assign(P, { x: 0, z: 8, y: 0 }); } else { letras.position.set(0, 6.6, -40); letras.scale.setScalar(1.25); } },
    entra(de) { // se vuelve de una historia, o se empieza
      siembra(); gente.forEach(q => q.prem = false); if (de) { const d = PUERTAS.find(p => p.id === de); Object.assign(P, { x: d.x, z: d.z + 5, y: 0, vy: 0, meta: null }); ojo.set(P.x, 9, P.z + 19); if (de === 'volcan') setTimeout(() => J.modo === 'pueblo' && (Sonido.voz('zapato'), J.rotulo('Oye… ¿por qué está', 'flotando mi zapato?', 3.6)), 700); }
      flanes.visible = !!J.datos.volcan; nieve.malla.visible = !!J.datos.bola; Q.estatua(); accion = null;
    },
    estatua() { const k = Math.min(1, J.datos.oro / META); piedra.color.lerpColors(GRIS, ORO, k); piedra.roughness = .9 - .5 * k; piedra.metalness = .2 * k; },
    toca(x, y) { // tocar a un vecino, o el suelo para ir allí
      let m = null, d = 1e9; for (const q of gente) { const p = pant(q.x, 3.2, q.z), a = pant(q.x, 6, q.z), r = Math.max(34, Math.abs(p.y - a.y) * 1.25), l = Math.hypot(p.x - x, p.y - y); if (p.z < 1 && l < r && l < d) { d = l; m = q; } }
      if (m) { charla(m); return; }
      rayo.setFromCamera(new T.Vector2(x / J.ancho * 2 - 1, 1 - y / J.alto * 2), cam); if (rayo.ray.intersectPlane(piso, a3) && Math.hypot(a3.x - P.x, a3.z - P.z) < 45) P.meta = { x: a3.x, z: a3.z, t: 0 };
    },
    actua() { if (!accion) return; if (accion.id) J.historia(accion.id); else if (accion.q) charla(accion.q); else { const f = META - J.datos.oro; J.rotulo(f > 0 ? `Faltan ${f} monedas` : 'La estatua más brillante', f > 0 ? 'para que sea de oro' : '¡de todo Goldtown!', 2.6); } },
    avanza(dt, I) {
      t += dt; S.children[0].intensity = 2.3;
      nubes.position.x = Math.sin(t * .02) * 12; humo.children.forEach((m, i) => { m.position.y = Math.sin(t * .7 + i) * .8; }); humo.scale.setScalar(1 + Math.sin(t * .9) * .04);
      if (menu) {
        P.ry = 0; simo.position.set(0, 0, 8); saluda(simo, t); simo.position.y = Math.abs(Math.sin(t * 3)) * .35; simo.rotation.y = Math.sin(t * .8) * .15;
        [['nina', -4, 5.6], ['dir', 4.1, 5.2]].forEach(([k, x, z]) => { const q = gente.find(q => q.k === k); q.x = x; q.z = z; q.g.position.set(x, Math.abs(Math.sin(t * 3 + x)) * .5, z); q.g.rotation.y = -x * .06; vuela(q.g, t); }); gente.forEach(q => q.g.visible = q.k === 'nina' || q.k === 'dir');
        letras.rotation.y = Math.sin(t * .6) * .12; const asp = cam.aspect, d = 6.9 / (Math.tan(cam.fov * V / 360) * asp); cam.position.set(Math.sin(t * .25) * 1.2, 6.5, Math.min(1 + d, 40)); cam.lookAt(0, 5.6, 0);
        sol.position.set(5, 24, 19); sol.target.position.set(0, 0, 3); nieve.malla.visible && nieve.avanza(dt, 0, 0, 6); mon.pinta(t); chi.avanza(dt); return;
      }
      letras.rotation.y = 0;
      // Simo
      let mx = I.x, mz = I.y; if (mx || mz) P.meta = null; else if (P.meta) { const x = P.meta.x - P.x, z = P.meta.z - P.z, l = Math.hypot(x, z); P.meta.t += dt; if (l < .4 || P.meta.t > 6) P.meta = null; else { mx = x / l; mz = z / l; } }
      const l = Math.min(1, Math.hypot(mx, mz)); P.v += (l * 10.5 - P.v) * suave(9, dt);
      if (l > .08) P.ry = giraA(P.ry, Math.atan2(mx, mz), suave(13, dt));
      const paso = P.v * dt, nx = P.x + Math.sin(P.ry) * paso, nz = P.z + Math.cos(P.ry) * paso; P.x = clamp((nx + 36) / 74) * 74 - 36; P.z = Math.max(-18.4, Math.min(12.6, nz));
      for (const c of choca) { const x = P.x - c.x, z = P.z - c.z, d = Math.hypot(x, z), r = c.r + .9; if (d < r) { P.x = c.x + x / (d || 1) * r; P.z = c.z + z / (d || 1) * r; } }
      if (I.salta && P.suelo) { P.vy = 13; P.suelo = false; Sonido.salto(); }
      if (!P.suelo) { P.vy -= 34 * dt; P.y += P.vy * dt; if (P.y <= 0) { P.y = 0; P.suelo = true; Sonido.paso(); } }
      if (flanes.visible) for (const f of rebota) { f.k *= 1 - suave(5, dt); f.g.scale.set(1.7 * (1 + f.k * .3), 1.7 * (1 - f.k * .5), 1.7 * (1 + f.k * .3)); if (Math.hypot(P.x - f.x, P.z - f.z) < 2.3 && P.y < 2 && P.vy <= 0) { P.y = 2; P.vy = 24; P.suelo = false; f.k = 1; Sonido.boing(); chi.suelta(f.x, 2, f.z, 12, 8, ['#ff3566', '#ff8fb0', '#fff']); } }
      simo.position.set(P.x, P.y, P.z); simo.rotation.y = P.ry; if (!P.suelo) vuela(simo, t); else if (P.v > .8) { anda(simo, t, Math.min(1, P.v / 9)); const k = Math.floor(t * 10 / V); if (k !== P.paso) { P.paso = k; Sonido.paso(); } } else quieto(simo, t);
      // vecinos
      let cerca = null, dc = 4.8;
      for (const q of gente) {
        q.g.visible = true; const dx = P.x - q.x, dz = P.z - q.z, d = Math.hypot(dx, dz); q.dice = Math.max(0, q.dice - dt); q.sal = Math.max(0, q.sal - dt);
        if (d < dc) { dc = d; cerca = q; }
        if (d < 4.6 || q.dice > 0) { if (!q.junto && d < 4.6) { q.junto = true; if (!q.dice) { q.sal = 1.6; } } q.mira = Math.atan2(dx, dz); q.sal || q.dice ? saluda(q.g, t) : quieto(q.g, t); q.meta = null; q.espera = Math.max(q.espera, .8); if (dz < -1 && Math.abs(dx) < 3) q.x -= (Math.sign(dx) || 1) * dt * 5; if (d < 1.9 && d > .01) { q.x -= dx / d * dt * 4; q.z -= dz / d * dt * 4; } }
        else {
          q.junto = false; if (q.espera > 0) { q.espera -= dt; quieto(q.g, t + q.vel); } else {
            q.meta ??= destino(); if (!q.meta) { q.espera = 1; } else {
              const x = q.meta.x - q.x, z = q.meta.z - q.z, r = Math.hypot(x, z), nx = q.x + x / r * q.vel * dt, nz = q.z + z / r * q.vel * dt;
              if (r < .5 || !libre(nx, nz, .7)) { q.meta = null; q.espera = .4 + Math.random() * 2.4; if (!libre(q.x, q.z, .7)) { q.x += (P.x - q.x) * .01; q.z += (2 - q.z) * .02; } } else { q.x = nx; q.z = nz; q.mira = Math.atan2(x, z); anda(q.g, t * (.5 + q.vel * .12) + q.vel, .7); }
            }
          }
        }
        q.g.position.set(q.x, 0, q.z); q.g.rotation.y = giraA(q.g.rotation.y, q.mira, suave(8, dt));
      }
      // la estatua se agacha si tapa a Simo
      est.scale.y += ((P.z < -4.5 && Math.abs(P.x) < 7 ? .02 : 1) - est.scale.y) * suave(8, dt); est.visible = est.scale.y > .05;
      // monedas
      for (const c of mon.l) if (c.ver && Math.hypot(c.x - P.x, c.z - P.z) < 1.7 && P.y < 3) { c.ver = false; J.gana(1); Sonido.moneda(); chi.suelta(c.x, 1.6, c.z, 6, 5, ['#ffd23b', '#fff']); }
      mon.pinta(t); chi.avanza(dt); if (nieve.malla.visible) nieve.avanza(dt, P.x, 0, P.z - 6);
      // qué se puede hacer aquí
      const p = PUERTAS.find(p => Math.hypot(p.x - P.x, p.z - P.z) < p.r), st = Math.hypot(P.x, P.z + 1.5) < 5.6;
      accion = p ? p : cerca && !cerca.dice ? { q: cerca } : st ? { est: 1 } : null; J.accion(p ? 'JUGAR' : accion?.q ? 'HABLAR' : accion ? 'MIRAR' : null); J.titulo(p ? p.t : null);
      // cámara
      const n = p ? 1 : 0; sale += (n - sale) * suave(3, dt); a3.set(P.x, 11 + P.y * .5 - sale * 2, P.z + 19 - sale * 1.5); ojo.lerp(a3, suave(6, dt)); cam.position.copy(ojo); cam.lookAt(ojo.x, 5.2 + (ojo.y - 11) * .8 + sale * 2.6, ojo.z - 20);
      sol.position.set(P.x + 6, 26, P.z + 12); sol.target.position.set(P.x, 0, P.z - 5);
    }
  };
  siembra(); return Q;
}
