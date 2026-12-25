// Goldtown: «El volcán de gelatina», el juego principal. Fases: intro, huida, barcas, lava, pico, silencio, boing, sube, trineo y fin.
// Cada vez que se termina sube un nivel y todo va más rápido. Duración de cada fase, en segundos:
const DURA = { huida: 23, lava: 33, trineo: 30 }, META_VECINOS = 5;
function Volcan() {
  const S = base('#ff9f7a'), sol = S.children[1]; S.fog = new T.Fog('#ff9f7a', 38, 100); Object.assign(sol.shadow.camera, { left: -12, right: 12, top: 26, bottom: -12, far: 70 }); sol.position.set(4, 26, 12); S.add(sol.target); sol.target.position.set(0, 0, -8);
  const cam = new T.PerspectiveCamera(56, .5, .5, 260), O = 20; let t, fase, tf, x, y, vy, v, golpe, prox, monedas, botes, sacude, fijo, vel, vidas, caidas, salvados, hueco, iman, desde, puestos, turno, casi;
  // el mar: ondas que se repiten cada 20 metros, para que corra sin que se note
  const mar = mat => { const g = new T.PlaneGeometry(90, 160, 60, 96); g.rotateX(-V / 2); const p = g.attributes.position, w = V * 2 / O; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getZ(i); p.setY(i, .26 * (Math.sin(a * .8 + b * w * 2) + Math.sin(b * w * 3 - a * .5) + .5 * Math.sin(a * 1.7 + b * w * 5))); const u = g.attributes.uv; u.setXY(i, a / O, b / O); } g.computeVertexNormals(); const m = new T.Mesh(g, mat); m.receiveShadow = true; S.add(m); return m; };
  const lt = lavaTex(); lt.repeat.set(1, 1); const lava = mar(new T.MeshStandardMaterial({ map: lt, emissiveMap: lt, emissive: '#ffffff', emissiveIntensity: .12, roughness: .4 })), jal = mar(new T.MeshStandardMaterial({ color: '#ff5583', emissive: '#ff1f50', emissiveIntensity: .16, roughness: .14 }));
  const vol = grp(S), v1 = volcano(vol, 5, -4, -86, 1.7, LAVA), v2 = volcano(vol, 5, -4, -86, 1.7, FLAN, { c: '#e2486f', c2: '#ff8fb0' }); for (const g of [v1, v2]) funde(g).traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.fog = false; m.castShadow = false; } }); // lejos, pero sin niebla: siempre se ve
  // moldes: cada cosa se construye una vez y se repite
  const molde = f => { const g = new T.Group(); f(g); return funde(g); }, MO = {
    roca: molde(g => { rock(g, 1, 1.7, 2.3, 0, -.4, 0, '#6d4a3d'); }), techo: molde(g => { box(g, 3.4, 2.2, 2.4, '#d98a80', 0, .2, 0); box(g, 3.9, .4, 2.9, '#b8503c', 0, 1.4, 0); box(g, .7, 1, .7, '#8f4a2c', .9, 1.9, 0); }),
    flan: molde(g => flan(g, 0, 0, 0, 1.5)), fresa: molde(g => berry(g, 0, .9, 0, 1)), rampa: molde(g => { const b = box(g, 4.6, .4, 5, '#c98a45', 0, .75, 0, .1); b.rotation.x = .34; for (const s of [-1.2, 0, 1.2]) { const q = box(g, .5, .1, 4, '#ffd23b', s, 1.0, .02, .03); q.rotation.x = .34; } }),
    bomba: molde(g => { ball(g, .9, LHOT, 0, 0, 0); ball(g, .5, LAVA, .5, .5, .2); }), 
    caja: molde(g => { box(g, 2.5, 1.8, 2, '#c98a45', 0, .9, 0, .1); for (const s of [-1, 1]) { box(g, .3, 1.9, 2.1, '#8f5328', s * 1, .95, 0, .05); box(g, 2.6, .25, 2.1, '#8f5328', 0, .95 + s * .72, 0, .05); } }),
    puesto: molde(g => { box(g, 3, 1.8, 1.9, '#8f5328', 0, .9, 0, .1); for (const s of [-1.3, 1.3]) box(g, .2, 4, .2, '#fbfaf6', s, 2, .6, .04); for (let i = 0; i < 5; i++) { box(g, .68, .3, 2.6, i % 2 ? '#fbfaf6' : '#e0473c', -1.36 + i * .68, 4, .1, .06); ball(g, .34, ['#ff8a1f', '#7ee36b', '#ffd23b'][i % 3], -1.2 + i * .6, 2, .5); } }),
    // el tejado con un vecino encima lleva un aro de luz, para que se vea que hay que ir a por él
    rescate: molde(g => { box(g, 3.6, 2.2, 2.6, '#8fb4dc', 0, -.1, 0); box(g, 4.1, .4, 3.1, '#b8503c', 0, 1.1, 0); mesh(g, new T.TorusGeometry(2.7, .16, 6, 28), glow('#fff27a'), 0, 1.5, 0).rotation.x = V / 2; cone(g, .8, 1.3, glow('#fff27a'), 0, 8.6, 0, 4).rotation.x = V; box(g, .55, 1.3, .55, glow('#fff27a'), 0, 9.8, 0); }),
    corona: molde(g => { cyl(g, 1, 1, .5, GOLD, 0, 1.5, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * V * 2; cone(g, .3, .8, GOLD, Math.sin(a) * .8, 2.1, Math.cos(a) * .8, 4); ball(g, .16, '#e0473c', Math.sin(a) * .8, 2.55, Math.cos(a) * .8); } }),
    vida: molde(g => { for (const s of [-1, 1]) ball(g, .72, '#ff3566', s * .5, 2.1, 0); const b = box(g, 1.24, 1.24, .9, '#ff3566', 0, 1.7, 0, .2); b.rotation.z = V / 4; }) };
  const casas = ['#e0b06a', '#8fb4dc', '#d98a80', '#9fbf8f'].map((c, i) => molde(g => H2(g, 0, 0, 0, c, 8, ['PANADERÍA', 'ESCUELA', null, null][i])));
  // la calle por la que se huye: losas que se repiten cada 10 metros, y la ola de lava que viene detrás
  const calle = grp(S); { const p = mesh(calle, new T.BoxGeometry(15, 1.6, 130), '#8a8f99', 0, -.8, -35); p.castShadow = false; } const suelo = grp(calle), sx = Array.from({ length: 9 }, () => (rnd() - .5) * 13); for (let i = 0; i < 90; i++) { const m = mesh(suelo, new T.BoxGeometry(.9 + rnd() * .8, .06, .7 + rnd() * .6), ['#9aa0aa', '#7f8590', '#a8adb6'][i % 3], sx[i % 9], .02, 24 - i * 1.3); m.castShadow = false; } funde(calle);
  const ola = grp(S); for (let i = 0; i < 11; i++) { const m = ball(ola, 1.9 + i % 3 * .35, i % 3 ? LAVA : LHOT, -10 + i * 2, 0, i % 2 * .7); m.castShadow = false; } box(ola, 26, 1.6, 12, LAVA, 0, .1, 7, .4).castShadow = false; funde(ola);
  const orilla = grp(S), lados = []; for (let i = 0; i < 12; i++) { const g = casas[i % 4].clone(); g.position.set((i % 2 ? 1 : -1) * (9.6 + i % 3), -3.6 + i % 3 * .5, -i * 10); g.rotation.set(0, (i % 2 ? -1 : 1) * .5, (i % 3 - 1) * .12); orilla.add(g); lados.push(g); }
  const cosas = []; const mon = Monedas(S, 70), chi = Chispas(S, 110); let qm = 0;
  const simo = persona(S, 'simo'), balsa = molde(g => board(g, 0, 0, 0)); balsa.scale.setScalar(.62); S.add(balsa);
  const trineo = molde(g => { for (const s of [-1, 1]) { box(g, .25, .25, 5.4, '#d8432e', s * 1.05, -.35, 0, .1); box(g, .25, .9, .25, '#d8432e', s * 1.05, 0, -2.6, .1); } box(g, 2.8, .25, 4.8, '#c98a45', 0, .05, 0, .1); }); trineo.scale.setScalar(.85); S.add(trineo);
  const pico = molde(g => { rock(g, 4.4, 8, 7, 0, -3, 0, '#86909c'); cyl(g, 4.45, 4.6, .5, '#f3f7fb', 0, 4.1, 0, 16); }); S.add(pico);
  // los vecinos: corren por la calle, esperan en los tejados y, ya rescatados, navegan alrededor de Simo
  const BARCAS = [[tub, 1], [door, .3], [board, .3]], flota = ['abu', 'dir', 'maestra', 'nina', 'pirata', 'unicornio', 'chihuahua', 'robot'].map((k, i) => {
    const [f, h] = BARCAS[i % 3], g = molde(q => f(q, 0, 0, 0)), o = grp(S), p = persona(o, k); g.scale.setScalar(.8); o.scale.setScalar(.8); S.add(g);
    return { g, o, p, h: h * .8, i, X: (i % 2 ? 1 : -1) * (6.4 + i % 3 * .5), Z: -9 - i * 3.6, modo: 'corre', k: 0, de: new T.Vector3() };
  });
  const barco = J.sombraRedonda(S);
  const pon = (m, X, Z, d) => { const g = MO[m].clone(); g.position.set(X, d.y || 0, Z); S.add(g); cosas.push({ g, m, x: X, ...d }); };
  const moneda = (X, Y, Z) => { const c = mon.l[qm]; qm = (qm + 1) % 70; Object.assign(c, { x: X, y: Y, z: Z, ver: true }); };
  const fila = (X, Z, n = 5, arco = 0) => { for (let i = 0; i < n; i++) moneda(X, 1.4 + arco * Math.sin(i / (n - 1) * V), Z - i * 2.2); };
  const pasa = f => { fase = f; tf = 0; fijo = 0; };
  const tono = (c, g) => { S.background.set(c); S.fog.color.set(c); lava.visible = !g; v1.visible = !g; jal.visible = v2.visible = !!g; };
  const limpia = () => { flota.forEach(f => { if (f.modo === 'techo') f.modo = 'espera'; }); for (const c of cosas) c.g.removeFromParent(); cosas.length = 0; mon.l.forEach(c => c.ver = false); };
  const COLS = [-3.7, 0, 3.7], azar = n => Math.random() * n | 0;
  function siembra(f) {
    const o = COLS.slice().sort(() => Math.random() - .5), [a, b, c] = o, r = Math.random(), Z = -88; turno++;
    if (turno === 5) { pon('corona', a, Z, { r: 1.7, h: 9, iman: 1 }); fila(b, Z, 6); fila(c, Z - 4, 6); return; }
    if (vidas < 3 && turno % 9 === 0) { pon('vida', a, Z, { r: 1.7, h: 9, vida: 1 }); return; }
    if (f === 'huida') {
      if (r < .32) { pon('caja', a, Z, { r: 1.3, h: 1.7 }); fila(a, Z + 4, 5, 3); if (vel > 1.1) pon('caja', b, Z, { r: 1.3, h: 1.7 }); } else if (r < .56) { pon('puesto', a, Z, { r: 1.5, h: 9 }); fila(b, Z + 3); }
      else if (r < .8) { pon('puesto', a, Z, { r: 1.5, h: 9 }); pon(r < .7 ? 'puesto' : 'caja', b, Z, r < .7 ? { r: 1.5, h: 9 } : { r: 1.3, h: 1.7 }); fila(c, Z + 3); } else { pon('bomba', a, Z, { r: 1.4, h: 2.2, cae: 1, y: 30 }); fila(b, Z); }
    } else if (f === 'lava') {
      const q = turno % 2 === 0 && flota.find(q => q.modo === 'espera');
      if (q) { q.modo = 'techo'; mood(q.p, 'wow'); pon('rescate', a, Z, { r: 2.3, h: 9, q }); if (r < .5) pon('roca', b, Z + 2, { r: 1.7, h: 2 }); }
      else if (r < .34) { pon('roca', a, Z, { r: 1.7, h: 2 }); fila(b, Z); } else if (r < .6) { pon('roca', a, Z, { r: 1.7, h: 2 }); pon('roca', b, Z - 3, { r: 1.7, h: 2 }); fila(c, Z + 3); } else if (r < .78) { pon('roca', a, Z, { r: 1.7, h: 2 }); fila(a, Z + 4, 5, 3.4); } else { pon('bomba', a, Z, { r: 1.4, h: 2.2, cae: 1, y: 30 }); fila(b, Z); }
    } else if (r < .34) { pon('rampa', a, Z, { r: 2.4, h: 9, rampa: 1 }); fila(a, Z - 7, 8, 5.5); if (vel > 1.1) pon('techo', b, Z - 2, { r: 2.2, h: 2.2 }); } else if (r < .6) { pon('flan', a, Z, { r: 1.8, h: 9, flan: 1 }); fila(a, Z - 5, 6, 6); pon('techo', b, Z - 3, { r: 2.2, h: 2.2 }); } else if (r < .78) { pon('techo', a, Z, { r: 2.2, h: 2.2 }); pon('techo', b, Z, { r: 2.2, h: 2.2 }); fila(c, Z + 3); } else for (let i = 0; i < 3; i++) pon('fresa', o[i], Z - i * 5, { r: 1.6, h: 9, premio: 3 });
  }
  const salta = f => { vy = f; };
  const premio = (n, X, Y, Z) => { monedas += n; J.gana(n); Sonido.moneda(); chi.suelta(X, Y, Z, 7, 6); };
  const pierde = () => { vidas--; caidas++; J.vidas(vidas); hueco = 9; if (vidas > 0) { J.rotulo('Te quedan', vidas === 1 ? '1 vida' : vidas + ' vidas', 1); return; } desde = fase; Sonido.cae(); mood(simo, 'wow'); pasa('perdido'); };
  const choque = c => { golpe = 1.6; sacude = .8; Sonido.golpe(); chi.suelta(x, 2, 0, 18, 9, ['#ffd23b', '#fff']); if (fase === 'huida') { hueco -= 3.6; if (hueco > 1.6) { J.rotulo('¡La lava se acerca!', '¡AY!', .8); return; } Sonido.chof(); chi.suelta(x, 1, 1, 30, 11, ['#ff5a2a', '#ffb01f']); } pierde(); };
  const rescata = q => { q.modo = 'salta'; q.k = 0; q.de.copy(q.o.position); salvados++; mood(q.p, 'joy'); premio(10, x, 3, -1); Sonido.aro(); J.rescate(salvados); J.rotulo(salvados === META_VECINOS ? '¡Meta cumplida!' : 'Vecino a salvo', salvados === META_VECINOS ? '¡5 RESCATADOS!' : '+10', 1); };
  const progreso = () => { const p = { intro: 0, huida: 0, barcas: .27, lava: .3, pico: .62, silencio: .62, boing: .64, sube: .66, trineo: .68, fin: 1 }[fase], q = { huida: .27, lava: .32, trineo: .32 }[fase]; if (p !== undefined) J.altura(Math.min(1, p + (q ? q * tf / (DURA[fase] + 2) : 0))); };
  const Q = {
    S, cam, tema: 1,
    get estado() { return { fase, tf, x, y, v, vidas, salvados, monedas, hueco, iman, cosas, vel }; }, // para las pruebas
    empieza() {
      limpia(); vel = Math.min(1.6, 1 + J.datos.volcan * .12); t = tf = x = y = vy = v = golpe = iman = monedas = botes = salvados = caidas = fijo = turno = casi = 0; vidas = 3; hueco = 9; prox = 0; sacude = 1; fase = 'intro'; tono('#ff9f7a', false);
      pico.visible = trineo.visible = balsa.visible = false; simo.visible = calle.visible = true; calle.position.z = 0; calle.children.forEach(m => { m.position.z = 0; }); lava.position.y = -1.3; mood(simo, 'joy'); lados.forEach((g, i) => { g.position.z = -i * 10; g.position.y = 0; g.rotation.z = 0; });
      flota.forEach(f => { mood(f.p, 'wow'); f.modo = 'corre'; }); J.tapa(0); J.vidas(3); J.rescate(null); cam.position.set(0, 5, 15); J.rotulo('', 'NIVEL ' + (J.datos.volcan + 1), 1.4);
    },
    sigue() { limpia(); vidas = 3; J.vidas(3); hueco = 9; golpe = 1.5; iman = 0; turno = 0; prox = 0; y = vy = 0; mood(simo, desde === 'trineo' ? 'joy' : 'wow'); pasa(desde); J.rotulo('Otra vez,', '¡tú puedes!', 1.4); J.simo('volar', 9); },
    actua() {}, toca() { this.pulsa = true; },
    avanza(dt, I) {
      t += dt; tf += dt; const una = n => fijo < n && (fijo = n), pulsa = I.salta || this.pulsa; this.pulsa = false; const corre = fase === 'lava' || fase === 'trineo' || fase === 'huida' || fase === 'barcas'; iman = Math.max(0, iman - dt); casi -= dt;
      if (fase === 'intro') {
        if (tf > 1.5 && una(1)) { Sonido.voz('volcan'); J.rotulo('En este pueblo, si el volcán ruge,', '¡nunca te quedes abajo!', 3.1); } if (pulsa && tf > .6 && tf < 4.7) tf = 4.7;
        if (tf > 4.7 && una(2)) { Sonido.bum(); Sonido.voz('bum'); J.rotulo('', '¡BUM!', .9); sacude = 2; mood(simo, 'wow'); chi.suelta(4, 24, -60, 60, 26, ['#ff5a2a', '#ffb01f']); }
        if (tf > 5.7 && una(3)) { J.tapa(1); } if (tf > 6 && una(4)) { J.tapa(0); vol.visible = false; cam.position.set(0, 8.8, 19.5); v = 10; J.rotulo('Esquiva y salta', '¡El volcán, corre!', 2.2); J.simo('volar', 4); pasa('huida'); }
      } else if (fase !== 'huida' && fase !== 'perdido') vol.visible = true;
      if (fase === 'huida') { v += ((golpe > .9 ? 7 : 15 + tf * .2) * vel - v) * suave(2.5, dt); hueco = Math.min(9, hueco + dt * .35); prox -= dt; if (prox < 0 && tf < DURA.huida - 3) { siembra('huida'); prox = (1.5 - tf * .012) / vel; } if (tf > DURA.huida) { pasa('barcas'); Sonido.voz('barcas'); J.rotulo('¡Se acaba la calle!', '¡A LAS BARCAS!', 2.4); } }
      if (fase === 'barcas') { // la calle termina en el muelle y se salta a la tabla
        v += (24 * vel - v) * suave(2, dt); hueco = Math.min(16, hueco + dt * 4); const borde = calle.position.z + calle.children[0].position.z - 100; flota.forEach(f => { if (f.modo === 'corre' && tf > 1 + f.i * .1) f.modo = 'espera'; });
        if (borde > -9 && una(1)) { vy = 15; y = .02; Sonido.salto(); balsa.visible = true; J.simo('volar', 5); } if (fijo && y < .3 && vy <= 0 && borde > 4) { calle.visible = ola.visible = false; J.rescate(0); J.rotulo('¡Recoge a los vecinos', 'de los tejados!', 2.4); turno = 0; prox = 0; pasa('lava'); }
      }
      if (fase === 'lava') { v += ((golpe > .9 ? 8 : 17 + tf * .22) * vel - v) * suave(2.5, dt); prox -= dt; if (prox < 0 && tf < DURA.lava - 5) { siembra('lava'); prox = (1.4 - tf * .008) / vel; } if (tf > DURA.lava) { pasa('pico'); limpia(); pico.visible = true; pico.position.set(0, 0, -60); J.rotulo('Hasta la punta', 'de la montaña', 1.6); } }
      if (fase === 'perdido') { y = Math.max(0, y - dt * 9); v *= 1 - suave(3, dt); if (tf > 1.3 && una(1)) J.fin('volcan', monedas, 'La lava te hizo cosquillas. Sigue desde aquí, con tres vidas nuevas.', { perdido: true }); }
      if (fase === 'pico') { // la montaña llega, Simo sube y se resbala
        if (tf < 1.7) { pico.position.z = mix(-60, -5, eo(tf / 1.7)); v = 24 * (1 - tf / 1.7); x += (0 - x) * suave(4, dt); } else {
          v = 0; const k = clamp((tf - 1.7) / .7); if (una(1)) Sonido.salto(); if (tf < 4.2) { x = 0; y = mix(0, 4.3, k) + Math.sin(k * V) * 2; simo.position.z = mix(0, -4.2, k); if (tf > 2.7 && una(2)) J.rotulo('Ya no quedaba', 'a dónde ir', 1.5); }
          else { if (una(3)) { Sonido.voz('simo'); J.rotulo('Todos gritaron:', '¡SIMOOO!', 1.5); Sonido.cae(); vy = 9; } vy -= 17 * dt; y += vy * dt; x += dt * 3.2; simo.position.z += dt * 5; if (y < -4) { pasa('silencio'); J.tapa(1); Sonido.chof(); } }
        }
      }
      if (fase === 'silencio') { y = -6; if (tf > .7 && una(1)) { Sonido.voz('silencio'); J.rotulo('Silencio…', '', 1.1); Sonido.sitio(-1); } if (tf > 2.5) { tono('#8fd0ff', true); pico.visible = balsa.visible = false; x = 0; simo.position.z = 0; y = -1; vy = 17; pasa('boing'); J.tapa(0); Sonido.boing(.8); Sonido.sitio(1); J.rotulo('Pulsa al caer', '¡BOING!', 1.8); mood(simo, 'joy'); flota.forEach(f => { mood(f.p, 'joy'); f.modo = 'flota'; }); chi.suelta(0, 1, 0, 40, 13, ['#ff3566', '#ff8fb0', '#fff']); botes = 0; } }
      if (fase === 'boing') { if (pulsa && vy < 0) this.bien = true; vy -= 26 * dt; y += vy * dt; if (y < 0 && vy < 0) { y = 0; botes++; const k = this.bien; this.bien = false; vy = k ? 25 : 17; Sonido.boing(k ? 1.25 : .9); chi.suelta(0, .5, 0, k ? 34 : 14, k ? 14 : 8, ['#ff3566', '#ff8fb0', '#fff']); if (k) { J.rotulo('', ['¡BOING!', '¡BOOOING!', '¡SÚPER BOING!'][Math.min(2, botes - 1)], .9); premio(5, 0, 2, 0); } if (botes === 4) { vy = 21; Sonido.voz('gelatina'); J.rotulo('¡Era de fresa!', '¡La lava era GELATINA!', 2.7); J.simo('volar', 7, 2.6); pasa('sube'); } } }
      if (fase === 'sube') { vy -= 15 * dt; y += vy * dt; if (y < .9 && vy < 0) { y = 0; vy = 0; trineo.visible = true; Sonido.chof(); Sonido.voz('trineo'); J.rotulo('¡Nos lanzamos en trineo', 'por todo el pueblo!', 2.7); prox = .4; turno = 0; pasa('trineo'); } }
      if (fase === 'trineo') { v += ((golpe > .9 ? 12 : 26 + tf * .25) * vel - v) * suave(2, dt); prox -= dt; if (prox < 0 && tf < DURA.trineo - 4) { siembra('trineo'); prox = 1.2 / vel; } if (tf > DURA.trineo) { pasa('fin'); Sonido.voz('cenamos'); J.rotulo('Esa noche', '¡cenamos volcán!', 2.2); chi.suelta(0, 5, -3, 60, 15); } }
      if (fase === 'fin') { v *= 1 - suave(1.5, dt); if (tf > 2.4 && una(9)) J.fin('volcan', monedas, `Rescataste a ${salvados} ${salvados === 1 ? 'vecino' : 'vecinos'}. Hoy cenamos volcán. Mañana, en este pueblo, seguro que no pasa nada.`, { estrellas: 1 + (salvados >= META_VECINOS) + !caidas }); }
      progreso();
      // movimiento y salto
      if (corre) { x = Math.max(-4.9, Math.min(4.9, x + I.x * 11 * dt)); simo.position.z = 0; if (pulsa && y <= .01 && corre) { salta(13.5); Sonido.salto(); y = .02; } if (y > 0 || vy > 0) { vy -= 32 * dt; y += vy * dt; if (y <= 0) { y = 0; vy = 0; Sonido.chof(); chi.suelta(x, .4, 1, 8, 5, fase === 'huida' ? ['#d9cbb4', '#fff'] : fase !== 'trineo' ? ['#ff5a2a', '#ffb01f'] : ['#ff3566', '#ffc0d4']); } } }
      const av = v * dt; lava.position.z = jal.position.z = (lava.position.z + av) % O; lava.position.y = calle.visible ? Math.min(-1.3 + Math.max(0, calle.position.z - 92) * .16, 0) : 0;
      if (fase === 'barcas') calle.position.z += av; else if (calle.visible) calle.children.forEach(m => { m.position.z = (m.position.z + av) % 11.7; });
      const enCalle = fase === 'intro' || fase === 'huida'; for (const [i, g] of lados.entries()) { g.position.z += av; if (g.position.z > 26) { g.position.z -= 120; g.position.y = enCalle ? 0 : -3.6 + i % 3 * .5; g.rotation.z = enCalle ? 0 : (i % 3 - 1) * .12; } }
      ola.visible = calle.visible && fase !== 'intro'; ola.position.set(Math.sin(t * 2) * .6, Math.sin(t * 5) * .25, mix(ola.position.z, hueco + 1.5, suave(4, dt))); if (fase === 'intro') ola.position.z = 14;
      golpe = Math.max(0, golpe - dt);
      for (let i = cosas.length; i--;) {
        const c = cosas[i], p = c.g.position; p.z += av; if (c.cae) { p.y = Math.max(.6, (-p.z - 6) * .62); c.g.rotation.x += dt * 5; if (p.y < 1 && !c.ya) { c.ya = 1; chi.suelta(p.x, 1, p.z, 16, 9, ['#ff5a2a', '#ffb01f']); Sonido.chof(); } } if (c.premio || c.iman || c.vida) c.g.rotation.y += dt * 2;
        if (p.z > 24) { if (c.q && c.q.modo === 'techo') c.q.modo = 'espera'; c.g.removeFromParent(); cosas.splice(i, 1); continue; }
        if (corre && !c.dado && Math.abs(p.z) < 1.9 && Math.abs(p.x - x) < c.r + .5 && y < c.h && p.y < 3) {
          if (c.rampa) { c.dado = 1; salta(20); y = .05; Sonido.boing(1.1); J.rotulo('', '¡YUJUUU!', .8); } else if (c.flan) { c.dado = 1; salta(23); y = .05; Sonido.boing(1.3); chi.suelta(x, 1.5, 0, 24, 10, ['#ff3566', '#ff8fb0', '#fff']); } else if (c.premio) { c.dado = 1; c.g.visible = false; premio(c.premio, x, 2, 0); }
          else if (c.q) { c.dado = 1; rescata(c.q); } else if (c.iman) { c.dado = 1; c.g.visible = false; iman = 7; Sonido.gana(); J.rotulo('¡Corona imán!', 'Nada te para', 1.4); chi.suelta(x, 3, 0, 24, 9); }
          else if (c.vida) { c.dado = 1; c.g.visible = false; vidas = Math.min(3, vidas + 1); J.vidas(vidas); Sonido.aro(); J.rotulo('', '¡+1 vida!', .9); }
          else if (iman > 0) { c.dado = 1; c.g.visible = false; Sonido.golpe(); chi.suelta(p.x, 2, p.z, 26, 12, ['#ffd23b', '#fff', '#c98a45']); premio(2, x, 2, 0); }
          else if (!golpe) { c.dado = 1; choque(c); if (fase === 'perdido') break; }
        } else if (corre && !c.dado && !c.visto && p.z > 1.9) { c.visto = 1; const l = Math.abs(p.x - x); if (casi < 0 && !golpe && (c.m === 'puesto' || c.m === 'roca' || c.m === 'techo' || c.m === 'caja') && l < c.r + 1.2) { casi = 9; J.rotulo('', '¡Uy, casi!', .8); J.simo('volar', 6); } }
      }
      for (const c of mon.l) if (c.ver) { c.z += av; if (iman > 0 && c.z > -16 && c.z < 3) { const k = suave(9, dt); c.x += (x - c.x) * k; c.y += (y + 1.6 - c.y) * k; } if (c.z > 22) c.ver = false; else if (corre && Math.abs(c.z) < 1.4 && Math.abs(c.x - x) < 1.7 && Math.abs(c.y - y - 1.6) < 2.4) { c.ver = false; premio(1, c.x, c.y, 0); } }
      mon.pinta(t); chi.avanza(dt);
      // dibujo de Simo y su barca
      const on = Math.sin(t * 3) * .16, tr = trineo.visible, s = simo; s.visible = !(golpe && Math.floor(t * 14) % 2); s.rotation.set(0, V, 0); s.scale.setScalar(.92);
      if (balsa.visible) { const h = fase === 'pico' && tf > 1.7 || fase === 'barcas' ? 0 : y; balsa.position.set(fase === 'pico' && tf > 1.7 ? 0 : x, .55 + on + h, fase === 'pico' && tf > 1.7 ? 3 : fase === 'barcas' ? Math.min(0, calle.position.z - 106) : 0); balsa.rotation.set(Math.sin(t * 2.3) * .05, 0, -I.x * .16 * (corre ? 1 : 0)); }
      if (tr) { trineo.position.set(x, .95 + on * .5 + y, .3); trineo.rotation.set(clamp(y / 6) * vy * .012, 0, -I.x * .2); s.position.set(x, 1.05 + on * .5 + y, 0); }
      else { s.position.x = x; s.position.y = (balsa.visible && !(fase === 'pico' && tf > 1.7) ? .75 + on : 0) + y; }
      if (fase === 'pico' && tf > 4.2 || fase === 'boing' || fase === 'sube') { vuela(s, t); if (fase === 'pico') s.rotation.z = -(tf - 4.2) * 2.2; else { s.rotation.y = vy > 0 ? V + t * 5 : 0; } }
      else if (y > .3) vuela(s, t); else { quieto(s, t); s.userData.arms[0].rotation.set(-.3, 0, -1.2 + on); s.userData.arms[1].rotation.set(-.3, 0, 1.2 + on); }
      if (enCalle || fase === 'barcas' && !balsa.visible || fase === 'perdido' && desde === 'huida') { if (fase === 'intro') { s.rotation.y = 0; tf < 4.7 ? saluda(s, t) : tapado(s, t); } else if (fase === 'perdido') tapado(s, t); else if (y < .3) anda(s, t * 1.35 * vel, 1); }
      if (iman > 0 && Math.random() < .5) chi.suelta(x, y + 3, .5, 1, 5, ['#ffd23b', '#fff']);
      for (const f of flota) {
        const q = f.o, u = f.p; let bx = f.X + Math.sin(t * .6 + f.i) * .5, by = .3 + Math.sin(t * 2.2 + f.i * 2) * .22 + (tr ? Math.max(0, Math.sin(t * 2 + f.i)) * 2.2 : 0), bz = f.Z + Math.sin(t * .5 + f.i * 1.7) * 3; f.g.visible = f.modo === 'salta' || f.modo === 'flota'; q.visible = f.modo !== 'espera';
        if (f.g.visible) { f.g.position.set(bx, by, bz); f.g.rotation.set(0, V + Math.sin(t + f.i) * .15, Math.sin(t * 1.7 + f.i) * .07); } by += f.h;
        if (f.modo === 'corre') { const X = (f.i % 2 ? 1 : -1) * 6.3; if (fase === 'intro') { q.position.set(X * .9, 0, -4 - f.i * 2.5); q.rotation.y = -X * .06; tf < 4.7 ? saluda(u, t + f.i) : tapado(u, t); } else { q.position.set(X, 0, -7 - f.i * 3.6 + Math.sin(t * .7 + f.i * 2) * 2 - (fase === 'barcas' ? tf * 14 : 0)); q.rotation.y = V; anda(u, t * 1.3 + f.i, 1); } }
        else if (f.modo === 'salta') { f.k = Math.min(1, f.k + dt * 1.3); q.position.set(mix(f.de.x, bx, f.k), mix(f.de.y, by, f.k) + Math.sin(f.k * V) * 5, mix(f.de.z, bz, f.k)); q.rotation.y += dt * 9; vuela(u, t + f.i); if (f.k === 1) { f.modo = 'flota'; Sonido.chof(); } }
        else if (f.modo === 'flota') { q.position.set(bx, by, bz); q.rotation.y = f.g.rotation.y + (fase === 'pico' || fase === 'silencio' ? V : 0); vuela(u, t + f.i); u.userData.legs.forEach(l => l.rotation.x = 0); }
      }
      for (const c of cosas) if (c.q && c.q.modo === 'techo') { c.q.o.position.set(c.x, 1.3 + Math.abs(Math.sin(t * 7)) * .5, c.g.position.z); c.q.o.rotation.y = 0; vuela(c.q.p, t); }
      barco.position.set(x, .45, s.position.z); barco.visible = y > .4 && y < 14; if (fase === 'intro') { cam.position.lerp(a.set(0, 5.2, 15), suave(6, dt)); const e = sacude * .35; cam.position.x += (Math.random() - .5) * e; cam.position.y += (Math.random() - .5) * e; cam.lookAt(0, 8.4, -20); sacude *= 1 - suave(1.2, dt); J.boton(tf < 4.7 ? 'SEGUIR' : null); return; } barco.scale.setScalar(Math.max(.4, 1 - y * .05));
      sacude *= 1 - suave(2.4, dt); const e = sacude * .35, cx = x * .55, alto = fase === 'boing' || fase === 'sube' ? Math.max(0, y) * .75 : Math.max(0, y) * .55; cam.position.lerp(a.set(cx, 8.8 + alto, fase === 'pico' ? 25 : 19.5), suave(6, dt)); cam.position.x += (Math.random() - .5) * e; cam.position.y += (Math.random() - .5) * e; cam.lookAt(cam.position.x * .92, cam.position.y - 4.6, cam.position.z - 22);
      J.boton(corre ? 'SALTAR' : fase === 'boing' ? '¡BOING!' : null);
    }
  }; const a = new T.Vector3(); return Q;
}
