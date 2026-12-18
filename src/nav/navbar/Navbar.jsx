import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useT } from '../../ui/Language.jsx'

// El ancho máximo del panel desplegable, igual que en el CSS (27 rem), y el aire que le queda a los costados.
const PANEL_MAX_PX = 432
const PANEL_GAP_PX = 12
// Tiempo de gracia antes de cerrar un desplegable al sacar el mouse (alcanza para cruzar el hueco hasta el panel).
const CLOSE_DELAY_MS = 180

/**
 * Barra superior: la barra clásica de un sitio, con el logo, los enlaces y las acciones. Debajo del enlace de
 * la página actual hay una luz que se desliza (con un poco de elasticidad) cuando cambiás de página. Un enlace
 * puede abrir un menú desplegable.
 *
 * Props:
 * - brand:    lo que va a la izquierda (el logo)
 * - items:    [{ id, label, to?, children? }]. Con `to` cada enlace es un NavLink del enrutador y la página actual
 *             se detecta sola. Sin `to`, son botones y la actual la dice `value` (sirve para demos).
 *             Con `children` ([{ id, label, desc?, icon?, to? }]) el elemento no es un enlace sino un botón que
 *             abre un panel con esos enlaces (una tarjeta por cada uno).
 * - value / onChange: la página activa, solo para elementos sin `to`
 * - actions:  lo que va a la derecha (botones). Lo que lleve el atributo `data-wide-only` se esconde cuando la
 *             barra es angosta (conviene repetirlo en `menuActions`, para que no se pierda)
 * - menuActions: lo que se agrega al final del menú de la barra angosta (por ejemplo, los botones de entrar y
 *             registrarse, que en ese modo se esconden de la barra)
 * - label:    el nombre accesible de la barra
 * - sticky:   queda pegada arriba al scrollear
 * - layout:   'auto' (por defecto: se adapta al ancho de la barra), 'wide' (siempre con los enlaces a la vista)
 *             o 'compact' (siempre con el menú). Sirve para mostrarla en un espacio que no es el real.
 * - preview:  versión quieta, sin foco ni clics, para mostrarla dentro de una tarjeta
 *
 * Cuando la barra es angosta (menos de 44 rem de ancho, medidos sobre la barra y no sobre la pantalla), los
 * enlaces pasan a un menú que se abre con el botón de la derecha; ahí cada desplegable se muestra como un grupo.
 *
 * Desplegables: se abren al pasar el mouse (con una demora corta para cerrar) o con un toque o un clic, que además
 * lo deja fijo hasta que lo toques de nuevo o hagas clic afuera. Con teclado: Enter o Espacio en el botón lo abren,
 * la flecha hacia abajo salta al primer enlace, Tab recorre los enlaces, y Escape lo cierra y devuelve el foco al
 * botón. Es un "disclosure" (un botón con aria-expanded que muestra un panel), no un menú ARIA.
 */
