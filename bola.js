// Goldtown: historia jugable «La bola de nieve». Subir la torre; cuando tiembla, soltar y no mirar.
function Bola() {
  const S = base('#1b2557'); night(S); S.fog = new T.Fog('#1b2557', 40, 90); const sol = S.children[1]; Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 16, bottom: -12, far: 50 }); S.add(sol.target); S.children[0].intensity = 1.7;
  const ALTO = 96, CX = [-2.9, 0, 2.9], cam = new T.PerspectiveCamera(52, .5, .5, 200), a = new T.Vector3(), E = grp(S); let t, tf, fase, y, c, x, vy, susto, prox, tiem, monedas, golpe, tocs, fijo, peld, sacude, tembl;
  // la torre, por trozos para que solo se dibuje lo que se ve
  for (let k = -1; k < 8; k++) { const g = grp(E, 0, k * 12, 0); box(g, 9.8, 12.02, 1.6, '#8794a8', 0, 6, -1.4, .02); for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) if ((i * 7 + j * 3 + k) % 4) box(g, 1.7, 1.25, .3, ['#97a3b5', '#a9b4c4', '#7c889c'][(i + j * 2 + k + 3) % 3], -4 + i * 2 + (j % 2) * .5 - .25, j * 1.5 + .7, -.55, .06); for (const X of CX) { for (const s of [-.62, .62]) box(g, .2, 12.02, .2, '#c98a45', X + s, 6, .1, .04); for (let j = 0; j < 10; j++) box(g, 1.4, .17, .17, '#e8b064', X, j * 1.2 + .3, .16, .04); } if (k % 2 === 0) { const X = k % 4 ? -1.45 : 1.45; box(g, 1.1, 1.8, .2, '#fbfaf6', X, 7, -.4, .1); box(g, .85, 1.5, .1, glow('#ffe27a'), X, 7, -.28, .05); } for (const s of [-1, 1]) ball(g, .55, '#f3f7fb', s * 4.8, 3 + (k & 1) * 4, -.6).scale.set(1.4, .5, 1); funde(g); }
  const cima = grp(E, 0, ALTO, 0); box(cima, 11.5, .9, 5, '#f3f7fb', 0, -.4, -1.4, .3); for (const s of [-1, 1]) for (const z of [0]) box(cima, 1.3, 1.5, 1.3, '#a9b4c4', s * 4.8, .7, -1.6, .1); funde(cima);
  const estr = grp(S); for (let i = 0; i < 90; i++) ball(estr, .1 + rnd() * .12, glow('#ffffff'), (rnd() - .5) * 44, (rnd() - .5) * 60, -34).castShadow = false; ball(estr, 1.6, glow('#fff3c4'), 8.5, 13, -33).castShadow = false; funde(estr);
  const abajo = grp(S, 0, 0, 0); for (let i = 0; i < 8; i++) { const h = H2(abajo, (i < 4 ? -1 : 1) * (9 + i % 4 * 4.4), -1, -5 - i % 4 * 4, ['#9fbf8f', '#8fb4dc', '#e0b06a', '#d98a80'][i % 4], 7 + i % 2); } const nv = mesh(abajo, new T.PlaneGeometry(120, 80), '#e6f0fb', 0, 0, 0); nv.rotation.x = -V / 2; funde(abajo);
  const ojo = bigeye(S, 0, 0, 0, 1.05), simo = persona(S, 'simo'), mon = Monedas(S, 40), chi = Chispas(S, 90), nieve = Nieve(S, 220, 26, 26);
  const hie = Array.from({ length: 5 }, () => { const g = grp(S); cone(g, .5, 2.4, new T.MeshStandardMaterial({ color: '#bfe8ff', roughness: .2 }), 0, 0, 0, 6).rotation.x = V; funde(g); g.visible = false; return { g, v: 0, c: 0 }; });
  // el cielo de vidrio
  const vid = grp(S), ondas = [1, 2, 3].map(i => { const m = new T.Mesh(new T.TorusGeometry(i, .07, 8, 48), new T.MeshBasicMaterial({ color: '#e8f6ff', transparent: true, opacity: 0, toneMapped: false })); vid.add(m); return m; });
  // la escena del final: el pueblo dentro de la bola
  const F = base('#33306b'); night(F); F.children[0].intensity = 1.9; const mesa = box(F, 30, 1, 16, planks('#a9744c', 3, 2), 0, -.5, 0, .1); const gb = grp(F); globe(gb, 0, 0, 0, 1); funde(gb); const nf = Nieve(gb, 90, 4.6, 5); nf.malla.material = nf.malla.material.clone(); nf.malla.material.size = .16; const camF = new T.PerspectiveCamera(46, .5, .1, 100);
  const pasa = f => { fase = f; tf = 0; fijo = 0; };
  const Q = {
    get S() { return fase === 'bola' ? F : S; }, get cam() { return fase === 'bola' ? camF : cam; }, cams: [cam, camF], tema: 2,
    empieza() { t = tf = 0; fase = 'intro'; y = 0; c = 1; x = 0; vy = 0; susto = golpe = sacude = tembl = 0; tiem = 5; prox = 2; monedas = tocs = 0; fijo = 0; peld = 0; J.tapa(0); hie.forEach(h => h.g.visible = false); mon.l.forEach((m, i) => { const f = Math.floor(i / 4), C = CX[[1, 0, 2, 1, 2, 0, 1, 2, 0, 1][f]]; Object.assign(m, { x: C, y: 7 + f * 8.3 + i % 4 * 1.7, z: 1.2, ver: true }); }); cam.position.set(0, 7, 21); mood(simo, 'joy'); simo.userData.h.rotation.x = 0; },
    actua() {}, ve(k) { y = k * ALTO; }, toca() { this.pulsa = true; },
    avanza(dt, I) {
      t += dt; tf += dt; const una = n => fijo < n && (fijo = n), pulsa = I.salta || this.pulsa; this.pulsa = false; let sube = 0;
      if (fase === 'intro') { if (tf > .3 && una(1)) { Sonido.voz('bola'); J.rotulo('En este pueblo, cuando el piso tiembla,', '¡nunca mires hacia arriba!', 3.7); } if (tf > 4.1) { pasa('sube'); J.rotulo('Mantén SUBIR. Si tiembla,', '¡SUELTA!', 3); } }
      if (fase === 'sube') {
        const quiere = I.arriba || I.y < -.35, tiembla = tembl > 0;
        if (I.x && Math.abs(I.x) > .45 && !this.lado) { const n = Math.max(0, Math.min(2, c + Math.sign(I.x))); if (n !== c) { c = n; Sonido.peldano(); } this.lado = true; } if (Math.abs(I.x) < .25) this.lado = false;
        if (susto > 0) { susto -= dt; y = Math.max(0, y - 13 * dt); } else if (quiere) { sube = 1; y += 5.6 * dt; const k = Math.floor(y / 1.2); if (k !== peld) { peld = k; Sonido.peldano(); } }
        // el temblor: un segundo de aviso y luego el ojo se abre
        if (!tiembla) { tiem -= dt; if (tiem < 0 && y > 6 && y < ALTO - 8 && susto <= 0) { tembl = 3.7; Sonido.tiembla(3.6); J.rotulo('¡TIEMBLA!', '¡Suelta y no mires!', 1.3); } }
        else { tembl -= dt; sacude = .5; if (tembl < 2.75 && quiere && susto <= 0) { susto = .75; tembl = Math.min(tembl, .8); sacude = 1.3; Sonido.cae(); J.rotulo('¡Un ojo ENORME!', '¡Miraste!', 1.4); mood(simo, 'wow'); } if (tembl <= 0) { tembl = 0; tiem = 5.5 + Math.random() * 3; if (susto <= 0) { J.rotulo('', '¡BIEN! +5', .9); monedas += 5; J.gana(5); Sonido.moneda(); } mood(simo, 'joy'); } }
        // carámbanos
        prox -= dt; if (prox < 0 && tembl <= 0 && y > 14 && y < ALTO - 14) { prox = Math.max(1.5, 3 - y * .015); const h = hie.find(h => !h.g.visible); if (h) { h.c = Math.random() < .5 ? c : Math.random() * 3 | 0; h.g.visible = true; h.v = 0; h.g.position.set(CX[h.c], y + 17, 1.3); } }
        for (const h of hie) if (h.g.visible) { h.v += 9 * dt; h.g.position.y -= (4 + h.v) * dt; if (golpe <= 0 && h.c === c && Math.abs(h.g.position.y - y - 4) < 2) { golpe = 1.2; susto = .3; sacude = .8; Sonido.golpe(); h.g.visible = false; chi.suelta(CX[c], y + 5, 2, 18, 8, ['#bfe8ff', '#fff']); J.rotulo('', '¡AY!', .6); } if (h.g.position.y < y - 9) h.g.visible = false; }
        if (y >= ALTO) { y = ALTO; pasa('cima'); tembl = 0; J.rotulo('El cielo está muy cerca…', '¡Tócalo!', 2.4); Sonido.gana(); c = 1; hie.forEach(h => h.g.visible = false); }
        for (const m of mon.l) if (m.ver && Math.abs(m.x - x) < 1.2 && Math.abs(m.y - y - 3) < 2.4) { m.ver = false; monedas++; J.gana(1); Sonido.moneda(); chi.suelta(m.x, m.y, 2, 6, 5); }
      }
      if (fase === 'cima') { if (pulsa && tf > .5 && tocs < 3) { tocs++; Sonido.toc(); golpeV = 1; J.rotulo('', '¡TOC!', .6); sacude = .3; if (tocs === 3) pasa('vidrio'); } }
      if (fase === 'vidrio' && tf > .8) { pasa('bola'); Sonido.voz('vidrio'); J.rotulo('¡Era de vidrio! Vivimos dentro', 'de una BOLA DE NIEVE', 4); }
      if (fase === 'bola') { const k = eo(tf / 4), d = mix(9, 21, k), w = Math.max(1, .5 / camF.aspect); camF.position.set(Math.sin(tf * .25) * 3, mix(4.6, 7, k), d * w); camF.lookAt(0, 4.2, 0); gb.rotation.y = Math.sin(tf * .5) * .2; nf.avanza(dt * .5, 0, 2, 0); if (tf > 4.6 && una(1)) J.fin('bola', monedas, 'Desde hoy, en Goldtown nieva de vez en cuando. Aunque sea verano.'); J.boton(null); return; }
      golpe = Math.max(0, golpe - dt); golpeV = Math.max(0, golpeV - dt * 1.4); x += (CX[c] - x) * suave(14, dt);
      const s = simo, { arms: A, legs, h, U } = s.userData; s.scale.setScalar(.72); s.visible = !(golpe && Math.floor(t * 14) % 2);
      if (fase === 'cima' || fase === 'vidrio') { s.position.set(0, ALTO + .1, .2); s.rotation.y = .25; h.rotation.x = -.35; quieto(s, t); A[1].rotation.set(-2.95 + golpeV * .3, 0, .1); }
      else if (tembl > 0 && susto <= 0 && !sube) { s.position.set(x, y + .2, 1.1); s.rotation.y = giraA(s.rotation.y, 0, suave(14, dt)); tapado(s); }
      else { s.position.set(x, y + .2, 1.15); s.rotation.y = giraA(s.rotation.y, V, suave(14, dt)); h.rotation.x = susto > 0 ? -.5 : -.15; const k = susto > 0 ? t * 20 : y * 2.6, q = Math.sin(k) * .45; U.rotation.x = 0; U.position.y = 1.9; A[0].rotation.set(-2.6 + q, 0, 0); A[1].rotation.set(-2.6 - q, 0, 0); legs[0].rotation.x = -.45 - q; legs[1].rotation.x = -.45 + q; }
      ojo.visible = tembl > 0; const ab = clamp((3.1 - tembl) / .5) * clamp(tembl / .3); ojo.userData.open(ab); ojo.userData.look(Math.sin(t * 2) * .2 + x * .05, -.45); ojo.position.set(0, cam.position.y + 5.2 + (1 - clamp((3.7 - tembl) / .5)) * 7, 3.2); const w = clamp(cam.aspect / .5); ojo.scale.setScalar(.95 * w);
      vid.position.set(1, ALTO + 6.6, 1.5); vid.rotation.x = V / 2.4; ondas.forEach((m, i) => { m.material.opacity = golpeV * .9; m.scale.setScalar(1 + (1 - golpeV) * (i + 1) * .5); });
      sacude *= 1 - suave(3, dt); const e = sacude * .4; cam.position.lerp(a.set(x * .3, y + 5.6, 20), suave(5, dt)); cam.position.x += (Math.random() - .5) * e; cam.position.y += (Math.random() - .5) * e; cam.lookAt(cam.position.x, cam.position.y - .6, 0); estr.position.y = cam.position.y * .96;
      sol.position.set(5, y + 18, 16); sol.target.position.set(0, y + 2, 0); mon.pinta(t); chi.avanza(dt); nieve.avanza(dt, 0, cam.position.y - 13, 0);
      J.boton(fase === 'sube' ? 'SUBIR' : fase === 'cima' ? '¡TOC!' : null); J.altura(fase === 'sube' ? y / ALTO : null);
    }
  }; let golpeV = 0; return Q;
}
