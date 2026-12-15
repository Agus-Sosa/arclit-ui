import { useEffect, useId, useRef, useState } from 'react'
import { ChevronRight, ChevronsLeft, ChevronsRight, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Avatar } from '../../ui/Avatar.jsx'
import { useT } from '../../ui/Language.jsx'

/**
 * Barra lateral: un menú vertical con íconos, que se puede colapsar a una columna angosta de solo íconos.
 * El ítem de la página actual se llena de luz, los grupos se separan con una línea y un título, los ítems
 * pueden llevar un contador, y abajo hay lugar para el usuario.
 *
 * Props:
 * - label:     el nombre accesible del menú
 * - mark:      el logo corto (un ícono o una letra): es lo único del encabezado que se ve colapsada
 * - brand:     el nombre al lado del logo (se esconde al colapsar)
 * - groups:    [{ title?, items: [{ id, label, icon, badge?, to? }] }]. Con `to`, cada ítem es un NavLink del
 *              enrutador y la página actual se detecta sola. Sin `to`, son botones y la actual la dice `value`.
 * - value / onChange: el ítem activo, solo para ítems sin `to`
 * - collapsed / onCollapsedChange: si está colapsada (controlada). Sin `collapsed`, ella guarda su estado y
 *                                  `defaultCollapsed` dice con cuál arranca
 * - collapsible: false esconde el botón de colapsar
 * - expandOnHover: sin botón. Queda colapsada y se abre sola, por encima del contenido, cuando pasás el mouse o
 *              la enfocás con el teclado; al salir, vuelve a colapsarse. En una pantalla táctil, un toque la abre
 *              (sin elegir ningún ítem) y un toque afuera la cierra. Reserva el ancho de la colapsada, así
 *              la página no se mueve. Ignora `collapsed` y `defaultCollapsed`.
 * - footer:    lo que va abajo, por ejemplo un <SidebarUser />
 * - onClose:   si se pasa, el botón del encabezado cierra (una cruz) en vez de colapsar: sirve cuando la barra va
 *              dentro de un Panel lateral
 * - embedded:  sin superficie propia (ni borde ni fondo ni sombra): ocupa todo lo que la contiene
 *
 * Teclado: Tab recorre los ítems; el foco enciende el borde del ítem. El botón de colapsar dice si el menú está
 * expandido (aria-expanded). Con expandOnHover, el foco del teclado también la abre. Colapsada, cada ítem muestra su nombre como ayuda al pasar el mouse.
 */
