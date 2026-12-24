<p align="center">
  <a href="https://agus-sosa.github.io/arclit-ui/"><img src="https://raw.githubusercontent.com/Agus-Sosa/arclit-ui/main/docs/images/hero-en.webp" alt="Arclit home page: a ring of violet light around a switch, chat bubbles, a rating and a progress bar" width="100%" /></a>
</p>

<h1 align="center">Arclit</h1>

<p align="center">React components where <strong>light shows what matters</strong>.</p>

<p align="center">
  <a href="https://agus-sosa.github.io/arclit-ui/"><strong>Website</strong></a> ·
  <a href="https://agus-sosa.github.io/arclit-ui/#/componentes">Components</a> ·
  <a href="https://agus-sosa.github.io/arclit-ui/#/ejemplos">Examples</a> ·
  <a href="README.es.md">Español</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/arclit"><img src="https://img.shields.io/npm/v/arclit?color=4E31AA&label=npm" alt="npm" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4E31AA" alt="MIT" /></a>
  <img src="https://img.shields.io/badge/React-19-4E31AA" alt="React 19" />
</p>

Everything is dark and quiet, except what is active, chosen or important. There, the light rises from below and the edge turns on.

> In development: the API may change between versions.

## Install

```bash
npm install arclit react react-dom lucide-react
```

```jsx
// in your entry file (main.jsx)
import 'arclit/styles.css'

// in any component
import { Button } from 'arclit'

<Button variant="glow">Save</Button>
```

- It needs **React 19**. Tailwind is not required.
- Navigation comes from `arclit/nav`, and it also needs `react-router-dom`.
- The fonts (`arclit/fonts.css`) and the lit background (`arclit/page.css`) are optional.

<details>
<summary>If your project already has Tailwind or its own base styles</summary>

Import `arclit/styles.css` **before** your own CSS. It brings no reset and no Tailwind theme variables, and your classes always win over its own. Arclit defines `--bg`, `--fg`, `--muted`, `--line`, `--surface`, `--float` and `--glow` on `:root`: if you already use one of them for something else, rename yours.

</details>

## Components

<p align="center">
  <a href="https://agus-sosa.github.io/arclit-ui/#/componentes"><img src="https://raw.githubusercontent.com/Agus-Sosa/arclit-ui/main/docs/images/components-en.webp" alt="Some of the components: calendar, buttons, segmented control, plan card, range slider, chips, alert, chat bubbles, verification code and rating" width="100%" /></a>
</p>

