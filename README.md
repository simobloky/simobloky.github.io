# Goldtown

Juego web en vertical para el celular. Simo pasea por Goldtown, junta monedas de oro, habla con los vecinos y entra en las historias de los videos de Simobloky.

- **El volcán de gelatina:** barca sobre la lava, rebotes y trineo.
- **La bola de nieve:** subir la torre sin mirar al cielo cuando tiembla.
- **La estatua del alcalde:** se vuelve de oro al llegar a 150 monedas.

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `index.html`, `estilo.css` | La página, los botones y los marcadores |
| `piezas.js` | Personajes, trajes, casas y volcán, del motor de los videos |
| `pueblo.js` | El pueblo, los vecinos que caminan y **sus frases** (`FRASES`, al principio) |
| `volcan.js`, `bola.js` | Las dos historias jugables |
| `sonido.js` | Música y efectos; `voz/` son trozos de la locución de los videos |
| `juego.js` | Mando, menús, monedas guardadas y paso entre escenas |
| `lib/` | Three.js 0.188 (MIT) y la letra Montserrat (OFL) |

No hay que compilar nada. Para probarlo en una computadora: `python3 -m http.server` y abrir `http://localhost:8000`.
