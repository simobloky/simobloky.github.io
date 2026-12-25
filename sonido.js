// Goldtown: música y efectos hechos con el propio navegador, y la voz de las películas
const Sonido = (() => {
  let ac, salida, gm, gs, gv, ruido, tema = -1, elegido = 0, paso = 0, prox = 0, listo = false, hablando = null; const voces = {}, crudo = {};
  const VOCES = ['bola', 'vidrio', 'menosyo', 'nomires', 'volcan', 'bum', 'barcas', 'simo', 'silencio', 'gelatina', 'trineo', 'cenamos', 'zapato'];
  const f = n => 440 * 2 ** ((n - 69) / 12);
  // cada tema: pulsos por minuto, bajo (un compás por número), acorde, melodía en corcheas (0 = silencio)
  const TEMAS = [
    { bpm: 112, onda: 'triangle', bajo: [48, 45, 41, 43], ac: [[0, 4, 7], [0, 3, 7], [0, 4, 7], [0, 4, 7]], mel: [76, 0, 79, 76, 0, 72, 74, 0, 76, 0, 72, 69, 0, 0, 72, 74, 77, 0, 76, 72, 0, 69, 72, 0, 74, 0, 71, 67, 0, 71, 74, 79, 76, 0, 79, 84, 0, 79, 76, 0, 81, 0, 79, 76, 0, 72, 76, 0, 77, 0, 81, 79, 77, 0, 76, 74, 74, 0, 79, 0, 71, 0, 0, 0] },
    { bpm: 138, onda: 'square', bajo: [45, 45, 41, 40], ac: [[0, 3, 7], [0, 3, 7], [0, 4, 7], [0, 4, 7]], mel: [69, 0, 72, 69, 76, 0, 74, 72, 69, 0, 72, 69, 74, 0, 72, 71, 69, 0, 72, 77, 76, 0, 72, 69, 68, 0, 71, 74, 76, 0, 0, 0, 81, 0, 79, 76, 74, 0, 76, 0, 72, 74, 76, 0, 69, 0, 0, 0, 77, 0, 76, 74, 72, 0, 69, 0, 71, 0, 68, 0, 64, 0, 0, 0] },
    { bpm: 84, onda: 'sine', bajo: [50, 47, 43, 45], ac: [[0, 4, 7], [0, 3, 7], [0, 4, 7], [0, 4, 7]], mel: [78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 74, 0, 0, 0, 78, 0, 79, 0, 83, 0, 86, 0, 83, 0, 81, 0, 76, 0, 0, 0, 81, 0, 86, 0, 85, 0, 81, 0, 78, 0, 83, 0, 81, 0, 78, 0, 74, 0, 79, 0, 78, 0, 74, 0, 71, 0, 76, 0, 73, 0, 69, 0, 0, 0] }
  ];
  function nota(t, n, d, v, onda, a = salida) { const o = ac.createOscillator(), g = ac.createGain(); o.type = onda; o.frequency.value = f(n); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(a); o.start(t); o.stop(t + d + .02); }
  function barre(a, b, d, v = .25, onda = 'sine', cuando = 0) { if (!listo) return; const t = ac.currentTime + cuando, o = ac.createOscillator(), g = ac.createGain(); o.type = onda; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(gs); o.start(t); o.stop(t + d + .02); }
  function soplo(d, v, corte, tipo = 'lowpass', cuando = 0) { if (!listo) return; const t = ac.currentTime + cuando, s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruido; s.loop = true; q.type = tipo; q.frequency.value = corte; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(q).connect(g).connect(gs); s.start(t, Math.random()); s.stop(t + d + .02); }
  function late() {
    if (!listo || ac.state !== 'running') return; if (tema < 0 || elegido === 3) { prox = 0; return; }
    const T0 = TEMAS[tema], c = 30 / T0.bpm; if (prox < ac.currentTime) prox = ac.currentTime + .05;
    while (prox < ac.currentTime + .25) {
      const i = paso % 64, k = i >> 3 & 3, b = T0.bajo[k], m = T0.mel[i];
      if (i % 4 === 0) nota(prox, b, c * 3, .2, 'triangle', gm); if (i % 8 === 6) nota(prox, b + 7, c * 1.2, .13, 'triangle', gm);
      if (i % 4 === 2) for (const x of T0.ac[k]) nota(prox, b + 12 + x, c * 1.3, .045, 'triangle', gm);
      if (m) nota(prox, m, c * 2.2, T0.onda === 'square' ? .045 : .11, T0.onda, gm);
      if (tema < 2) { const s = ac.createBufferSource(), g = ac.createGain(), q = ac.createBiquadFilter(); s.buffer = ruido; q.type = 'highpass'; q.frequency.value = i % 4 === 2 ? 1800 : 7000; g.gain.setValueAtTime(i % 4 === 2 ? .07 : .025, prox); g.gain.exponentialRampToValueAtTime(.001, prox + (i % 4 === 2 ? .12 : .04)); s.connect(q).connect(g).connect(gm); s.start(prox); s.stop(prox + .15); }
      prox += c; paso++;
    }
  }
  const S = {
    abre() { // los navegadores solo dejan sonar después de tocar la pantalla
      if (listo) { if (ac.state !== 'running' && !J.parado) ac.resume(); return; }
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); listo = true;
      const lim = ac.createDynamicsCompressor(); lim.connect(ac.destination); salida = ac.createGain(); salida.gain.value = .85; salida.connect(lim);
      gm = ac.createGain(); gm.gain.value = .75; gs = ac.createGain(); gs.gain.value = .8; gv = ac.createGain(); gv.gain.value = 1.1; for (const g of [gm, gs, gv]) g.connect(salida);
      ruido = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      for (const n of VOCES) Promise.resolve(crudo[n]).then(b => b && ac.decodeAudioData(b)).then(b => { if (b) voces[n] = b; }).catch(() => {});
      ac.resume(); setInterval(late, 90);
    },
    mide: n => voces[n]?.duration || 0,
    trae(mas = []) { VOCES.push(...mas); for (const n of VOCES) crudo[n] = fetch(`voz/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); },
    pausa(si) { if (listo) si ? ac.suspend() : ac.resume(); },
    toca(i) { tema = i; paso = 0; }, elige(i) { elegido = i; if (i < 3) S.toca(i); }, get elegido() { return elegido; },
    sitio(i) { if (i !== tema) S.toca(i); }, // el tema de cada historia
    voz(n, tono = 1) { if (!listo || !voces[n]) return 0; if (hablando) try { hablando.stop(); } catch {} const s = hablando = ac.createBufferSource(); s.buffer = voces[n]; s.playbackRate.value = tono; s.connect(gv); s.start(); const t = ac.currentTime, d = s.buffer.duration / tono; gm.gain.cancelScheduledValues(t); gm.gain.setTargetAtTime(.22, t, .05); gm.gain.setTargetAtTime(.75, t + d, .3); return d; },
    moneda() { barre(988, 990, .08, .12, 'square'); barre(1319, 1322, .28, .12, 'square', .07); },
    salto() { barre(260, 640, .2, .2, 'triangle'); }, paso() { soplo(.05, .1, 900); },
    boing(k = 1) { barre(130 * k, 520 * k, .16, .35, 'triangle'); barre(520 * k, 170 * k, .32, .3, 'triangle', .15); },
    golpe() { barre(200, 60, .25, .4, 'square'); soplo(.2, .3, 700); }, cae() { barre(900, 120, .9, .2, 'triangle'); },
    bum() { soplo(1.6, .9, 240); barre(110, 28, 1.2, .7); }, tiembla(d = 1) { soplo(d, .55, 130); barre(46, 38, d, .4, 'sawtooth'); },
    toc() { barre(1500, 1250, .16, .4); barre(3100, 2900, .35, .16); }, peldano() { barre(420, 330, .05, .13, 'square'); },
    boton() { barre(520, 780, .09, .2, 'triangle'); }, chof() { soplo(.3, .35, 1400); },
    habla(g = 1) { if (hablando) try { hablando.stop(); } catch {} for (let i = 0; i < 5; i++) barre((330 + Math.random() * 190) * g, (300 + Math.random() * 170) * g, .07, .13, 'square', i * .085); },
    vuelo() { barre(180, 1100, .55, .22, 'triangle'); soplo(.6, .25, 900, 'bandpass'); }, aro() { [72, 76, 79, 84].forEach((n, i) => barre(f(n), f(n) * 1.004, .25, .13, 'triangle', i * .055)); }, pase() { barre(240, 90, .12, .35, 'triangle'); soplo(.06, .2, 1200); },
    gana() { [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => barre(f(n), f(n) * 1.003, .35, .16, 'square', i * .09)); }
  };
  return S;
})();
