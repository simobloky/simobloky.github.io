// Goldtown: el pueblo por el que se pasea y se vuela
// Lo que dice cada vecino al tocarlo. n: nombre, g: lo agudo de su voz, casa: por dónde anda, l: sus frases
const FRASES = {
  nina: { n: 'Nina', g: 1.35, casa: [2, 5], l: ['¡Hola, Simo! ¿Una carrera hasta el volcán?', 'Hoy soy abeja. Mañana, no sé.', 'Si el piso tiembla, tápate los ojos. ¡Va en serio!', '¡Vuela, Simo! ¡Hay aros de oro en el cielo!'] },
  papa: { n: 'El panadero', g: .75, casa: [-10, -8], l: ['¡Pan calentito! Bueno… calentito de lava.', 'Hoy abracé mi horno dos veces.', '¿El volcán? Yo solo tiro ahí los postres que me salen mal…', 'Quizás tiré demasiadas gelatinas. Quizás.'] },
  maestra: { n: 'La maestra', g: 1.15, casa: [10, -8], l: ['Tarea para hoy: no caer en la lava.', 'Dos más dos son cuatro. Aunque tiemble.', 'Mi pizarrón también flota. Lo probé.', 'Cuando tiembla, me amarro al pizarrón.'] },
  dir: { n: 'El alcalde', g: .65, casa: [-6, 4], l: ['No son calzones. Es mi traje de gala.', 'Como alcalde, declaro que hoy no pasa nada. Creo.', '¡Mi estatua sería más elegante si fuera de oro!', 'Mi puerta navega muy bien, gracias por preguntar.'] },
  abu: { n: 'El abuelo', g: .6, casa: [38, 1], l: ['Yo siempre llevo el flotador. Nunca se sabe.', '¡Mi bañera es el barco más rápido del pueblo!', 'En mis tiempos la lava era de limón.', 'Ven, nieto, que te cuento… ay, se me olvidó.'] },
  mama: { n: 'Mamá', g: 1.2, casa: [-24, -6], l: ['¡Simo, la corona derecha!', 'No vueles sin suéter.', '¿Ya merendaste? Hay gelatina. Mucha.', 'Soy una piña muy orgullosa de su rey.'] },
  sis: { n: 'La pingüina', g: 1.7, casa: [24, -5], l: ['¡Quiero que nieve!', '¡Llévame volando! ¡Llévame!', 'Aquí nieva hasta en verano. ¡Lo mejor!', 'La torre toca el cielo. ¿Y si tocas tú?'] },
  a: { n: 'El cocodrilo', g: .9, casa: [8, 9], l: ['Grrr… perdón, es la costumbre.', 'Este disfraz no tiene bolsillos.', '¿Has visto mis dientes? Se me caen al correr.', 'Con cien monedas me compro un lago.'] },
  astronauta: { n: 'El astronauta', g: .8, casa: [-60, -8], l: ['Vine a la Luna. Creo que me pasé de parada.', '¿Tú vuelas sin casco? ¡Qué valiente!'] },
  pirata: { n: 'El pirata', g: .7, casa: [46, 0], l: ['¡Arrr! Este lago es mío. Hasta la hora de comer.', 'Mi tesoro son tres monedas y un calcetín.'] },
  ninja: { n: 'El ninja', g: 1, casa: [-36, -8], l: ['No me has visto.', 'Llevo dos horas escondido. Nadie me busca.'] },
  chef: { n: 'La chef', g: 1.2, casa: [15, 38], l: ['La sopa del día es… de ayer.', 'Le falta sal. Y le sobra lava.'] },
  eldesatascador: { n: 'El destapacaños', g: .85, casa: [30, 38], l: ['No es un sombrero. Es mi trabajo.', '¿Se te atascó algo? ¿La cabeza, quizás?'] },
  huevofrito: { n: 'El huevo frito', g: 1.1, casa: [-14, 38], l: ['Hoy me levanté un poco revuelto.', 'No me pongas al sol, que me hago.'] },
  caballerodecarton: { n: 'El caballero de cartón', g: .8, casa: [50, 60], l: ['¡Defiendo el castillo! Menos si llueve.', 'Mi armadura venía con una lavadora dentro.'] },
  helice: { n: 'El de la hélice', g: 1.3, casa: [-6, 24], l: ['Giro y giro, y no despego.', '¡Enséñame a volar como tú!'] },
  detective: { n: 'El detective', g: .7, casa: [52, 4], l: ['Investigo quién robó tu zapato.', 'Tengo una pista: huele a gelatina.'] },
  patojefe: { n: 'El pato jefe', g: 1.4, casa: [40, 24], l: ['¡Cuac! Estás contratado.', 'El pato de arriba manda. Yo solo camino.'] },
  nubeconlluvia: { n: 'La nube', g: 1.1, casa: [-52, 16], l: ['Hoy hay lluvia. Solo encima de mí.', 'Las plantas me adoran.'] },
  pulpopegado: { n: 'La del pulpo', g: 1.25, casa: [36, 6], l: ['No me lo puedo quitar. Ya le puse nombre.', 'Se llama Manolo y no paga alquiler.'] },
  tiburon: { n: 'El tiburón', g: .6, casa: [56, 12], l: ['Tranquilo, hoy solo como ensalada.', 'Tun, tun… tun, tun… ¡Hola!'] },
  platano: { n: 'El plátano', g: 1, casa: [-46, 6], l: ['¡Cuidado, no te resbales conmigo!', 'Soy fruta, pero de confianza.'] },
  champinon: { n: 'La seta', g: 1.6, casa: [-58, 10], l: ['Salí después de la lluvia.', '¡Boing! Ah, no, que esa es la gelatina.'] },
  sandia: { n: 'La sandía', g: 1.2, casa: [-40, 14], l: ['No le digas a nadie que tengo pepitas.', 'En verano me quieren todos.'] },
  cabezatele: { n: 'Cabeza Tele', g: .9, casa: [-70, -8], l: ['Interrumpimos este paseo para saludarte.', 'Hoy en las noticias: Simo pasó por aquí.'] },
  gamer: { n: 'El gamer', g: 1.1, casa: [-28, 38], l: ['Una partida más y salgo. Eso dije ayer.', '¿Ya hiciste el volcán con tres coronas?'] },
  angel: { n: 'La angelita', g: 1.4, casa: [6, 52], baila: 1, l: ['Mis alas son de adorno. ¡Las tuyas no!', '¡Sube, sube, sube!'] },
  diablillo: { n: 'La diablilla', g: 1.5, casa: [-6, 52], baila: 1, l: ['Yo no fui. Lo que sea, yo no fui.', '¿Hacemos una travesura? Pequeñita.'] },
  gatito: { n: 'La gatita', g: 1.8, casa: [4, 58], baila: 1, l: ['Miau. Digo… hola.', 'Tiré un vaso. Y otro. Y otro.'] },
  robot: { n: 'El robot', g: .5, casa: [-4, 58], baila: 1, l: ['BIP. ESTOY BAILANDO. BOP.', 'MI CORAZÓN ES UNA PILA. PERO ES TUYO.'] },
  vaquero: { n: 'El vaquero', g: .7, casa: [-50, -8], l: ['Mi caballo está estacionado.', 'Este pueblo es muy pequeño… ah, no, que ha crecido.'] },
  vikingo: { n: 'El vikingo', g: .6, casa: [64, -8], l: ['Mis cuernos no caben por la puerta.', '¡Al abordaje! ¿De qué? ¡De la merienda!'] },
  vampiro: { n: 'El vampiro', g: .8, casa: [60, 38], l: ['Uso protector solar factor mil.', 'Solo bebo jugo de tomate. En serio.'] },
  momia: { n: 'La momia', g: .75, casa: [76, -8], l: ['Se me acabó el papel del baño. ¿Por qué será?', 'Uuuh… me enredé.'] },
  marciano: { n: 'La marciana', g: 1.6, casa: [-80, -6], l: ['En mi planeta la gelatina es sólida. Qué aburrido.', 'Blip blop. Eso es «qué guapo» en marciano.'] },
  bombero: { n: 'El bombero', g: .75, casa: [86, -6], l: ['¿Apagar un volcán? Déjame buscar un vaso.', '¡Camión listo! ¡Manguera lista! ¿Dónde es?'] },
  munecodenieve: { n: 'La muñeca de nieve', g: 1.3, casa: [30, -4], l: ['No me abraces mucho, que me derrito.', 'Aquí al lado de la torre se está fresquito.'] },
  dragon: { n: 'El dragón', g: .6, casa: [58, 62], l: ['Escupo fuego. Bueno, picante.', 'Vigilo el castillo de Simo. ¿Eres tú? Pasa.'] },
  fantasma: { n: 'El fantasma', g: 1, casa: [-60, 38], l: ['¡Buuu! ¿Te asusté? ¿Un poquito?', 'Debajo de la sábana hay otra sábana.'] },
  unicornio: { n: 'La unicornia', g: 1.7, casa: [-64, 18], l: ['¡Mi cuerno pincha globos!', 'Todo es mejor con purpurina.'] },
  panda: { n: 'La panda', g: 1, casa: [-46, 40], l: ['Hoy no hago nada. Mañana, tampoco.', '¿Tienes bambú? ¿Y pizza?'] },
  porciondepizza: { n: 'Porción de Pizza', g: 1, casa: [24, 40], l: ['Me falta el resto de mi familia. Se la comieron.', 'Sin piña, por favor. Perdón, mamá de Simo.'] },
  helado: { n: 'El helado', g: 1.3, casa: [44, 38], l: ['¡Rápido, que me derrito!', 'Tres bolas y cero paciencia.'] },
  cactus: { n: 'El cactus', g: .9, casa: [-74, 6], l: ['¿Un abrazo? Nadie quiere nunca…', 'Bebo agua una vez al mes.'] },
  futbolista: { n: 'El futbolista', g: 1, casa: [-42, 50], l: ['¡Pásala, Simo! ¡Pásala!', 'Marqué un gol. En mi portería, pero gol.'] },
  chihuahua: { n: 'Tamal', g: 2, casa: [-36, 54], l: ['¡Guau! No tiemblo de frío. Tiemblo de flow.', '¡Guau, guau! La pelota es mía.'] }
};
// Las frases que tienen voz grabada (voz/vecinos/). t: tono de cada vecino; 0, 1, 2…: qué frase de su lista y qué audio
const VOZ = {
  nina: { t: 1, 0: 'nina-1', 1: 'nina-2' }, sis: { t: 1.1, 0: 'nina-3', 1: 'nina-4' }, diablillo: { t: .94, 0: 'nina-5' }, gatito: { t: 1.14, 0: 'nina-6' },
  maestra: { t: 1, 0: 'mujer-1', 1: 'mujer-2' }, mama: { t: .94, 0: 'mujer-3', 1: 'mujer-4' }, chef: { t: 1.05, 0: 'mujer-5' }, munecodenieve: { t: 1.1, 0: 'mujer-6' },
  papa: { t: 1, 0: 'hombre-1', 1: 'hombre-2' }, dir: { t: .93, 0: 'hombre-3', 1: 'hombre-4' }, abu: { t: .9, 0: 'hombre-5' }, pirata: { t: .86, 0: 'hombre-6' }, ninja: { t: 1.06, 0: 'hombre-7' },
  angel: { t: 1.04, 0: 'nina-7' }, champinon: { t: 1.12, 0: 'nina-8' }, sandia: { t: .97, 0: 'nina-9' }, unicornio: { t: 1.08, 0: 'nina-10' }, chihuahua: { t: 1.16, 0: 'nina-11' },
  gamer: { t: .93, 0: 'nina-12' }, helice: { t: 1, 0: 'nina-13' }, huevofrito: { t: .95, 0: 'nina-14' }, helado: { t: 1.06, 0: 'nina-15' },
  nubeconlluvia: { t: .97, 0: 'mujer-7' }, pulpopegado: { t: 1.06, 0: 'mujer-8' }, marciano: { t: 1.14, 0: 'mujer-9' }, panda: { t: .92, 0: 'mujer-10' }, porciondepizza: { t: 1.02, 0: 'mujer-11' },
  a: { t: .95, 0: 'hombre-8' }, astronauta: { t: 1.03, 0: 'hombre-9' }, eldesatascador: { t: .97, 0: 'hombre-10' }, caballerodecarton: { t: 1.06, 0: 'hombre-11' }, detective: { t: .94, 0: 'hombre-12' },
  patojefe: { t: 1.14, 0: 'hombre-13' }, tiburon: { t: .88, 0: 'hombre-14' }, platano: { t: 1.08, 0: 'hombre-15' }, cabezatele: { t: 1, 0: 'hombre-16' }, robot: { t: .9, 0: 'hombre-17' },
  vaquero: { t: .93, 0: 'hombre-18' }, vikingo: { t: .86, 0: 'hombre-19' }, vampiro: { t: .96, 0: 'hombre-20' }, momia: { t: .91, 0: 'hombre-21' }, bombero: { t: 1, 0: 'hombre-22' },
  dragon: { t: .87, 0: 'hombre-23' }, fantasma: { t: 1.05, 0: 'hombre-24' }, cactus: { t: 1.02, 0: 'hombre-25' }, futbolista: { t: 1.1, 0: 'hombre-26' }
};
const META = 500; // monedas para que la estatua sea de oro

