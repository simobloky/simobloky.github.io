# Goldtown

Juego web en vertical para el celular. Simo pasea y vuela por Goldtown, junta monedas de oro, habla con los vecinos y entra en las historias de los videos de Simobloky.

- **El volcán de gelatina:** el juego principal. Huida por la calle, rescate de vecinos en barca, rebotes y trineo, con vidas, coronas, niveles y récord.
- **La bola de nieve:** subir la torre sin mirar al cielo cuando tiembla.
- **La estatua del alcalde:** se vuelve de oro al llegar a 500 monedas.

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `index.html`, `estilo.css` | La página, los botones y los marcadores |
| `piezas.js` | Personajes, trajes, casas y volcán, del motor de los videos |
| `trajes.js` | Los disfraces de los vecinos nuevos |
| `pueblo.js` | El pueblo, los vecinos que caminan y **sus frases** (`FRASES`, al principio) |
| `volcan.js`, `bola.js` | Las dos historias jugables |
| `sonido.js` | Música y efectos; `voz/` son trozos de la locución de los videos y `voz/vecinos/`, las frases grabadas de los vecinos (`VOZ`, en `pueblo.js`) |
| `juego.js` | Mando, menús, **lo que dice Simo** (`SIMO` y `AUDIO_SIMO`), monedas guardadas y paso entre escenas |
| `lib/` | Three.js 0.188 (MIT) y la letra Montserrat (OFL) |

No hay que compilar nada. Para probarlo en una computadora: `python3 -m http.server` y abrir `http://localhost:8000`.
