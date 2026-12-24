# Monitos minimalistas black & white

![ejemplo](../../videos/monitos-demo/storyboard.png)

Monitos blancos y delgados sobre fondo negro que **actúan** lo que dice la voz, en una sola toma continua o con cortes. Textos cortos arriba y mucho espacio vacío. En `scenes.json`: `"style": "monitos_bw"`.

**Sirve para** historias que tocan (familia, metas, vida diaria), explicaciones sencillas del cuerpo o la mente, y listas de consejos contadas como historia. **No sirve para** mapas detallados, máquinas complejas ni videos llenos de cifras: esos van en 2D, 2.5D o 3D.

## Es un estilo aparte: no se mezcla
Las reglas de 2D, 2.5D y 3D **no aplican aquí**. Si usas `kit-pro/`, en este estilo NO van:
- la capa pro: ni `look`, `hud`, `big`, `callouts`, `num`, `chip` o `cta`, ni subtítulos palabra por palabra (los avisos de `kit-pro/kit/check.ts` sobre eso no cuentan aquí);
- títulos del motor: no pongas `title`, `label`, `highlight` ni `stat` en las escenas;
- colores, texturas, rebotes grandes ni latigazos de cámara con giro.

## Cómo se ve
| | |
|---|---|
| **Color** | Solo negro, blanco y grises. Gris para el brazo y la pierna de atrás, la gente de fondo y lo secundario |
| **Fondo** | Negro con puntitos muy tenues, una luz suave detrás de lo importante y el piso punteado |
| **Monitos** | Cabeza redonda, cuerpo delgado. Un adulto mide 330 a 350, un niño 230 a 260 (de 1920). Más grandes solo en un acercamiento |
| **Cara** | Casi siempre sin cara. Ojos o sonrisa solo en el momento emotivo |
| **Quién es quién** | Un solo detalle por personaje (gorra, cola, chongo, vestido, mochila, bata, bigote, lentes) y siempre el mismo |
| **Objetos** | De línea blanca, pocos y reconocibles. Máximo 3 o 4 por lugar |
| **Texto** | Casi cada frase lleva el suyo: un renglón chico y de 1 a 5 palabras grandes, en mayúsculas, en la palabra exacta y con lo que dice la voz. Tamaños: 50 a 58 el grande, 27 a 30 el chico, 24 la etiqueta. En las historias que tocan puede haber menos |
| **Altura** | Textos arriba y monitos apenas debajo del centro, ni muy arriba ni muy abajo: título a `y` 430–500 del cuadro y piso cerca de `y` 1250. Lo de abajo queda libre para los botones de las redes; lo importante va arriba, no en etiquetas bajo el piso |
| **Línea punteada** | Lo que falta, lo que no existe todavía o un recuerdo (`MN.conPuntos`) |

## Cómo se mueve
- **Una sola toma o con cortes: las dos valen.** Lo normal es una sola toma: cada lugar está a 1080 de distancia del anterior y la cámara viaja. Con cortes, cada idea es una escena propia (ver «Con cortes»). También se pueden mezclar. La revisión final acepta las dos y no lo marca como error.
- **No siempre cambian de lugar.** Se quedan en su sitio mientras la idea sigue, y ahí cambian los textos, las poses y los objetos. Caminan a otro lugar solo cuando cambia la idea o entra alguien nuevo (en 60 a 80 s, unos 4 a 7 lugares). Un video también puede ser casi fijo, si siempre pasa algo.
- **Cuando sí cambian de lugar, el monito camina y la cámara lo acompaña:** sale unos 0.1 s antes que ella y llega unos 0.15 s después. El viaje dura de 1.3 a 1.5 s y arranca y frena despacio. El texto se borra **antes** de avanzar.
- La cámara también puede **bajar, subir o acercarse** cuando la idea lo pide (lo que hay bajo el piso, llegar a la cima, un gesto).
- **Los monitos usan las cosas:** se sientan, comen, escriben, cargan, riegan, abrazan. Nunca solo parados mientras habla la voz.
- **Un cambio cada 2 o 3 segundos,** en la palabra exacta: otra acción, un texto, un objeto que aparece. Entre cambio y cambio respiran; nada se congela, pero tampoco brinca.
- De una pose a otra se pasa suave (0.25 a 0.5 s) con `MN.secuencia`.

