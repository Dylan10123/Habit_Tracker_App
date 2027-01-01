# Movimiento en Brota

El movimiento debe ayudar a reconocer una acción y anticipar su dirección. Mantén el texto y el área de pulsación en su sitio. Mueve la flecha o revela el fondo sin desplazar el contenido vecino. Evita rebotes, giros y cambios bruscos de escala.

## Ritmo y distancia

Los valores compartidos se definen en [src/styles.css](src/styles.css).

| Uso                                       | Variable CSS          | Valor  |
| ----------------------------------------- | --------------------- | ------ |
| Respuesta breve, como un cambio de estado | `--motion-fast`       | 150 ms |
| Entrada y salida de los botones           | `--motion-hover`      | 300 ms |
| Transición entre elementos                | `--motion-transition` | 500 ms |
| Aparición de contenido                    | `--motion-reveal`     | 800 ms |

- Usa `--motion-ease` para que el gesto arranque con agilidad y se frene suavemente. Su curva es `cubic-bezier(0.22, 1, 0.36, 1)`.
- Elige `--motion-distance-sm` (4 px), `--motion-distance-md` (6 px) o `--motion-distance-lg` (8 px) según el espacio disponible. Reserva 8 px para elementos con margen suficiente.
- Aplica la transición en reposo para que también se anime la salida. Si el puntero cambia de dirección a mitad del gesto, el elemento debe volver desde donde esté.

## Desplazamiento entre secciones

Cada [sección de la landing](src/app/pages/landing/landing.html) ocupa como mínimo el alto visible de la ventana. En pantallas de menos de 48 rem de ancho o de menos de 32 rem de alto, el texto y las secciones avanzan juntos, incluido el pie. Así se mantiene el desplazamiento continuo al girar el móvil.

En ventanas más amplias, el contenido se queda fijo mientras la sección siguiente sube por delante. Al subir se invierte el recorrido. Si un panel es más alto que la ventana, se recorre primero el contenido que falta. El pie comparte la última vista con la foto del musgo.

Un `ResizeObserver` actualiza la altura al girar el dispositivo o añadir un hábito. Los destinos de los enlaces permanecen en el flujo de la página. Al retroceder con el teclado, el control que recibe el foco debe quedar a la vista.

El bosque y el musgo comparten la animación `photo-scroll`. Con desplazamiento continuo, las fotos suben 70 px por cada 100 px que avanza el texto. Con secciones superpuestas, el título de la portada se queda quieto y el bosque sube 30 px por cada 100 px que avanza «Método». Sin soporte para las animaciones vinculadas al desplazamiento, cada foto mantiene su posición en el panel. Con movimiento reducido, el desplazamiento es continuo y las fotos permanecen en su sitio.

## Botones de la landing

Las transiciones de los botones duran 300 ms. Cuando coincidan dos efectos, empieza ambos a la vez.

| Control                | Al interactuar                                                                                                                            | Con movimiento reducido                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Entrar                 | El relleno avanza de izquierda a derecha. El texto cambia de color justo donde pasa el relleno, conservando el contraste de cada sección. | El relleno y el contraste cambian al instante.                   |
| Iniciar la experiencia | El verde salvia avanza de izquierda a derecha mientras el icono se desvanece y el extremo derecho forma una punta redondeada.             | La punta y el relleno aparecen al instante y el icono se oculta. |
| Crear mi primer hábito | Comparte el gesto de «Iniciar la experiencia» con un relleno de verde bosque a verde musgo. Al editar se conserva el gesto.               | La punta y el relleno aparecen al instante y el icono se oculta. |
| Volver arriba          | La flecha sube 4 px y el fondo de la hoja pasa de verde musgo a verde bosque.                                                             | El fondo cambia al instante y la flecha permanece quieta.        |

«Volver arriba» se muestra en la esquina inferior derecha al salir la portada de la vista. Aparece con un fundido y sube 8 px. Cuando la portada vuelve a entrar, se invierte el gesto y el enlace deja de recibir clics y foco. Con movimiento reducido aparece y desaparece al instante.

En móvil, la hoja se detiene junto a los iconos de redes al llegar al pie de página. Así deja libre la última letra de «BROTA». Al subir vuelve a acompañar el desplazamiento.

## Cómo aplicar el patrón

1. Usa la variante `interact:` de Tailwind para responder al foco de teclado, la pulsación y el hover en dispositivos compatibles. La acción debe funcionar con un solo toque.
2. Añade `motion-hover` a cada elemento que cambie. La utilidad limita las transiciones a `background-color`, `translate`, `scale`, `clip-path` y `opacity`. Con movimiento reducido las transiciones se desactivan.
3. Para animar una flecha, pon `group` en el enlace y `motion-safe:group-interact:` en la flecha. Así solo se desplaza si el usuario acepta movimiento. Oculta los adornos a los lectores de pantalla con `aria-hidden="true"`.
4. Usa `focus-visible:focus-ring` para que el foco se distinga de inmediato en fondos claros y oscuros.

