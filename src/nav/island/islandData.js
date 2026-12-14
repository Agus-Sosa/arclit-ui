// Datos que comparten la isla de verdad (Island.jsx) y su vista previa en la documentación.
import {
  AppWindow,
  BadgeInfo,
  ArrowLeftRight,
  BellRing,
  CalendarCheck,
  CalendarDays,
  CircleDot,
  Columns3,
  ChevronsUpDown,
  CircleUserRound,
  Download,
  Gauge,
  LoaderCircle,
  Info,
  Keyboard,
  Layers,
  ListChecks,
  ListOrdered,
  Menu as MenuIcon,
  Minus,
  PanelRight,
  MousePointerClick,
  PanelBottom,
  PanelTop,
  PanelTopOpen,
  PanelLeft,
  PanelsTopLeft,
  RectangleHorizontal,
  Route as RouteIcon,
  SlidersHorizontal,
  SquareCheck,
  Table as TableIcon,
  Tag,
  TrendingUp,
  CreditCard,
  Hash,
  Tags,
  MoveHorizontal,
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
    // Los grupos son las pestañas de la isla: así no se muestran todas las páginas juntas (con más
    // componentes habría que scrollear). Una página sin `group` (como Instalación) va aparte, arriba.
    groups: [
      { key: 'entrada', label: 'Entrada' },
      { key: 'contenido', label: 'Contenido' },
      { key: 'superposiciones', label: 'Superposiciones' },
      { key: 'navegacion', label: 'Navegación' },
    ],
    items: [
      { to: '/componentes/instalacion', label: 'Instalación', desc: 'El comando y el color de la luz', icon: Download },
      { to: '/componentes/boton', label: 'Botón', group: 'entrada', desc: 'Circular, píldora y cuadrado', icon: MousePointerClick },
      { to: '/componentes/campo', label: 'Campo', group: 'entrada', desc: 'Foco encendido', icon: TextCursorInput },
      { to: '/componentes/area-de-texto', label: 'Área de texto', group: 'entrada', desc: 'Varias líneas', icon: Text },
      { to: '/componentes/casilla', label: 'Casilla', group: 'entrada', desc: 'La tilde se traza con luz', icon: SquareCheck },
      { to: '/componentes/opciones', label: 'Opciones', group: 'entrada', desc: 'Una sola, con luz adentro', icon: CircleDot },
      { to: '/componentes/interruptor', label: 'Interruptor', group: 'entrada', desc: 'La luz sube por la pista', icon: ToggleRight },
      { to: '/componentes/deslizador', label: 'Deslizador', group: 'entrada', desc: 'Pista y perilla de luz', icon: SlidersHorizontal },
      { to: '/componentes/calendario', label: 'Calendario', group: 'entrada', desc: 'El día elegido se enciende', icon: CalendarDays },
      { to: '/componentes/campo-de-fecha', label: 'Campo de fecha', group: 'entrada', desc: 'Abre el calendario debajo', icon: CalendarCheck },
      { to: '/componentes/selector', label: 'Selector', group: 'entrada', desc: 'Una lista que se abre debajo', icon: ListChecks },
      { to: '/componentes/deslizador-de-rango', label: 'Deslizador de rango', group: 'entrada', desc: 'Mínimo y máximo', icon: MoveHorizontal },
      { to: '/componentes/campo-numerico', label: 'Campo numérico', group: 'entrada', desc: 'Menos y más', icon: Hash },
      { to: '/componentes/control-segmentado', label: 'Control segmentado', group: 'entrada', desc: 'Una luz entre opciones', icon: Columns3 },
      { to: '/componentes/menu', label: 'Menú desplegable', group: 'entrada', desc: 'Una luz que viaja', icon: MenuIcon },
      { to: '/componentes/acordeon', label: 'Acordeón', group: 'contenido', desc: 'Un riel de luz', icon: ChevronsUpDown },
      { to: '/componentes/alerta', label: 'Alerta', group: 'contenido', desc: 'Un mensaje en la página', icon: BadgeInfo },
      { to: '/componentes/avatar', label: 'Avatar', group: 'contenido', desc: 'Con estado de luz', icon: CircleUserRound },
      { to: '/componentes/esqueleto', label: 'Esqueleto', group: 'contenido', desc: 'Lo que todavía carga', icon: Layers },
      { to: '/componentes/separador', label: 'Separador', group: 'contenido', desc: 'Una línea que se desvanece', icon: Minus },
      { to: '/componentes/tabla', label: 'Tabla', group: 'contenido', desc: 'Ordena y elige filas', icon: TableIcon },
      { to: '/componentes/tecla', label: 'Tecla', group: 'contenido', desc: 'Un atajo de teclado', icon: Keyboard },
      { to: '/componentes/insignia', label: 'Insignia', group: 'contenido', desc: 'Luz solo en lo activo', icon: Tag },
      { to: '/componentes/tarjeta-de-plan', label: 'Tarjeta de plan', group: 'contenido', desc: 'Precio y lo que incluye', icon: CreditCard },
      { to: '/componentes/cifra', label: 'Cifra', group: 'contenido', desc: 'Un número con su rastro', icon: TrendingUp },
      { to: '/componentes/etiqueta', label: 'Etiqueta', group: 'contenido', desc: 'Con cruz para quitarla', icon: Tags },
      { to: '/componentes/tarjeta', label: 'Tarjeta', group: 'contenido', desc: 'La luz sube al tocarla', icon: RectangleHorizontal },
      { to: '/componentes/progreso', label: 'Progreso', group: 'contenido', desc: 'Una barra con luz', icon: Gauge },
      { to: '/componentes/cargando', label: 'Cargando', group: 'contenido', desc: 'Un ícono que gira', icon: LoaderCircle },
      { to: '/componentes/modal', label: 'Modal', group: 'superposiciones', desc: 'Fondo desenfocado', icon: AppWindow },
      { to: '/componentes/panel', label: 'Panel lateral', group: 'superposiciones', desc: 'Entra desde un costado', icon: PanelRight },
      { to: '/componentes/tooltip', label: 'Tooltip', group: 'superposiciones', desc: 'Un texto junto al elemento', icon: Info },
      { to: '/componentes/aviso', label: 'Aviso', group: 'superposiciones', desc: 'Se expande y se consume', icon: BellRing },
      { to: '/componentes/navegacion/isla', label: 'Isla dinámica', group: 'navegacion', desc: 'Esta misma barra', icon: PanelTop },
      { to: '/componentes/navegacion/dock', label: 'Dock inferior', group: 'navegacion', desc: 'La isla, abajo', icon: PanelBottom },
      { to: '/componentes/navegacion/barra-superior', label: 'Barra superior', group: 'navegacion', desc: 'Con la luz bajo la página actual', icon: PanelTopOpen },
      { to: '/componentes/navegacion/barra-lateral', label: 'Barra lateral', group: 'navegacion', desc: 'Con íconos, colapsable', icon: PanelLeft },
      { to: '/componentes/navegacion/pestanas', label: 'Pestañas con luz', group: 'navegacion', desc: 'La luz se desliza', icon: PanelsTopLeft },
      { to: '/componentes/navegacion/migas', label: 'Migas de luz', group: 'navegacion', desc: 'Un hilo de luz', icon: RouteIcon },
      { to: '/componentes/navegacion/paginacion', label: 'Paginación', group: 'navegacion', desc: 'Entre páginas de una lista', icon: ArrowLeftRight },
      { to: '/componentes/navegacion/pasos', label: 'Pasos', group: 'navegacion', desc: 'La luz viaja por el hilo', icon: ListOrdered },
    ],
  },
]

/** La sección en la que estás según la dirección actual (o undefined si estás en el inicio). */
export const sectionFor = (pathname) => sections.find((s) => pathname === s.base || pathname.startsWith(`${s.base}/`))

/** El grupo de la página donde estás (para abrir la isla en la pestaña que corresponde). */
export const groupFor = (section, pathname) => section.items.find((item) => item.to === pathname)?.group