## Con cortes
Sirve para explicaciones con muchas ideas distintas, cuando caminar entre ellas no aporta nada.
- **El corte es suave, nunca seco:** la escena que se va se desenfoca y se apaga en 0.28 s, y la luz del centro se queda. Pon los segundos en `cortes`: `MN.video({ cam, fondo, actores, cortes: [k('rueda'), k('cofre')] })`.
- **En ese mismo segundo cambia todo:** la cámara salta con duración 0 (`[k('rueda'), 0, { x: D }]`) y los monitos se dibujan ya en su lugar nuevo (`if (t < k('rueda')) … else …`, o `ruta` con un tramo que empieza y termina en ese segundo). Nadie camina durante el corte.
- **La escena nueva empieza casi vacía** y se arma pieza por pieza con la voz: monito, título, objeto.
- **Una escena por idea, de 4 a 9 segundos,** con una sola metáfora grande (una rueda que se repite, un cofre, fichas de dominó, un libro, una credencial).
- **Que se sienta un solo video:** mismo piso, misma luz, títulos a la misma altura y los mismos personajes, que regresan en varias escenas. El protagonista en blanco; los demás en gris cuando no son lo importante.

## Cómo se cuenta
1. **Historia:** un personaje, un problema de la vida y un giro. Un objeto del principio **regresa al final** con otro significado.
2. **Explicación:** pregunta cotidiana, qué pasa por dentro (con `MN.acerca`), remate.
3. **Lista con historia:** cada consejo es una escena corta de los mismos personajes; `MN.marcador` arriba avanza.

**Voz:** tranquila y seguida, de 180 a 200 palabras por minuto (170 a 190 palabras para 60 s). En las historias, una pausa de medio segundo al cerrar cada idea; en las explicaciones, casi ninguna. **Música** muy suave: `mood` `calm`, `sad`, `wonder` o `curious`. **Efectos** pocos y discretos: `pop`, `tick`, `thump`, `shimmer`.

**Metáforas visuales:** las ideas sin cuerpo se vuelven algo que se ve (el cansancio es una mochila que pesa, el esfuerzo son raíces que crecen bajo tierra). Inventa las tuyas: nunca copies historias, personajes ni escenas de otros videos.

## Pasos
0. **Mira los fotogramas** de `referencias/` (y los de `equipo/referencias/monitos/` si tu oficina los tiene) para clavar el acabado. Solo el estilo: nada de copiar escenas.
1. Transcribe y analiza el audio como en cualquier video (`core/transcribe.py`, `core/analyze.ts`).
2. **`plan.md`:** una tabla frase → texto → acción → lugar → qué se ve. Decide el reparto (con su detalle), los lugares en orden, qué va punteado y qué regresa al final.
3. **`scenes.json`:** `"style": "monitos_bw"`, `"fps": 30`, una escena por idea, `keys` en las palabras donde algo pasa, más `mood` y `sfx`. Valida con `node core/scenes.ts videos/<tema>`.
4. **`visuals.ts`:** copia la forma de `videos/monitos-demo/visuals.ts`. No hay `world.ts` ni `core/world.ts` en este estilo: las piezas ya vienen probadas.
5. **Revisa** con capturas cada 1 s, por partes: `node core/storyboard.ts videos/<tema> --times 1,2,3,4,…`. Si dos seguidas son iguales, falta acción. Luego el storyboard normal.
6. **Vista previa:** `node core/preview.ts videos/<tema>` (puerto 3006).