En «Iniciar la experiencia» el [fondo del enlace](src/app/pages/landing/landing.css) se dibuja con `::before`. Dos curvas simétricas suavizan la punta y su unión con los bordes superior e inferior. El relleno (`background-size`), la forma (`clip-path`) y la opacidad del icono comparten la misma duración y curva de movimiento. Al recortar solo el fondo se mantienen estables el área de clic y el contorno de foco. El icono conserva su espacio para que el texto no se mueva.

```html
<a
  href="#demo"
  class="experience-link group relative isolate inline-flex items-center gap-4 rounded-full px-8 py-4 text-bark interact:[--fill:100%] interact:[--tip:1.75em] focus-visible:focus-ring"
>
  Iniciar la experiencia
  <svg lucideArrowRight aria-hidden="true" class="motion-hover group-interact:opacity-0"></svg>
</a>
```

En la [cabecera](src/app/pages/landing/header/landing-header.html), la navegación transparente es la única capa interactiva. La landing usa `:has()` para comunicar su estado mediante `--entry-inset` a las copias visuales de cada sección. Mantén esas copias inertes y fuera del árbol de accesibilidad.

Por debajo de 48 rem de ancho, el logo, «Entrar» y el botón de menú comparten una fila. El menú de «Método» y «Vista previa» aparece con un fundido de 300 ms y baja 6 px sin desplazar el contenido. Al cerrarlo se invierte el gesto. Con movimiento reducido, el cambio es inmediato.

## Rachas y hábitos

Al marcar una tarjeta, el círculo se rellena, se dibuja el check y el texto se tacha en 300 ms. La barra de progreso se ajusta durante 500 ms. Al desmarcar, los efectos se invierten.

Las [hojas](public/images/rachas/) combinan las dos versiones del SVG en el mismo espacio. Cada hoja crece desde su base durante 500 ms y cambia de opacidad en 300 ms.

La [flor](src/app/shared/components/habit-streak/habit-streak.html) conserva los cinco pétalos de los SVG originales. Al pasar de 30 a 31 días, se abre primero el pétalo superior, a los 150 ms los dos laterales y a los 300 ms los dos inferiores. Cada pétalo tarda 800 ms en desplegarse. La curva específica de apertura permite que se extienda ligeramente antes de asentarse. El centro dorado empieza a aparecer a los 500 ms. La flor termina de abrirse en 1,1 s.

Al volver a 30 días, los pétalos se cierran juntos en 500 ms desde su posición actual. El verde de la tarjeta indica una racha en flor, independientemente de si se ha completado el hábito de hoy.

Con movimiento reducido, la tarjeta y la barra muestran el resultado al instante.

## Todo empieza con una semilla

En el [cierre de la landing](src/app/pages/landing/landing.html), la [fotografía de musgo](public/images/musgo-bg.webp) se mueve al entrar en pantalla. El rango `entry-crossing` se adelanta media altura de la foto para que el paralaje ya esté en marcha cuando asome. Recupera su encuadre original cuando el borde inferior llega a la ventana. En móvil se refleja en horizontal para dejar las gotas a la derecha del texto y el botón.

El [formulario del primer hábito](src/app/pages/landing/demo-habit-dialog/demo-habit-dialog.html) aparece con un fundido de 300 ms y sube 6 px. Al guardar, la página vuelve a la demo y el foco pasa a la casilla del hábito personal. Con movimiento reducido ambos cambios son inmediatos.

## Comprobación antes de publicar

- Pasa el puntero por cada control y retíralo a mitad de la transición. Comprueba que el texto y los controles vecinos permanecen fijos.
- En escritorio, detente a mitad de cada transición. Comprueba que la sección de abajo sube por delante y que al retroceder se descubre el mismo contenido.
- En móvil, comprueba el desplazamiento continuo hasta el pie en ambas orientaciones. Abre el menú y prueba a elegir un enlace, tocar fuera, deslizar la página y pulsar Escape. Escape debe devolver el foco al botón.
- Gira el móvil y añade un hábito. Comprueba que puedes leer el último hábito antes de que asome el musgo.
- Baja hasta «Todo empieza con una semilla» y vuelve a subir. Comprueba que las gotas dejan libre el título, que el musgo llega hasta el pie de página y que el fondo sigue el recorrido en ambos sentidos.
- Desplázate hasta «Método» y vuelve al inicio. Comprueba que la hoja aparece al salir la portada, deja libres las casillas de hábitos y queda fuera del recorrido de Tab cuando está oculta.
- Recorre los enlaces con Tab y Mayús + Tab. Comprueba el foco de «Entrar» sobre la foto, el fondo marfil y el verde, también al cruzar el límite entre secciones.
- Activa los enlaces con Intro y con un toque en móvil. Comprueba los destinos y que ningún efecto quede activo al soltar.
- Marca «Leer 20 páginas» y desmárcalo a mitad de la apertura. Comprueba que la flor se cierra sin saltos y que las hojas y el contador permanecen en su sitio.
- Activa la preferencia del sistema para reducir el movimiento. Comprueba que siguen visibles el foco y los cambios de estado, sin desplazamientos de flechas, paralaje ni scroll animado.
