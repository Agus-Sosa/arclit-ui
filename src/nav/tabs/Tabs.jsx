import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'

/** Los ids que se conectan entre una pestaña y su panel (para `aria-controls` y `aria-labelledby`). */
export const tabId = (prefix, id) => `${prefix}-tab-${id}`
export const panelId = (prefix, id) => `${prefix}-panel-${id}`

/**
 * Pestañas con riel de luz: una barra siempre visible donde una luz se desliza, con un poco de elasticidad,
 * hasta la pestaña activa.
 *
 * Props:
 * - items:    [{ id, label }]
 * - value:    el id de la pestaña activa
 * - onChange: (id) => void, al elegir otra pestaña (con clic o con las flechas)
 * - label:    el nombre accesible de la barra
 * - idPrefix: para conectar cada pestaña con su panel; el panel lleva `id={panelId(idPrefix, id)}` y
 *             `aria-labelledby={tabId(idPrefix, id)}`
 * - size:     'md' (por defecto) | 'sm'
 * - preview:  versión quieta, sin foco ni clics, para mostrarla dentro de una tarjeta
 *
 * Teclado: Tab llega a la pestaña activa; las flechas izquierda y derecha cambian de pestaña, y Inicio y
 * Fin van a la primera y a la última.
 */
export default function Tabs({ items, value, onChange, label, idPrefix, size = 'md', preview = false, className = '' }) {
  const generated = useId()
  const prefix = idPrefix ?? generated
  const listRef = useRef(null)
  const tabEls = useRef({})
  const [box, setBox] = useState(null) // posición y ancho de la pestaña activa, para la luz
  const [ready, setReady] = useState(false) // recién después de la primera medida se anima

  const measure = () => {
    const el = tabEls.current[value]
    if (el) setBox({ x: el.offsetLeft, w: el.offsetWidth })
  }

  useLayoutEffect(() => {
    measure()
  }, [value, items])

  // Si cambia el tamaño de la barra o de una pestaña (por ejemplo al cargar la tipografía), la luz se reajusta.
  useEffect(() => {
    const ro = new ResizeObserver(measure)
    if (listRef.current) ro.observe(listRef.current)
    Object.values(tabEls.current).forEach((el) => el && ro.observe(el))
    return () => ro.disconnect()
  }, [value, items])

  useEffect(() => {
    if (!box || ready) return undefined
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [box, ready])

  const onKeyDown = (e) => {
    const ids = items.map((item) => item.id)
    const i = ids.indexOf(value)
    let next = null
    if (e.key === 'ArrowRight') next = ids[(i + 1) % ids.length]
    else if (e.key === 'ArrowLeft') next = ids[(i - 1 + ids.length) % ids.length]
    else if (e.key === 'Home') next = ids[0]
    else if (e.key === 'End') next = ids[ids.length - 1]
    if (next == null) return
    e.preventDefault()
    onChange?.(next)
    tabEls.current[next]?.focus()
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      aria-hidden={preview || undefined}
      inert={preview}
      data-size={size}
      data-ready={ready}
      className={`tabs ${className}`}
      onKeyDown={onKeyDown}
      style={box ? { '--x': `${box.x}px`, '--w': `${box.w}px` } : undefined}
    >
      <span className="tabs-light" data-visible={Boolean(box)} aria-hidden="true" />
      {items.map((item) => {
        const selected = item.id === value
        return (
          <button
            key={item.id}
            ref={(el) => (tabEls.current[item.id] = el)}
            type="button"
            role="tab"
            id={tabId(prefix, item.id)}
            aria-selected={selected}
            aria-controls={idPrefix ? panelId(prefix, item.id) : undefined}
            tabIndex={selected ? 0 : -1}
            className="tab"
            onClick={() => onChange?.(item.id)}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
