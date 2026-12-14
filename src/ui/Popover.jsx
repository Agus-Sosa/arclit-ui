import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { cx } from './cx.js'
import { pickSide } from './placement.js'

const GAP = 10 // el hueco entre el botón y el panel: ahí se ve el haz
const MARGIN = 8 // lo mínimo que el panel respeta del borde de la pantalla

/**
 * Popover: un panel flotante pegado a un botón, con lo que quieras adentro (un texto, un formulario, opciones).
 * Mientras está abierto, un haz de luz une el botón con el panel, y el panel nace desde el punto del botón,
 * no desde el centro.
 *
 * - trigger:   (props) => botón. Recibe { ref, onClick, 'aria-expanded', 'aria-controls', 'aria-haspopup' }:
 *              esparcilas en tu botón: <Popover trigger={(p) => <Button {...p}>Abrir</Button>} …>
 * - label:     el nombre del panel, para lectores de pantalla (obligatorio)
 * - placement: 'bottom-start' (por defecto) | 'bottom-end' | 'top-start' | 'top-end'. Si de ese lado no hay lugar,
 *              se abre del lado que tenga más. Nunca se sale de la pantalla.
 * - open / defaultOpen / onOpenChange: controlado o no, como prefieras
 * - children:  el contenido
 *
 * Se cierra con Escape (el foco vuelve al botón), con un clic afuera o al salir del panel con Tab. No es modal:
 * el resto de la página sigue activo. Escape cierra solo el popover, aunque esté dentro de un Modal; si adentro hay un campo con su lista abierta, Escape cierra primero esa lista.
 * El panel va en la capa superior del navegador (Popover API), así que ningún contenedor lo recorta.
 */
export function Popover({ trigger, label, placement = 'bottom-start', open: openProp, defaultOpen = false, onOpenChange, children, className, ...props }) {
  const uid = useId()
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const [inner, setInner] = useState(defaultOpen)
  const open = openProp ?? inner

  const setOpen = useCallback(
    (next) => {
      if (openProp === undefined) setInner(next)
      onOpenChange?.(next)
    },
    [openProp, onOpenChange],
  )
  const close = useCallback(
    (focusTrigger) => {
      setOpen(false)
      if (focusTrigger) triggerRef.current?.focus()
    },
    [setOpen],
  )

  // Coloca el panel junto al botón, del lado que tiene lugar, sin salirse de la pantalla.
  const place = useCallback(() => {
    const panel = panelRef.current
    const btn = triggerRef.current
    if (!panel || !btn) return
    const t = btn.getBoundingClientRect()
    const { offsetWidth: w, offsetHeight: h } = panel
    const [wantSide, align] = placement.split('-')
    const side = pickSide({
      below: window.innerHeight - t.bottom - GAP - MARGIN,
      above: t.top - GAP - MARGIN,
      needed: h,
      preferred: wantSide === 'top' ? 'top' : 'bottom',
    })
    const left = Math.max(MARGIN, Math.min(align === 'end' ? t.right - w : t.left, window.innerWidth - w - MARGIN))
    const top = side === 'bottom' ? t.bottom + GAP : t.top - GAP - h
    const anchor = Math.max(14, Math.min(t.left + t.width / 2 - left, w - 14))
    panel.style.left = `${left}px`
    panel.style.top = `${Math.max(MARGIN, top)}px`
    panel.style.setProperty('--ax', `${anchor}px`)
    panel.dataset.side = side
  }, [placement])

  // Abrir y cerrar el panel en la capa superior; al abrir, el foco va al primer control de adentro.
  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const shown = panel.matches(':popover-open')
    if (open && !shown) {
      panel.showPopover()
      place()
      const first = panel.querySelector('input, textarea, select, button, a[href], [tabindex]:not([tabindex="-1"])')
      ;(first ?? panel).focus({ preventScroll: true })
    } else if (!open && shown) panel.hidePopover()
  }, [open, place])

  // Mientras está abierto: sigue al botón si la página se mueve, y cierra con Escape o con un clic afuera.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      // Si el foco está en un campo de adentro con su propia lista abierta (un Combobox), Escape cierra primero esa lista.
      if (panelRef.current?.contains(e.target) && e.target.getAttribute?.('aria-expanded') === 'true') return
      e.preventDefault()
      e.stopPropagation()
      close(true)
    }
    const onDown = (e) => {
      if (!panelRef.current?.contains(e.target) && !triggerRef.current?.contains(e.target)) close(false)
    }
    document.addEventListener('keydown', onKey, true)
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true)
    return () => {
      document.removeEventListener('keydown', onKey, true)
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
    }
  }, [open, close, place])

  return (
    <>
      {trigger({
        ref: triggerRef,
        onClick: () => setOpen(!open),
        'aria-expanded': open,
        'aria-controls': `${uid}-panel`,
        'aria-haspopup': 'dialog',
      })}
      <div
        {...props}
        ref={panelRef}
        id={`${uid}-panel`}
        popover="manual"
        role="dialog"
        aria-label={label}
        tabIndex={-1}
        className={cx('popover', className)}
        onBlur={(e) => {
          // Salir del panel con Tab lo cierra (si el foco no va al botón ni se queda adentro).
          const to = e.relatedTarget
          if (to && !panelRef.current.contains(to) && !triggerRef.current?.contains(to)) close(false)
        }}
      >
        <span className="popover-beam" aria-hidden="true" />
        {children}
      </div>
    </>
  )
}
