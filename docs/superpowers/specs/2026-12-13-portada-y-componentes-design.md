# Arclit: portada con imágenes, componentes nuevos y ejemplos rehechos

Fecha: 2026-12-13. Estado: borrador para aprobar. Nada de esto está construido.

## Intención y por qué

La portada actual es un título, una frase y el comando de instalación. No da un motivo para usar Arclit, y lo que lo distingue (un solo valor cambia toda la luz) queda al final de la home. Los cuatro ejemplos completos (Landing, Tablero, Ajustes, Agenda) se ven prolijos pero planos: repiten el mismo molde (tarjeta con cifra y mini-gráfico, tabla, tarjetas de texto) y no muestran lo que Arclit puede hacer.

Agustín prefiere demos que tarden más pero queden bien hechas, y sumar componentes si hacen falta. Dijo que no a una demo interactiva en vivo porque es demasiado trabajo: la portada muestra **imágenes**.

## Objetivos

- Que alguien que llega a la home entienda en pocos segundos por qué usar Arclit y vea algo que quiera tener.
- Que cada ejemplo muestre una combinación distinta de componentes y se note la identidad (luz sobre lo activo), no solo oscuro con tarjetas.
- Sumar los componentes que hacen que una demo parezca un producto real.

## No objetivos

- Demo interactiva en vivo ni selector de color en la portada.
- Subida de archivos (Dropzone): queda para después.
- Publicar el paquete en npm (lo hace Agustín, no este trabajo).
- Rediseñar los componentes existentes ni cambiar la dirección visual acordada (luz interior oscura con arco de luz, violeta #4E31AA / #7C3AED / #C4B5FD).

## Anti-objetivos (sería un fracaso aunque funcione)

- Gráficos que se vean como los de cualquier librería genérica y rompan la identidad.
- Sumar una dependencia de gráficos: Arclit hoy solo tiene peer dependencies de React, lucide-react y router.
- Capturas que muestren datos o marcas reales de terceros.
- Componentes sin documentación, manifiesto o soporte de teclado.

## Restricciones (de cómo está hecho hoy)

- React 19, Tailwind 4, Vite 8. Sin librerías de gráficos: el sparkline de `Stat` ya es SVG a mano (curva Catmull-Rom a Bézier, el pasado apagado y el último punto encendido). Los gráficos nuevos siguen ese criterio.
- Cada componente: `src/ui/<Nombre>.jsx` + `src/ui/<nombre>.css` en `@layer components`, exportado desde `src/ui.jsx`, con tokens de radio (`--r-lg/--r-md/--r-sm`), acepta `className`, `style` y props extra.
- Cada componente lleva su página en `src/pages/docs/`, su ruta en `src/App.jsx`, y su manifiesto (`node scripts/build-registry.mjs`; hoy son 33 manifiestos).
- Accesibilidad: teclado completo, foco visible, `prefers-reduced-motion`, texto alternativo en gráficos (como `trendLabel` en `Stat`).
- Textos en español rioplatense (voseo).
- Capturas: `pnpm build` y `pnpm capture:hero <pagina>` generan `src/assets/hero-<pagina>.webp`.
- Ojo con una trampa conocida: backticks anidados dentro de `code={`...`}` rompen el build; usar concatenación de strings.

## Enfoques considerados (para la portada)

1. **Demo en vivo con selector de color.** Muestra la idea central en dos segundos, pero implica mantener una pantalla interactiva compleja en el hero. **Descartada por Agustín**: demasiado trabajo.
2. **Collage estático de piezas** al lado del título. Rápido, pero se parece a la galería de componentes que ya existe más abajo y convence menos.
3. **Una imagen fuerte de un ejemplo rehecho** (con gráficos, paleta de comandos y feed visibles), más un texto que diga por qué usarlo. **Elegida como dirección**: es el camino que Agustín pidió (imágenes) y reutiliza el trabajo de los ejemplos.

Pendiente a mostrarle antes de fijarlo: cuál ejemplo va en el hero (mi propuesta: el Tablero rehecho) y cómo se escribe el mensaje de valor.

## Plan en tres partes (en este orden, con revisión de Agustín entre cada una)

### Parte 1: componentes nuevos

Orden de prioridad, uno por vez:

1. **Gráficos** (barras, líneas, dona): SVG propio, sin dependencias, el valor "actual" resaltado con luz y el resto apagado; `label` para lectores de pantalla; tooltip con el valor al pasar o enfocar.
2. **CommandPalette** (⌘K): ya existe una paleta de búsqueda en el sitio (`src/pages/docs/SearchPalette.jsx` con su CSS, abierta con Ctrl/Cmd+K). Primero comprobar qué se puede extraer y generalizar (grupos, ítems, atajos con `Kbd`, estado vacío), en lugar de escribirla de cero. Corrijo lo que dije antes: la paleta no falta, falta como componente de la librería.
3. **ActivityFeed / Timeline**: lista cronológica con avatar o ícono, texto, hora y un punto encendido en lo más reciente.
4. **Popover y Combobox**: Popover genérico anclado a un elemento; Combobox como selector con búsqueda (hoy `Select` no filtra).
5. **EmptyState**: ícono, título, texto y acción.

Hecho cuando: cada componente tiene su `.jsx`, `.css`, página de docs con ejemplos, ruta, manifiesto regenerado, uso con teclado probado, y `pnpm build` y `pnpm build:lib` pasan.

### Parte 2: rehacer los ejemplos

Usar las piezas nuevas para que cada ejemplo sea distinto de los otros: el Tablero con gráficos y feed, la Landing con una sección de producto que no sea solo tarjetas, la Agenda con paleta de comandos, Ajustes con Combobox y Popover donde corresponda. Regenerar las cuatro capturas. Hecho cuando: ninguna página repite el mismo molde de las otras y las capturas se ven bien en la galería de la home.

### Parte 3: portada nueva

Título y texto que expliquen el motivo para usar Arclit (la luz sobre lo activo, un valor cambia el color de todo, accesible por teclado), la imagen fuerte del ejemplo elegido, el comando de instalación y el enlace a los componentes. Mover la sección "un valor cambia toda la luz" más arriba. Hecho cuando: se ve completa en 1440, 800 y 390 de ancho, sin scroll horizontal ni errores de consola.

## Lo que queda a criterio de quien construye

- Nombres de props de cada componente (siguiendo el estilo de `Stat` y `Table`).
- Detalles visuales finos de cada gráfico dentro de la identidad existente.
- Datos de ejemplo de las demos (inventados, sin marcas reales).

## Cómo se verifica

Tests de navegador sin herramientas externas (Chrome headless por CDP, como en los trabajos anteriores) para: teclado y foco de cada componente, ausencia de errores de consola, anchos de 1440/800/390. No verificado hasta ahora y a tener en cuenta: lector de pantalla real, páginas de ejemplo en teléfono y el menú móvil del header.

## Riesgos

- Es trabajo grande: cinco componentes más cuatro ejemplos. Por eso se hace por partes y con revisión entre cada una.
- El tamaño de la librería crece; vigilar que `pnpm build:lib` no engorde de más.
- Queda abierto si el contador "39 componentes" (escrito a mano en `SiteHeader.jsx`) sigue correcto al sumar los nuevos.