| Group | Components |
|---|---|
| **Input** | [Button](https://agus-sosa.github.io/arclit-ui/#/componentes/boton) · [Field](https://agus-sosa.github.io/arclit-ui/#/componentes/campo) · [Textarea](https://agus-sosa.github.io/arclit-ui/#/componentes/area-de-texto) · [Checkbox](https://agus-sosa.github.io/arclit-ui/#/componentes/casilla) · [Options](https://agus-sosa.github.io/arclit-ui/#/componentes/opciones) · [Switch](https://agus-sosa.github.io/arclit-ui/#/componentes/interruptor) · [Slider](https://agus-sosa.github.io/arclit-ui/#/componentes/deslizador) · [Calendar](https://agus-sosa.github.io/arclit-ui/#/componentes/calendario) · [Date field](https://agus-sosa.github.io/arclit-ui/#/componentes/campo-de-fecha) · [Select](https://agus-sosa.github.io/arclit-ui/#/componentes/selector) · [Number field](https://agus-sosa.github.io/arclit-ui/#/componentes/campo-numerico) · [Segmented control](https://agus-sosa.github.io/arclit-ui/#/componentes/control-segmentado) · [Range slider](https://agus-sosa.github.io/arclit-ui/#/componentes/deslizador-de-rango) · [Verification code](https://agus-sosa.github.io/arclit-ui/#/componentes/codigo-de-verificacion) · [File upload](https://agus-sosa.github.io/arclit-ui/#/componentes/subida-de-archivos) · [Rating](https://agus-sosa.github.io/arclit-ui/#/componentes/puntuacion) · [Dropdown menu](https://agus-sosa.github.io/arclit-ui/#/componentes/menu) |
| **Content** | [Accordion](https://agus-sosa.github.io/arclit-ui/#/componentes/acordeon) · [Alert](https://agus-sosa.github.io/arclit-ui/#/componentes/alerta) · [Avatar](https://agus-sosa.github.io/arclit-ui/#/componentes/avatar) · [Skeleton](https://agus-sosa.github.io/arclit-ui/#/componentes/esqueleto) · [Divider](https://agus-sosa.github.io/arclit-ui/#/componentes/separador) · [Table](https://agus-sosa.github.io/arclit-ui/#/componentes/tabla) · [Key](https://agus-sosa.github.io/arclit-ui/#/componentes/tecla) · [Badge](https://agus-sosa.github.io/arclit-ui/#/componentes/insignia) · [Chip](https://agus-sosa.github.io/arclit-ui/#/componentes/etiqueta) · [Card](https://agus-sosa.github.io/arclit-ui/#/componentes/tarjeta) · [Carousel](https://agus-sosa.github.io/arclit-ui/#/componentes/carrusel) · [Image panels](https://agus-sosa.github.io/arclit-ui/#/componentes/paneles-de-imagenes) · [Testimonial](https://agus-sosa.github.io/arclit-ui/#/componentes/testimonio) · [Timeline](https://agus-sosa.github.io/arclit-ui/#/componentes/linea-de-tiempo) · [Chat bubbles](https://agus-sosa.github.io/arclit-ui/#/componentes/burbujas-de-chat) · [Plan card](https://agus-sosa.github.io/arclit-ui/#/componentes/tarjeta-de-plan) · [Stat](https://agus-sosa.github.io/arclit-ui/#/componentes/cifra) · [Charts](https://agus-sosa.github.io/arclit-ui/#/componentes/graficos) · [Activity](https://agus-sosa.github.io/arclit-ui/#/componentes/actividad) · [Empty state](https://agus-sosa.github.io/arclit-ui/#/componentes/estado-vacio) · [Footer](https://agus-sosa.github.io/arclit-ui/#/componentes/pie-de-pagina) · [Light arc](https://agus-sosa.github.io/arclit-ui/#/componentes/arco-de-luz) · [Progress](https://agus-sosa.github.io/arclit-ui/#/componentes/progreso) · [Loading](https://agus-sosa.github.io/arclit-ui/#/componentes/cargando) |
| **Overlays** | [Modal](https://agus-sosa.github.io/arclit-ui/#/componentes/modal) · [Drawer](https://agus-sosa.github.io/arclit-ui/#/componentes/panel) · [Tooltip](https://agus-sosa.github.io/arclit-ui/#/componentes/tooltip) · [Toast](https://agus-sosa.github.io/arclit-ui/#/componentes/aviso) · [Command palette](https://agus-sosa.github.io/arclit-ui/#/componentes/paleta-de-comandos) · [Popover](https://agus-sosa.github.io/arclit-ui/#/componentes/popover) · [Tour](https://agus-sosa.github.io/arclit-ui/#/componentes/recorrido) · [Combobox](https://agus-sosa.github.io/arclit-ui/#/componentes/campo-con-busqueda) |
| **Navigation** | [Dynamic island](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/isla) · [Bottom dock](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/dock) · [Navbar](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/barra-superior) · [Sidebar](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/barra-lateral) · [Bottom bar](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/barra-inferior) · [Tabs](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/pestanas) · [Breadcrumbs](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/migas) · [Pagination](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/paginacion) · [Steps](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/pasos) |

Each one has its own page, with its variants, its code and how it behaves with the keyboard and with a screen reader.

## How it is made

- **The light means something.** It marks what is chosen, active or in focus.
- **Accessible from the start.** Where a native element exists, it is used (`<dialog>`, `<fieldset>`, `<input type="checkbox">`), and everything can be used with the keyboard.
- **Easy to change.** With props, with `className` and `style`, or with CSS variables: change `--glow` and the whole library changes color.
- **Calm.** Animations turn off with `prefers-reduced-motion`.
- **In English and Spanish.** Wrap your app in `<Language locale="en">` to get the built-in texts in English.

## Run it locally

You need [Node.js](https://nodejs.org) and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev              # the documentation site
pnpm test             # the tests
pnpm build            # the site, in dist/
pnpm build:lib        # the package, in dist-lib/
pnpm capture:readme   # the pictures of this page (after pnpm build)
```

```
src/ui/       the components: Name.jsx + name.css
src/nav/      navigation, one folder each
src/pages/    the documentation site
test/         the tests
```

## Who made it

The design and the direction are Agustín Sosa's: the idea of the light, the style of the arc, which components are needed and what looks wrong. The code was written by Claude (Anthropic) following that direction. It is tested by hand in Chrome; Safari and real phones are still pending.

Made with React 19, Tailwind CSS 4, Vite and lucide-react.

## License

[MIT](LICENSE) © 2026 Agustín Sosa
