# Ejemplos rehechos (Parte 2) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (Agustín eligió ejecución nativa, sin subagentes) para implementar este plan tarea por tarea. Los pasos usan casillas (`- [ ]`).

**Goal:** Rehacer las 4 páginas de ejemplo (Tablero, Landing, Agenda, Ajustes) usando los componentes nuevos de la Parte 1, de modo que ninguna repita el molde de las otras, y regenerar sus 4 capturas.

**Architecture:** Cada página es una composición de componentes de `src/ui.jsx` (nada de CSS nuevo salvo utilidades de Tailwind en la propia página). Cada una gana una "idea propia" distinta, para que no se parezcan. Las capturas salen de `pnpm capture:hero <página>` sobre la versión construida y alimentan la galería de la home.

**Tech Stack:** React 19, Tailwind 4, Vite 8, HashRouter. Componentes nuevos disponibles: `LineChart`, `BarChart`, `DonutChart`, `CommandPalette`, `ActivityFeed`, `Popover`, `Combobox`, `EmptyState`.

**Spec:** `docs/superpowers/specs/2026-12-13-portada-y-componentes-design.md` (sección "Parte 2: rehacer los ejemplos"). Hecho cuando: ninguna página repite el molde de las otras y las capturas se ven bien en la galería de la home.

## Global Constraints

- Voseo rioplatense en todo texto visible; datos de ejemplo inventados (no reales), en español.
- Solo componentes de Arclit (`../../ui.jsx`, `../../nav/...`); sin librerías nuevas, sin CSS nuevo en archivos `.css`.
- Cada página raíz lleva `data-example` (lo usa la captura) y no tiene scroll horizontal a 1440, 800 y 390 px.
- Las capturas se hacen a 1440 px: nada abierto (ni paleta ni popover), sin animaciones a medias, y los gráficos con su estado por defecto (último punto / mayor segmento encendido).
- No tocar `src/ui/*`: si una pieza necesita un cambio, se anota como hallazgo y se resuelve con un `Ruling:` sin cambiar la librería.
- Nada se commitea ni se publica: cada paso "Commit" es una propuesta de comando para Agustín (mensajes en inglés, terminan con `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`).
- Estos son ejemplos de composición: no hay lógica pura nueva, así que no hay test automático nuevo; la prueba es `pnpm test` (sigue 35/35), `pnpm build` y la verificación en el navegador. Se dice así, no se inventa un test.

## Review Focus

- Un `Popover` dentro de una página con la barra lateral `sticky` o dentro de una `Card` con `overflow`: debe abrir completo y por encima (Popover API, capa superior).
- `Combobox` dentro de un `Popover`: la lista debe verse entera y Escape debe cerrar primero la lista y luego el popover (o ambos sin dejar el foco perdido).
- `CommandPalette` abierta con Ctrl K en una página de ejemplo no debe chocar con el Ctrl K de la documentación (las rutas `/ejemplos/*` están fuera de `DocsLayout`).
- Gráficos dentro de columnas de grilla angostas (xl y 390 px): sin etiquetas cortadas ni desborde.
- La captura debe ser idéntica entre corridas: nada de `Date.now()`, textos "ahora" ni animaciones en curso a los 2 s.

---

### Task 1: Tablero con gráficos, actividad y filtros

**Files:**
- Modify: `src/pages/examples/Tablero.jsx`

**Interfaces:**
- Consumes: `LineChart({ data, ... })`, `DonutChart({ data, ... })`, `ActivityFeed({ items, label })`, `Popover({ trigger, label, placement, children })`, `Combobox({ label, options, ... })`, `CommandPalette({ open, onClose, groups })`. Ver las firmas y la API en los comentarios de `src/ui/Charts.jsx`, `ActivityFeed.jsx`, `Popover.jsx`, `Combobox.jsx` y `CommandPalette.jsx`.
- **Idea propia:** el Tablero cuenta una historia con luz: arriba las cifras, en el medio "el rastro" (línea del avance del equipo y dona de estados) y a la derecha "la mecha" (actividad), todo con lo último encendido. Sin el calendario (queda para la Agenda).
- Produces: la página `/ejemplos/tablero` y la captura `hero-tablero.webp` (Task 5).

