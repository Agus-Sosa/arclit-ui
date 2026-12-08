# Arclit

Componentes de interfaz para React con una idea simple: **la luz marca lo que importa**.

Todo está apagado y oscuro, salvo lo que está activo, elegido o importante. Ahí la luz sube desde abajo, y el borde se enciende con un **arco de luz**. No hay anillos de foco ni sombras duras: el foco, la selección y el hover se resuelven con luz.

> Estado: en desarrollo. Todavía no está publicado en npm y no hay una versión estable.

## Vista general

![Todos los componentes de Arclit, en la página de resumen](docs/capturas/resumen-completo.png)

## Qué tiene

| Grupo | Componentes |
|---|---|
| **Entrada** | Botón, Campo, Área de texto, Casilla, Opciones, Interruptor, Deslizador, Menú desplegable |
| **Contenido** | Acordeón, Alerta, Avatar, Esqueleto, Separador, Tabla, Tecla, Insignia, Tarjeta, Progreso, Cargando |
| **Superposiciones** | Modal, Panel lateral, Tooltip, Aviso |
| **Navegación** | Isla dinámica, Dock inferior, Barra superior, Barra lateral, Pestañas, Migas, Paginación, Pasos |

Cada componente tiene su página en el sitio de documentación, con todas sus formas y estados, y una sección "Cómo se comporta" que explica el teclado, el foco y la accesibilidad.

## Cómo está pensado

- **Un paquete que se importa:** `import { Button } from 'arclit'`, con los estilos en `arclit/styles.css`. Cada componente es un archivo `.jsx` y su `.css`, sin dependencias ocultas.
- **Se personaliza de tres formas:** props (`variant`, `size`, `shape`), `style` y `className`, y variables de CSS como `--glow`.
- **Temas con variables de CSS:** la luz (`--glow`), las bases, el relleno y el arco salen de unas pocas variables en `src/index.css`.
- **Accesibilidad primero:** donde existe un elemento nativo, se usa (`<dialog>`, `<input type="checkbox">`, `<fieldset>`). El teclado, el foco y los lectores de pantalla funcionan solos; lo que se dibuja es la luz.
- **Movimiento respetuoso:** todas las animaciones se apagan con `prefers-reduced-motion`.
- **Cada paquete lleva un sello:** un hash corto (SHA-256) del contenido de sus archivos, visible en su página.

## Probarlo localmente

Necesitás [Node.js](https://nodejs.org) y [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Se abre el sitio de documentación en `http://localhost:5173`. Otros comandos:

```bash
pnpm build       # genera la versión de producción del sitio en dist/
pnpm preview     # sirve esa versión para probarla
pnpm build:lib   # genera el paquete en dist-lib/
```

## Estructura

```
src/
  ui/          componentes (cada uno: Nombre.jsx + nombre.css)
  nav/         componentes de navegación, uno por carpeta
  pages/       el sitio de documentación
  index.css    variables de diseño y estilos base
  ui.jsx       punto de entrada que reexporta los componentes
public/
  ejemplos/    imágenes de ejemplo
```

## Cómo se hizo

El diseño y la dirección son de Agustín Sosa: la idea de la luz, el estilo del arco, qué componentes hacen falta y qué se ve mal o se siente raro. El código lo escribió Claude (Anthropic) a partir de esas indicaciones, y las pruebas se hicieron en navegadores reales (Chrome y Firefox) con mouse, teclado y toques. Se cuenta acá para que quede claro qué es de cada uno.

## Hecho con

React 19 · Tailwind CSS 4 · Vite · react-router · lucide-react.

## Planeado

Todavía no existe nada de esto:

- Publicar el paquete en npm.
- Que todos los componentes acepten `style`, `className` y el resto de los atributos del elemento.
- **Sacar un componente a tu proyecto** para modificarlo a fondo, y saber si lo tocaste o volver al original, comparando el hash (con Sigil, mi sistema de versiones).
- Tema claro.

## Licencia

Sin definir todavía.
