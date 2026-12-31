# Monita a color

![ejemplo](../../videos/monita-color-demo/storyboard.png)

Una persona blanca de contorno grueso, con cara y mucha expresión, que vive **dentro de lugares llenos de color** y actúa cada frase. En `scenes.json`: `"style": "flat2d"` (usa las herramientas del 2D) y en la tarjeta `Monita a color`.

**Sirve para** hábitos, dinero, mentalidad, estafas, vida diaria: temas con una persona que quiere algo y algo que le estorba. **No sirve para** mapas, máquinas por dentro ni ciencia con mucho volumen: esos van en 2D, 2.5D o 3D.

## Es un estilo aparte: no se mezcla
- No es `Monitos` (blanco y negro, sin cara, fondo negro) ni un formato D. No uses sus reglas ni sus piezas.
- No van `title`, `label`, `highlight` ni `stat` en las escenas: el texto lo pone `letrero`.

## Cómo se ve
| | |
|---|---|
| **Protagonista** | Piel y ropa blancas, contorno grueso, sombra suave, ojos con brillo, cejas y boca que cambian con cada frase |
| **Los demás** | Con ropa y piel de color, para distinguirlos de un vistazo |
| **Lugares** | Llenos de color y de cosas: cuarto, parque, calle, cocina, oficina. Otro lugar y otra luz por parte |
| **Cámara** | **Lejos: cuerpo entero y el lugar completo a la vista.** La persona mide de 35 a 45 % del alto en horizontal y de 22 a 32 % en vertical. Lo más cerca, al abrir: 65 % en horizontal y 42 % en vertical, también de cuerpo entero |
| **Texto** | Una frase corta por escena, con lo importante en etiqueta amarilla. Abajo en horizontal, arriba en vertical |
| **Objetos** | Grandes y con su nombre escrito encima («DESORDEN», «LLAVES») |
| **Orillas** | El fondo llena todo el cuadro. Lo de enfrente (plantas, muebles) va pegado a las orillas y no tapa el texto |

## Cómo se cuenta
1. **Ella dice qué quiere** en un globo, en los primeros segundos.
2. **Lo que le estorba es un objeto** grande con su nombre.
3. **Cada frase es una acción:** empuja, sube, pega, carga, se cae, le ayudan. Nunca parada señalando dibujos.
4. **La solución es otro objeto** que alguien trae o que ella construye.
5. **Al final regresa el objeto del principio,** ya vencido.

Se tiene que entender sin sonido. Los textos duran lo suficiente para leerlos.

## Cada video es nuevo
Se toma el estilo, no el ejemplo. Cambian el personaje (peinado, accesorios, quién es), los lugares, los colores, los objetos y la historia. No repitas las llaves, el montón ni la sala del ejemplo.

## Pasos
1. Copia `styles/monita_color/piezas.ts` como `videos/<tema>/world.ts`. Arriba están las medidas: vertical `FW = 1080, FH = 1920, TY = 330`; horizontal `FW = 1920, FH = 1080, TY = 962` (en el motor horizontal ya vienen puestas).
2. Haz `scenes.json` con `"style": "flat2d"`, una escena por idea, `keys` en las palabras donde algo pasa, `mood` y `sfx`. Valida con `node core/scenes.ts videos/<tema>`.
3. En `visuals.ts`, una función de `t` por escena y al final `defineVisuals({ id: escena('#fondo', miFuncion) })`. Mira `videos/monita-color-demo/visuals.ts`: el mismo código sirve en vertical y en horizontal, porque la cámara se acomoda con `V = FH > FW`.
4. En cada escena: pon la cámara (`CAM = kf(t, [[segundo, x, y, zoom, giro], …])`), dibuja el lugar y las personas dentro de `capa(1, () => …)`, y cierra con `acabado(…)` y `letrero(…)`.
5. Storyboard, vista previa y revisión, como siempre.

## Piezas (`piezas.ts`)
- **Personas:** `gente({ x, y, s, t, boca: 'plana' | 'sonrisa' | 'feliz' | 'triste' | 'grito', ceja, sube, mira, my, sudor, mi, md, pi, pd, inc, peinado: 'chongo' | 'corto' | 'coletas' | 'largo' | 'rizos', piel, pelo, liga, ropa, pant, ten, banda })`. `mi`/`md` son las manos y `pi`/`pd` los pies, medidos desde el suelo de la persona. `amiga({…})` es un ejemplo con color.
- **Texto:** `letrero(t, inicio, fin, ['Frase'], ['importante', 1])` · `globo(x, y, ancho, alto, tamaño, puntaX, puntaY, ['renglón', letra, color])` · `txt`.
- **Objetos y lugares de ejemplo:** `nota` `bloque` `parque` `hojas`. Dibuja los tuyos con `pinta`, `rr` (rectángulo redondo), `el` (elipse), `D` (trazo), `lin` y `rad` (degradados), `luz` y `sombra`.
- **Tiempo:** `pr` (avance de 0 a 1) · `kf` (cuadros clave) · `mix` · `reb` (rebote) · `ent`, `sale`, `io` (suavizados) · `golpe` (sacudida) · `barre` (barrido entre escenas) · `az` (azar fijo).
- **Profundidad:** `capa(k, …)`: 0.1 cielo, 0.45 cerros, 0.75 árboles, 1 la persona.

## Antes de entregar
- [ ] Se ve a la persona de cuerpo entero y el lugar completo, con los tamaños de la tabla.
- [ ] El fondo llena las cuatro orillas en todas las escenas.
- [ ] En cada frase la persona hace algo, y su cara cambia.
- [ ] Se entiende sin sonido qué quiere, qué le estorba y cómo lo resuelve.
- [ ] Ningún texto o globo se corta, tapa una cara o dura menos de lo que tarda en leerse.
- [ ] El objeto del principio regresa al final.
- [ ] Personaje, lugares, colores e historia son propios de este video.