## Cómo se escribe
```ts
// @ts-nocheck
(() => {
  const { G, k, pr, entre, mezcla, secuencia, pose, monito, obj, ruta } = MN, D = 1080;
  const llega = k('casa'), come = k('casa', 'come');                // segundos: inicio de la escena, y su key «come»
  const papa = ruta([[0, 1, 170, 400], [llega - .1, llega + 1.4, 400, D + 392]]);   // [desde, hasta, x, x]
  const cam = MN.camara([[llega, 1.35, { x: D }]]);                 // [arranca, dura, { x, y, z }]
  const fondo = (t) => { obj.lampara(D + 540); obj.silla(D + 392); obj.mesa(D + 560, 230, 118); };
  const actores = (t) => {
    const quieto = secuencia(t, [[0, pose.parado(t)], [come - .4, pose.come(t), .45]]);
    monito(papa.x(t), 340, mezcla(quieto, pose.camina(t), papa.anda(t)), { gorra: 1 });
  };
  MN.video({ cam, luces: [[540], [D + 540]], fondo, actores });
})();
```
- `fondo(t)` se barre cuando viaja la cámara; `actores(t)` siempre queda nítido. Pon en `actores` a quien camina y lo que lleva en la mano.
- Todo sale de `t`: nada de `Math.random`, relojes ni variables que se acumulen.
- `monito()` devuelve `manoF`, `manoB` y `cabeza` para ponerle cosas.
- **Para esa altura:** empieza la cámara con `[-1, .5, { y: 20 }]` y pon los títulos con `y` 450–520 (el último dato de `MN.titulo`; si no lo pones, sale en 600, muy abajo). Revisa que no choquen con globos, nubes de pensamiento ni relojes.
- Los nombres (`PAPÁ`, `TÚ`) van bajo el piso con `MN.nombre`.
- Lo importante, dentro de x 80–1000 y y 160–1600 del cuadro.

## Piezas (`monitos.ts`)
- **Poses** (`MN.pose.<nombre>(t)`): `parado` `camina` `corre` `sentado` `escribe` `come` `lee` `senala` `da` `carga` `levanta` `festeja` `piensa` `triste` `encoge` `abraza` `agachado`. Las sentadas reciben la altura del asiento en % (27 por defecto).
- **Detalles** (`monito(x, alto, pose, {…})`): `cola` `chongo` `pelo` `gorra` `vestido` `bata` `mochila` `bigote` `lentes` `gris` · `cara: 'feliz' | 'triste' | 'sorpresa'` con `caraAl` de 0 a 1 · `dir: -1` mira a la izquierda · `y` otro suelo.
- **Objetos** (`MN.obj`): `mesa` `silla` `lampara` `ventana` `puerta` `cama` `libro` `celular` `caja` `taza` `plato` `maceta` `planta` `raices` `regadera` `gotas` `arbol` `casa` `edificio` `tienda` `carro` `sol` `luna` `estrella` `nube` `corazon` `foco` `reloj` `moneda` `flecha` `marcas`.
- **Textos:** `titulo` `etiqueta` `nombre` `marcador` `dice` (globo de diálogo) `txt`.
- **Ideas:** `piensaEn` (nube de pensamiento) · `acerca` (burbuja que enseña por dentro) · `cerebro` · `conPuntos` · `crece` (una línea que se va dibujando).
- **Tiempo:** `k` `pr` `sen` `suave` `entre` `rebote` `mezcla` `secuencia` `ruta` `camara` `alfa` `en`.
- ¿Falta un objeto? Dibújalo en `visuals.ts` con `ln`, `circ`, `rr`, `poli` y `curva` (línea blanca de 4 a 6, relleno negro).

## Antes de entregar
- [ ] Comparé el storyboard con los fotogramas de `referencias/`: tamaño de los monitos, espacio vacío, texto y luz se parecen.
- [ ] Solo blanco, negro y gris; ningún subtítulo, marcador de colores ni tarjeta de la capa pro.
- [ ] Los monitos hacen algo en cada frase y se entiende sin leer.
- [ ] Casi cada frase tiene su texto corto, los textos van arriba y los monitos apenas debajo del centro.
- [ ] Solo cambian de lugar cuando cambia la idea.
- [ ] Si tiene cortes: son suaves, caen al empezar la idea y la escena nueva se arma desde casi vacío.
- [ ] El texto se borra antes de cada viaje y nadie aparece de golpe.
- [ ] Cada personaje conserva su detalle todo el video.
- [ ] Algo del principio regresa al final (si es historia).
- [ ] Nada copiado de otro video: historia, escenas y frases propias.
