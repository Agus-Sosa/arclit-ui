<p align="center">
  <a href="https://agus-sosa.github.io/arclit-ui/"><img src="https://raw.githubusercontent.com/Agus-Sosa/arclit-ui/main/docs/images/hero-es.webp" alt="Portada de Arclit: un aro de luz violeta alrededor de un interruptor, burbujas de chat, una puntuación y una barra de progreso" width="100%" /></a>
</p>

<h1 align="center">Arclit</h1>

<p align="center">Componentes de React donde <strong>la luz marca lo que importa</strong>.</p>

<p align="center">
  <a href="https://agus-sosa.github.io/arclit-ui/"><strong>Sitio</strong></a> ·
  <a href="https://agus-sosa.github.io/arclit-ui/#/componentes">Componentes</a> ·
  <a href="https://agus-sosa.github.io/arclit-ui/#/ejemplos">Ejemplos</a> ·
  <a href="README.md">English</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/arclit"><img src="https://img.shields.io/npm/v/arclit?color=4E31AA&label=npm" alt="npm" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4E31AA" alt="MIT" /></a>
  <img src="https://img.shields.io/badge/React-19-4E31AA" alt="React 19" />
</p>

Todo está oscuro y apagado, salvo lo que está activo, elegido o importante. Ahí la luz sube desde abajo y el borde se enciende.

> En desarrollo: la API puede cambiar entre versiones.

## Instalar

```bash
npm install arclit react react-dom lucide-react
```

```jsx
// en tu archivo de entrada (main.jsx)
import 'arclit/styles.css'

// en cualquier componente
import { Button } from 'arclit'

<Button variant="glow">Guardar</Button>
```

- Necesita **React 19**. Tailwind no hace falta.
- La navegación se importa de `arclit/nav`, y además necesita `react-router-dom`.
- Las tipografías (`arclit/fonts.css`) y el fondo con luz (`arclit/page.css`) son opcionales.

<details>
<summary>Si tu proyecto ya tiene Tailwind o estilos base propios</summary>

Importá `arclit/styles.css` **antes** que tu CSS. No trae reset ni variables de tema de Tailwind, y tus clases siempre pisan a las suyas. Arclit define `--bg`, `--fg`, `--muted`, `--line`, `--surface`, `--float` y `--glow` en `:root`: si ya usás alguna con otro sentido, renombrá la tuya.

</details>

## Componentes

<p align="center">
  <a href="https://agus-sosa.github.io/arclit-ui/#/componentes"><img src="https://raw.githubusercontent.com/Agus-Sosa/arclit-ui/main/docs/images/components-es.webp" alt="Algunos de los componentes: calendario, botones, control segmentado, tarjeta de plan, deslizador de rango, etiquetas, alerta, burbujas de chat, código de verificación y puntuación" width="100%" /></a>
</p>

