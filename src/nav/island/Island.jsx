import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import Tabs, { panelId, tabId } from '../tabs/Tabs.jsx'
import { useT } from '../../ui/Language.jsx'

// Tiempo de gracia antes de cerrar al sacar el mouse: corto, pero evita que se cierre por rozar el borde.
const CLOSE_DELAY_MS = 120
// Al elegir una página: un respiro para que se vea la selección antes de que la isla se cierre.
const SELECT_CLOSE_DELAY_MS = 180

/**
 * Barra de navegación en forma de "isla": cerrada es una píldora con el logo y la pantalla actual;
 * al abrirse crece hasta ser un rectángulo con el menú adentro. Cada fila del menú es un enlace directo o una
 * sección: al tocar una sección, la isla se agranda de nuevo y muestra una tarjeta por cada página.
 *
 * Props:
 * - brand:    lo que va a la izquierda (el logo, normalmente un enlace al inicio). Al tocarlo, la isla se cierra
 * - items:    las filas del menú, en orden. Cada una es:
 *             - un enlace: { to, label, desc?, end? }  (`end`: solo cuenta como actual en esa dirección exacta;
 *               el de '/' lo lleva solo)
 *             - una sección: { key, label, desc?, base, overview?, groups?, items }
 *               · base:     el comienzo de las direcciones de la sección (así la isla sabe en cuál estás)
 *               · overview: la dirección del resumen de la sección; si no hay, no aparece "Ver todo"
 *               · groups:   [{ key, label }] para repartir las páginas en pestañas (si son muchas)
 *               · items:    [{ to, label, desc?, icon, group? }]; una página sin `group` va arriba, junto a "Ver todo"
 * - label:    el nombre accesible de la barra
 * - backdrop: oscurece y desenfoca la página mientras la isla está abierta (por defecto, sí)
 *
 * Usa react-router-dom: va dentro del enrutador, una sola vez, en la raíz de la app.
 *
 * Reglas (`open` dice si está abierta y `view` cuál de las vistas se ve: 'menu' o la clave de una sección):
 * - Mouse: al entrar se abre; al salir se cierra con una demora, salvo que esté "fijada".
 * - Clic en el botón de la derecha: si está abierta, se cierra al instante (aunque el mouse siga encima);
 *   si está cerrada, se abre y queda fijada (sirve en pantallas táctiles).
 * - Teclado: se abre al llegar con Tab (solo foco de teclado, no por clics). Escape la cierra.
 * - Un toque o clic fuera de la isla la cierra.
 * - Al elegir una página (o "Ver todo") la isla se cierra sola.
 * - Scroll: al bajar se esconde arriba; al subir (o al volver al inicio) vuelve. Abierta, no se esconde.
 * - Al cerrarse vuelve a la vista del menú (después de la animación).
 */