export default function Navbar({
  brand,
  items = [],
  value,
  onChange,
  actions,
  menuActions,
  label,
  sticky = false,
  layout = 'auto',
  preview = false,
  className = '',
}) {
  const t = useT()
  label ??= t('nav.main')
  const menuId = useId()
  const rootRef = useRef(null)
  const linksRef = useRef(null)
  const buttonRef = useRef(null)
  const triggerEls = useRef({}) // el botón de cada desplegable
  const panelEls = useRef({}) // el panel de cada desplegable
  const closeTimer = useRef(null)
  const [box, setBox] = useState(null) // posición y ancho del enlace activo, para la luz
  // La luz solo viaja (con transición) un rato después de cambiar de página. Si cambia el tamaño de la barra se
  // reacomoda al instante, sin barrer de un lado a otro.
  const [moving, setMoving] = useState(false)
  const lastActive = useRef(null)
  const settle = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [open, setOpen] = useState(null) // el desplegable abierto: { id, pinned } o null
  const [shift, setShift] = useState(0) // cuánto se corre el panel para no pasarse de los costados de la barra
  const [groupsWithCurrent, setGroupsWithCurrent] = useState([]) // los desplegables que tienen adentro la página actual

  const hasChildren = (item) => Array.isArray(item.children) && item.children.length > 0

  // Mide el elemento de la página actual: un enlace con aria-current="page" o el botón de un desplegable que
  // tiene adentro la página actual (aria-current="true"). Solo los de primer nivel: los del panel no cuentan.
  const measure = () => {
    const wrap = linksRef.current
    if (!wrap) return

    // ¿Qué desplegables tienen adentro la página actual? (un NavLink del panel dice aria-current="page")
    const withCurrent = items
      .filter((item) => hasChildren(item) && panelEls.current[item.id]?.querySelector('[aria-current="page"]'))
      .map((item) => item.id)
    setGroupsWithCurrent((prev) => (prev.join('|') === withCurrent.join('|') ? prev : withCurrent))

    const el = wrap.querySelector(':scope > .navbar-list > li > [aria-current]')
    if (!el || wrap.offsetWidth === 0) return setBox(null)
    if (lastActive.current && lastActive.current !== el) {
      setMoving(true)
      clearTimeout(settle.current)
      settle.current = setTimeout(() => setMoving(false), 800)
    }
    lastActive.current = el
    const next = { x: el.offsetLeft, w: el.offsetWidth }
    // Si no cambió nada, se conserva el mismo objeto y no se vuelve a dibujar.
    setBox((prev) => (prev && prev.x === next.x && prev.w === next.w ? prev : next))
  }

  useLayoutEffect(() => {
    measure()
  }, [value, items])

  // Si cambia el tamaño de la barra, o la página actual (un NavLink cambia aria-current solo), la luz se reajusta.
  useEffect(() => {
    const wrap = linksRef.current
    if (!wrap) return undefined
    const ro = new ResizeObserver(measure)
    ro.observe(wrap)
    const mo = new MutationObserver(measure)
    mo.observe(wrap, { attributes: true, attributeFilter: ['aria-current'], subtree: true })
    return () => {
      ro.disconnect()
      mo.disconnect()
    }
  }, [])

  useEffect(
    () => () => {
      clearTimeout(settle.current)
      clearTimeout(closeTimer.current)
    },
    [],
  )

  // El menú del modo angosto se cierra con un clic afuera.
  useEffect(() => {
    if (!menuOpen) return undefined
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [menuOpen])

  // Un desplegable abierto se cierra con un clic afuera de él.
  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (!e.target.closest?.('.navbar-item[data-open="true"]')) closeDropdown()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  const openDropdown = (id, pinned = false) => {
    clearTimeout(closeTimer.current)
    const trigger = triggerEls.current[id]
    const root = rootRef.current
    if (trigger && root) {
      // El panel nace alineado con su botón; si se pasa de un costado de la barra, se corre lo justo.
      const t = trigger.getBoundingClientRect()
      const n = root.getBoundingClientRect()
      const width = Math.min(PANEL_MAX_PX, n.width - PANEL_GAP_PX * 2)
      let x = t.left
      if (x + width > n.right - PANEL_GAP_PX) x = n.right - PANEL_GAP_PX - width
      if (x < n.left + PANEL_GAP_PX) x = n.left + PANEL_GAP_PX
      setShift(Math.round(x - t.left))
    }
    setOpen({ id, pinned })
  }
  const closeDropdown = () => {
    clearTimeout(closeTimer.current)
    setOpen(null)
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpen((cur) => (cur && !cur.pinned ? null : cur)), CLOSE_DELAY_MS)
  }

  const onKeyDown = (e) => {
    if (e.key !== 'Escape') return
    if (open) {
      const trigger = triggerEls.current[open.id]
      closeDropdown()
      trigger?.focus()
    } else if (menuOpen) {
      setMenuOpen(false)
      buttonRef.current?.focus()
    }
  }

  // Un enlace común (de la barra o del menú angosto).
  const renderLink = (item) => {
    const common = { className: 'navbar-link', onClick: () => setMenuOpen(false) }
    if (item.to) {
      return (
        <NavLink to={item.to} end={item.to === '/'} {...common}>
          {item.label}
        </NavLink>
      )
    }
    return (
      <button
        type="button"
        aria-current={item.id === value ? 'page' : undefined}
        {...common}
        onClick={() => {
          onChange?.(item.id)
          setMenuOpen(false)
        }}
      >
        {item.label}
      </button>
    )
  }

  // Una tarjeta dentro del panel de un desplegable: ícono, título y una línea de descripción.
  const renderDropItem = (child, index) => {
    const Icon = child.icon
    const common = {
      className: 'navbar-drop-item',
      style: { '--i': index },
      onClick: () => closeDropdown(),
    }
    const content = (
      <>
        <span className="navbar-drop-icon" aria-hidden="true">
          {Icon && <Icon size={18} />}
        </span>
        <span className="navbar-drop-text">
          <span className="navbar-drop-title">{child.label}</span>
          {child.desc && <span className="navbar-drop-desc">{child.desc}</span>}
        </span>
      </>
    )
    if (child.to) {
      return (
        <NavLink to={child.to} {...common}>
          {content}
        </NavLink>
      )
    }
    return (
      <button
        type="button"
        aria-current={child.id === value ? 'page' : undefined}
        {...common}
        onClick={() => {
          onChange?.(child.id)
          closeDropdown()
        }}
      >
        {content}
      </button>
    )
  }

  // Un elemento de la barra: un enlace, o un botón con su panel desplegable.
  const renderItem = (item) => {
    if (!hasChildren(item)) return <li key={item.id}>{renderLink(item)}</li>

    const isOpen = open?.id === item.id
    const panelId = `${menuId}-${item.id}`
    // El botón se marca como "actual" si adentro está la página actual (por `value` o por el enrutador).
    const holdsCurrent = item.children.some((c) => c.id === value) || groupsWithCurrent.includes(item.id)
    return (
      <li
        key={item.id}
        className="navbar-item"
        data-open={isOpen}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return
          if (!isOpen) openDropdown(item.id, false)
          else clearTimeout(closeTimer.current)
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== 'mouse') return
          scheduleClose()
        }}
        onBlur={(e) => {
          // Si el foco se va de todo el elemento (botón y panel), se cierra.
          if (isOpen && !e.currentTarget.contains(e.relatedTarget)) closeDropdown()
        }}
      >
        <button
          ref={(el) => (triggerEls.current[item.id] = el)}
          type="button"
          className="navbar-link"
          aria-expanded={isOpen}
          aria-controls={panelId}
          aria-current={holdsCurrent ? 'true' : undefined}
          onClick={() => (isOpen && open.pinned ? closeDropdown() : openDropdown(item.id, true))}
          onKeyDown={(e) => {
            // La flecha hacia abajo abre el panel y salta al primer enlace.
            if (e.key !== 'ArrowDown') return
            e.preventDefault()
            openDropdown(item.id, true)
            requestAnimationFrame(() => panelEls.current[item.id]?.querySelector('.navbar-drop-item')?.focus())
          }}
        >
          {item.label}
          <ChevronDown size={16} className="navbar-chevron" aria-hidden="true" />
        </button>
        <div
          ref={(el) => (panelEls.current[item.id] = el)}
          id={panelId}
          className="navbar-dropdown"
          data-open={isOpen}
          inert={!isOpen}
          style={{ '--shift': `${shift}px` }}
        >
          <ul>
            {item.children.map((child, i) => (
              <li key={child.id}>{renderDropItem(child, i)}</li>
            ))}
          </ul>
        </div>
      </li>
    )
  }

  return (
    <nav
      ref={rootRef}
      aria-label={label}
      aria-hidden={preview || undefined}
      inert={preview}
      data-sticky={sticky}
      data-layout={layout}
      data-moving={moving}
      className={`navbar ${className}`}
      onKeyDown={onKeyDown}
      style={box ? { '--x': `${box.x}px`, '--w': `${box.w}px` } : undefined}
    >
      <div className="navbar-inner">
        {brand && <div className="navbar-brand">{brand}</div>}

        {/* Los enlaces a la vista. Cuando la barra es angosta se esconden y aparece el menú. */}
        <div ref={linksRef} className="navbar-links">
          <ul className="navbar-list">{items.map(renderItem)}</ul>
          <span className="navbar-light" data-visible={Boolean(box)} aria-hidden="true" />
        </div>

        <div className="navbar-actions">
          {actions}
          <button
            ref={buttonRef}
            type="button"
            className="navbar-menu-button btn-off"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? t('menu.close') : t('menu.open')}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* El modo angosto: cada desplegable se muestra como un grupo, con su título y sus enlaces a la vista. */}
      <div id={menuId} className="navbar-menu" data-open={menuOpen} inert={!menuOpen}>
        <ul>
          {items.map((item) =>
            hasChildren(item) ? (
              <li key={item.id} className="navbar-menu-group">
                <p className="navbar-menu-title">{item.label}</p>
                <ul>
                  {item.children.map((child) => (
                    <li key={child.id}>{renderLink(child)}</li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.id}>{renderLink(item)}</li>
            ),
          )}
        </ul>
        {menuActions && <div className="navbar-menu-actions">{menuActions}</div>}
      </div>
    </nav>
  )
}
