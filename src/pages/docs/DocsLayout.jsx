import { useEffect, useState } from 'react'
import { AlignLeft, ArrowLeft, ArrowRight, BookOpen, House, Layers, LayoutGrid, Search } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import BottomBar from '../../nav/bottombar/BottomBar.jsx'
import { usePhone } from '../../usePhone.js'
import SearchPalette from './SearchPalette.jsx'
import LanguageSwitch from '../LanguageSwitch.jsx'
import { useSiteLanguage } from '../SiteLanguage.jsx'
import { d } from './i18n.js'

// Un ítem con `subtitle` es un rótulo de subcategoría (no un enlace); los ítems con `indent` quedan debajo de él.
// La documentación (guías) y los componentes son dos secciones aparte, cada una con su propio menú lateral.
const docGroups = [
  {
    title: 'Documentación',
    items: [
      { to: '/documentacion', end: true, label: 'Introducción' },
      { to: '/documentacion/instalacion', label: 'Instalación' },
      { to: '/documentacion/luz', label: 'Personalizar la luz' },
      { to: '/documentacion/accesibilidad', label: 'Teclado y accesibilidad' },
      { to: '/documentacion/copiar', label: 'Copiar componentes' },
      { to: '/documentacion/novedades', label: 'Novedades' },
    ],
  },
]

export const groups = [
  {
    title: 'Componentes',
    items: [
      { to: '/componentes', end: true, label: 'Resumen' },
      { subtitle: 'Entrada' },
      { to: '/componentes/boton', label: 'Botón', indent: true },
      { to: '/componentes/campo', label: 'Campo', indent: true },
      { to: '/componentes/area-de-texto', label: 'Área de texto', indent: true },
      { to: '/componentes/casilla', label: 'Casilla', indent: true },
      { to: '/componentes/opciones', label: 'Opciones', indent: true },
      { to: '/componentes/interruptor', label: 'Interruptor', indent: true },
      { to: '/componentes/deslizador', label: 'Deslizador', indent: true },
      { to: '/componentes/calendario', label: 'Calendario', indent: true },
      { to: '/componentes/campo-de-fecha', label: 'Campo de fecha', indent: true },
      { to: '/componentes/selector', label: 'Selector', indent: true },
      { to: '/componentes/campo-numerico', label: 'Campo numérico', indent: true },
      { to: '/componentes/control-segmentado', label: 'Control segmentado', indent: true },
      { to: '/componentes/deslizador-de-rango', label: 'Deslizador de rango', indent: true },
      { to: '/componentes/menu', label: 'Menú desplegable', indent: true },
      { subtitle: 'Contenido' },
      { to: '/componentes/acordeon', label: 'Acordeón', indent: true },
      { to: '/componentes/alerta', label: 'Alerta', indent: true },
      { to: '/componentes/avatar', label: 'Avatar', indent: true },
      { to: '/componentes/esqueleto', label: 'Esqueleto', indent: true },
      { to: '/componentes/separador', label: 'Separador', indent: true },
      { to: '/componentes/tabla', label: 'Tabla', indent: true },
      { to: '/componentes/tecla', label: 'Tecla', indent: true },
      { to: '/componentes/insignia', label: 'Insignia', indent: true },
      { to: '/componentes/etiqueta', label: 'Etiqueta', indent: true },
      { to: '/componentes/tarjeta', label: 'Tarjeta', indent: true },
      { to: '/componentes/tarjeta-de-plan', label: 'Tarjeta de plan', indent: true },
      { to: '/componentes/cifra', label: 'Cifra', indent: true },
      { to: '/componentes/graficos', label: 'Gráficos', indent: true },
      { to: '/componentes/actividad', label: 'Actividad', indent: true },
      { to: '/componentes/estado-vacio', label: 'Estado vacío', indent: true },
      { to: '/componentes/pie-de-pagina', label: 'Pie de página', indent: true },
      { to: '/componentes/progreso', label: 'Progreso', indent: true },
      { to: '/componentes/cargando', label: 'Cargando', indent: true },
      { subtitle: 'Superposiciones' },
      { to: '/componentes/modal', label: 'Modal', indent: true },
      { to: '/componentes/panel', label: 'Panel lateral', indent: true },
      { to: '/componentes/tooltip', label: 'Tooltip', indent: true },
      { to: '/componentes/aviso', label: 'Aviso', indent: true },
      { to: '/componentes/paleta-de-comandos', label: 'Paleta de comandos', indent: true },
      { to: '/componentes/popover', label: 'Popover', indent: true },
      { to: '/componentes/campo-con-busqueda', label: 'Campo con búsqueda', indent: true },
      { subtitle: 'Navegación' },
      { to: '/componentes/navegacion/isla', label: 'Isla dinámica', indent: true },
      { to: '/componentes/navegacion/dock', label: 'Dock inferior', indent: true },
      { to: '/componentes/navegacion/barra-superior', label: 'Barra superior', indent: true },
      { to: '/componentes/navegacion/barra-lateral', label: 'Barra lateral', indent: true },
      { to: '/componentes/navegacion/barra-inferior', label: 'Barra inferior', indent: true },
      { to: '/componentes/navegacion/pestanas', label: 'Pestañas con luz', indent: true },
      { to: '/componentes/navegacion/migas', label: 'Migas de luz', indent: true },
      { to: '/componentes/navegacion/paginacion', label: 'Paginación', indent: true },
      { to: '/componentes/navegacion/pasos', label: 'Pasos', indent: true },
    ],
  },
]

