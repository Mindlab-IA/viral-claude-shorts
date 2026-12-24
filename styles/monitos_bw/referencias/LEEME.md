# Referencias de monitos

Hojas de fotogramas de videos de referencia en este estilo. Se leen de izquierda a derecha y de arriba abajo.

Claude las mira **antes de diseñar** cada video para clavar el acabado: tamaño y grosor de los monitos, cuánto espacio vacío queda, tamaño y lugar del texto, la luz, los grises y cómo cambia la imagen de un fotograma a otro. No se copian la historia, las escenas ni las frases.

| Hoja | Video | En qué fijarse |
|---|---|---|
| `Monitos1_sheet1.jpg` | `videos/monitos-demo/` (un fotograma por segundo) | La cámara baja para enseñar lo que hay bajo el piso; lo que falta va punteado; el viaje a otro lugar; la maceta regresa al final |
| `Monitos2_sheet1.jpg` y `2` | Lista contada como historia (un fotograma cada 2 segundos) | Número y marcador arriba que avanzan; una casa que se construye poco a poco; monitos delgados de cuerpo completo; gente de fondo en gris |
| `Monitos3_sheet1.jpg` y `2` | Historia que toca (un fotograma cada 2 segundos) | Casi sin texto; luz de lámpara; muebles de línea; lo que falta va punteado; la cara solo en el momento emotivo |
| `Monitos4_sheet1.jpg` y `2` | Explicación **con cortes de escena** (un fotograma cada 2 segundos) | Una metáfora grande por idea; etiqueta blanca como título; protagonista en blanco y los demás en gris; mismo piso, luz y altura de títulos. Los cuadros borrosos caen justo en un corte |
| `Monitos4_cortes.jpg` | 6 cortes de ese video, uno por renglón (un fotograma cada 0.08 s) | El corte es suave: la escena vieja se desenfoca y se apaga, la luz se queda y la nueva empieza casi vacía |

Las zonas negras de los lados (en las hojas 2 y 3) tapan botones de la grabación: no son parte del estilo. En `Monitos4` se recortó el lado derecho por lo mismo: por eso algunos dibujos se ven cortados.

## Añadir más
Solo fotogramas que se puedan compartir, sin nombres de cuentas ni fotos de perfil: este repositorio es público. Los `.mp4` no se suben. Un fotograma cada 2 segundos:

```powershell
ffmpeg -i Monitos5.mp4 -vf "fps=1/2,scale=270:-2,tile=4x4" Monitos5_sheet%d.jpg
```