| Grupo | Componentes |
|---|---|
| **Entrada** | [Botón](https://agus-sosa.github.io/arclit-ui/#/componentes/boton) · [Campo](https://agus-sosa.github.io/arclit-ui/#/componentes/campo) · [Área de texto](https://agus-sosa.github.io/arclit-ui/#/componentes/area-de-texto) · [Casilla](https://agus-sosa.github.io/arclit-ui/#/componentes/casilla) · [Opciones](https://agus-sosa.github.io/arclit-ui/#/componentes/opciones) · [Interruptor](https://agus-sosa.github.io/arclit-ui/#/componentes/interruptor) · [Deslizador](https://agus-sosa.github.io/arclit-ui/#/componentes/deslizador) · [Calendario](https://agus-sosa.github.io/arclit-ui/#/componentes/calendario) · [Campo de fecha](https://agus-sosa.github.io/arclit-ui/#/componentes/campo-de-fecha) · [Selector](https://agus-sosa.github.io/arclit-ui/#/componentes/selector) · [Campo numérico](https://agus-sosa.github.io/arclit-ui/#/componentes/campo-numerico) · [Control segmentado](https://agus-sosa.github.io/arclit-ui/#/componentes/control-segmentado) · [Deslizador de rango](https://agus-sosa.github.io/arclit-ui/#/componentes/deslizador-de-rango) · [Código de verificación](https://agus-sosa.github.io/arclit-ui/#/componentes/codigo-de-verificacion) · [Subida de archivos](https://agus-sosa.github.io/arclit-ui/#/componentes/subida-de-archivos) · [Puntuación](https://agus-sosa.github.io/arclit-ui/#/componentes/puntuacion) · [Menú desplegable](https://agus-sosa.github.io/arclit-ui/#/componentes/menu) |
| **Contenido** | [Acordeón](https://agus-sosa.github.io/arclit-ui/#/componentes/acordeon) · [Alerta](https://agus-sosa.github.io/arclit-ui/#/componentes/alerta) · [Avatar](https://agus-sosa.github.io/arclit-ui/#/componentes/avatar) · [Esqueleto](https://agus-sosa.github.io/arclit-ui/#/componentes/esqueleto) · [Separador](https://agus-sosa.github.io/arclit-ui/#/componentes/separador) · [Tabla](https://agus-sosa.github.io/arclit-ui/#/componentes/tabla) · [Tecla](https://agus-sosa.github.io/arclit-ui/#/componentes/tecla) · [Insignia](https://agus-sosa.github.io/arclit-ui/#/componentes/insignia) · [Etiqueta](https://agus-sosa.github.io/arclit-ui/#/componentes/etiqueta) · [Tarjeta](https://agus-sosa.github.io/arclit-ui/#/componentes/tarjeta) · [Carrusel](https://agus-sosa.github.io/arclit-ui/#/componentes/carrusel) · [Paneles de imágenes](https://agus-sosa.github.io/arclit-ui/#/componentes/paneles-de-imagenes) · [Testimonio](https://agus-sosa.github.io/arclit-ui/#/componentes/testimonio) · [Línea de tiempo](https://agus-sosa.github.io/arclit-ui/#/componentes/linea-de-tiempo) · [Burbujas de chat](https://agus-sosa.github.io/arclit-ui/#/componentes/burbujas-de-chat) · [Tarjeta de plan](https://agus-sosa.github.io/arclit-ui/#/componentes/tarjeta-de-plan) · [Cifra](https://agus-sosa.github.io/arclit-ui/#/componentes/cifra) · [Gráficos](https://agus-sosa.github.io/arclit-ui/#/componentes/graficos) · [Actividad](https://agus-sosa.github.io/arclit-ui/#/componentes/actividad) · [Estado vacío](https://agus-sosa.github.io/arclit-ui/#/componentes/estado-vacio) · [Pie de página](https://agus-sosa.github.io/arclit-ui/#/componentes/pie-de-pagina) · [Arco de luz](https://agus-sosa.github.io/arclit-ui/#/componentes/arco-de-luz) · [Progreso](https://agus-sosa.github.io/arclit-ui/#/componentes/progreso) · [Cargando](https://agus-sosa.github.io/arclit-ui/#/componentes/cargando) |
| **Superposiciones** | [Modal](https://agus-sosa.github.io/arclit-ui/#/componentes/modal) · [Panel lateral](https://agus-sosa.github.io/arclit-ui/#/componentes/panel) · [Tooltip](https://agus-sosa.github.io/arclit-ui/#/componentes/tooltip) · [Aviso](https://agus-sosa.github.io/arclit-ui/#/componentes/aviso) · [Paleta de comandos](https://agus-sosa.github.io/arclit-ui/#/componentes/paleta-de-comandos) · [Popover](https://agus-sosa.github.io/arclit-ui/#/componentes/popover) · [Recorrido](https://agus-sosa.github.io/arclit-ui/#/componentes/recorrido) · [Campo con búsqueda](https://agus-sosa.github.io/arclit-ui/#/componentes/campo-con-busqueda) |
| **Navegación** | [Isla dinámica](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/isla) · [Dock inferior](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/dock) · [Barra superior](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/barra-superior) · [Barra lateral](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/barra-lateral) · [Barra inferior](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/barra-inferior) · [Pestañas](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/pestanas) · [Migas](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/migas) · [Paginación](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/paginacion) · [Pasos](https://agus-sosa.github.io/arclit-ui/#/componentes/navegacion/pasos) |

Cada uno tiene su página, con sus formas, su código y cómo se comporta con el teclado y con un lector de pantalla.

## Cómo está pensado

- **La luz dice algo.** Marca lo elegido, lo activo o lo que tiene el foco.
- **Accesible desde el principio.** Donde existe un elemento nativo, se usa (`<dialog>`, `<fieldset>`, `<input type="checkbox">`), y todo se puede usar con el teclado.
- **Fácil de cambiar.** Con props, con `className` y `style`, o con variables de CSS: cambiá `--glow` y cambia el color de toda la librería.
- **Tranquilo.** Las animaciones se apagan con `prefers-reduced-motion`.
- **En español y en inglés.** Los textos propios salen en español; con `<Language locale="en">` pasan a inglés.

## Probarlo localmente

Necesitás [Node.js](https://nodejs.org) y [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev              # el sitio de documentación
pnpm test             # las pruebas
pnpm build            # el sitio, en dist/
pnpm build:lib        # el paquete, en dist-lib/
pnpm capture:readme   # las imágenes de esta página (después de pnpm build)
```

```
src/ui/       los componentes: Nombre.jsx + nombre.css
src/nav/      la navegación, una carpeta cada uno
src/pages/    el sitio de documentación
test/         las pruebas
```

## Quién lo hizo

El diseño y la dirección son de Agustín Sosa: la idea de la luz, el estilo del arco, qué componentes hacen falta y qué se ve mal. El código lo escribió Claude (Anthropic) siguiendo esa dirección. Está probado a mano en Chrome; faltan Safari y celulares reales.

Hecho con React 19, Tailwind CSS 4, Vite y lucide-react.

## Licencia

[MIT](LICENSE) © 2026 Agustín Sosa