/** Atajos al final de cada página: la anterior y la siguiente del menú, en el mismo orden en que aparecen a la izquierda. */
function PageNav({ groups: navGroups }) {
  const { pathname } = useLocation()
  const pages = navGroups.flatMap((g) => g.items).filter((item) => item.to)
  const at = pages.findIndex((item) => item.to === pathname)
  if (at === -1) return null
  const prev = pages[at - 1]
  const next = pages[at + 1]
  if (!prev && !next) return null

  const card =
    'arc-ring group relative flex flex-col gap-1 rounded-2xl border border-white/10 bg-black px-5 py-4 no-underline transition-colors hover:border-white/25 has-[a:focus-visible]:border-glow'
  return (
    <nav aria-label={d("Anterior y siguiente")} className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
      {prev ? (
        <article className={card}>
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <ArrowLeft size={14} aria-hidden="true" />
            {d("Anterior")}
          </span>
          <Link to={prev.to} className="font-display text-base font-bold tracking-tight text-fg no-underline outline-none after:absolute after:inset-0 after:content-['']">
            {d(prev.label)}
          </Link>
        </article>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next && (
        <article className={`${card} sm:items-end sm:text-right`}>
          <span className="flex items-center gap-1.5 text-xs text-muted">
            {d("Siguiente")}
            <ArrowRight size={14} aria-hidden="true" />
          </span>
          <Link to={next.to} className="font-display text-base font-bold tracking-tight text-fg no-underline outline-none after:absolute after:inset-0 after:content-['']">
            {d(next.label)}
          </Link>
        </article>
      )}
    </nav>
  )
}

/** Índice "En esta página": lista las secciones de la pantalla y marca la que estás leyendo. */
function PageIndex() {
  const { pathname } = useLocation()
  const { locale } = useSiteLanguage()
  const [heads, setHeads] = useState([])
  const [active, setActive] = useState('')

  useEffect(() => {
    const els = [...document.querySelectorAll('main section[id]')]
    setHeads(els.map((el) => ({ id: el.id, label: el.querySelector('h2')?.textContent ?? el.id })))
    setActive(els[0]?.id ?? '')
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-96px 0px -60% 0px' },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [pathname, locale])

  if (heads.length < 2) return null

  // Botones y no enlaces con "#": la dirección de esta página ya usa el "#" para la ruta.
  return (
    <nav aria-label={d("En esta página")} className="fixed top-24 right-0 hidden w-60 pr-6 xl:block">
      <p className="mb-3 flex items-center gap-2 text-sm font-medium text-fg">
        <AlignLeft size={16} className="text-muted" />
        {d("En esta página")}
      </p>
      <ul className="border-l border-line">
        {heads.map((h) => (
          <li key={h.id}>
            <button
              type="button"
              onClick={() => document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className={`-ml-px block w-full border-l py-1.5 pl-4 text-left text-sm transition-colors ${
                active === h.id ? 'border-glow text-glow' : 'border-transparent text-muted hover:text-fg'
              }`}
            >
              {h.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/**
 * Documentación: menú lateral a todo el alto de la pantalla, pegado a la izquierda; el contenido ocupa el
 * ancho que queda y, a la derecha, el índice de la pantalla. Sin barra superior: la navegación entre
 * pantallas la hace la isla. En pantallas angostas el menú pasa a una fila deslizable arriba.
 */
// A dónde lleva cada botón de la barra inferior (el de búsqueda abre el buscador).
const destinations = { home: '/', docs: '/documentacion', components: '/componentes', examples: '/ejemplos' }

export default function DocsLayout() {
  const [searching, setSearching] = useState(false)
  const { locale } = useSiteLanguage()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const phone = usePhone()
  const inGuides = pathname.startsWith('/documentacion')
  const navGroups = inGuides ? docGroups : groups

  // Ctrl K (o Cmd K) y "/" abren el buscador.
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable
      const combo = e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)
      if (combo || (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        e.preventDefault()
        setSearching(true)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="lg:pl-80">
      <aside className="docs-aside px-6 pt-6 pb-2 md:pt-24 lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:w-80 lg:overflow-y-auto lg:p-0">
        <NavLink
          to="/"
          aria-label={d("Arclit, inicio")}
          className="hidden h-16 items-center gap-2 px-7 font-display text-lg font-bold tracking-tight lg:flex"
        >
          <img src={`${import.meta.env.BASE_URL}arclit-mark.svg`} alt="" aria-hidden="true" className="size-6" />
          <span>
            arc<span className="text-glow">lit</span>
          </span>
        </NavLink>

        <div className="flex justify-end pb-2 lg:hidden">
          <LanguageSwitch />
        </div>

        <div className="hidden items-center gap-2 px-4 pt-1 pb-2 lg:flex">
          <button
            type="button"
            onClick={() => setSearching(true)}
            aria-label={d("Buscar componente")}
            aria-keyshortcuts="Control+K"
            className="field arc-ring flex h-10 min-w-0 flex-1 cursor-pointer items-center gap-2.5 px-3 text-left"
            style={{ '--field-radius': '10px' }}
          >
            <Search size={16} aria-hidden="true" className="shrink-0 text-muted" />
            <span className="flex-1 text-[14px] text-muted">{d("Buscar…")}</span>
            <kbd className="rounded border border-line px-1.5 text-[11px] whitespace-nowrap text-muted">Ctrl K</kbd>
          </button>
        </div>

        <nav
          aria-label={d("Documentación")}
          className="flex gap-2 overflow-x-auto pb-2 lg:block lg:overflow-visible lg:px-4 lg:pt-3 lg:pb-8"
        >
          {navGroups.map((g, i) => (
            <div
              key={g.title}
              className={`contents lg:block ${i > 0 ? 'lg:mt-6 lg:border-t lg:border-dashed lg:border-line lg:pt-6' : ''}`}
            >
              <p className="mb-2 hidden px-3 text-xs font-medium tracking-wide text-muted lg:block">{d(g.title)}</p>
              {g.items.map((item) =>
                item.subtitle ? (
                  <p
                    key={item.subtitle}
                    className="mt-4 mb-1 hidden px-3 text-[11px] font-medium tracking-[0.14em] text-muted/70 uppercase lg:block"
                  >
                    {d(item.subtitle)}
                  </p>
                ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={`arc-current inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-[15px] whitespace-nowrap text-muted transition-colors hover:bg-white/5 hover:text-fg aria-[current=page]:bg-white/10 aria-[current=page]:text-white lg:flex ${item.indent ? 'lg:ml-3' : ''}`}
                >
                  {({ isActive }) => (
                    <>
                      <span className={`size-1.5 shrink-0 rounded-full ${isActive ? 'bg-glow' : 'bg-white/15'}`} />
                      {d(item.label)}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <SearchPalette groups={navGroups} heading={inGuides ? d("Documentación") : d("Componentes")} open={searching} onClose={() => setSearching(false)} />
      <PageIndex />

      {/* En un celular la navegación va abajo: una barra con íconos, y la búsqueda como botón principal. */}
      {phone && (
        <BottomBar
          label={d("Navegación principal")}
          value={inGuides ? 'docs' : 'components'}
          onChange={(id) => (id === 'search' ? setSearching(true) : navigate(destinations[id]))}
          items={[
            { id: 'home', label: d("Inicio"), icon: House },
            { id: 'docs', label: d("Documentación"), icon: BookOpen },
            { id: 'search', label: d("Buscar"), icon: Search, featured: true },
            { id: 'components', label: d("Componentes"), icon: LayoutGrid },
            { id: 'examples', label: d("Ejemplos"), icon: Layers },
          ]}
        />
      )}

      {/* En escritorio el idioma va arriba a la derecha, fuera del menú; en el celular queda sobre la lista (arriba). */}
      <div className="fixed top-4 right-6 z-40 hidden lg:block">
        <LanguageSwitch />
      </div>

      {/* El contenido va centrado en el espacio entre el menú y el índice (arriba queda lugar para la isla, que flota encima). */}
      <main className="px-6 pt-6 pb-28 lg:px-10 lg:pt-24 xl:pr-72 lg:pb-20">
        <div className="mx-auto max-w-5xl">
          <Outlet key={locale} />
          <PageNav groups={navGroups} />
        </div>
      </main>
    </div>
  )
}
