# Referencias de monitos

Hojas de fotogramas de videos propios en este estilo: `Monitos1_sheet1.jpg`, y así las que se vayan sumando. Se leen de izquierda a derecha y de arriba abajo.

Claude las mira **antes de diseñar** cada video para clavar el acabado: tamaño y grosor de los monitos, cuánto espacio vacío queda, tamaño y lugar del texto, la luz, los grises y cómo cambia la imagen de un fotograma a otro. No se copian la historia, las escenas ni las frases.

| Hoja | Video | En qué fijarse |
|---|---|---|
| `Monitos1_sheet1.jpg` | `videos/monitos-demo/` (un fotograma por segundo) | La cámara baja para enseñar lo que hay bajo el piso; lo que falta va punteado; el viaje a otro lugar; la maceta regresa al final |

## Añadir más
Solo fotogramas de videos **propios**: este repositorio es público. Los `.mp4` no se suben. Un fotograma cada 2 segundos:

```powershell
ffmpeg -i Monitos2.mp4 -vf "fps=1/2,scale=270:-2,tile=4x4" Monitos2_sheet%d.jpg
```
