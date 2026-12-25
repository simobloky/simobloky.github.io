// Goldtown: arranque, mando, marcadores y paso de una escena a otra
{
const $ = id => document.getElementById(id);
const lienzo = $('c'); let R;
try { R = new T.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' }); } catch { $('aviso').textContent = 'Este navegador no puede abrir el juego. Prueba con Chrome o Safari actualizados.'; throw new Error('sin WebGL'); }
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.14;
let nitidez = Math.min(devicePixelRatio || 1, 1.75);
Object.assign(J, { ancho: 1, alto: 1, modo: 'menu', parado: false, datos: { oro: 0, volcan: 0, bola: 0 } });
try { const d = JSON.parse(localStorage.getItem('goldtown')); if (d) for (const k in J.datos) if (Number.isFinite(d[k])) J.datos[k] = d[k]; } catch {}
const guarda = () => { try { localStorage.setItem('goldtown', JSON.stringify(J.datos)); } catch {} };

// ---------- marcadores
const oro = $('oro'); const pintaOro = () => { oro.textContent = J.datos.oro; };
J.gana = n => { const a = J.datos.oro; J.datos.oro = Math.max(0, a + n); pintaOro(); oro.parentNode.classList.remove('salta'); void oro.offsetWidth; oro.parentNode.classList.add('salta'); if (J.modo === 'pueblo') { pueblo.estatua(); if (a < META && J.datos.oro >= META) { Sonido.gana(); J.rotulo('¡La estatua ya es de oro!', 'Goldtown brilla', 3.5); } guarda(); } };
let finRot; J.rotulo = (a, b, s) => { const r = $('rotulo'); r.children[0].textContent = a; r.children[1].textContent = b; r.classList.remove('ver'); void r.offsetWidth; r.classList.add('ver'); clearTimeout(finRot); finRot = setTimeout(() => r.classList.remove('ver'), s * 1000); };
const texto = (e, s) => { if (e.textContent !== s) e.textContent = s; };
let puesto; J.boton = s => { if (s === puesto) return; puesto = s; $('salto').classList.toggle('nada', !s); if (s) texto($('salto'), s); };
let hace; J.accion = s => { if (s === hace) return; hace = s; $('hacer').classList.toggle('nada', !s); if (s) texto($('hacer'), s); };
let tit; J.titulo = s => { if (s === tit) return; tit = s; $('titulo').classList.toggle('nada', !s); if (s) texto($('titulo'), s); };
J.altura = k => { $('altura').classList.toggle('nada', k === null); if (k !== null) $('altura').firstElementChild.style.height = k * 100 + '%'; };
J.tapa = k => { $('tapa').style.opacity = k; };
const globos = {}; J.globo = (k, n, s) => { const g = globos[k] ??= (() => { const e = document.createElement('div'); e.className = 'globo'; e.append(document.createElement('b'), document.createElement('span')); $('globos').append(e); return { e }; })(); g.e.children[0].textContent = n; g.e.children[1].textContent = s; g.t = 3.6; };
function pintaGlobos(dt) { for (const q of pueblo.gente) { const g = globos[q.k]; if (!g) continue; g.t -= dt; const p = pueblo.pant(q.x, 7.4, q.z), si = J.modo === 'pueblo' && g.t > 0 && p.z < 1 && p.x > -40 && p.x < J.ancho + 40; g.e.classList.toggle('ver', si); if (si) { const w = g.e.offsetWidth / 2 + 8; g.e.style.transform = `translate(${Math.max(w, Math.min(J.ancho - w, p.x)) - w + 8}px,${Math.max(76, p.y - g.e.offsetHeight)}px)`; } } }
const redonda = tex(64, 64, g => { const q = g.createRadialGradient(32, 32, 4, 32, 32, 31); q.addColorStop(0, 'rgba(40,0,20,.6)'); q.addColorStop(1, 'rgba(40,0,20,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
J.sombraRedonda = P => { const m = new T.Mesh(new T.PlaneGeometry(4, 4), new T.MeshBasicMaterial({ map: redonda, transparent: true, depthWrite: false, toneMapped: false })); m.rotation.x = -V / 2; m.renderOrder = 3; P.add(m); return m; };

// ---------- mando
const I = { x: 0, y: 0, salta: false, arriba: false }, teclas = {}; let dedo = null, px = 0, py = 0;
const pal = $('palanca'), bola = pal.firstElementChild;
const mueve = e => { const r = pal.getBoundingClientRect(), R0 = r.width * .36; let x = (e.clientX - r.left - r.width / 2) / R0, y = (e.clientY - r.top - r.height / 2) / R0, l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } px = l < .16 ? 0 : x; py = l < .16 ? 0 : y; bola.style.transform = `translate(${x * R0}px,${y * R0}px)`; };
const suelta = () => { dedo = null; px = py = 0; bola.style.transform = ''; };
pal.addEventListener('pointerdown', e => { e.preventDefault(); dedo = e.pointerId; try { pal.setPointerCapture(dedo); } catch {} mueve(e); }); pal.addEventListener('pointermove', e => { if (e.pointerId === dedo) mueve(e); });
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pal.addEventListener(n, e => { if (e.pointerId === dedo) suelta(); });
const salto = $('salto'), hacer = $('hacer');
salto.addEventListener('pointerdown', e => { e.preventDefault(); I.salta = true; I.arriba = true; try { salto.setPointerCapture(e.pointerId); } catch {} salto.classList.add('on'); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) salto.addEventListener(n, () => { I.arriba = false; salto.classList.remove('on'); });
hacer.addEventListener('pointerdown', e => { e.preventDefault(); if (J.modo === 'pueblo') pueblo.actua(); });
salto.addEventListener('click', e => { if (!e.detail) I.salta = true; }); hacer.addEventListener('click', e => { if (!e.detail && J.modo === 'pueblo') pueblo.actua(); });
lienzo.addEventListener('pointerdown', e => { const r = lienzo.getBoundingClientRect(); if (J.modo === 'pueblo') pueblo.toca(e.clientX - r.left, e.clientY - r.top); else if (J.modo === 'historia') hist.toca(); });
const TECLA = { ArrowLeft: 'i', a: 'i', ArrowRight: 'd', d: 'd', ArrowUp: 's', w: 's', ArrowDown: 'b', s: 'b' };
addEventListener('keydown', e => { const k = TECLA[e.key]; if (k) { teclas[k] = true; if (J.modo !== 'menu') e.preventDefault(); } if (document.activeElement?.tagName === 'BUTTON') return; if (e.key === ' ') { e.preventDefault(); if (!e.repeat) I.salta = true; I.arriba = true; } if (e.key === 'Enter' && J.modo === 'pueblo') pueblo.actua(); });
addEventListener('keyup', e => { const k = TECLA[e.key]; if (k) teclas[k] = false; if (e.key === ' ') I.arriba = false; });
addEventListener('blur', () => { suelta(); for (const k in teclas) teclas[k] = false; I.arriba = false; }); addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('pointerdown', () => Sonido.abre(), true); document.addEventListener('click', e => { Sonido.abre(); if (e.target.closest('button') && !e.target.closest('#salto')) Sonido.boton(); }, true);

// ---------- escenas
const pueblo = Pueblo(), HIST = {}, HACE = { volcan: Volcan, bola: Bola }; let hist = null, cual = null, escena = pueblo;
const espera = ms => new Promise(r => setTimeout(r, ms));
const telon = async cierra => { $('telon').classList.toggle('cerrado', cierra); await espera(430); };
const mandos = si => { $('mando').classList.toggle('nada', !si); suelta(); I.arriba = false; };
let pasando = false;
async function pasa(f) { if (pasando) return; pasando = true; mandos(false); await telon(true); await espera(40); f(); mide(); await telon(false); pasando = false; }
J.historia = id => pasa(() => { HIST[id] ??= HACE[id](); cual = id; hist = HIST[id]; escena = hist; J.modo = 'historia'; J.accion(null); J.titulo(null); J.altura(null); $('salir').textContent = 'SALIR'; hist.empieza(); if (Sonido.elegido < 3) Sonido.sitio(hist.tema); mandos(true); });
const alPueblo = () => pasa(() => { J.modo = 'pueblo'; escena = pueblo; hist = null; $('fin').classList.add('nada'); $('rotulo').classList.remove('ver'); J.tapa(0); J.altura(null); J.boton('SALTAR'); $('salir').textContent = 'MÚSICA'; pueblo.entra(cual); if (Sonido.elegido < 3) Sonido.sitio(Sonido.elegido); guarda(); mandos(true); });
J.fin = (id, n, txt) => { J.datos[id]++; guarda(); Sonido.gana(); mandos(false); $('ganado').textContent = n; $('cuento').textContent = txt; $('fin').classList.remove('nada'); };
$('volver').onclick = alPueblo; $('otra').onclick = () => pasa(() => { $('fin').classList.add('nada'); hist.empieza(); mandos(true); });
$('jugar').onclick = () => pasa(() => { $('menu').remove(); $('marca').classList.remove('nada'); pueblo.menu(false); J.modo = 'pueblo'; pueblo.entra(); J.boton('SALTAR'); mandos(true); if (Sonido.elegido < 3) Sonido.toca(Sonido.elegido); setTimeout(() => J.modo === 'pueblo' && J.rotulo('Pasea, junta monedas', 'y toca a los vecinos', 3.6), 700); });
// música
const temas = [...document.querySelectorAll('#temas button')]; const pintaT = () => temas.forEach((b, i) => b.setAttribute('aria-pressed', i === Sonido.elegido));
temas.forEach((b, i) => b.onclick = () => { Sonido.elige(i); pintaT(); }); pintaT();
const abreM = si => { $('disco').classList.toggle('nada', !si); if (si) { suelta(); } };
$('musica').onclick = () => abreM(true); $('listo').onclick = () => abreM(false); $('salir').onclick = () => J.modo === 'historia' ? alPueblo() : abreM(true);
document.addEventListener('click', () => { if (J.modo === 'menu' && !Sonido.puesto) { Sonido.puesto = true; Sonido.elige(Sonido.elegido); } }, true);

// ---------- tamaño y bucle
function mide() {
  const vw = innerWidth, vh = innerHeight, tumbado = matchMedia('(pointer:coarse)').matches && vw > vh && vh < 560; $('girar').classList.toggle('nada', !tumbado); pausa(tumbado || document.hidden);
  const w = vw > vh * .7 ? Math.round(vh * .6) : vw; J.ancho = w; J.alto = vh; $('marco').style.width = w + 'px'; $('marco').style.setProperty('--u', Math.min(w / 390, vh / 700) + 'px');
  R.setPixelRatio(nitidez); R.setSize(w, vh, false); for (const c of [pueblo.cam, ...Object.values(HIST).flatMap(h => h.cams || [h.cam])]) { c.aspect = w / vh; c.updateProjectionMatrix(); }
}
let ultimo = 0, lentos = 0, cuadros = 0;
function pausa(si) { if (si === J.parado) return; J.parado = si; suelta(); Sonido.pausa(si); ultimo = 0; }
addEventListener('resize', mide); document.addEventListener('visibilitychange', mide);
function avanza(dt) { I.x = (teclas.d ? 1 : 0) - (teclas.i ? 1 : 0) || px; I.y = (teclas.b ? 1 : 0) - (teclas.s ? 1 : 0) || py; if ($('mando').classList.contains('nada')) { I.x = I.y = 0; I.salta = I.arriba = false; } escena.avanza(dt, I); I.salta = false; pintaGlobos(dt); }
const dibuja = () => R.render(escena.S, escena.cam);
function bucle(ms) {
  requestAnimationFrame(bucle); if (J.parado || J.prueba) return; const real = ultimo ? ms - ultimo : 16; ultimo = ms;
  avanza(Math.min(.05, real / 1000)); dibuja();
  // si el celular va justo, se baja un poco la nitidez
  cuadros++; if (real > 27 && real < 400) lentos++; if (cuadros === 90) { if (lentos > 45 && nitidez > .8) { nitidez = Math.max(.8, nitidez * .8); mide(); } else if (lentos > 45 && R.shadowMap.enabled) { R.shadowMap.enabled = false; escena.S.traverse(m => m.material && (m.material.needsUpdate = true)); } cuadros = lentos = 0; }
}
Object.assign(J, { avanza, dibuja, R, I, pueblo }); Object.defineProperty(J, 'hist', { get: () => hist }); // para las pruebas
Sonido.trae(); pintaOro(); pueblo.menu(true); mide();
document.fonts.load('900 40px Montserrat').finally(() => { $('aviso').remove(); $('telon').classList.remove('cerrado'); requestAnimationFrame(bucle); });
}