- [ ] **Step 1: Leer las props reales** de `LineChart`, `DonutChart`, `ActivityFeed`, `Popover`, `Combobox` y `CommandPalette` en sus archivos (los comentarios de cabecera las documentan) antes de usarlos.
- [ ] **Step 2: Rehacer la zona central de `Tablero`:** debajo de las tres `Stat`, una fila con una tarjeta "Avance del equipo" (`LineChart`, 8 semanas, con `label`/`format` según su API) y una tarjeta "Proyectos por estado" (`DonutChart`: En curso 6, En revisión 3, En pausa 2, Vence pronto 1, con `centerValue`/`centerLabel`). Debajo, la `Table` actual y a su derecha una tarjeta "Actividad" con `ActivityFeed` de 5 eventos fijos (sin "ahora"; tiempos tipo "hace 12 min"). Se quitan `Calendar` y `Alert`. Las tarjetas contenedoras usan el mismo molde que `Ajustes` (`rounded-[14px] bg-surface shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]`).
- [ ] **Step 3: Reemplazar el botón "Filtros"** de la tabla por un `Popover` (`placement="bottom-end"`) con un `Combobox` "Cliente" (los clientes de `projects`) y un `Segmented` "Estado"; el botón queda como `trigger`.
- [ ] **Step 4: Paleta de comandos:** un botón "Buscar… Ctrl K" en el encabezado (usa `Kbd`) y un `useEffect` con Ctrl/Cmd+K que abre `CommandPalette` con grupos "Ir a" (los de `demoGroups`) y "Acciones" ("Nuevo proyecto"). Elegir cierra; sin navegación real.
- [ ] **Step 5: Verificar en el navegador** (`pnpm build` y `vite preview` en un puerto libre que yo arranco y mato): sin errores de consola; Ctrl K abre y Escape cierra devolviendo el foco; el popover de Filtros abre completo y su Combobox filtra; el gráfico y la dona muestran su estado por defecto; sin scroll horizontal a 1440, 800 y 390 px.
- [ ] **Step 6: Proponer el commit:** `git commit -m "Rebuild the Tablero example with charts, activity feed and filters"`.

---

### Task 2: Landing con una sección de producto

**Files:**
- Modify: `src/pages/examples/Landing.jsx`

**Interfaces:**
- Consumes: `BarChart`, `DonutChart`, `ActivityFeed` (como en Task 1).
- **Idea propia:** la landing deja de ser una pila de tarjetas iguales. Las "features" pasan a ser un cuadro de producto: a la izquierda cuatro afirmaciones en lista (ícono + frase, sin tarjetas), a la derecha un marco que muestra "el panel de Faro" con un `BarChart` de visitas por día y un `DonutChart` de fuentes de tráfico, como si fuera una captura del producto.
- Produces: la página `/ejemplos/landing` y `hero-landing.webp` (Task 5).

- [ ] **Step 1: Reemplazar la sección `features`** (la grilla de 4 tarjetas) por una grilla de dos columnas: lista de afirmaciones a la izquierda (se reutiliza el arreglo `features`, sin tarjeta) y a la derecha un marco "panel de Faro" (borde con `shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]`, cabecera con tres puntos apagados y el título "Esta semana") con `BarChart` (7 días) y `DonutChart` (Orgánico, Directo, Redes, Correo).
- [ ] **Step 2: Mantener el resto** (hero con `Field`, `Stat`, planes, preguntas, pie). Cambiar solo lo necesario para que el título de la sección diga algo que conecte con el marco ("Lo importante, en una pantalla.").
- [ ] **Step 3: Verificar en el navegador:** sin errores de consola, sin scroll horizontal a 1440, 800 y 390 px; a 390 px el marco pasa debajo de la lista; los gráficos no cortan etiquetas.
- [ ] **Step 4: Proponer el commit:** `git commit -m "Rebuild the Landing example with a product panel section"`.

---

### Task 3: Agenda con paleta de comandos y lista de espera

**Files:**
- Modify: `src/pages/examples/Agenda.jsx`

**Interfaces:**
- Consumes: `CommandPalette`, `Popover`, `Combobox`, `EmptyState`.
- **Idea propia:** la agenda se maneja con teclado: la barra superior tiene un botón "Ir a… Ctrl K" que abre la paleta con pacientes y acciones, "Nuevo turno" abre un `Popover` con un `Combobox` de pacientes, y una tarjeta "Lista de espera" vacía usa `EmptyState`, con la única acción encendida.
- Produces: la página `/ejemplos/agenda` y `hero-agenda.webp` (Task 5).

