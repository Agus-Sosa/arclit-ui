import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { home, sectionFor, sections } from '../island/islandData.js'
import { useT } from '../../ui/Language.jsx'
import { d } from '../../pages/docs/i18n.js'

// Tiempo de gracia antes de cerrar al sacar el mouse: corto, pero evita que se cierre por rozar el borde.
const CLOSE_DELAY_MS = 120
// Al elegir una página: un respiro para que se vea la selección antes de que el dock se cierre.
const SELECT_CLOSE_DELAY_MS = 180

/**
 * Dock inferior: la isla de navegación, pero anclada abajo al centro de la pantalla. El menú crece hacia
 * arriba y, al scrollear, se esconde hacia abajo. Usa los mismos datos y los mismos estilos que la isla
 * (las clases `island-*`), más unas pocas reglas propias en dock.css.
 *
 * Props:
 * - placement: 'fixed' (por defecto) lo fija abajo de la pantalla; 'inline' lo ancla abajo del contenedor
 *   más cercano que tenga `position: relative` (sirve para mostrarlo dentro de un recuadro).
 * - scrollRef: el elemento que se scrollea (por defecto, la ventana). Con él, el dock se esconde al bajar.
 * - label: el nombre accesible de la barra (cambialo si hay otra navegación en la misma página).
 *
 * Reglas: las mismas que la isla (mouse, clic, teclado, Escape, tocar afuera, elegir cierra, secciones).
 * Para usarlo como la navegación de toda la página, poné <Dock /> en lugar de <Island /> en App.jsx.
 */
