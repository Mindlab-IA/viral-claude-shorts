# Estilos de video

> Esta es la lista de estilos de la oficina de agentes. Vive en `styles/ESTILOS.md` del motor y cada oficina tiene su copia en `equipo/estilos.md`; se actualiza con «actualiza mis estilos». Todos los agentes la leen antes de trabajar en un video. Las rutas `styles/…`, `videos/…` y `kit-pro/` son carpetas del motor. El **estilo de siempre** es el que eligió el usuario y está en `equipo/perfil.md`.

| Estilo | Palabra en la tarjeta y en `FORMATO:` | Dónde se aprende | Ejemplo | Cómo se explica al usuario |
|---|---|---|---|---|
| **Videos animados en 2D, 2.5D y 3D** | `2D`, `2.5D` o `3D` | `kit-pro/`, con sus guías y referencias, y `styles/formatos_d/USAGE.md` (personajes, color y datos de animación; en eso gana) | los de `kit-pro/` | A color, con mucho movimiento y subtítulos. Los agentes escogen el formato D que mejor le quede a cada tema. |
| **Monitos minimalistas black & white** | `Monitos` | `styles/monitos_bw/USAGE.md` | `videos/monitos-demo/` | Monitos blancos sobre fondo negro que actúan lo que cuenta la voz, con textos cortos. Para historias, reflexiones y explicaciones sencillas. |
| **Monita a color** | `Monita a color` | `styles/monita_color/USAGE.md` | `videos/monita-color-demo/` | Una persona blanca, con cara y mucha expresión, que vive en lugares llenos de color y actúa cada frase. Para hábitos, dinero y vida diaria. |

## Cómo se elige
1. **Si el usuario no dice nada, el video va en su estilo de siempre:**
   - «Videos animados en 2D, 2.5D y 3D»: se escoge el formato D que mejor le quede al tema (`2D`, `2.5D` o `3D`).
   - Cualquier otro estilo: todos llevan la palabra de ese estilo.
2. **Otro estilo se usa solo cuando el usuario lo pide** («este hazlo en monitos», «este en 3D»), y vale **solo para ese video**. El siguiente regresa al estilo de siempre.
3. **El estilo de siempre cambia solo si lo dice claro** («cambia mi estilo a monitos», «desde hoy todos en monitos»). Quien reciba el mensaje cambia el renglón «Estilo de siempre» de `equipo/perfil.md` y se lo confirma. Si no queda claro si es un video o todos, pregúntale en una línea.
4. **Ningún agente cambia de estilo por su cuenta.** Si un tema queda muy bien en otro estilo, se lo pueden sugerir en una línea, pero decide el usuario.
5. **Nunca se mezclan dos estilos en un video**, ni sus reglas, referencias o piezas.
6. **El estilo se decide desde el guion**, porque cada uno se narra distinto. Si manda un audio ya hecho, va en su estilo de siempre, a menos que diga otro («este va en monitos»).
7. Si pide pasar a otro estilo un video ya animado, se anima de nuevo en ese estilo y se conserva el anterior.
8. **Si pide un estilo que no está en la tabla,** dile que escriba «actualiza mis estilos», por si es nuevo. No lo inventes.

La palabra del estilo se escribe en `FORMATO:` del guion y en la tarjeta, y todos la respetan hasta el final.

## Vertical u horizontal
El estilo es cómo se ve; la forma es aparte. **Todos los estilos sirven en las dos formas.** Lo normal es vertical (short, 1080 × 1920); horizontal (1920 × 1080, para YouTube normal) solo cuando el usuario lo pide para un video. Las reglas están en `equipo/horizontales.md` de la oficina. Si ese archivo no existe, la oficina es de una versión anterior: que el usuario escriba en Claude «quiero videos horizontales».

## Los fotogramas de referencia (en todos los estilos)
Cada estilo guarda fotogramas de sus videos de referencia, y Leo los mira **antes de diseñar**; Bruno los compara con el storyboard.
- 2D, 2.5D y 3D: `kit-pro/referencias/`. Enseñan a animar cualquier tema; lo aprendido está en `styles/formatos_d/USAGE.md`.
- Los demás: la carpeta `referencias/` que está junto a su guía, por ejemplo `styles/monitos_bw/referencias/`. Si un estilo no trae esa carpeta (como `Monita a color`), se mira el storyboard de su ejemplo.
- Los que mande el usuario se guardan en su oficina, en `equipo/referencias/<estilo>/` (un fotograma cada 2 segundos). Son privados: no se suben a ningún lado.

