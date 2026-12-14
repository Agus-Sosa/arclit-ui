# Componentes nuevos de Arclit: plan de implementación (Parte 1)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sumar a la librería gráficos (línea, barras, dona), paleta de comandos, feed de actividad, Popover, Combobox y estado vacío, cada uno con su documentación y manifiesto.

**Architecture:** Cada componente sigue el patrón actual de `src/ui/` (`Nombre.jsx` + `nombre.css` en `@layer components`, exportado desde `src/ui.jsx`). La lógica pura (escalas, arcos, filtrado, elección de lado) vive en helpers `.js` chicos que se prueban con `node --test` sin dependencias; el comportamiento de interfaz se verifica en Chrome headless.

**Tech Stack:** React 19, Tailwind 4, Vite 8, lucide-react (peer), SVG a mano, `node:test`.

**Spec:** `docs/superpowers/specs/2026-12-13-portada-y-componentes-design.md` (Parte 1). Las Partes 2 (ejemplos) y 3 (portada) tendrán planes aparte, después de que Agustín revise esta.

## Global Constraints

- Sin dependencias nuevas: gráficos en SVG propio, sin librería de gráficos. Solo `react`, `lucide-react` y lo que ya hay.
- Cada componente: `src/ui/<Nombre>.jsx` + `src/ui/<nombre>.css` (en minúsculas) con `@layer components`, tokens de radio `--r-lg/--r-md/--r-sm`, exportado desde `src/ui.jsx`, acepta `className`, `style` y props extra.
- Identidad: luz sobre lo activo, el resto apagado; violeta `#4E31AA` / `#7C3AED` / `#C4B5FD` y las variables `--glow` / `--glow-light` que ya existen.
- **Nada genérico (pedido de Agustín):** cada componente tiene una **idea propia de luz** (línea "Idea propia" en su tarea) que lo distingue de lo que traen las librerías conocidas. Es parte de "hecho": un componente que solo cumple la firma pero se ve como el de cualquier librería no está terminado. No hay garantía de que nadie lo haya hecho antes; el criterio es que salga de la identidad de Arclit (la luz marca lo que importa) y no de un molde.
- Accesibilidad: teclado completo, foco visible, `prefers-reduced-motion`, nombre accesible en todo (gráficos con resumen en palabras, como `trendLabel` de `Stat`).
- Textos en español rioplatense (voseo). Datos de demo inventados, sin marcas reales.
- Cada componente lleva: página en `src/pages/docs/`, import y `<Route>` en `src/App.jsx`, entrada en el menú de `src/pages/docs/DocsLayout.jsx` (cerca de la línea 36), tarjeta en `src/pages/docs/Resumen.jsx`, y manifiesto (`pnpm build:registry`).
- Trampa conocida: backticks anidados dentro de `code={`...`}` rompen el build; usar concatenación de strings.
- Verificación en navegador: `pnpm build` y `pnpm exec vite preview --port <libre>`, Chrome headless por CDP con scripts en el scratchpad (no se commitean); cerrar solo los procesos que se abrieron.
- **Nada se commitea sin que Agustín lo confirme.** El paso "Commit" de cada tarea es proponerle el comando; el mensaje va en inglés y termina con `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Review Focus

Entradas que el diseño no menciona y que más probablemente rompan algo. Cada línea tiene su prueba en la tarea indicada.

1. Gráfico con lista vacía, un solo dato, todos los valores iguales o todos en cero: no debe dar `NaN`, dividir por cero ni quedar en blanco sin explicación (Tareas 1, 2 y 3).
2. Barras con valores negativos: crecen hacia abajo desde la línea del cero (Tarea 2).
3. Paleta y Combobox: búsqueda con tildes y mayúsculas ("accion" encuentra "Acción"), sin resultados, y el foco vuelve a donde estaba al cerrar (Tareas 1, 4 y 7).
4. Popover cerca del borde de la ventana, dentro de un `<dialog>` modal, y con Escape: se abre del lado que tiene lugar, se ve dentro del modal y devuelve el foco al botón (Tarea 6).
5. Feed con 0 ítems y con textos largos sin espacios: muestra el estado vacío o no rompe el ancho (Tarea 5).

---

### Task 1: Helpers compartidos, registro y `pnpm test`

**Files:**
- Create: `src/ui/plain.js`, `src/ui/chartMath.js`, `src/ui/placement.js`
- Create: `test/plain.test.js`, `test/chartMath.test.js`, `test/placement.test.js`
- Modify: `src/ui/Stat.jsx` (usa `smoothPath`), `scripts/build-registry.mjs` (helpers), `package.json` (script `test`)

**Interfaces:**
- Produces:
  - `highlightMatch(text: string, query: string): { text: string; match: boolean }[]` — parte `text` en tramos y marca cuáles coinciden con la búsqueda (sin tildes ni mayúsculas, pero devolviendo el texto original). Búsqueda vacía o sin coincidencia devuelve un solo tramo con `match: false`. Lo usan la paleta y el Combobox para encender las letras que coinciden.
  - `plain(text: string): string` — sin tildes ni mayúsculas (la misma regla que `plain` de `Table.jsx` y de `SearchPalette.jsx`).
  - `matchOptions(options: {label: string}[], query: string): typeof options` — filtra por `plain`; los que empiezan con la búsqueda van primero; búsqueda vacía devuelve todos.
  - `smoothPath(points: [number, number][]): string` — la misma curva (Catmull-Rom a Bézier) que hoy arma `trace` en `Stat.jsx`.
  - `scaleLinear(domain: [number, number], range: [number, number]): (v: number) => number` — si el dominio tiene largo cero devuelve el punto medio del rango.
  - `niceMax(max: number): number` — redondea hacia arriba a 1, 2, 5 o 10 por potencia de diez; `niceMax(0)` y valores no finitos devuelven `1`.
  - `donutArcs(values: number[]): { start: number; end: number; fraction: number }[]` — ángulos en vueltas de 0 a 1; los negativos cuentan como 0; si el total es 0 devuelve `[]`.
  - `pickSide(args: { below: number; above: number; needed: number; preferred: 'bottom' | 'top' }): 'bottom' | 'top'` — el preferido si hay lugar; si no, el lado con más lugar.

- [ ] **Step 1: Escribir los tests que fallan** (`node:test` y `node:assert`, como en el proyecto Sigil). Casos: `plain("Acción")` es `"accion"`; `matchOptions` con "accion" encuentra "Acción" y pone primero al que empieza igual; `smoothPath` de `[[0,10],[50,0],[100,10]]` devuelve una cadena que empieza con `"M 0 10 C"` y es idéntica a la que hoy produce `trace` de `Stat.jsx` para los mismos puntos (calcular esa cadena ejecutando el código actual y fijarla en el test); `scaleLinear([5,5],[0,100])(5)` es `50`; `niceMax(0)` es `1`, `niceMax(7)` es `10`, `niceMax(130)` es `200`; `donutArcs([])` y `donutArcs([0,0])` son `[]`; `donutArcs([1,1])` da dos arcos de fracción `0.5` que terminan en `1`; `pickSide({below:50,above:300,needed:200,preferred:'bottom'})` es `'top'`; `highlightMatch("Acción rápida", "accion")` devuelve `[{text:"Acción",match:true},{text:" rápida",match:false}]`.
- [ ] **Step 2: Agregar `"test": "node --test"` a `package.json` y correr `pnpm test`.** Debe fallar porque los helpers no existen.
- [ ] **Step 3: Implementar los helpers** con las firmas de arriba. `smoothPath` se mueve desde `Stat.jsx`; `Stat.jsx` pasa a importarla y no cambia su salida.
- [ ] **Step 4: `pnpm test` pasa y `pnpm build` termina sin errores.** Comprobar a ojo en `/componentes/cifra` que la curva del sparkline se ve igual que antes.
- [ ] **Step 5: En `scripts/build-registry.mjs`, tratar como helper a todo `src/ui/*.js`** (hoy solo `cx.js`): genera su manifiesto igual que `cx` (sin `needsTailwind`) y se copia a `registry/components`. Un componente que importa `./plain.js` lo lista en `requires` con el nombre `plain`. Correr `pnpm build:registry`: no debe haber `requires` que apunten a un manifiesto inexistente (revisarlo con un `node -e` que recorra `registry/manifests`).
- [ ] **Step 6: Proponer el commit a Agustín:** `git add src/ui/plain.js src/ui/chartMath.js src/ui/placement.js test src/ui/Stat.jsx scripts/build-registry.mjs package.json registry` y `git commit -m "Add shared helpers, helper manifests and a test script"`.

### Task 2: LineChart y BarChart

**Files:**
- Create: `src/ui/Charts.jsx`, `src/ui/charts.css`, `src/pages/docs/Graficos.jsx`
- Modify: `src/ui.jsx`, `src/App.jsx`, `src/pages/docs/DocsLayout.jsx`, `src/pages/docs/Resumen.jsx`
- Test: `test/chartMath.test.js` (casos que faltan)

**Interfaces:**
- Consumes: `smoothPath`, `scaleLinear`, `niceMax` de Task 1; `cx` de `src/ui/cx.js`.
- Produces: `LineChart` y `BarChart`, ambos con `{ data: { label: string; value: number }[]; label: string; height?: number; format?: (v: number) => string; className?: string }` y `...props` al contenedor. `highlight` (índice, por defecto el último) es el punto o la barra encendidos; el resto queda apagado.
- **Idea propia (rastro de luz):** en la línea, el trazo va de apagado (el pasado) a encendido hacia el punto activo, con resplandor solo en ese punto; al mover la luz, el tramo posterior al activo se apaga. En las barras, solo la activa está encendida y las vecinas reciben un reflejo tenue en la punta (la luz se derrama).
- Comportamiento: el contenedor tiene `role="group"` y `aria-label`; el gráfico es una imagen con un resumen en palabras ("De {primero} a {último}, máximo {x} en {label}"); con el mouse encima o con las flechas izquierda/derecha (el contenedor recibe `tabIndex={0}`) la luz pasa al dato y una lectura con `aria-live="polite"` dice "{label}: {valor formateado}". Con `prefers-reduced-motion` no hay transición. Barras con valores negativos crecen hacia abajo desde la línea del cero. `data` vacío muestra el texto "Sin datos" en lugar del gráfico.

- [ ] **Step 1: Test que falla** de las partes puras que el componente usa: `scaleLinear` con dominio que incluye negativos (`[-10,10]` a `[100,0]` lleva `0` a `50`); `niceMax` de `100` es `100`. Correr `pnpm test`.
- [ ] **Step 2: Implementar `LineChart` y `BarChart`** en `Charts.jsx` con su `charts.css`; exportarlos desde `src/ui.jsx`.
- [ ] **Step 3: Página `Graficos.jsx`** con el mismo formato que `Avatar.jsx` (`PageHeader`, `Section`, `Preview`, tabla de comportamientos): secciones Línea, Barras, "Con valores negativos", "Sin datos". Ruta `graficos`, entrada de menú y tarjeta en el resumen.
- [ ] **Step 4: Verificación en el navegador.** En `/componentes/graficos`: la consola sin errores; Tab enfoca el gráfico y ←/→ mueven la luz y cambian la lectura; con `data=[]` dice "Sin datos"; con un solo dato, y con todos los valores iguales, no aparece `NaN` en ningún atributo `d`, `x`, `y`, `height` (buscarlo con `document.querySelector('svg').outerHTML.includes('NaN')` y debe dar `false`).
- [ ] **Step 5: `pnpm build`, `pnpm build:lib` y `pnpm build:registry` terminan bien.**
- [ ] **Step 6: Proponer el commit:** `git commit -m "Add LineChart and BarChart"`.

### Task 3: DonutChart

**Files:**
- Modify: `src/ui/Charts.jsx`, `src/ui/charts.css`, `src/ui.jsx`, `src/pages/docs/Graficos.jsx`

**Interfaces:**
- Consumes: `donutArcs` de Task 1.
- **Idea propia (arco de luz):** el segmento activo es un arco encendido que sobresale un poco y proyecta resplandor; los demás son aros apagados; el centro muestra el valor como una lámpara.
- Produces: `DonutChart({ data: { label: string; value: number }[]; label: string; centerValue?: string; centerLabel?: string; className?: string })`. El segmento mayor arranca encendido; con mouse o foco sobre un segmento (o sobre su fila de la leyenda) se enciende ese y el centro muestra su valor. La leyenda es una lista (`<ul>`) con color, nombre y valor, legible por lectores de pantalla. `data` vacío o con suma cero muestra "Sin datos".

- [ ] **Step 1: Test que falla:** `donutArcs([3,1])` da fracciones `0.75` y `0.25`, y el segundo arco termina en `1`; con un valor negativo mezclado (`[2,-1,2]`) ese cuenta como 0. Correr `pnpm test` (los casos nuevos no existían).
- [ ] **Step 2: Implementar `DonutChart`**, exportarlo y agregar la sección "Dona" y "Sin datos" a `Graficos.jsx`.
- [ ] **Step 3: Verificación en el navegador:** foco en una fila de la leyenda enciende su segmento; `data` con todo en cero muestra "Sin datos" y no `NaN`; consola sin errores.
- [ ] **Step 4: Builds del Step 5 de la Tarea 2.**
- [ ] **Step 5: Proponer el commit:** `git commit -m "Add DonutChart"`.

### Task 4: CommandPalette (extraída de SearchPalette)

**Files:**
- Create: `src/ui/CommandPalette.jsx`, `src/ui/commandpalette.css`, `src/ui/paletteSearch.js`, `test/paletteSearch.test.js`, `src/pages/docs/PaletaDeComandos.jsx`
- Modify: `src/pages/docs/SearchPalette.jsx` (pasa a ser un envoltorio fino), `src/pages/docs/searchPalette.css` (se mueve a `commandpalette.css`), `src/ui.jsx`, `src/App.jsx`, `DocsLayout.jsx`, `Resumen.jsx`

**Interfaces:**
- Consumes: `plain` y `highlightMatch` de Task 1.
- **Idea propia (la luz sigue lo que escribís):** las letras que coinciden se encienden y el resto del texto queda apagado; una sola luz elástica recorre los resultados, como en `Menu`.
- Produces:
  - `filterGroups(groups: { heading: string; items: { id: string; label: string; hint?: string }[] }[], query: string): typeof groups` — con búsqueda vacía devuelve todo; con texto, filtra por `plain` en `label` y `hint`, pone primero los que empiezan igual y descarta los grupos que quedan vacíos.
  - `CommandPalette({ open: boolean; onClose: () => void; groups: { heading: string; items: { id: string; label: string; hint?: string; icon?: Icon; shortcut?: string; onSelect: () => void }[] }[]; label?: string; placeholder?: string; emptyText?: string })`. Misma interacción que hoy: abre un `<dialog>` modal, flechas, Enter elige y cierra, Escape cierra, clic fuera cierra, `role="combobox"` + `aria-activedescendant`. `shortcut` se muestra con `Kbd`.

- [ ] **Step 1: Test que falla** (`paletteSearch.test.js`): "accion" encuentra el ítem "Acción"; un grupo sin coincidencias desaparece; búsqueda vacía devuelve los grupos intactos; el ítem que empieza con la búsqueda va antes que el que solo la contiene.
- [ ] **Step 2: Implementar `paletteSearch.js`.** `pnpm test` pasa.
- [ ] **Step 3: Crear `CommandPalette`** moviendo la interacción de `SearchPalette.jsx` y su CSS; sin `react-router-dom` ni `localStorage` adentro (eso queda en el envoltorio).
- [ ] **Step 4: Reescribir `SearchPalette.jsx`** como envoltorio: convierte los grupos del menú de docs a `groups` con `onSelect: () => navigate(to)` y guarda las búsquedas recientes como hoy. No debe cambiar lo que ve ni hace el usuario.
- [ ] **Step 5: Verificación en el navegador.** En la documentación: Ctrl+K abre; escribir "boton" encuentra "Botón"; una búsqueda sin coincidencias muestra el texto vacío; Escape cierra y el foco vuelve al elemento que lo tenía; elegir un resultado navega. Igual que antes del cambio.
- [ ] **Step 6: Página `PaletaDeComandos.jsx`** con una demo que se abre con un botón y con Ctrl+K, y ruta `paleta-de-comandos`.
- [ ] **Step 7: Builds, y proponer el commit:** `git commit -m "Extract CommandPalette from the docs search"`.

### Task 5: ActivityFeed

**Files:**
- Create: `src/ui/ActivityFeed.jsx`, `src/ui/activityfeed.css`, `src/pages/docs/Actividad.jsx`
- Modify: `src/ui.jsx`, `App.jsx`, `DocsLayout.jsx`, `Resumen.jsx`

**Interfaces:**
- Consumes: `Avatar` de `src/ui/Avatar.jsx`, `cx`.
- **Idea propia (la mecha):** la línea vertical está encendida hasta el evento más reciente y apagada hacia abajo; al sumarse un evento nuevo, la luz recorre la línea hasta él (con `prefers-reduced-motion` aparece directo).
- Produces: `ActivityFeed({ items: { id: string; title: string; text?: string; time: string; icon?: Icon; avatar?: { name: string; src?: string } }[]; label: string; className?: string })`. Una `<ol>` con línea vertical; el primer ítem lleva `data-latest` y un punto encendido, el resto apagado; `time` llega ya escrito ("hace 2 h"). Con `items` vacío muestra "Sin actividad todavía". Los textos largos se parten (`overflow-wrap: anywhere`).

- [ ] **Step 1: Implementar el componente y su CSS**, exportarlo y escribir la página (secciones "Con íconos", "Con personas", "Vacío").
- [ ] **Step 2: Verificación en el navegador:** con un título de 200 caracteres sin espacios el feed no genera scroll horizontal (`document.documentElement.scrollWidth <= innerWidth` a 390 px); `items=[]` muestra el texto vacío; solo el primer ítem tiene el punto encendido.
- [ ] **Step 3: Builds, y proponer el commit:** `git commit -m "Add ActivityFeed"`.

### Task 6: Popover

**Files:**
- Create: `src/ui/Popover.jsx`, `src/ui/popover.css`, `src/pages/docs/PopoverPage.jsx`
- Modify: `src/ui.jsx`, `App.jsx`, `DocsLayout.jsx`, `Resumen.jsx`

**Interfaces:**
- Consumes: `pickSide` de Task 1, `cx`.
- **Idea propia (el haz):** mientras está abierto, una línea de luz une el botón con el panel, y el panel nace desde el punto del botón (`transform-origin`), no desde el centro.
- Produces: `Popover({ trigger: (p: { ref: Ref; onClick: () => void; 'aria-expanded': boolean; 'aria-controls': string; 'aria-haspopup': 'dialog' }) => ReactNode; label: string; placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; children: ReactNode; className?: string })`. El panel es `role="dialog"` con `aria-label={label}`; se cierra con Escape (devolviendo el foco al botón) y con un clic fuera; abre del lado que tiene lugar usando `pickSide` y la medida del espacio disponible (como hace `Select.jsx` con su contenedor con scroll). No es modal.

- [ ] **Step 1: Implementar** `Popover` siguiendo el manejo de teclado y clic fuera de `Menu.jsx`; `Select.jsx` no se toca.
- [ ] **Step 2: Página `PopoverPage.jsx`:** "Básico", "Con un formulario adentro", "Dentro de un modal".
- [ ] **Step 3: Verificación en el navegador:** Escape cierra y el foco vuelve al botón; un botón pegado al borde inferior abre hacia arriba; dentro de un `Modal` el panel se ve por encima y Escape cierra solo el Popover, no el modal.
- [ ] **Step 4: Builds, y proponer el commit:** `git commit -m "Add Popover"`.

### Task 7: Combobox

**Files:**
- Create: `src/ui/Combobox.jsx`, `src/ui/combobox.css`, `src/pages/docs/CampoConBusqueda.jsx`
- Modify: `src/ui.jsx`, `App.jsx`, `DocsLayout.jsx`, `Resumen.jsx`

**Interfaces:**
- Consumes: `matchOptions` y `plain` de Task 1, `pickSide`, `cx`.
- **Idea propia (la opción que queda encendida):** al escribir se encienden las letras que coinciden (`highlightMatch`) y la mejor coincidencia queda con la luz puesta; la opción elegida deja un punto encendido en la lista.
- Produces: `Combobox({ label: string; options: { value: string; label: string; disabled?: boolean }[]; value?: string | null; defaultValue?: string | null; onChange?: (value: string) => void; placeholder?: string; emptyText?: string; name?: string; className?: string })`. Selección simple. `role="combobox"` con `aria-activedescendant`; escribir filtra con `matchOptions`; flechas, Inicio, Fin, Enter y Escape como `Select`; al elegir muestra la etiqueta elegida en el campo; `name` viaja en un `<input type="hidden">`. Sin coincidencias muestra `emptyText` (por defecto "Sin coincidencias"). Mismo estilo de luz que `Select`.

- [ ] **Step 1: Implementar** modelándolo sobre `Select.jsx` (lista, luz, apertura arriba o abajo) y la interacción de input de `SearchPalette`.
- [ ] **Step 2: Página** con "Básico", "Controlado" y "En un formulario".
- [ ] **Step 3: Verificación en el navegador:** escribir "accion" deja la opción "Acción"; una búsqueda sin coincidencias muestra el texto vacío; Enter elige y el campo muestra la etiqueta; Escape cierra sin cambiar el valor; con `value` controlado el campo refleja el valor de afuera.
- [ ] **Step 4: Builds, y proponer el commit:** `git commit -m "Add Combobox"`.

### Task 8: EmptyState y cierre de la Parte 1

**Files:**
- Create: `src/ui/EmptyState.jsx`, `src/ui/emptystate.css`, `src/pages/docs/EstadoVacio.jsx`
- Modify: `src/ui.jsx`, `App.jsx`, `DocsLayout.jsx`, `Resumen.jsx`, `src/pages/SiteHeader.jsx` (y cualquier otro lugar con el número de componentes escrito a mano)

**Interfaces:**
- **Idea propia (la lámpara apagada):** un halo dibujado en líneas y sin luz; lo único encendido de todo el estado es la acción: lo que importa.
- Produces: `EmptyState({ icon?: Icon; title: string; children?: ReactNode; action?: ReactNode; className?: string })`: ícono con halo apagado, título, texto y la acción debajo.

- [ ] **Step 1: Implementar `EmptyState`** y su página ("Básico", "Con acción").
- [ ] **Step 2: Buscar el número de componentes escrito a mano** (`grep -rn "39" src/pages`) y reemplazarlo por el conteo real. Contar con `readdirSync` de `src/ui/*.jsx` menos los de `SKIP` en `build-registry.mjs` más los de `src/nav`; anotar cómo se calculó para que Agustín lo pueda comprobar.
- [ ] **Step 3: Pasada final:** `pnpm test`, `pnpm build`, `pnpm build:lib`, `pnpm build:registry` sin errores; en el navegador, cada página nueva sin errores de consola a 1440, 800 y 390 de ancho, sin scroll horizontal.
- [ ] **Step 4: Proponer el commit:** `git commit -m "Add EmptyState and update the component count"`.