export default function Dock({ placement = 'fixed', scrollRef, label }) {
  const t = useT()
  label ??= t('nav.main')
  const { pathname } = useLocation()
  const panelId = useId()
  const ref = useRef(null)
  const timer = useRef(null)
  const pinned = useRef(false) // abierto a propósito con el botón
  const hovering = useRef(false) // el mouse está encima
  const lock = useRef(false) // acabamos de cerrar con el mouse encima: no reabrir hasta que salga
  const viewEls = useRef({}) // el elemento de cada vista, para medir su alto
  const drillEls = useRef({}) // el botón de cada sección en el menú
  const backEls = useRef({}) // el botón "volver" de cada sección
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('menu')
  const [away, setAway] = useState(false) // escondido abajo porque se está bajando con el scroll
  const [heights, setHeights] = useState({})

  const activeSection = sectionFor(pathname)
  const current = activeSection ?? home
  const fixed = placement === 'fixed'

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
  const onNavigate = () => {
    lock.current = hovering.current
    pinned.current = false
    setAway(false)
    clearTimeout(timer.current)
    timer.current = setTimeout(closeNow, SELECT_CLOSE_DELAY_MS)
  }
  const goTo = (next, getFocusEl) => {
    setView(next)
    requestAnimationFrame(() => getFocusEl()?.focus({ preventScroll: true }))
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  // Al cerrarse, vuelve al menú, pero recién cuando terminó de encogerse.
  useEffect(() => {
    if (open) return undefined
    const t = setTimeout(() => setView('menu'), 600)
    return () => clearTimeout(t)
  }, [open])

  // Mide cada vista: el alto del dock se anima hasta el alto real de la vista que se muestra.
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

  // Un toque o clic fuera del dock lo cierra.
  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) closeNow()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  // Al bajar con el scroll se esconde hacia abajo; al subir (aunque sea un poco) o al volver arriba, aparece.
  useEffect(() => {
    const target = scrollRef?.current ?? window
    const read = () => (target === window ? window.scrollY : target.scrollTop)
    let last = read()
    let frame = 0
    const update = () => {
      frame = 0
      const y = read()
      const dy = y - last
      if (Math.abs(dy) < 6) return // ignora temblores mínimos del trackpad
      last = y
      setAway(y > 80 && dy > 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    target.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      target.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [scrollRef])

  // Si está abierto no se esconde: el menú no puede desaparecer mientras lo usás.
  const tucked = away && !open

  // En modo 'fixed' es un <nav> (y por eso difumina el fondo de la página al abrirse, igual que la isla).
  // En modo 'inline' es un <div role="navigation"> para que el ejemplo no difumine toda la documentación.
  const Tag = fixed ? 'nav' : 'div'

  return (
    <div
      className={`pointer-events-none ${fixed ? 'fixed bottom-5 z-50' : 'absolute bottom-4 z-10'} inset-x-0 flex justify-center px-4 transition-transform duration-300 ease-out motion-reduce:transition-none ${
        tucked ? 'translate-y-28' : 'translate-y-0'
      }`}
    >
      <Tag
        ref={ref}
        role={fixed ? undefined : 'navigation'}
        aria-label={label}
        data-open={open}
        data-view={view}
        className="island dock pointer-events-auto"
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
          // Solo el foco de teclado abre: un clic también da foco y no debe dejarlo abierto.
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
        <div className="island-head">
          <NavLink
            to="/"
            onClick={onNavigate}
            aria-label={t('nav.home')}
            className="font-display text-base font-bold tracking-tight text-white"
          >
            arc<span className="text-glow">lit</span>
          </NavLink>

          <button
            type="button"
            className="island-trigger"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? t('menu.close') : t('nav.openIn', d(current.label))}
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
              {d(current.label)}
            </span>
            <ChevronDown size={18} className="island-chevron ml-2" />
          </button>
        </div>

        {/* Con el dock cerrado, el menú no recibe foco (inert). */}
        <div id={panelId} className="island-panel" inert={!open}>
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
                <ul className="grid gap-1 px-2.5 pt-3 pb-1">
                  <li className="island-item" style={{ '--i': 0 }}>
                    <NavLink
                      to={home.to}
                      end
                      onClick={onNavigate}
                      className="island-link flex flex-col items-start rounded-2xl px-3.5 py-2.5 text-left"
                    >
                      <span className="text-[15px] font-medium">{d(home.label)}</span>
                      <span className="text-[13px] opacity-70">{d(home.desc)}</span>
                    </NavLink>
                  </li>
                  {sections.map((s, i) => (
                    <li key={s.key} className="island-item" style={{ '--i': i + 1 }}>
                      <button
                        ref={(el) => (drillEls.current[s.key] = el)}
                        type="button"
                        aria-current={activeSection?.key === s.key ? 'page' : undefined}
                        onClick={() => goTo(s.key, () => backEls.current[s.key])}
                        className="island-link flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left"
                      >
                        <span className="flex flex-col items-start">
                          <span className="text-[15px] font-medium">{d(s.label)}</span>
                          <span className="text-[13px] opacity-70">{d(s.desc)}</span>
                        </span>
                        <ChevronRight size={18} className="island-drill" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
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
                  <div className="px-2.5 pt-3 pb-1">
                    <div className="island-item flex items-center justify-between pb-2" style={{ '--i': 0 }}>
                      <button
                        ref={(el) => (backEls.current[s.key] = el)}
                        type="button"
                        onClick={() => goTo('menu', () => drillEls.current[s.key])}
                        className="btn-ghost inline-flex h-9 items-center gap-1 rounded-full pr-3 pl-2 text-sm font-medium"
                      >
                        <ChevronLeft size={18} aria-hidden="true" />
                        {d(s.label)}
                      </button>
                      {s.overview && (
                        <NavLink
                          to={s.overview}
                          end
                          onClick={onNavigate}
                          className="btn-ghost inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium"
                        >
                          {d("Ver todo")}
                          <ArrowRight size={15} aria-hidden="true" />
                        </NavLink>
                      )}
                    </div>
                    <ul className="grid max-h-[min(26rem,60dvh)] grid-cols-[repeat(auto-fill,minmax(11.5rem,1fr))] gap-2 overflow-y-auto">
                      {s.items.map((item, i) => (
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
                              <span className="text-[15px] font-medium">{d(item.label)}</span>
                              <span className="text-[13px] opacity-70">{d(item.desc)}</span>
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
      </Tag>
    </div>
  )
}