function Pueblo() {
  const S = base('#8fd0ff'), sol = S.children[1]; S.fog = new T.Fog('#bfe4fb', 65, 165);
  Object.assign(sol.shadow.camera, { left: -18, right: 18, top: 24, bottom: -16, near: 1, far: 90 }); S.add(sol.target);
  const E = grp(S), choca = [], altos = [], techos = []; // choca: círculos por donde no se pasa (h, hasta qué altura); techos: donde se puede aterrizar
  const tapa = (x, z, r, h = 9) => choca.push({ x, z, r, h });
  // ---------- suelo
  const plano = (w, d, c, x, y, z) => { const m = mesh(E, new T.PlaneGeometry(w, d), c, x, y, z); m.rotation.x = -V / 2; m.castShadow = false; return m; };
  const rueda = (r, c, x, y, z, n = 36) => { const m = mesh(E, new T.CircleGeometry(r, n), c, x, y, z); m.rotation.x = -V / 2; m.castShadow = false; return m; };
  plano(420, 330, '#86c95f', 0, -.06, -10); const PIE = '#8a8f99'; rueda(15, PIE, 0, 0, 0, 40);
  plano(188, 8, PIE, 2, -.02, -8); plano(9, 34, PIE, 0, -.01, -14); plano(9, 54, PIE, 0, -.015, 38); plano(150, 8, PIE, 2, -.02, 38);
  const losa = (x, z) => { const m = mesh(E, new T.BoxGeometry(.9 + rnd() * .6, .08, .7 + rnd() * .5), ['#9aa0aa', '#848a95', '#a8adb6'][rnd() * 3 | 0], x, .02, z); m.castShadow = false; };
  for (let i = 0; i < 170; i++) { const a = rnd() * 7, r = Math.sqrt(rnd()) * 14; losa(Math.cos(a) * r, Math.sin(a) * r); }
  for (let i = 0; i < 230; i++) losa(2 + (rnd() - .5) * 186, -8 + (rnd() - .5) * 7); for (let i = 0; i < 40; i++) losa((rnd() - .5) * 8, -13 - rnd() * 16);
  for (let i = 0; i < 170; i++) losa(2 + (rnd() - .5) * 148, 38 + (rnd() - .5) * 7); for (let i = 0; i < 70; i++) losa((rnd() - .5) * 8, 14 + rnd() * 50);
  // ---------- casas. Las del sur son «altos»: se agachan cuando tapan a Simo
  const casa = (P, x, z, c, h, txt, ry = 0) => { H2(P, x, 0, z, c, h, txt, 0, ry); tapa(x - 1.8, z + .2, 2.6, h); tapa(x + 1.8, z + .2, 2.6, h); techos.push({ x, z, a: 3.2, b: 1.9, y: h + .45 }); };
  const alto = (x, z, r, f) => { const g = grp(S); f(g); funde(g); altos.push({ g, x, z, r, k: 1 }); return g; };
  [[-10.5, '#e0b06a', 7.4, 'PANADERÍA', .12], [10.5, '#8fb4dc', 8, 'ESCUELA', -.12], [-19.5, '#d98a80', 8.8, 'ALCALDÍA', .1], [-29, '#9fbf8f', 7, 'CASA DE SIMO', .1], [18.4, '#c9a8e0', 7.2, 'TIENDA', -.08], [-40, '#f0c04a', 8.4, 'CINE'], [-51, '#7fc4bd', 7.4, 'MUSEO'], [-62, '#e79ab8', 9, 'HOTEL'], [-73, '#8fb4dc', 7.6, 'RADIO'], [-84, '#d9a06a', 8.2, 'CORREOS'], [41, '#eef1f5', 8.4, 'HOSPITAL'], [52, '#9fbf8f', 7.4, 'GIMNASIO'], [63, '#e0b06a', 8.8, 'MERCADO'], [74, '#c9a8e0', 7.4, 'TEATRO'], [86, '#d9594c', 8.6, 'BOMBEROS']].forEach(([x, c, h, t, r]) => casa(E, x, -15.4, c, h, t, r));
  [[-62, '#9fbf8f', 7.6, 'JUGUETES'], [-50, '#e79ab8', 8.4, 'PELUQUERÍA'], [-38, '#7fc4bd', 7.4, 'LIBROS'], [-26, '#c9a8e0', 8, 'VIDEOJUEGOS'], [-14, '#f0c04a', 7.4, 'BANCO DE ORO'], [14, '#d9594c', 7.6, 'RESTAURANTE'], [26, '#e0b06a', 8.4, 'PIZZERÍA'], [38, '#ffb0d0', 7.2, 'HELADERÍA'], [50, '#8fb4dc', 8.2, 'TALLER'], [62, '#9a8fc4', 7.8, 'DISFRACES']].forEach(([x, c, h, t]) => alto(x, 28, 4.5, g => casa(g, x, 28, c, h, t)));
  // ---------- castillo de Simo
  alto(54, 50, 11, g => {
    const p = '#e8d9b8', q = '#d8c49a'; box(g, 16, 7, 5, p, 54, 3.5, 50, .1); box(g, 8, 4, 4, q, 54, 9, 50, .1); box(g, 3.4, 4.6, .4, '#6b3f22', 54, 2.3, 52.5, .1); box(g, 4.2, .5, .5, '#ffc928', 54, 4.8, 52.6, .1);
    for (const x of [45.5, 62.5]) { cyl(g, 2.3, 2.6, 11, q, x, 5.5, 51, 14); cone(g, 2.9, 4, '#5a2a86', x, 13, 51, 14); } cone(g, 4.4, 4.4, '#5a2a86', 54, 13.2, 50, 4).rotation.y = V / 4;
    for (let i = 0; i < 7; i++) box(g, 1.2, 1.1, 1, q, 47.6 + i * 2.13, 7.5, 52.1, .06); for (const x of [45.5, 54, 62.5]) { cyl(g, .08, .08, 3, '#8f5328', x, x === 54 ? 16.6 : 16, x === 54 ? 50 : 51, 6); box(g, 1.7, 1, .1, '#ffc928', x + .9, x === 54 ? 17.4 : 17, x === 54 ? 50 : 51, .03); }
    for (const x of [49.5, 58.5]) box(g, 1.3, 2, .2, '#ffe27a', x, 4, 52.5, .1); sign(g, 'CASTILLO DE SIMO', 54, 6.2, 52.8, 7, '#5a2a86', '#ffe27a');
  }); for (const x of [46, 50, 54, 58, 62]) tapa(x, 50.4, 3, 11); techos.push({ x: 54, z: 50, a: 4, b: 2.4, y: 11 });
  // ---------- parque con fuente dorada
  rueda(9, '#d9cbb4', -50, .01, 8); cyl(E, 4.2, 4.5, 1, '#e8d9b8', -50, .5, 8, 24); cyl(E, 3.7, 3.7, .1, '#6fc3f0', -50, 1, 8, 24); cyl(E, .6, .8, 3, '#ffc928', -50, 2, 8, 12); cyl(E, 1.9, .7, .5, '#ffc928', -50, 3.4, 8, 16); ball(E, .8, '#ffc928', -50, 4.4, 8); tapa(-50, 8, 4.6, 4);
  for (const [x, z] of [[-57, 14], [-43, 14], [-57, 2], [-43, 2]]) { box(E, 3, .3, 1, '#c98a45', x, 1, z, .06); box(E, 3, .9, .2, '#c98a45', x, 1.7, z - .45, .05); for (const s of [-1, 1]) box(E, .25, 1, .8, '#5a2a86', x + s * 1.2, .5, z, .04); }
  // ---------- lago con barcas
  rueda(10.6, '#f0dca0', 45, .0, 12); rueda(9.4, '#4fb4ea', 45, .03, 12); for (let i = 0; i < 9; i++) rueda(.5 + rnd(), '#8fd6fb', 45 + (rnd() - .5) * 12, .05, 12 + (rnd() - .5) * 11, 12); tapa(45, 12, 8.6, .6);
  const barcas = [[42, 10, tub], [48.5, 14, door]].map(([x, z, f]) => { const g = grp(S, x, 0, z); f(g, 0, .1, 0); funde(g); return g; }); for (let i = 0; i < 5; i++) { const g = grp(barcas[i % 2], -3 + i * 1.3, .3, i % 2 ? 3.6 : -3.4); g.scale.setScalar(.7); ball(g, .7, '#ffd60a', 0, .3, 0).scale.set(1, .7, 1.3); ball(g, .45, '#ffd60a', 0, 1, .5); box(g, .4, .14, .4, '#ff7a1a', 0, .95, 1, .05); } barcas.forEach(b => funde(b));
  // ---------- cancha de fútbol
  plano(26, 16, '#4fae4b', -42, .0, 55); for (let i = 0; i < 6; i++) plano(2.17, 16, '#5cc257', -52.8 + i * 4.33, .01, 55); for (const [w, d, x, z] of [[26, .25, -42, 47], [26, .25, -42, 63], [.25, 16, -55, 55], [.25, 16, -29, 55], [.25, 16, -42, 55]]) plano(w, d, '#ffffff', x, .03, z);
  for (const s of [-1, 1]) { const x = -42 + s * 13.4; for (const z of [52, 58]) box(E, .3, 3.4, .3, '#ffffff', x, 1.7, z, .05); box(E, .3, .3, 6.3, '#ffffff', x, 3.4, 55, .05); }
  const pel = grp(S), PE = { x: -42, z: 55, y: .8, vx: 0, vz: 0, vy: 0 }; ball(pel, .85, '#ffffff', 0, 0, 0); for (let i = 0; i < 7; i++) { const a = i * 1.9, b = -1 + i / 3; ball(pel, .32, '#22222a', Math.cos(a) * Math.cos(b) * .62, Math.sin(b) * .62, Math.sin(a) * Math.cos(b) * .62); } funde(pel);
  // ---------- pista de baile
  const BX = 0, BZ = 55, luces = new T.InstancedMesh(new T.BoxGeometry(1.9, .14, 1.9), new T.MeshBasicMaterial({ toneMapped: false }), 36), ob = new T.Object3D(), co = new T.Color(); luces.frustumCulled = false; S.add(luces);
  for (let i = 0; i < 36; i++) { ob.position.set(BX - 5 + i % 6 * 2, .06, BZ - 5 + (i / 6 | 0) * 2); ob.updateMatrix(); luces.setMatrixAt(i, ob.matrix); } const CB = ['#ff6fa8', '#ffd23b', '#35d5e9', '#8a4dff', '#7ee36b'];
  for (const s of [-1, 1]) { box(E, 2, 3.4, 1.6, '#2b2030', s * 7.6, 1.7, 49.5, .12); for (const y of [1.1, 2.5]) cyl(E, .6, .6, .15, '#ffc928', s * 7.6, y, 50.35, 16).rotation.x = V / 2; tapa(s * 7.6, 49.5, 1.3, 4); }
  // ---------- árboles, farolas, valla y flores
  const arbol = (P, x, z, s = 1) => { const g = grp(P, x, 0, z); g.scale.setScalar(s); box(g, .9, 2.4, .9, '#8f5328', 0, 1.2, 0); box(g, 3.4, 2.4, 3.4, '#4fae4b', 0, 3.2, 0, .3); box(g, 2.3, 1.7, 2.3, '#66c25a', .1, 4.9, 0, .3); };
  for (const [x, z, s] of [[-15, -12.5, .8], [14.6, -12.4, .8], [-34.5, -13, 1.1], [35.6, -13, 1], [-45.5, -13, .9], [-56.5, -13, 1], [-67.5, -13, .9], [57.5, -13, 1], [68.5, -13, .9], [80, -13, 1]]) { arbol(E, x, z, s); tapa(x, z, 1.3 * s, 6); }
  for (const [x, z, s] of [[-22, 11.5, .8], [22, 12, .8], [-32, 6, 1], [30, 14, 1], [-64, 4, 1.1], [-38, 20, 1], [-66, 24, 1.1], [-72, 14, 1.2], [60, 18, 1.1], [68, 8, 1.2], [74, 26, 1], [-22, 48, 1], [20, 50, 1], [-62, 50, 1.2], [72, 54, 1.2], [-20, 62, 1.1], [24, 62, 1], [36, 58, .9], [84, 12, 1.2], [-82, 26, 1.2]]) { alto(x, z, 2, g => arbol(g, x, z, s)); tapa(x, z, 1.3 * s, 6); }
  for (let i = 0; i < 40; i++) arbol(E, -100 + i * 5.2 + rnd() * 2, -27 - rnd() * 12, 1 + rnd() * .6);
  for (let i = 0; i < 26; i++) for (const s of [-1, 1]) if (i % 2 === (s > 0 ? 0 : 1)) arbol(E, s * (100 + rnd() * 9), -16 + i * 3.4, 1 + rnd() * .5);
  for (let x = -94; x <= 98; x += 4) { box(E, .4, 1.2, .4, '#fbfaf6', x, .6, 68, .06); box(E, 4, .25, .16, '#fbfaf6', x + 2, .85, 68, .04); }
  for (let i = 0; i < 90; i++) { const x = -90 + rnd() * 184, z = i % 3 ? 65 + rnd() * 2.5 : 18 + rnd() * 5, f = ['#ff6fa8', '#ffd23b', '#fff'][i % 3]; if (Math.abs(x) < 6 || Math.hypot(x - 45, z - 12) < 12) continue; ball(E, .24, f, x, .55, z); cyl(E, .05, .05, .5, '#3f8f4a', x, .25, z, 5); }
  for (const [x, z] of [[-6, -9.5], [6, -9.5], [-13, 4], [13, 4], [-6, 20], [6, 20], [-6, 44], [6, 44], [-34, 34], [-20, 34], [20, 34], [44, 34], [-44, -4], [-66, -4], [48, -4], [70, -4]]) { cyl(E, .16, .22, 5, '#5a2a86', x, 2.5, z, 8); ball(E, .55, glow('#ffe9a0'), x, 5.3, z); tapa(x, z, .6, 5); }
  // ---------- cielo: nubes, islas de nube y aros de oro
  const nubes = grp(S); for (let i = 0; i < 17; i++) { const m = ball(nubes, 3 + rnd() * 2, '#ffffff', -130 + i * 16, 36 + rnd() * 18, -105); m.scale.set(2.2, .7, 1); m.castShadow = false; } funde(nubes);
  const ISLAS = [[-22, 19, 16], [24, 23, 22], [-58, 24, 26], [66, 21, 20], [0, 29, 44]]; const islas = ISLAS.map(([x, y, z]) => { const g = grp(S, x, y, z); for (const [a, b, r] of [[0, 0, 3.4], [-3, .4, 2.5], [3, .2, 2.6], [1, 1.8, 2.3], [-1.4, -1.7, 2.3]]) { const m = ball(g, r, '#ffffff', a, -r * .42, b); m.scale.y = .42; } funde(g); techos.push({ x, z, a: 4.8, b: 3.2, y: y - .1 }); return { g, x, y, z, k: 1 }; });
  const AROS = [[0, 9, 14], [-10, 14, 24], [-22, 17, 6], [-42, 18, 8], [-50, 15, 30], [-42, 12, 55], [-18, 22, 50], [22, 18, 44], [54, 21, 50], [60, 17, 28], [45, 14, 12], [28, 26, 0], [12, 24, -20], [0, 32, -46], [0, 38, -66]].map(([x, y, z], i, l) => { const g = grp(S, x, y, z), m = mesh(g, new T.TorusGeometry(2.7, .34, 8, 28), GOLD); m.castShadow = false; const n = l[i + 1] || [0, 34, -84]; g.rotation.y = Math.atan2(n[0] - x, n[2] - z); return { g, x, y, z, k: 1 }; });
  // ---------- volcán y su muelle
  volcano(E, 0, -2, -84, 2.1, LAVA, { dry: 1 }); tapa(-8, -22, 4, 7); tapa(8, -22, 4, 7);
  const humo = grp(S, 0, 29, -84); for (let i = 0; i < 9; i++) ball(humo, 2.4 + i * .45, i % 2 ? '#a79aa0' : '#8d8792', (rnd() - .5) * 5, i * 2.6, 0).castShadow = false; funde(humo);
  cyl(E, 4.4, 4.8, .5, '#7d5647', 0, .1, -21.5, 24); cyl(E, 3.7, 3.7, .2, LAVA, 0, .32, -21.5, 24); board(E, 0, .75, -21.5, .3).scale.setScalar(.75);
  const poste = (x, z, txt, bg, fg) => { for (const s of [-1, 1]) cyl(E, .2, .2, 7, '#8f5328', x + s * 3.2, 3.5, z, 8); sign(E, txt, x, 6.5, z, 6.4, bg, fg); };
  poste(0, -24, 'EL VOLCÁN', '#ff5a2a', '#ffffff');
  // ---------- torre de la bola de nieve
  const tx = 28; cyl(E, 4.6, 5.2, 44, '#a9b4c4', tx, 22, -17, 20); for (let y = 2; y < 44; y += 3) for (let i = 0; i < 5; i++) { const a = -1.1 + i * .55 + (y % 2) * .2, r = 5.2 - y * .0137; const b = box(E, 1.3, .8, .3, ['#97a3b5', '#bcc6d4', '#8a96a8'][(i + y) % 3], tx + Math.sin(a) * r, y, -17 + Math.cos(a) * r, .06); b.rotation.y = a; }
  cyl(E, 5.6, 5.6, 1.2, '#f3f7fb', tx, 44, -17, 20); for (const s of [-.7, .7]) box(E, .22, 43, .22, '#c98a45', tx + s, 21.5, -11.5, .05); for (let y = 1; y < 43; y += 1.2) box(E, 1.6, .18, .18, '#e0a860', tx, y, -11.4, .05);
  rueda(8.5, '#f6fbff', tx, .05, -10, 28); for (let i = 0; i < 9; i++) { const a = i * .5 - .5; ball(E, .8 + rnd() * .6, '#f6fbff', tx + Math.cos(a) * 8, .1, -9.5 - Math.sin(a) * 6).scale.y = .6; }
  tapa(tx, -17, 6.2, 44); techos.push({ x: tx, z: -17, a: 5, b: 5, y: 44.6 }); poste(tx - 9.4, -12, 'BOLA DE NIEVE', '#5b9bd0', '#ffffff');
  // ---------- letras del pueblo sobre su colina
  const col = ball(E, 1, '#74b852', 0, -7, -46); col.scale.set(34, 14, 12); const letras = letrero(S); letras.position.set(0, 6.6, -40);
  // ---------- estatua del alcalde
  const est = grp(S, 0, 0, -1.5); box(est, 4.6, .6, 4.6, '#d9cbb4', 0, .3, 0, .1); box(est, 3.2, 2.2, 3, '#cbc6bc', 0, 1.6, 0, .1); sign(est, 'ALCALDE', 0, 1.7, 1.6, 2.6, '#ffd23b', '#5a4a20'); funde(est);
  const piedra = new T.MeshStandardMaterial({ color: '#c4c0b6', roughness: .9 }); piedra.userData.propio = true; const ORO = new T.Color('#ffc928'), GRIS = new T.Color('#b9b5ac');
  const es = grp(est, 0, 2.7, 0), eg = dirx(es, 0, 0, 0, 'smug'); eg.traverse(m => { if (m.isMesh && m.material !== eg.userData.fm) m.material = piedra; }); arms(eg, [-.1, 0, -.5], [-2.7, 0, .5]); funde(es); tapa(0, -1.5, 3.4, 8); altos.push({ g: est, x: 0, z: -1.5, r: 3, k: 1 });
  funde(E, [], 45);
  // ---------- flanes para rebotar: salen cuando la lava ya es gelatina
  const flanes = grp(S), rebota = [[-9, 7], [9, 7.5], [-24, -4], [18, 0], [-36, 40], [34, 42], [-70, 4], [66, 0]].map(([x, z]) => { const g = flan(flanes, x, 0, z, 1.7); funde(g); return { x, z, g, k: 0 }; });
  const sitios = []; for (let i = 0; i < 12; i++) { const a = i / 12 * V * 2; sitios.push([Math.cos(a) * 9.5, Math.sin(a) * 9 - .5]); }
  for (let i = 0; i < 9; i++) sitios.push([-14 - i * 8, -8], [15 + i * 8.6, -6.5], [-60 + i * 6.5, 38], [8 + i * 7, 38]); for (let i = 0; i < 4; i++) sitios.push([0, -11 - i * 1.9]); for (let i = 0; i < 8; i++) sitios.push([i % 2 ? 1.5 : -1.5, 17 + i * 3.4]);
  for (let i = 0; i < 6; i++) { const a = i / 6 * V * 2; sitios.push([-50 + Math.cos(a) * 7, 8 + Math.sin(a) * 6.4]); } for (let i = 0; i < 5; i++) sitios.push([48 + i * 3, 57]);
  ISLAS.forEach(([x, y, z]) => { for (const [a, b] of [[-2.6, 0], [0, 1], [2.6, 0], [0, -1.4]]) sitios.push([x + a, z + b, y + 1.4]); });
  const nieve = Nieve(S), mon = Monedas(S, sitios.length), chi = Chispas(S);
  const siembra = () => { mon.l.forEach((c, i) => { const s = sitios[i]; Object.assign(c, { x: s[0], y: s[2] || 1.3, z: s[1], ver: true }); }); AROS.forEach(a => { a.k = 1; a.g.visible = true; }); };
  // ---------- vecinos: los primeros están desde el principio y los demás van llegando, para que el juego abra rápido
  const gente = [], porVenir = Object.keys(FRASES); let espN = 0;
  const llega = () => { const k = porVenir.shift(), i = gente.length, f = FRASES[k], a = i * 2.4, g = persona(S, k, 0, 0); let x = f.casa[0] + Math.cos(a) * 2, z = f.casa[1] + Math.sin(a) * 2; gente.push({ k, g, x, z, vel: 2.2 + i % 3 * .7, meta: null, espera: i % 8 * .4, mira: a, dice: 0, n: 0, sal: 0, prem: false }); };
  while (gente.length < 8) llega();
  const X0 = -91, X1 = 95, Z0 = -18.4, Z1 = 65.5;
  const libre = (x, z, r = 1) => x > X0 && x < X1 && z > Z0 && z < Z1 && !choca.some(c => Math.hypot(c.x - x, c.z - z) < c.r + r);
  const destino = q => { const f = FRASES[q.k]; for (let i = 0; i < 12; i++) { const s = Math.random() < .25 && Math.hypot(P.x - q.x, P.z - q.z) < 30, r = f.baila ? 5 : 13, x = (s ? P.x : f.casa[0]) + (Math.random() - .5) * 2 * r, z = (s ? P.z : f.casa[1]) + (Math.random() - .5) * 1.6 * r; if (libre(x, z)) return { x, z }; } return null; };
  // ---------- Simo
  const simo = persona(S, 'simo', 0, 8); simo.rotation.order = 'YXZ'; const P = { x: 0, z: 8, y: 0, vy: 0, ry: 0, v: 0, meta: null, suelo: true, paso: 0, vuela: false, baja: false, inc: 0, risa: 0, vista: 0 };
  const cam = new T.PerspectiveCamera(52, .5, .5, 280), ojo = new T.Vector3(0, 11, 28), a3 = new T.Vector3(); let t = 0, menu = true, accion = null, sale = 0, sinMar = 0;
  const PUERTAS = [{ x: 0, z: -16.6, r: 3.6, id: 'volcan', t: 'El volcán de gelatina' }, { x: tx, z: -8.6, r: 4, id: 'bola', t: 'La bola de nieve' }];
  const yo = { k: 'simo', get x() { return P.x; }, get z() { return P.z; }, get y() { return P.y; } };
  function habla(q, txt, i) { const v = VOZ[q.k], d = v && v[i] ? Sonido.voz('vecinos/' + v[i], v.t) : 0; q.dice = Math.max(3.6, d + .5); q.espera = q.dice + .2; q.meta = null; J.globo(q.k, FRASES[q.k].n, txt, q.dice); if (!d) Sonido.habla(FRASES[q.k].g); }
  function charla(q) {
    if (Math.hypot(q.x - P.x, q.z - P.z, P.y) > 13) { habla(q, P.y > 6 ? '¡Simo está volando! ¡Baja a saludar!' : '¡Acércate, que no te oigo!'); return; }
    const l = FRASES[q.k].l, i = q.n++ % l.length; habla(q, l[i], i); mood(q.g, 'joy'); q.sal = 2.5;
    if (!q.prem) { q.prem = true; J.gana(3); chi.suelta(q.x, 5, q.z, 14); Sonido.moneda(); }
  }
  const pant = (x, y, z) => { a3.set(x, y, z).project(cam); return { x: (a3.x + 1) / 2 * J.ancho, y: (1 - a3.y) / 2 * J.alto, z: a3.z }; };
  const rayo = new T.Raycaster(), piso = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const pisoEn = () => { let y = 0; for (const p of techos) if (Math.abs(P.x - p.x) < p.a && Math.abs(P.z - p.z) < p.b && P.y >= p.y - .8 && p.y > y) y = p.y; return y; };
  const Q = {
    S, cam, gente, yo, P, tema: 0, pant, choca, X0, X1, Z0, Z1, get cuantos() { return gente.length; },
    menu(si) { menu = si; est.visible = !si; AROS.forEach(a => { a.g.visible = !si; }); mon.malla.visible = !si; flanes.visible = !si && !!J.datos.volcan; nieve.malla.visible = !!J.datos.bola; if (si) { letras.position.set(0, 7.2, 1); letras.scale.setScalar(.62); Object.assign(P, { x: 0, z: 8, y: 0 }); } else { letras.position.set(0, 6.6, -40); letras.scale.setScalar(1.25); } },
    entra(de) { // se vuelve de una historia, o se empieza
      siembra(); gente.forEach(q => q.prem = false); Object.assign(P, { vuela: false, baja: false, y: 0, vy: 0, suelo: true, meta: null, inc: 0 }); J.vuela(false); if (de) { const d = PUERTAS.find(p => p.id === de); Object.assign(P, { x: d.x, z: d.z + 5 }); ojo.set(P.x, 11, P.z + 19); }
      flanes.visible = !!J.datos.volcan; nieve.malla.visible = !!J.datos.bola; Q.estatua(); accion = null;
    },
    estatua() { const k = Math.min(1, J.datos.oro / META); piedra.color.lerpColors(GRIS, ORO, k); piedra.roughness = .9 - .5 * k; piedra.metalness = .2 * k; },
    vuela() { if (!P.vuela) { Object.assign(P, { vuela: true, baja: false, vy: 15, suelo: false, meta: null }); Sonido.vuelo(); J.simo('volar', 0); chi.suelta(P.x, P.y + 1, P.z, 24, 9); J.vuela(true); sinMar = 6; } else P.baja = !P.baja; },
    toca(x, y) { // tocar a Simo, a un vecino, o el suelo para ir allí
      let m = null, d = 1e9; const cand = (q, k) => { const p = pant(q.x, (q.y || 0) + 3.2, q.z), a = pant(q.x, (q.y || 0) + 6, q.z), r = Math.max(34, Math.abs(p.y - a.y) * 1.25), l = Math.hypot(p.x - x, p.y - y) * k; if (p.z < 1 && l < r && l < d) { d = l; m = q; } };
      cand(yo, .8); for (const q of gente) cand(q, 1);
      if (m === yo) { P.risa = 1.3; J.simo('toca'); chi.suelta(P.x, P.y + 5, P.z, 10); if (P.suelo && !P.vuela) { P.vy = 8; P.suelo = false; } return; } if (m) { charla(m); return; }
      if (P.vuela) return; rayo.setFromCamera(new T.Vector2(x / J.ancho * 2 - 1, 1 - y / J.alto * 2), cam); if (rayo.ray.intersectPlane(piso, a3) && Math.hypot(a3.x - P.x, a3.z - P.z) < 45) P.meta = { x: a3.x, z: a3.z, t: 0 };
    },
    actua() { if (!accion) return; if (accion.id) J.historia(accion.id); else if (accion.q) charla(accion.q); else { const f = META - J.datos.oro; J.rotulo(f > 0 ? `Faltan ${f} monedas` : 'La estatua más brillante', f > 0 ? 'para que sea de oro' : '¡de todo Goldtown!', 2.6); } },
    avanza(dt, I) {
      t += dt; if (porVenir.length && ++espN % 5 === 0) llega();
      nubes.position.x = Math.sin(t * .02) * 12; humo.children.forEach((m, i) => { m.position.y = Math.sin(t * .7 + i) * .8; }); humo.scale.setScalar(1 + Math.sin(t * .9) * .04);
      if (menu) {
        P.ry = 0; simo.position.set(0, 0, 8); saluda(simo, t); simo.position.y = Math.abs(Math.sin(t * 3)) * .35; simo.rotation.set(0, Math.sin(t * .8) * .15, 0);
        const M = { nina: [-4, 5.6], dir: [4.1, 5.2] }; for (const q of gente) { const s = M[q.k]; q.g.visible = !!s; if (s) { q.g.position.set(s[0], Math.abs(Math.sin(t * 3 + s[0])) * .5, s[1]); q.g.rotation.y = -s[0] * .06; vuela(q.g, t); } }
        letras.rotation.y = Math.sin(t * .6) * .12; const asp = cam.aspect, d = 6.9 / (Math.tan(cam.fov * V / 360) * asp); cam.position.set(Math.sin(t * .25) * 1.2, 6.5, Math.min(1 + d, 40)); cam.lookAt(0, 5.6, 0); for (const a of altos) if (a.g !== est) a.g.visible = false;
        sol.position.set(5, 24, 19); sol.target.position.set(0, 0, 3); nieve.malla.visible && nieve.avanza(dt, 0, 0, 6); mon.pinta(t); chi.avanza(dt); return;
      }
      letras.rotation.y = 0;
      // ---------- Simo anda, salta o vuela
      let mx = I.x, mz = I.y; if (mx || mz) P.meta = null; else if (P.meta) { const x = P.meta.x - P.x, z = P.meta.z - P.z, l = Math.hypot(x, z); P.meta.t += dt; if (l < .4 || P.meta.t > 6) P.meta = null; else { mx = x / l; mz = z / l; } }
      const l = Math.min(1, Math.hypot(mx, mz)); P.v += (l * (P.vuela ? 21 : 11.5) - P.v) * suave(P.vuela ? 3.5 : 9, dt);
      if (l > .08) P.ry = giraA(P.ry, Math.atan2(mx, mz), suave(P.vuela ? 6 : 13, dt));
      const paso = P.v * dt; P.x = Math.max(X0, Math.min(X1, P.x + Math.sin(P.ry) * paso)); P.z = Math.max(P.vuela ? -92 : Z0, Math.min(Z1, P.z + Math.cos(P.ry) * paso));
      for (const c of choca) { if (P.y > c.h - .3) continue; const x = P.x - c.x, z = P.z - c.z, d = Math.hypot(x, z), r = c.r + .9; if (d < r) { P.x = c.x + x / (d || 1) * r; P.z = c.z + z / (d || 1) * r; } }
      const su = pisoEn();
      if (P.vuela) {
        const vz = P.z + 84, dv = Math.hypot(P.x, vz); // el cono del volcán, y su cráter, que es otra entrada al juego
        if (dv < 5 && P.y > 25 && P.y < 38) { J.historia('volcan'); return; } if (P.y < 27.4) { const r = 19.5 - 13.4 * (P.y + 2) / 29.4 + 1; if (dv < r) { P.x *= r / (dv || 1); P.z = -84 + vz / (dv || 1) * r; } } if (Math.abs(P.x) < 14 && P.y < 21 && Math.abs(P.z + 40) < 2.6) P.z = -40 + Math.sign(P.z + 40 || 1) * 2.6;
        if (I.arriba) P.baja = false; const vy = I.arriba ? 15 : P.baja ? -15 : Math.sin(t * 2) * .6; P.vy += (vy - P.vy) * suave(4, dt); P.y = Math.min(48, P.y + P.vy * dt);
        if (P.baja && P.z < Z0) { P.z += 24 * dt; P.y = Math.max(P.y, 8); } sinMar -= dt; if (sinMar < 0 && P.y > 17) { sinMar = 40; J.simo('volar', P.y > 26 ? 2 : 1); }
        if (P.y <= su + .05 && P.vy < 0) { if (P.baja || su > 0 || P.y <= 0) { Object.assign(P, { vuela: false, baja: false, y: su, vy: 0, suelo: true }); J.vuela(false); J.simo('volar', 3); Sonido.chof(); chi.suelta(P.x, su + .4, P.z, 22, 8, ['#fff', '#e8d9b8', '#ffd23b']); } }
        P.inc += (Math.min(1, P.v / 16) * 1.15 - P.inc) * suave(5, dt);
      } else {
        P.inc *= 1 - suave(12, dt); if (I.salta && P.suelo) { P.vy = 13; P.suelo = false; Sonido.salto(); } if (P.suelo && P.y > su + .1) P.suelo = false;
        if (!P.suelo) { P.vy -= 34 * dt; P.y += P.vy * dt; const s2 = pisoEn(); if (P.y <= s2 && P.vy <= 0) { P.y = s2; P.vy = 0; P.suelo = true; Sonido.paso(); } }
      }
      if (flanes.visible) for (const f of rebota) { f.k *= 1 - suave(5, dt); f.g.scale.set(1.7 * (1 + f.k * .3), 1.7 * (1 - f.k * .5), 1.7 * (1 + f.k * .3)); if (!P.vuela && Math.hypot(P.x - f.x, P.z - f.z) < 2.3 && P.y < 2 && P.vy <= 0) { P.y = 2; P.vy = 24; P.suelo = false; f.k = 1; Sonido.boing(); chi.suelta(f.x, 2, f.z, 12, 8, ['#ff3566', '#ff8fb0', '#fff']); } }
      P.risa = Math.max(0, P.risa - dt); const pista = Math.abs(P.x - BX) < 6 && Math.abs(P.z - BZ) < 6 && P.y < 1;
      simo.position.set(P.x, P.y + P.inc * 1.2, P.z); simo.rotation.set(P.inc, P.ry + (P.risa > 0 ? Math.sin(P.risa * 14) * .35 : 0), 0); simo.userData.h.rotation.x = -P.inc * .7;
      if (P.vuela) { const k = P.inc; vuela(simo, t); simo.userData.legs[0].rotation.x = Math.sin(t * 5) * .12; simo.userData.legs[1].rotation.x = -Math.sin(t * 5) * .12; if (k > .4) { arms(simo, [-3.05, 0, -.12], [-3.05, 0, .12]); } } else if (P.risa > 0 || !P.suelo) vuela(simo, t); else if (P.v > .8) { anda(simo, t, Math.min(1, P.v / 9)); const k = Math.floor(t * 10 / V); if (k !== P.paso) { P.paso = k; Sonido.paso(); } } else if (pista) baila(simo, t); else quieto(simo, t);
      // ---------- vecinos
      let cerca = null, dc = 4.8;
      for (const q of gente) {
        const dx = P.x - q.x, dz = P.z - q.z, d = Math.hypot(dx, dz), junto = d < 4.6 && P.y < 5; q.g.visible = d < 75; q.dice = Math.max(0, q.dice - dt); q.sal = Math.max(0, q.sal - dt); if (d > 75 && !q.dice) continue;
        const f = FRASES[q.k]; if (d < dc && P.y < 5) { dc = d; cerca = q; }
        if (junto || q.dice > 0) { if (!q.junto && junto) { q.junto = true; if (!q.dice) q.sal = 1.6; } q.mira = Math.atan2(dx, dz); q.sal || q.dice ? saluda(q.g, t) : quieto(q.g, t); q.meta = null; q.espera = Math.max(q.espera, .8); if (dz < -1 && Math.abs(dx) < 3) q.x -= (Math.sign(dx) || 1) * dt * 5; if (d < 1.9 && d > .01) { q.x -= dx / d * dt * 4; q.z -= dz / d * dt * 4; } }
        else {
          q.junto = false; const enPista = f.baila && Math.abs(q.x - BX) < 7 && Math.abs(q.z - BZ) < 7;
          if (q.espera > 0) { q.espera -= enPista ? dt * .3 : dt; if (enPista) { baila(q.g, t + q.vel); q.mira = 0; } else quieto(q.g, t + q.vel); } else {
            q.meta ??= destino(q); if (!q.meta) q.espera = 1; else {
              const x = q.meta.x - q.x, z = q.meta.z - q.z, r = Math.hypot(x, z), nx = q.x + x / r * q.vel * dt, nz = q.z + z / r * q.vel * dt, malo = !libre(nx, nz, .7);
              if (r < .5 || malo && libre(q.x, q.z, .7)) { q.meta = null; q.espera = .4 + Math.random() * 2.4; } else { q.x = nx; q.z = nz; q.mira = Math.atan2(x, z); if (!enPista) q.g.userData.h.rotation.x = 0; anda(q.g, t * (.5 + q.vel * .12) + q.vel, .7); }
            }
          }
        }
        q.g.position.set(q.x, 0, q.z); q.g.rotation.y = giraA(q.g.rotation.y, q.mira, suave(8, dt));
      }
      // ---------- pelota, pista, barcas
      { const x = PE.x - P.x, z = PE.z - P.z, d = Math.hypot(x, z); if (d < 1.9 && P.y < 2) { const f = 9 + P.v * 1.3; PE.vx = x / (d || 1) * f; PE.vz = z / (d || 1) * f; PE.vy = 5; Sonido.pase(); } for (const q of gente) if ((q.k === 'futbolista' || q.k === 'chihuahua') && Math.hypot(PE.x - q.x, PE.z - q.z) < 1.8) { PE.vx = (Math.random() - .5) * 20; PE.vz = (Math.random() - .5) * 14; PE.vy = 4; }
        PE.x += PE.vx * dt; PE.z += PE.vz * dt; PE.vy -= 22 * dt; PE.y += PE.vy * dt; if (PE.y < .8) { PE.y = .8; PE.vy *= -.55; } PE.vx *= 1 - .7 * dt; PE.vz *= 1 - .7 * dt; pel.rotation.x += PE.vz * dt; pel.rotation.z -= PE.vx * dt;
        const gol = Math.abs(PE.x + 42) > 13 && Math.abs(PE.z - 55) < 3; if (gol && Math.hypot(P.x - PE.x, P.z - PE.z) < 30) { J.gana(5); J.rotulo('', '¡GOOOOL!', 1.6); Sonido.gana(); chi.suelta(PE.x, 2, PE.z, 40, 12); } if (gol) Object.assign(PE, { x: -42, z: 55, y: 6, vx: 0, vz: 0, vy: 0 }); if (Math.abs(PE.x + 42) > 12.4) { PE.x = -42 + Math.sign(PE.x + 42) * (Math.abs(PE.z - 55) < 3 ? Math.abs(PE.x + 42) : 12.4); if (Math.abs(PE.z - 55) >= 3) PE.vx *= -.8; } if (Math.abs(PE.z - 55) > 7.2) { PE.z = 55 + Math.sign(PE.z - 55) * 7.2; PE.vz *= -.8; } pel.position.set(PE.x, PE.y, PE.z); }
      if (Math.hypot(P.x - BX, P.z - BZ) < 60) { const b = Math.floor(t * 3); if (b !== Q.b) { Q.b = b; for (let i = 0; i < 36; i++) luces.setColorAt(i, co.set(CB[(i * 7 + (i / 6 | 0) * 3 + b * 2) % 5])); luces.instanceColor.needsUpdate = true; } }
      barcas.forEach((b, i) => { b.position.y = Math.sin(t * 1.6 + i * 2) * .12 - .1; b.rotation.y = Math.sin(t * .3 + i) * .5; });
      // ---------- lo que tapa a Simo se agacha
      for (const a of altos) { const d = a.z - P.z, si = d > (a.g === est ? 1.5 : .5) && d < 24 && Math.abs(a.x - P.x) < a.r + 3.6 && P.y < 16; if (Math.hypot(a.x - P.x, d) > 130) { a.g.visible = false; continue; } a.k += ((si ? .02 : 1) - a.k) * suave(9, dt); a.g.scale.y = a.k; a.g.visible = a.k > .05; }
      for (const a of islas) { const d = a.z - P.z, si = d > 3 && d < 25 && Math.abs(a.x - P.x) < 10 && a.y > P.y - 3 && a.y < P.y + 16; a.k += ((si ? 0 : 1) - a.k) * suave(9, dt); a.g.visible = a.k > .04; a.g.scale.setScalar(a.k); }
      // ---------- monedas y aros
      for (const c of mon.l) if (c.ver && Math.abs(c.y - P.y - 1.4) < 3 && Math.hypot(c.x - P.x, c.z - P.z) < 1.9) { c.ver = false; J.gana(1); Sonido.moneda(); chi.suelta(c.x, c.y, c.z, 6, 5, ['#ffd23b', '#fff']); }
      for (const a of AROS) if (a.g.visible) { if (a.k < 1) { a.k -= dt * 2.4; a.g.scale.setScalar(1 + (1 - a.k) * 1.4); if (a.k <= 0) a.g.visible = false; } else { a.v = (a.v ?? 1) + ((P.vuela || a.z < P.z - 26 ? 1 : 0) - (a.v ?? 1)) * suave(6, dt); a.g.scale.setScalar(Math.max(.001, a.v)); a.g.position.y = a.y + Math.sin(t * 1.5 + a.x) * .3; if (P.vuela && Math.hypot(P.x - a.x, P.y + 2.6 - a.y, P.z - a.z) < 3.6) { a.k = .99; J.gana(5); Sonido.aro(); chi.suelta(a.x, a.y, a.z, 24, 10, ['#ffd23b', '#fff']); if (AROS.every(b => b.k < 1)) { J.gana(30); J.rotulo('¡Todos los aros de oro!', '+30', 2.6); Sonido.gana(); } } } }
      mon.pinta(t); chi.avanza(dt); if (nieve.malla.visible) nieve.avanza(dt, P.x, Math.max(0, P.y - 8), P.z - 6);
      // ---------- qué se puede hacer aquí
      const p = P.y < 4 && !P.vuela && PUERTAS.find(p => Math.hypot(p.x - P.x, p.z - P.z) < p.r), st = Math.hypot(P.x, P.z + 1.5) < 5.6 && P.y < 4;
      accion = p ? p : cerca && !cerca.dice ? { q: cerca } : st ? { est: 1 } : null; J.accion(p ? 'JUGAR' : accion?.q ? 'HABLAR' : accion ? 'MIRAR' : null); J.titulo(p ? p.t : P.vuela && P.z < -45 ? '¡Entra en el cráter!' : null); J.mapa(P.x, P.z);
      // ---------- cámara
      const n = p ? 1 : 0; sale += (n - sale) * suave(3, dt); P.vista += ((P.vuela || P.y > 6 ? 1 : 0) - P.vista) * suave(3, dt); const w = P.vista;
      a3.set(P.x, 11 + P.y * mix(.5, 1, w) - sale * 2 - w * 1.5, P.z + 19 - sale * 1.5 + w * 4); ojo.x += (a3.x - ojo.x) * suave(P.vuela ? 11 : 6, dt); ojo.y += (a3.y - ojo.y) * suave(5, dt); ojo.z += (a3.z - ojo.z) * suave(P.vuela ? 9 : 6, dt); cam.position.copy(ojo); cam.lookAt(ojo.x, 5.2 + (ojo.y - 11) * mix(.8, 1, w) + sale * 2.6 - w * 1.5, ojo.z - 20);
      sol.position.set(P.x + 6, P.y * .5 + 30, P.z + 13); sol.target.position.set(P.x, P.y * .5, P.z - 5);
    }
  };
  siembra(); return Q;
}
