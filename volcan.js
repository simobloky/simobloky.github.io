// Goldtown: historia jugable «El volcán de gelatina»
function Volcan() {
  const S = base('#ff9f7a'), sol = S.children[1]; S.fog = new T.Fog('#ff9f7a', 38, 100); Object.assign(sol.shadow.camera, { left: -12, right: 12, top: 26, bottom: -12, far: 70 }); sol.position.set(4, 26, 12); S.add(sol.target); sol.target.position.set(0, 0, -8);
  const cam = new T.PerspectiveCamera(56, .5, .5, 260), O = 20; let t, fase, tf, x, y, vy, v, golpe, prox, monedas, botes, sacude, fijo;
  // el mar: ondas que se repiten cada 20 metros, para que corra sin que se note
  const mar = mat => { const g = new T.PlaneGeometry(90, 160, 60, 96); g.rotateX(-V / 2); const p = g.attributes.position, w = V * 2 / O; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getZ(i); p.setY(i, .26 * (Math.sin(a * .8 + b * w * 2) + Math.sin(b * w * 3 - a * .5) + .5 * Math.sin(a * 1.7 + b * w * 5))); const u = g.attributes.uv; u.setXY(i, a / O, b / O); } g.computeVertexNormals(); const m = new T.Mesh(g, mat); m.receiveShadow = true; S.add(m); return m; };
  const lt = lavaTex(); lt.repeat.set(1, 1); const lava = mar(new T.MeshStandardMaterial({ map: lt, emissiveMap: lt, emissive: '#ffffff', emissiveIntensity: .12, roughness: .4 })), jal = mar(new T.MeshStandardMaterial({ color: '#ff5583', emissive: '#ff1f50', emissiveIntensity: .16, roughness: .14 }));
  const vol = grp(S), v1 = volcano(vol, 5, -4, -86, 1.7, LAVA), v2 = volcano(vol, 5, -4, -86, 1.7, FLAN, { c: '#e2486f', c2: '#ff8fb0' }); for (const g of [v1, v2]) funde(g).traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.fog = false; m.castShadow = false; } }); // lejos, pero sin niebla: siempre se ve
  // moldes: cada cosa se construye una vez y se repite
  const molde = f => { const g = new T.Group(); f(g); return funde(g); }, MO = {
    roca: molde(g => { rock(g, 1, 1.7, 2.3, 0, -.4, 0, '#6d4a3d'); }), techo: molde(g => { box(g, 3.4, 2.2, 2.4, '#d98a80', 0, .2, 0); box(g, 3.9, .4, 2.9, '#b8503c', 0, 1.4, 0); box(g, .7, 1, .7, '#8f4a2c', .9, 1.9, 0); }),
    flan: molde(g => flan(g, 0, 0, 0, 1.5)), fresa: molde(g => berry(g, 0, .9, 0, 1)), rampa: molde(g => { const b = box(g, 4.6, .4, 5, '#c98a45', 0, .75, 0, .1); b.rotation.x = .34; for (const s of [-1.2, 0, 1.2]) { const q = box(g, .5, .1, 4, '#ffd23b', s, 1.0, .02, .03); q.rotation.x = .34; } }),
    bomba: molde(g => { ball(g, .9, LHOT, 0, 0, 0); ball(g, .5, LAVA, .5, .5, .2); }), casa: null };
  const casas = ['#e0b06a', '#8fb4dc', '#d98a80', '#9fbf8f'].map((c, i) => molde(g => H2(g, 0, 0, 0, c, 8, ['PANADERÍA', 'ESCUELA', null, null][i])));
  const orilla = grp(S), lados = []; for (let i = 0; i < 12; i++) { const g = casas[i % 4].clone(); g.position.set((i % 2 ? 1 : -1) * (9.6 + i % 3), -3.6 + i % 3 * .5, -i * 10); g.rotation.set(0, (i % 2 ? -1 : 1) * .5, (i % 3 - 1) * .12); orilla.add(g); lados.push(g); }
  const cosas = []; const mon = Monedas(S, 60), chi = Chispas(S, 110); let qm = 0;
  const simo = persona(S, 'simo'), balsa = molde(g => board(g, 0, 0, 0)); balsa.scale.setScalar(.62); S.add(balsa);
  const trineo = molde(g => { for (const s of [-1, 1]) { box(g, .25, .25, 5.4, '#d8432e', s * 1.05, -.35, 0, .1); box(g, .25, .9, .25, '#d8432e', s * 1.05, 0, -2.6, .1); } box(g, 2.8, .25, 4.8, '#c98a45', 0, .05, 0, .1); }); trineo.scale.setScalar(.85); S.add(trineo);
  const pico = molde(g => { rock(g, 4.4, 8, 7, 0, -3, 0, '#86909c'); cyl(g, 4.45, 4.6, .5, '#f3f7fb', 0, 4.1, 0, 16); }); S.add(pico);
  // los vecinos navegan alrededor
  const flota = [['abu', tub, -6.4, -11, 1.0], ['dir', door, 6.2, -16, .3], ['maestra', board, -7, -25, .3], ['nina', tub, 7, -32, 1.0]].map(([k, f, X, Z, h], i) => { const g = grp(S), b = molde(q => f(q, 0, 0, 0)); g.add(b); const p = persona(g, k); p.position.y = h; g.scale.setScalar(.8); return { g, p, X, Z, i, k }; });
  const barco = J.sombraRedonda(S);
  const pon = (m, X, Z, d) => { const g = MO[m].clone(); g.position.set(X, d.y || 0, Z); S.add(g); cosas.push({ g, m, x: X, ...d }); };
  const moneda = (X, Y, Z) => { const c = mon.l[qm]; qm = (qm + 1) % 60; Object.assign(c, { x: X, y: Y, z: Z, ver: true }); };
  const fila = (X, Z, n = 5, arco = 0) => { for (let i = 0; i < n; i++) moneda(X, 1.4 + arco * Math.sin(i / (n - 1) * V), Z - i * 2.2); };
  const pasa = (f, s = 0) => { fase = f; tf = 0; fijo = 0; };
  const tono = (c, g) => { S.background.set(c); S.fog.color.set(c); lava.visible = !g; v1.visible = !g; jal.visible = v2.visible = !!g; };
  function siembra(jel) {
    const c = [-3.7, 0, 3.7], a = c[Math.random() * 3 | 0], b = c[Math.random() * 3 | 0], r = Math.random(), Z = -88;
    if (!jel) { if (r < .34) { pon('roca', a, Z, { r: 1.7, h: 2 }); fila(c.find(k => k !== a), Z); } else if (r < .6) { pon('techo', a, Z, { r: 2.2, h: 2.2 }); fila(a, Z + 4, 5, 3.4); } else if (r < .8) { fila(a, Z); if (b !== a) pon('roca', b, Z - 5, { r: 1.7, h: 2 }); } else { pon('bomba', a, Z, { r: 1.4, h: 2.2, cae: 1, y: 30 }); fila(b === a ? (a > 0 ? -3.7 : 3.7) : b, Z); } }
    else if (r < .36) { pon('rampa', a, Z, { r: 2.4, h: 9, rampa: 1 }); fila(a, Z - 7, 8, 5.5); } else if (r < .62) { pon('flan', a, Z, { r: 1.8, h: 9, flan: 1 }); fila(a, Z - 5, 6, 6); pon('techo', b === a ? -a || 3.7 : b, Z - 3, { r: 2.2, h: 2.2 }); } else { for (let i = 0; i < 3; i++) pon('fresa', c[(i + (r * 9 | 0)) % 3], Z - i * 5, { r: 1.6, h: 9, premio: 3 }); }
  }
  const salta = f => { vy = f; };
  const premio = (n, X, Y, Z) => { monedas += n; J.gana(n); Sonido.moneda(); chi.suelta(X, Y, Z, 7, 6); };
  const Q = {
    S, cam, tema: 1,
    empieza() { for (const c of cosas) c.g.removeFromParent(); cosas.length = 0; mon.l.forEach(c => c.ver = false); t = tf = 0; x = 0; y = 0; vy = 0; v = 0; golpe = 0; prox = 2.5; monedas = 0; botes = 0; sacude = 1; fase = 'intro'; fijo = 0; tono('#ff9f7a', false); pico.visible = trineo.visible = false; balsa.visible = simo.visible = true; mood(simo, 'wow'); flota.forEach(f => mood(f.p, 'wow')); J.tapa(0); cam.position.set(0, 9, 22); },
    actua() {}, toca() { this.pulsa = true; },
    avanza(dt, I) {
      t += dt; tf += dt; const una = n => fijo < n && (fijo = n), pulsa = I.salta || this.pulsa; this.pulsa = false; const corre = fase === 'lava' || fase === 'trineo';
      if (fase === 'intro') { if (tf > .3 && una(1)) { Sonido.voz('volcan'); J.rotulo('En este pueblo, si el volcán ruge,', '¡nunca te quedes abajo!', 3.3); } if (tf > 3.6 && una(2)) { Sonido.bum(); Sonido.voz('bum'); J.rotulo('', '¡BUM!', .9); sacude = 1.6; chi.suelta(3, 14, -50, 50, 26, ['#ff5a2a', '#ffb01f']); } if (tf > 4.6 && una(3)) { Sonido.voz('barcas'); J.rotulo('Mueve la palanca y salta', '¡A LAS BARCAS!', 2.6); pasa('lava'); } v += (6 - v) * suave(2, dt); }
      if (fase === 'lava') { v += ((golpe > .6 ? 6 : 17 + tf * .22) - v) * suave(2.5, dt); prox -= dt; if (prox < 0 && tf < 24) { siembra(false); prox = 1.35 - tf * .012; } if (tf > 29) { pasa('pico'); pico.visible = true; pico.position.set(0, 0, -60); J.rotulo('Hasta la punta', 'de la montaña', 1.6); } }
      if (fase === 'pico') { // la montaña llega, Simo sube y se resbala
        if (tf < 1.7) { pico.position.z = mix(-60, -5, eo(tf / 1.7)); v = 24 * (1 - tf / 1.7); x += (0 - x) * suave(4, dt); } else {
          v = 0; const k = clamp((tf - 1.7) / .7); if (una(1)) Sonido.salto(); if (tf < 4.2) { x = 0; y = mix(0, 4.3, k) + Math.sin(k * V) * 2; simo.position.z = mix(0, -4.2, k); if (tf > 2.7 && una(2)) J.rotulo('Ya no quedaba', 'a dónde ir', 1.5); }
          else { if (una(3)) { Sonido.voz('simo'); J.rotulo('Todos gritaron:', '¡SIMOOO!', 1.5); Sonido.cae(); vy = 9; } vy -= 17 * dt; y += vy * dt; x += dt * 3.2; simo.position.z += dt * 5; if (y < -4) { pasa('silencio'); J.tapa(1); Sonido.chof(); } }
        }
      }
      if (fase === 'silencio') { y = -6; if (tf > .7 && una(1)) { Sonido.voz('silencio'); J.rotulo('Silencio…', '', 1.1); Sonido.sitio(-1); } if (tf > 2.5) { tono('#8fd0ff', true); pico.visible = balsa.visible = false; x = 0; simo.position.z = 0; y = -1; vy = 17; pasa('boing'); J.tapa(0); Sonido.boing(.8); Sonido.sitio(1); J.rotulo('Pulsa al caer', '¡BOING!', 1.8); mood(simo, 'joy'); flota.forEach(f => mood(f.p, 'joy')); chi.suelta(0, 1, 0, 40, 13, ['#ff3566', '#ff8fb0', '#fff']); botes = 0; } }
      if (fase === 'boing') { if (pulsa && vy < 0) this.bien = true; vy -= 26 * dt; y += vy * dt; if (y < 0 && vy < 0) { y = 0; botes++; const k = this.bien; this.bien = false; vy = k ? 25 : 17; Sonido.boing(k ? 1.25 : .9); chi.suelta(0, .5, 0, k ? 34 : 14, k ? 14 : 8, ['#ff3566', '#ff8fb0', '#fff']); if (k) { J.rotulo('', ['¡BOING!', '¡BOOOING!', '¡SÚPER BOING!'][Math.min(2, botes - 1)], .9); premio(5, 0, 2, 0); } if (botes === 4) { vy = 21; Sonido.voz('gelatina'); J.rotulo('¡Era de fresa!', '¡La lava era GELATINA!', 2.7); pasa('sube'); } } }
      if (fase === 'sube') { vy -= 15 * dt; y += vy * dt; if (y < .9 && vy < 0) { y = 0; vy = 0; trineo.visible = true; Sonido.chof(); Sonido.voz('trineo'); J.rotulo('¡Nos lanzamos en trineo', 'por todo el pueblo!', 2.7); prox = .4; pasa('trineo'); } }
      if (fase === 'trineo') { v += ((golpe > .6 ? 12 : 27 + tf * .25) - v) * suave(2, dt); prox -= dt; if (prox < 0 && tf < 27) { siembra(true); prox = 1.15; } if (tf > 31.5) { pasa('fin'); Sonido.voz('cenamos'); J.rotulo('Esa noche', '¡cenamos volcán!', 2.2); chi.suelta(0, 5, -3, 60, 15); } }
      if (fase === 'fin') { v *= 1 - suave(1.5, dt); if (tf > 2.4 && una(9)) J.fin('volcan', monedas, 'Hoy cenamos volcán. Mañana, en este pueblo, seguro que no pasa nada.'); }
      // movimiento y salto
      if (corre || fase === 'intro') { x = Math.max(-4.9, Math.min(4.9, x + I.x * 10.5 * dt)); simo.position.z = 0; if (pulsa && y <= .01 && corre) { salta(13.5); Sonido.salto(); y = .02; } if (y > 0 || vy > 0) { vy -= 32 * dt; y += vy * dt; if (y <= 0) { y = 0; vy = 0; Sonido.chof(); chi.suelta(x, .4, 1, 8, 5, fase === 'lava' ? ['#ff5a2a', '#ffb01f'] : ['#ff3566', '#ffc0d4']); } } }
      const av = v * dt; lava.position.z = jal.position.z = (lava.position.z + av) % O; for (const g of lados) { g.position.z += av; if (g.position.z > 26) g.position.z -= 120; }
      golpe = Math.max(0, golpe - dt);
      for (let i = cosas.length; i--;) {
        const c = cosas[i], p = c.g.position; p.z += av; if (c.cae) { p.y = Math.max(.6, (-p.z - 6) * .62); c.g.rotation.x += dt * 5; if (p.y < 1 && !c.ya) { c.ya = 1; chi.suelta(p.x, 1, p.z, 16, 9, ['#ff5a2a', '#ffb01f']); Sonido.chof(); } } if (c.premio) c.g.rotation.y += dt * 2;
        if (p.z > 24) { c.g.removeFromParent(); cosas.splice(i, 1); continue; }
        if (corre && !c.dado && Math.abs(p.z) < 1.9 && Math.abs(p.x - x) < c.r + .5 && y < c.h && p.y < 3) {
          if (c.rampa) { c.dado = 1; salta(20); y = .05; Sonido.boing(1.1); J.rotulo('', '¡YUJUUU!', .8); } else if (c.flan) { c.dado = 1; salta(23); y = .05; Sonido.boing(1.3); chi.suelta(x, 1.5, 0, 24, 10, ['#ff3566', '#ff8fb0', '#fff']); } else if (c.premio) { c.dado = 1; c.g.visible = false; premio(c.premio, x, 2, 0); }
          else if (!golpe) { c.dado = 1; golpe = 1.4; sacude = .7; Sonido.golpe(); const q = Math.min(3, monedas); monedas -= q; J.gana(-q); J.rotulo('', '¡AY!', .6); chi.suelta(x, 2, 0, 16, 9, ['#ffd23b']); }
        }
      }
      for (const c of mon.l) if (c.ver) { c.z += av; if (c.z > 22) c.ver = false; else if (corre && Math.abs(c.z) < 1.4 && Math.abs(c.x - x) < 1.7 && Math.abs(c.y - y - 1.6) < 2.4) { c.ver = false; premio(1, c.x, c.y, 0); } }
      mon.pinta(t); chi.avanza(dt);
      // dibujo de Simo y su barca
      const on = Math.sin(t * 3) * .16, tr = trineo.visible, s = simo; s.visible = !(golpe && Math.floor(t * 14) % 2); s.rotation.set(0, V, 0); s.scale.setScalar(.92);
      if (balsa.visible) { const h = fase === 'pico' && tf > 1.7 ? 0 : y; balsa.position.set(fase === 'pico' && tf > 1.7 ? 0 : x, .55 + on + h, fase === 'pico' && tf > 1.7 ? 3 : 0); balsa.rotation.set(Math.sin(t * 2.3) * .05, 0, -I.x * .16 * (corre ? 1 : 0)); }
      if (tr) { trineo.position.set(x, .95 + on * .5 + y, .3); trineo.rotation.set(clamp(y / 6) * vy * .012, 0, -I.x * .2); s.position.set(x, 1.05 + on * .5 + y, 0); }
      else { s.position.x = x; s.position.y = (balsa.visible && !(fase === 'pico' && tf > 1.7) ? .75 + on : 0) + y; }
      if (fase === 'pico' && tf > 4.2 || fase === 'boing' || fase === 'sube') { vuela(s, t); if (fase === 'pico') s.rotation.z = -(tf - 4.2) * 2.2; else { s.rotation.y = vy > 0 ? V + t * 5 : 0; } }
      else if (y > .3) vuela(s, t); else { quieto(s, t); s.userData.arms[0].rotation.set(-.3, 0, -1.2 + on); s.userData.arms[1].rotation.set(-.3, 0, 1.2 + on); }
      flota.forEach(f => { const ad = fase === 'pico' || fase === 'silencio' ? 1 : 0; f.g.position.set(f.X + Math.sin(t * .6 + f.i) * .7, .3 + Math.sin(t * 2.2 + f.i * 2) * .22 + (tr ? Math.max(0, Math.sin(t * 2 + f.i)) * 2.2 : 0), f.Z + Math.sin(t * .5 + f.i * 1.7) * 4); f.g.rotation.set(0, V + Math.sin(t + f.i) * .15 + (ad ? V : 0), Math.sin(t * 1.7 + f.i) * .07); vuela(f.p, t + f.i); f.p.userData.legs.forEach(l => l.rotation.x = 0); });
      barco.position.set(x, .45, s.position.z); barco.visible = y > .4 && y < 14; barco.scale.setScalar(Math.max(.4, 1 - y * .05));
      sacude *= 1 - suave(2.4, dt); const e = sacude * .35, cx = x * .55, alto = fase === 'boing' || fase === 'sube' ? Math.max(0, y) * .75 : Math.max(0, y) * .55; cam.position.lerp(a.set(cx, 8.8 + alto, fase === 'pico' ? 25 : 19.5), suave(6, dt)); cam.position.x += (Math.random() - .5) * e; cam.position.y += (Math.random() - .5) * e; cam.lookAt(cam.position.x * .92, cam.position.y - 4.6, cam.position.z - 22);
      J.boton(corre ? 'SALTAR' : fase === 'boing' ? '¡BOING!' : null);
    }
  }; const a = new T.Vector3(); return Q;
}