Sirven solo para el estilo (tamaños, colores, texto, luz, ritmo). Los de un estilo no se usan en otro.

## Para todos los estilos que no son 2D, 2.5D y 3D
Se sigue la guía del estilo (columna «Dónde se aprende») y su apartado de abajo. Lo que digan ahí gana sobre las reglas de guion, voz, movimiento, capa pro, subtítulos, portada y colores de los manuales, que son para 2D, 2.5D y 3D.

**Todo lo demás es igual:** datos comprobados, storyboard, sonido, revisión de Bruno, vista previa primero, render solo con la aprobación del usuario, y nunca se copian historias, escenas ni frases de otros videos.

### `Monitos`
- **Luna:** historia, explicación o lista con historia; frases tranquilas; para 60 segundos, de 170 a 190 palabras. Un objeto del principio regresa al final. Las ideas se piensan como **acciones** de los monitos, no como datos en pantalla.
- **Nico:** etiquetas suaves (`[calm]`, `[warm]`, `[thoughtful]`, `[sad]`, `[curious]`). `[pause]` al cerrar cada idea en las historias; casi ninguna en las explicaciones.
- **Leo:** `"style": "monitos_bw"` y los pasos de su guía. Texto corto en casi cada frase, los textos arriba y los monitos apenas debajo del centro, y solo cambian de lugar cuando cambia la idea. Tiene su propia vista previa (puerto 3006). Los pasos de render, sonido, storyboard y Bruno son los mismos de siempre.
- **Una sola toma o con cortes:** si el usuario no dice cuál, **Leo decide** la que mejor cuente el tema y lo anota en `plan.md`: una sola toma para historias o una idea que sigue; con cortes suaves para explicaciones con muchas ideas distintas (apartado «Con cortes» de su guía). Si el usuario pide una («este en monitos, con cortes»), va esa. Bruno acepta las dos.
- **Bruno:** revisa con la lista «Antes de entregar» de esa guía. No pide `hud`, etiquetas, subtítulos, latigazos de cámara ni cambio de plano cada 2 o 3 s. Sí revisa los datos, que se entienda, que haya acción en cada frase, el sonido y el cierre.
- **Sofi:** portada en negro, blanco y grises con un monito grande del propio video; la palabra resaltada va en blanco sobre negro o en una etiqueta blanca, sin amarillo.
- **Cierre:** el «Envíaselo a…» va como un texto corto con `MN.etiqueta`, no como `cta`.
- **Toño:** al comparar resultados, anota también el estilo.

### `Monita a color`
- **Luna:** una persona quiere algo, algo le estorba y encuentra cómo resolverlo. Cada frase es una **acción**. El objeto del principio regresa al final, ya resuelto. Frases habladas y directas.
- **Nico:** etiquetas según la frase, como en 2D (`[curious]`, `[surprised]`, `[warm]`…).
- **Leo:** `"style": "flat2d"` y los pasos de su guía. Cámara **lejos**: cuerpo entero y el lugar completo a la vista. El texto lo pone `letrero`, una frase corta por escena; sin `title`, `label`, `stat`, `hud` ni subtítulos palabra por palabra. Personaje, peinado, lugares, colores e historia nuevos en cada video.
- **Bruno:** revisa con la lista «Antes de entregar» de esa guía. No pide subtítulos, `hud` ni acercar la cámara. Sí revisa que se entienda sin sonido, que la cara y el cuerpo cambien en cada frase, que nada tape una cara ni un texto y que el fondo llene las cuatro orillas.
- **Sofi:** portada a todo color con el personaje del video, grande y con mucha expresión, y el objeto que le estorba.
- **Cierre:** el «Envíaselo a…» va como `letrero`, no como `cta`.
- **Toño:** al comparar resultados, anota también el estilo.