- [ ] **Step 1: Paleta:** en `actions` de la `Navbar`, un botón "Ir a…" con `Kbd` Ctrl K; atajo Ctrl/Cmd+K; `CommandPalette` con grupos "Pacientes" (los de `turns`, `hint` = hora) y "Acciones" ("Nuevo turno", "Ver semana"). Elegir un paciente solo cierra.
- [ ] **Step 2: "Nuevo turno" como `Popover`** (`placement="bottom-end"`): `Combobox` "Paciente" (los de `turns` más 3 inventados), `Combobox` "Profesional" y un botón "Reservar". Sin guardar nada real.
- [ ] **Step 3: Lista de espera:** debajo de "Profesionales", una tarjeta con `EmptyState` (ícono `Clock3` o similar, título "Nadie en lista de espera", frase corta y acción "Agregar paciente"). Con la captura, esa es la única acción encendida de la columna izquierda.
- [ ] **Step 4: Verificar en el navegador:** Ctrl K abre y Escape cierra con el foco de vuelta; el popover abre completo con la lista del `Combobox` visible; sin errores de consola; sin scroll horizontal a 1440, 800 y 390 px.
- [ ] **Step 5: Proponer el commit:** `git commit -m "Rebuild the Agenda example with command palette and waiting list"`.

---

### Task 4: Ajustes con búsqueda, plan y claves

**Files:**
- Modify: `src/pages/examples/Ajustes.jsx`

**Interfaces:**
- Consumes: `Combobox`, `Popover`, `EmptyState`.
- **Idea propia:** Ajustes deja de ser solo formularios: la zona horaria pasa a ser un `Combobox` (con muchas zonas, buscable), "Tu plan" gana un `Popover` "¿Qué incluye?" y aparece una tarjeta "Claves de acceso" vacía con `EmptyState` y una única acción encendida.
- Produces: la página `/ejemplos/ajustes` y `hero-ajustes.webp` (Task 5).

- [ ] **Step 1: Zona horaria:** reemplazar el `Select` de zona horaria por `Combobox` con unas 12 zonas (`zones` ampliado, `defaultValue="ba"`); `Idioma` sigue siendo `Select`.
- [ ] **Step 2: Plan:** junto a "Tu plan", un `Popover` (`trigger` = botón `ghost` "¿Qué incluye?") con una lista corta de lo que incluye el plan Equipo.
- [ ] **Step 3: Claves de acceso:** nueva `Card` "Claves de acceso" (descripción "Para conectar Faro con tus herramientas.") con `EmptyState` (ícono `KeyRound`, título "Todavía no creaste claves", acción "Crear una clave"). Va en la columna derecha, debajo de "Tu plan".
- [ ] **Step 4: Verificar en el navegador:** el `Combobox` de zona filtra ("mad" encuentra Madrid) y elige con Enter; el popover del plan abre completo; sin errores de consola; sin scroll horizontal a 1440, 800 y 390 px.
- [ ] **Step 5: Proponer el commit:** `git commit -m "Rebuild the Ajustes example with a searchable time zone, plan popover and empty keys card"`.

---

### Task 5: Capturas, galería y pasada final

**Files:**
- Modify (generados): `src/assets/hero-tablero.webp`, `hero-landing.webp`, `hero-agenda.webp`, `hero-ajustes.webp`
- Revisar (sin cambiar salvo hallazgo): `src/pages/Home.jsx` (galería de ejemplos)

**Interfaces:**
- Consumes: las 4 páginas de las tareas 1–4; `scripts/capture-hero.mjs` (usa `google-chrome`, o `CHROME=chromium`; abre `vite preview` en el puerto 4791 y Chrome en el 9791, y los cierra al terminar).
- Produces: las 4 capturas nuevas, que usa la home.

- [ ] **Step 1: Construir y comprobar Chrome:** `pnpm build` y `command -v google-chrome chromium` (si no hay ninguno, parar y avisar a Agustín: es un bloqueo real).
- [ ] **Step 2: Capturar las cuatro:** `pnpm capture:hero landing`, `tablero`, `agenda` y `ajustes`, una por una; el script crea y mata sus propios procesos. Esperado: cada una escribe su `.webp` sin error.
- [ ] **Step 3: Mirar cada captura** (herramienta de lectura de imágenes): nada abierto, sin contenido cortado, gráficos en su estado por defecto. Una captura mala se arregla en su página y se repite.
- [ ] **Step 4: Galería de la home:** en el navegador, `/` muestra las 4 capturas nuevas, nítidas y sin deformarse, sin errores de consola.
- [ ] **Step 5: Pasada final:** `pnpm test` (35/35), `pnpm build`, `pnpm build:lib`, `pnpm build:registry` sin errores; las 4 páginas sin errores de consola ni scroll horizontal a 1440, 800 y 390 px.
- [ ] **Step 6: Proponer el commit:** `git commit -m "Regenerate the example captures"`.
