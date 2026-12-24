import { lazyPage } from './lazyPage.jsx'

// Every page of the site, each one in its own file: the browser downloads it when it is needed.
// The keys are the paths inside each section ('' is its index).

export const componentPages = {
  '': lazyPage(() => import('./docs/Resumen.jsx')),
  todos: lazyPage(() => import('./docs/Resumen.jsx')),
  boton: lazyPage(() => import('./docs/Boton.jsx')),
  campo: lazyPage(() => import('./docs/Campo.jsx')),
  acordeon: lazyPage(() => import('./docs/Acordeon.jsx')),
  avatar: lazyPage(() => import('./docs/Avatar.jsx')),
  modal: lazyPage(() => import('./docs/Modal.jsx')),
  insignia: lazyPage(() => import('./docs/Insignia.jsx')),
  tooltip: lazyPage(() => import('./docs/Tooltip.jsx')),
  aviso: lazyPage(() => import('./docs/Aviso.jsx')),
  interruptor: lazyPage(() => import('./docs/Interruptor.jsx')),
  deslizador: lazyPage(() => import('./docs/Deslizador.jsx')),
  calendario: lazyPage(() => import('./docs/Calendario.jsx')),
  'campo-de-fecha': lazyPage(() => import('./docs/CampoDeFecha.jsx')),
  selector: lazyPage(() => import('./docs/Selector.jsx')),
  'control-segmentado': lazyPage(() => import('./docs/ControlSegmentado.jsx')),
  carrusel: lazyPage(() => import('./docs/Carrusel.jsx')),
  'paneles-de-imagenes': lazyPage(() => import('./docs/PanelesDeImagenes.jsx')),
  testimonio: lazyPage(() => import('./docs/Testimonio.jsx')),
  'linea-de-tiempo': lazyPage(() => import('./docs/LineaDeTiempo.jsx')),
  'codigo-de-verificacion': lazyPage(() => import('./docs/CodigoDeVerificacion.jsx')),
  'subida-de-archivos': lazyPage(() => import('./docs/SubidaDeArchivos.jsx')),
  puntuacion: lazyPage(() => import('./docs/Puntuacion.jsx')),
  'burbujas-de-chat': lazyPage(() => import('./docs/BurbujasDeChat.jsx')),
  'campo-numerico': lazyPage(() => import('./docs/CampoNumerico.jsx')),
  'tarjeta-de-plan': lazyPage(() => import('./docs/TarjetaDePlan.jsx')),
  cifra: lazyPage(() => import('./docs/Cifra.jsx')),
  graficos: lazyPage(() => import('./docs/Graficos.jsx')),
  actividad: lazyPage(() => import('./docs/Actividad.jsx')),
  'paleta-de-comandos': lazyPage(() => import('./docs/PaletaDeComandos.jsx')),
  popover: lazyPage(() => import('./docs/PopoverPage.jsx')),
  recorrido: lazyPage(() => import('./docs/Recorrido.jsx')),
  'estado-vacio': lazyPage(() => import('./docs/EstadoVacio.jsx')),
  'pie-de-pagina': lazyPage(() => import('./docs/PieDePagina.jsx')),
  'campo-con-busqueda': lazyPage(() => import('./docs/CampoConBusqueda.jsx')),
  etiqueta: lazyPage(() => import('./docs/Etiqueta.jsx')),
  'deslizador-de-rango': lazyPage(() => import('./docs/DeslizadorDeRango.jsx')),
  'arco-de-luz': lazyPage(() => import('./docs/ArcoDeLuz.jsx')),
  progreso: lazyPage(() => import('./docs/Progreso.jsx')),
  cargando: lazyPage(() => import('./docs/Cargando.jsx')),
  tarjeta: lazyPage(() => import('./docs/Tarjeta.jsx')),
  menu: lazyPage(() => import('./docs/Desplegable.jsx')),
  casilla: lazyPage(() => import('./docs/Casilla.jsx')),
  opciones: lazyPage(() => import('./docs/Opciones.jsx')),
  'area-de-texto': lazyPage(() => import('./docs/AreaDeTexto.jsx')),
  alerta: lazyPage(() => import('./docs/Alerta.jsx')),
  esqueleto: lazyPage(() => import('./docs/Esqueleto.jsx')),
  tabla: lazyPage(() => import('./docs/Tabla.jsx')),
  panel: lazyPage(() => import('./docs/Panel.jsx')),
  separador: lazyPage(() => import('./docs/Separador.jsx')),
  tecla: lazyPage(() => import('./docs/Tecla.jsx')),
  'navegacion/isla': lazyPage(() => import('./docs/Isla.jsx')),
  'navegacion/dock': lazyPage(() => import('./docs/Dock.jsx')),
  'navegacion/barra-superior': lazyPage(() => import('./docs/BarraSuperior.jsx')),
  'navegacion/barra-lateral': lazyPage(() => import('./docs/BarraLateral.jsx')),
  'navegacion/barra-inferior': lazyPage(() => import('./docs/BarraInferior.jsx')),
  'navegacion/pestanas': lazyPage(() => import('./docs/Pestanas.jsx')),
  'navegacion/migas': lazyPage(() => import('./docs/Migas.jsx')),
  'navegacion/paginacion': lazyPage(() => import('./docs/Paginacion.jsx')),
  'navegacion/pasos': lazyPage(() => import('./docs/Pasos.jsx')),
}

export const guidePages = {
  '': lazyPage(() => import('./docs/Documentacion.jsx')),
  instalacion: lazyPage(() => import('./docs/Instalacion.jsx')),
  luz: lazyPage(() => import('./docs/Luz.jsx')),
  accesibilidad: lazyPage(() => import('./docs/Accesibilidad.jsx')),
  copiar: lazyPage(() => import('./docs/Copiar.jsx')),
  novedades: lazyPage(() => import('./docs/Novedades.jsx')),
}

export const examplePages = {
  tablero: lazyPage(() => import('./examples/Tablero.jsx')),
  landing: lazyPage(() => import('./examples/Landing.jsx')),
  ajustes: lazyPage(() => import('./examples/Ajustes.jsx')),
  agenda: lazyPage(() => import('./examples/Agenda.jsx')),
}

// These two take their texts from copy.js, so they don't need the English dictionary of the docs.
export const Home = lazyPage(() => import('./Home.jsx'), { dictionary: false })
export const ExamplesPage = lazyPage(() => import('./ExamplesPage.jsx'), { dictionary: false })

export const DocsLayout = lazyPage(() => import('./docs/DocsLayout.jsx'))
export const SiteIsland = lazyPage(() => import('./docs/SiteIsland.jsx'))

/** The lazy pieces a path is made of. */
export function piecesOf(path) {
  const [, section = '', ...rest] = path.split(/[?#]/)[0].split('/')
  const page = rest.join('/')
  if (section === 'componentes') return [DocsLayout, SiteIsland, componentPages[page]].filter(Boolean)
  if (section === 'documentacion') return [DocsLayout, SiteIsland, guidePages[page]].filter(Boolean)
  if (section === 'ejemplos') return [page ? examplePages[page] : ExamplesPage].filter(Boolean)
  return [Home]
}

/** Downloads everything a path needs, all at once. */
export const preload = (path) => Promise.all(piecesOf(path).map((piece) => piece.preload()))