export function Sidebar({
  label,
  mark,
  brand,
  groups = [],
  value,
  onChange,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  collapsible = true,
  expandOnHover = false,
  footer,
  onClose,
  embedded = false,
  className = '',
}) {
  const t = useT()
  label ??= t('sidebar.label')
  const navId = useId()
  const [inner, setInner] = useState(defaultCollapsed)
  const controlled = collapsedProp !== undefined
  // Con expandOnHover, la barra se abre mientras el mouse está encima o el foco del teclado está adentro.
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const collapsed = expandOnHover ? !(hovered || focused) : controlled ? collapsedProp : inner
  const barRef = useRef(null)
  const tapOpened = useRef(false) // el toque que está en curso la abrió: no tiene que elegir el ítem tocado

  // Un toque afuera la cierra (con el mouse lo hace el pointerleave; el toque no tiene "salir").
  useEffect(() => {
    if (!expandOnHover || !hovered) return undefined
    const onDown = (e) => {
      if (e.pointerType === 'touch' && barRef.current && !barRef.current.contains(e.target)) setHovered(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [expandOnHover, hovered])

  const setCollapsed = (next) => {
    if (!controlled) setInner(next)
    onCollapsedChange?.(next)
  }

  const renderItem = (item) => {
    const content = (
      <>
        <span className="sidebar-icon" aria-hidden="true">
          <item.icon size={20} />
        </span>
        <span className="sidebar-label">{item.label}</span>
        {item.badge != null && <span className="sidebar-badge">{item.badge}</span>}
      </>
    )
    const common = { className: 'sidebar-item', title: collapsed && !expandOnHover ? item.label : undefined }
    if (item.to) {
      return (
        <NavLink to={item.to} end={item.to === '/'} {...common}>
          {content}
        </NavLink>
      )
    }
    return (
      <button
        type="button"
        aria-current={item.id === value ? 'page' : undefined}
        onClick={() => onChange?.(item.id)}
        {...common}
      >
        {content}
      </button>
    )
  }

  const hoverProps = expandOnHover
    ? {
        onPointerEnter: (e) => e.pointerType === 'mouse' && setHovered(true),
        // Con un toque, el pointerleave llega apenas levantás el dedo: solo el mouse cierra al salir.
        onPointerLeave: (e) => e.pointerType === 'mouse' && setHovered(false),
        onPointerDownCapture: (e) => {
          tapOpened.current = false
          if (e.pointerType === 'touch' && collapsed) {
            tapOpened.current = true
            setHovered(true)
          }
        },
        // El primer toque solo la abre: no elige el ítem que quedó debajo del dedo.
        onClickCapture: (e) => {
          if (!tapOpened.current) return
          tapOpened.current = false
          e.preventDefault()
          e.stopPropagation()
        },
        // Solo el foco del teclado la abre: un clic con el mouse deja el foco adentro pero no debe mantenerla abierta.
        onFocus: (e) => e.target.matches(':focus-visible') && setFocused(true),
        onBlur: (e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false),
      }
    : {}

  const bar = (
    <div
      ref={barRef}
      data-collapsed={collapsed}
      data-embedded={embedded || undefined}
      data-hover={expandOnHover || undefined}
      className={`sidebar ${className}`}
      {...hoverProps}
    >
      <div className="sidebar-head">
        <div className="sidebar-brand">
          {mark && (
            <span className="sidebar-mark" aria-hidden="true">
              {mark}
            </span>
          )}
          {brand && <span className="sidebar-brand-text">{brand}</span>}
        </div>
        {onClose ? (
          <button type="button" className="sidebar-toggle" aria-label={t('menu.close')} onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        ) : (
          collapsible &&
          !expandOnHover && (
            <button
              type="button"
              className="sidebar-toggle"
              aria-expanded={!collapsed}
              aria-controls={navId}
              aria-label={collapsed ? t('sidebar.expand') : t('sidebar.collapse')}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? (
                <ChevronsRight size={18} aria-hidden="true" />
              ) : (
                <ChevronsLeft size={18} aria-hidden="true" />
              )}
            </button>
          )
        )}
      </div>

      <nav id={navId} aria-label={label} className="sidebar-nav">
        {groups.map((group, i) => (
          <div key={group.title ?? i} className="sidebar-group">
            {group.title && <p className="sidebar-group-title">{group.title}</p>}
            <ul>
              {group.items.map((item) => (
                <li key={item.id}>{renderItem(item)}</li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {footer && <div className="sidebar-footer">{footer}</div>}
    </div>
  )

  // Con expandOnHover, un riel reserva el ancho de la colapsada y la barra se abre por encima.
  return expandOnHover ? <div className="sidebar-rail">{bar}</div> : bar
}

/**
 * El usuario, para poner en el pie de la barra: un avatar con su nombre y su rol. Al colapsar queda solo el avatar.
 * Con `onClick`, es un botón (por ejemplo, para abrir su perfil).
 */
export function SidebarUser({ name, role, src, status, onClick }) {
  const Comp = onClick ? 'button' : 'div'
  return (
    <Comp type={onClick ? 'button' : undefined} className="sidebar-user" onClick={onClick}>
      <Avatar name={name} src={src} status={status} size="sm" />
      <span className="sidebar-user-text">
        <span className="sidebar-user-name">{name}</span>
        {role && <span className="sidebar-user-role">{role}</span>}
      </span>
      {onClick && <ChevronRight size={18} className="sidebar-user-chevron" aria-hidden="true" />}
    </Comp>
  )
}
