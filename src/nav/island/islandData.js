// Datos que comparten la isla de verdad (Island.jsx) y su vista previa en la documentación.
import {
  AppWindow,
  BadgeInfo,
  ArrowLeftRight,
  BellRing,
  CircleDot,
  ChevronsUpDown,
  CircleUserRound,
  Download,
  Gauge,
  Info,
  Keyboard,
  Layers,
  ListOrdered,
  Menu as MenuIcon,
  Minus,
  PanelRight,
  MousePointerClick,
  PanelBottom,
  PanelTop,
  PanelsTopLeft,
  RectangleHorizontal,
  Route as RouteIcon,
  SlidersHorizontal,
  SquareCheck,
  Table as TableIcon,
  Tag,
  Text,
  TextCursorInput,
  ToggleRight,
} from 'lucide-react'

export const home = { to: '/', label: 'Inicio', desc: 'Qué es Arclit y cómo se instala' }

// Cada sección es una fila del menú. Al tocarla, la isla se agranda y muestra una tarjeta por página.
// - base:     el comienzo de las direcciones de la sección (así la isla sabe en cuál estás)
// - overview: dirección del resumen de la sección (si no tiene, no aparece "Ver todo")
// Para sumar una navegación nueva, se agrega una sección acá y su carpeta en src/nav/.
export const sections = [
  {
    key: 'components',
    label: 'Componentes',
    desc: 'Entrada, contenido, avisos y navegación',
    base: '/componentes',
    overview: '/componentes',
    items: [
      { to: '/componentes/instalacion', label: 'Instalación', desc: 'El comando y el color de la luz', icon: Download },
      { to: '/componentes/boton', label: 'Botón', desc: 'Entrada · circular, píldora y cuadrado', icon: MousePointerClick },
      { to: '/componentes/campo', label: 'Campo', desc: 'Entrada · foco encendido', icon: TextCursorInput },
      { to: '/componentes/area-de-texto', label: 'Área de texto', desc: 'Entrada · varias líneas', icon: Text },
      { to: '/componentes/casilla', label: 'Casilla', desc: 'Entrada · la tilde se traza con luz', icon: SquareCheck },
      { to: '/componentes/opciones', label: 'Opciones', desc: 'Entrada · una sola, con luz adentro', icon: CircleDot },
      { to: '/componentes/interruptor', label: 'Interruptor', desc: 'Entrada · la luz sube por la pista', icon: ToggleRight },
      { to: '/componentes/deslizador', label: 'Deslizador', desc: 'Entrada · pista y perilla de luz', icon: SlidersHorizontal },
      { to: '/componentes/menu', label: 'Menú desplegable', desc: 'Entrada · una luz que viaja', icon: MenuIcon },
      { to: '/componentes/acordeon', label: 'Acordeón', desc: 'Contenido · un riel de luz', icon: ChevronsUpDown },
      { to: '/componentes/alerta', label: 'Alerta', desc: 'Contenido · un mensaje en la página', icon: BadgeInfo },
      { to: '/componentes/avatar', label: 'Avatar', desc: 'Contenido · con estado de luz', icon: CircleUserRound },
      { to: '/componentes/esqueleto', label: 'Esqueleto', desc: 'Contenido · lo que todavía carga', icon: Layers },
      { to: '/componentes/separador', label: 'Separador', desc: 'Contenido · una línea que se desvanece', icon: Minus },
      { to: '/componentes/tabla', label: 'Tabla', desc: 'Contenido · ordena y elige filas', icon: TableIcon },
      { to: '/componentes/tecla', label: 'Tecla', desc: 'Contenido · un atajo de teclado', icon: Keyboard },
      { to: '/componentes/insignia', label: 'Insignia', desc: 'Contenido · luz solo en lo activo', icon: Tag },
      { to: '/componentes/tarjeta', label: 'Tarjeta', desc: 'Contenido · la luz sube al tocarla', icon: RectangleHorizontal },
      { to: '/componentes/progreso', label: 'Progreso', desc: 'Contenido · una barra con luz', icon: Gauge },
      { to: '/componentes/modal', label: 'Modal', desc: 'Superposición · fondo desenfocado', icon: AppWindow },
      { to: '/componentes/panel', label: 'Panel lateral', desc: 'Superposición · entra desde un costado', icon: PanelRight },
      { to: '/componentes/tooltip', label: 'Tooltip', desc: 'Superposición · un texto junto al elemento', icon: Info },
      { to: '/componentes/aviso', label: 'Aviso', desc: 'Superposición · se expande y se consume', icon: BellRing },
      { to: '/componentes/navegacion/isla', label: 'Isla dinámica', desc: 'Navegación · esta misma barra', icon: PanelTop },
      { to: '/componentes/navegacion/dock', label: 'Dock inferior', desc: 'Navegación · la isla, abajo', icon: PanelBottom },
      { to: '/componentes/navegacion/pestanas', label: 'Pestañas con luz', desc: 'Navegación · la luz se desliza', icon: PanelsTopLeft },
      { to: '/componentes/navegacion/migas', label: 'Migas de luz', desc: 'Navegación · un hilo de luz', icon: RouteIcon },
      { to: '/componentes/navegacion/paginacion', label: 'Paginación', desc: 'Navegación · entre páginas de una lista', icon: ArrowLeftRight },
      { to: '/componentes/navegacion/pasos', label: 'Pasos', desc: 'Navegación · la luz viaja por el hilo', icon: ListOrdered },
    ],
  },
]

/** La sección en la que estás según la dirección actual (o undefined si estás en el inicio). */
export const sectionFor = (pathname) => sections.find((s) => pathname === s.base || pathname.startsWith(`${s.base}/`))
