import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from './Button.jsx'
import { cx } from './cx.js'
import { pickSide } from './placement.js'

const GAP = 8 // entre el botón y el menú
const MARGIN = 8 // contra el borde de la pantalla

/**
 * Menú desplegable: un botón que abre una lista de opciones. Una sola luz recorre la lista y se queda en la
 * opción que tenés el mouse o el teclado encima, con un poco de elasticidad.
 *
 * Props:
 * - label:  el texto del botón
 * - items:  [{ id, label, icon?, onSelect?, disabled? }] o { separator: true } para una línea divisoria
 * - align:  'start' (por defecto: el menú nace en el borde izquierdo del botón) | 'end' (en el derecho)
 * - size, shape: el tamaño y la forma del botón (los de Button). Con shape="circle" y un ícono de `label` queda un botón chico.
 * - chevron: false para quitar la flecha del botón (por defecto se ve)
 * - triggerLabel: el nombre del botón para lectores de pantalla (necesario si `label` es solo un ícono)
 *
 * Teclado (como pide la accesibilidad): Enter, Espacio o flecha abajo abren y llevan a la primera opción.
 * Flechas arriba y abajo recorren (saltando las desactivadas y dando la vuelta), Inicio y Fin van a los extremos,
 * Enter o Espacio eligen, Escape cierra y devuelve el foco al botón, y Tab cierra.
 *
 * Se abre por encima de todo (en la capa superior del navegador), así ningún contenedor con desplazamiento lo recorta,
 * y si abajo no hay lugar se abre hacia arriba.
 *
 * Elegir una opción llama a su `onSelect` y cierra el menú.
 */
export function Menu({ label, items, align = 'start', size, shape, chevron = true, triggerLabel, className, ...props }) {
  const uid = useId()
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const menuRef = useRef(null)
  const itemEls = useRef({})
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1) // posición (en `items`) de la opción donde está la luz
  const [light, setLight] = useState({ top: 0, height: 0 })

  // Las posiciones que se pueden elegir (sin líneas divisorias ni opciones desactivadas).
  const enabled = items.map((item, i) => (!item.separator && !item.disabled ? i : -1)).filter((i) => i >= 0)

  const close = (focusTrigger = false) => {
    setOpen(false)
    setActive(-1)
    if (focusTrigger) triggerRef.current?.focus()
  }
  const openAt = (position) => {
    setOpen(true)
    setActive(position)
  }
  const moveTo = (position) => setActive(position)

  // Al abrir con el teclado o con el mouse, el foco va a la opción activa.
  useEffect(() => {
    if (open && active >= 0) itemEls.current[active]?.focus({ preventScroll: true })
  }, [open, active])

  // Abre y cierra el menú en la capa superior, y lo mantiene pegado al botón si la página se mueve.
  useLayoutEffect(() => {
    const menu = menuRef.current
    if (!open) {
      if (menu.matches(':popover-open')) menu.hidePopover()
      return undefined
    }
    const place = () => {
      const t = triggerRef.current.getBoundingClientRect()
      const { offsetWidth: w, offsetHeight: h } = menu
      const side = pickSide({
        below: window.innerHeight - t.bottom - GAP - MARGIN,
        above: t.top - GAP - MARGIN,
        needed: h,
        preferred: 'bottom',
      })
      const left = align === 'end' ? t.right - w : t.left
      menu.style.left = `${Math.max(MARGIN, Math.min(left, window.innerWidth - w - MARGIN))}px`
      menu.style.top = `${Math.max(MARGIN, side === 'bottom' ? t.bottom + GAP : t.top - GAP - h)}px`
      menu.dataset.side = side
    }
    if (!menu.matches(':popover-open')) menu.showPopover()
    place()
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true)
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
    }
  }, [open, align])

  // La luz se coloca sobre la opción activa (mide su posición y su alto).
  useLayoutEffect(() => {
    const el = itemEls.current[active]
    if (el) setLight({ top: el.offsetTop, height: el.offsetHeight })
  }, [active, open])

  // Un clic fuera del menú lo cierra.
  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) close()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  const step = (delta) => {
    const at = enabled.indexOf(active)
    const next = enabled[(at + delta + enabled.length) % enabled.length]
    moveTo(next)
  }

  const onTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      openAt(enabled[0])
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      openAt(enabled[enabled.length - 1])
    }
  }

  const onMenuKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      step(1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      step(-1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      moveTo(enabled[0])
    } else if (e.key === 'End') {
      e.preventDefault()
      moveTo(enabled[enabled.length - 1])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      close(true)
    } else if (e.key === 'Tab') {
      close()
    }
  }

  return (
    <div {...props} ref={rootRef} className={cx('menu-root', className)}>
      <Button
        ref={triggerRef}
        variant="off"
        size={size}
        shape={shape}
        aria-label={triggerLabel}
        id={`${uid}-trigger`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`${uid}-menu`}
        onClick={() => (open ? close() : openAt(enabled[0]))}
        onKeyDown={onTriggerKeyDown}
      >
        {label}
        {chevron && <ChevronDown size={16} className="menu-chevron" aria-hidden="true" />}
      </Button>

      <div
        ref={menuRef}
        id={`${uid}-menu`}
        popover="manual"
        role="menu"
        aria-labelledby={`${uid}-trigger`}
        data-open={open}
        className="menu"
        inert={!open}
        onKeyDown={onMenuKeyDown}
      >
        <span className="menu-light" data-on={active >= 0} aria-hidden="true" style={{ '--top': `${light.top}px`, '--height': `${light.height}px` }} />
        {items.map((item, i) =>
          item.separator ? (
            <div key={`sep-${i}`} role="separator" className="menu-separator" />
          ) : (
            <button
              key={item.id}
              ref={(el) => (itemEls.current[i] = el)}
              type="button"
              role="menuitem"
              tabIndex={-1}
              disabled={item.disabled}
              className="menu-item"
              onPointerEnter={() => !item.disabled && moveTo(i)}
              onClick={() => {
                item.onSelect?.(item)
                close(true)
              }}
            >
              {item.icon && <item.icon size={17} aria-hidden="true" />}
              {item.label}
            </button>
          ),
        )}
      </div>
    </div>
  )
}