export default function Island({ brand, items = [], label, backdrop = true, className = '' }) {
  const t = useT()
  const { pathname } = useLocation()
  const ref = useRef(null)
  const timer = useRef(null)
  const pinned = useRef(false) // abierta a propósito con el botón
  const hovering = useRef(false) // el mouse está encima
  const lock = useRef(false) // acabamos de cerrar con el mouse encima: no reabrir hasta que salga
  const viewEls = useRef({}) // el elemento de cada vista, para medir su alto
  const drillEls = useRef({}) // el botón de cada sección en el menú
  const backEls = useRef({}) // el botón "volver" de cada sección
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('menu')
  const [away, setAway] = useState(false) // escondida arriba porque se está bajando con el scroll
  const [heights, setHeights] = useState({})
  const [picked, setPicked] = useState({}) // la pestaña elegida de cada sección: { components: 'entrada' }
  const [closedWidth, setClosedWidth] = useState(0) // el ancho que necesita la isla cerrada, medido
  const headRef = useRef(null)

  const isSection = (item) => Array.isArray(item.items)
  const sections = items.filter(isSection)
  const exact = (item) => item.end ?? item.to === '/'
  const linkIsCurrent = (item) =>
    exact(item) ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`)
  const activeSection = sections.find((s) => pathname === s.base || pathname.startsWith(`${s.base}/`))
  const activeLink = items.find((item) => !isSection(item) && linkIsCurrent(item))
  const current = activeSection ?? activeLink ?? items.find((item) => !isSection(item)) ?? items[0] ?? { label: '' }
  // El grupo de la página donde estás (para abrir la sección en la pestaña que corresponde).
  const groupFor = (section) => section.items.find((item) => item.to === pathname)?.group

  // La pestaña de una sección: la que elegiste; si no, la del grupo de la página donde estás; si no, la primera.
  const groupOf = (s) => picked[s.key] ?? groupFor(s) ?? s.groups?.[0]?.key
  // Las páginas que se muestran: solo las del grupo activo (con muchas páginas, la lista entera haría scrollear).
  const itemsOf = (s) => (s.groups ? s.items.filter((item) => item.group === groupOf(s)) : s.items)
  // Las páginas sin grupo (como Instalación) van arriba, junto a "Ver todo".
  const looseOf = (s) => (s.groups ? s.items.filter((item) => !item.group) : [])

  const openNow = () => {
    clearTimeout(timer.current)
    setOpen(true)
  }
  const closeNow = () => {
    clearTimeout(timer.current)
    pinned.current = false
    setOpen(false)
  }
  const scheduleClose = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      if (!pinned.current && !hovering.current) setOpen(false)
    }, CLOSE_DELAY_MS)
  }
  // Al elegir una página la isla se cierra sola, un instante después (así se alcanza a ver la selección).
  // Si el mouse sigue encima, no se reabre hasta que salga y vuelva a entrar.
  const onNavigate = () => {
    lock.current = hovering.current
    pinned.current = false
    setAway(false)
    clearTimeout(timer.current)
    timer.current = setTimeout(closeNow, SELECT_CLOSE_DELAY_MS)
  }
  // Cambia de vista y le pasa el foco a un botón de la vista nueva (la vieja queda inerte).
  const goTo = (next, getFocusEl) => {
    setView(next)
    requestAnimationFrame(() => getFocusEl()?.focus({ preventScroll: true }))
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  // Al cerrarse, vuelve al menú (y olvida la pestaña elegida), pero recién cuando terminó de encogerse
  // (así no se ve el salto).
  useEffect(() => {
    if (open) return undefined
    const t = setTimeout(() => {
      setView('menu')
      setPicked({})
    }, 600)
    return () => clearTimeout(t)
  }, [open])

  // Mide el ancho que necesita la isla cerrada (logo + nombre de la pantalla + márgenes) y no baja de 15rem:
  // así un nombre largo no se corta, y al cambiar de pantalla el ancho se anima.
  useLayoutEffect(() => {
    const head = headRef.current
    if (!head) return undefined
    const measure = () => {
      const kids = [...head.children]
      const style = getComputedStyle(head)
      const gap = parseFloat(style.columnGap) || 0
      const pad = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight)
      const natural = kids.reduce((sum, el) => sum + el.offsetWidth, 0) + gap * Math.max(kids.length - 1, 0) + pad + 3 // 3: el borde
      setClosedWidth(Math.ceil(natural))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ;[...head.children].forEach((el) => ro.observe(el))
    return () => ro.disconnect()
  }, [current.label, brand])

  // Mide cada vista: el alto de la isla se anima hasta el alto real de la vista que se muestra.
  useLayoutEffect(() => {
    const measure = () => {
      const next = {}
      Object.entries(viewEls.current).forEach(([key, el]) => {
        if (el) next[key] = el.offsetHeight
      })
      setHeights(next)
    }
    measure()
    const ro = new ResizeObserver(measure)
    Object.values(viewEls.current).forEach((el) => el && ro.observe(el))
    return () => ro.disconnect()
  }, [])

  // Un toque o clic fuera de la isla la cierra.
  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) closeNow()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  // Al bajar con el scroll se esconde; al subir (aunque sea un poco) o al volver arriba, aparece.
  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const dy = y - last
      if (Math.abs(dy) < 6) return // ignora temblores mínimos del trackpad
      last = y
      setAway(y > 80 && dy > 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // Si está abierta no se esconde: el menú no puede desaparecer mientras lo usás.
  const tucked = away && !open

  return (
    <>
    {backdrop && <div className="island-backdrop" aria-hidden="true" />}
    <div
      className={`pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4 transition-transform duration-300 ease-out motion-reduce:transition-none ${
        tucked ? '-translate-y-24' : 'translate-y-0'
      }`}
    >
      <nav
        ref={ref}
        aria-label={label ?? t('nav.main')}
        data-open={open}
        data-view={view}
        style={closedWidth > 240 ? { '--island-closed': `${closedWidth}px` } : undefined}
        className={`island pointer-events-auto ${className}`.trim()}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return
          hovering.current = true
          if (!lock.current) openNow()
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== 'mouse') return
          hovering.current = false
          lock.current = false
          scheduleClose()
        }}
        onFocus={(e) => {
          // Solo el foco de teclado abre: un clic también da foco y no debe dejarla abierta.
          if (e.target.matches(':focus-visible')) {
            setAway(false)
            openNow()
          }
        }}
        onBlur={(e) => {
          if (!ref.current.contains(e.relatedTarget)) scheduleClose()
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            lock.current = hovering.current
            closeNow()
            if (ref.current.contains(document.activeElement)) document.activeElement.blur()
          }
        }}
      >
        <div ref={headRef} className="island-head">
          {brand && (
            // Tocar el logo lleva al inicio: la isla se cierra igual que al elegir una página.
            <span className="island-brand" onClickCapture={onNavigate}>
              {brand}
            </span>
          )}

          {/* Todo este bloque es un solo botón grande: tocar el nombre de la pantalla abre y cierra. */}
          <button
            type="button"
            className="island-trigger"
            aria-expanded={open}
            aria-controls="island-panel"
            aria-label={open ? t('menu.close') : t('nav.openIn', current.label)}
            onClick={() => {
              if (open) {
                lock.current = hovering.current
                closeNow()
              } else {
                pinned.current = true
                openNow()
              }
            }}
          >
            <span className="island-dot mr-2.5 ml-3 size-1.5 shrink-0 rounded-full bg-glow" aria-hidden="true" />
            <span className="text-sm text-muted" aria-hidden="true">
              {current.label}
            </span>
            <ChevronDown size={18} className="island-chevron ml-2" />
          </button>
        </div>

        {/* Con la isla cerrada, el menú no recibe foco (inert): así no se descuadra el contenido. */}
        <div id="island-panel" className="island-panel" inert={!open}>
          <div className="island-panel-inner">
            <div className="island-views" style={{ height: heights[view] || undefined }}>
              {/* Vista 1: el menú principal. Una fila por sección, más el inicio. */}
              <div
                ref={(el) => (viewEls.current.menu = el)}
                className="island-view"
                data-side="left"
                data-active={view === 'menu'}
                inert={view !== 'menu'}
              >
                <ul className="grid gap-1 px-2.5 pt-1 pb-3">
                  {items.map((item, i) =>
                    isSection(item) ? (
                      <li key={item.key} className="island-item" style={{ '--i': i }}>
                        <button
                          ref={(el) => (drillEls.current[item.key] = el)}
                          type="button"
                          aria-current={activeSection?.key === item.key ? 'page' : undefined}
                          onClick={() => goTo(item.key, () => backEls.current[item.key])}
                          className="island-link flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left"
                        >
                          <span className="flex flex-col items-start">
                            <span className="text-[15px] font-medium">{item.label}</span>
                            {item.desc && <span className="text-[13px] opacity-70">{item.desc}</span>}
                          </span>
                          <ChevronRight size={18} className="island-drill" aria-hidden="true" />
                        </button>
                      </li>
                    ) : (
                      <li key={item.to} className="island-item" style={{ '--i': i }}>
                        <NavLink
                          to={item.to}
                          end={exact(item)}
                          onClick={onNavigate}
                          className="island-link flex flex-col items-start rounded-2xl px-3.5 py-2.5 text-left"
                        >
                          <span className="text-[15px] font-medium">{item.label}</span>
                          {item.desc && <span className="text-[13px] opacity-70">{item.desc}</span>}
                        </NavLink>
                      </li>
                    ),
                  )}
                </ul>
              </div>

              {/* Una vista por sección: una tarjeta por cada página. */}
              {sections.map((s) => (
                <div
                  key={s.key}
                  ref={(el) => (viewEls.current[s.key] = el)}
                  className="island-view"
                  data-side="right"
                  data-active={view === s.key}
                  inert={view !== s.key}
                >
                  <div className="px-2.5 pt-1 pb-3">
                    <div className="island-item flex items-center justify-between pb-2" style={{ '--i': 0 }}>
                      <button
                        ref={(el) => (backEls.current[s.key] = el)}
                        type="button"
                        onClick={() => goTo('menu', () => drillEls.current[s.key])}
                        className="btn-ghost inline-flex h-9 items-center gap-1 rounded-full pr-3 pl-2 text-sm font-medium"
                      >
                        <ChevronLeft size={18} aria-hidden="true" />
                        {s.label}
                      </button>
                      <div className="flex items-center">
                        {looseOf(s).map((item) => (
                          <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={onNavigate}
                            className="btn-ghost inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium"
                          >
                            <item.icon size={15} aria-hidden="true" />
                            {item.label}
                          </NavLink>
                        ))}
                        {s.overview && (
                          <NavLink
                            to={s.overview}
                            end
                            onClick={onNavigate}
                            className="btn-ghost inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium"
                          >
                            {t('nav.viewAll')}
                            <ArrowRight size={15} aria-hidden="true" />
                          </NavLink>
                        )}
                      </div>
                    </div>
                    {/* Pestañas por grupo: la isla muestra solo un grupo a la vez y no hace falta scrollear. */}
                    {s.groups && (
                      <div className="island-item flex justify-center pb-3" style={{ '--i': 1 }}>
                        <Tabs
                          items={s.groups.map((g) => ({ id: g.key, label: g.label }))}
                          value={groupOf(s)}
                          onChange={(id) => setPicked((prev) => ({ ...prev, [s.key]: id }))}
                          label={t('nav.groups', s.label.toLowerCase())}
                          idPrefix={`island-${s.key}`}
                          size="sm"
                          variant="line"
                        />
                      </div>
                    )}
                    <ul
                      role={s.groups ? 'tabpanel' : undefined}
                      id={s.groups ? panelId(`island-${s.key}`, groupOf(s)) : undefined}
                      aria-labelledby={s.groups ? tabId(`island-${s.key}`, groupOf(s)) : undefined}
                      className="grid max-h-[min(26rem,60dvh)] grid-cols-[repeat(auto-fill,minmax(11.5rem,1fr))] gap-2 overflow-y-auto"
                    >
                      {itemsOf(s).map((item, i) => (
                        <li key={item.to} className="island-item" style={{ '--i': i + 1 }}>
                          <NavLink
                            to={item.to}
                            onClick={onNavigate}
                            className="island-link island-card flex items-start gap-3 rounded-2xl px-3 py-3 text-left"
                          >
                            <span className="island-card-icon" aria-hidden="true">
                              <item.icon size={18} />
                            </span>
                            <span className="flex min-w-0 flex-col">
                              <span className="text-[15px] font-medium">{item.label}</span>
                              {item.desc && <span className="text-[13px] opacity-70">{item.desc}</span>}
                            </span>
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
    </>
  )
}
