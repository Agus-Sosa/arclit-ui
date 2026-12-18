import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/**
 * Barra inferior: la navegación de un celular. Una píldora flotante abajo, con un ícono y un nombre por cada
 * destino. El destino actual se enciende con luz, y uno de los botones puede ser el principal: un círculo con
 * luz que sobresale por arriba (por ejemplo, "Buscar" o "Nuevo").
 *
 * La luz es una sola pieza que se desliza, con un poco de elasticidad, hasta el destino que elegís.
 *
 * No depende de ningún router: cada ítem avisa con `onChange` y quien la usa decide a dónde ir.
 *
 * Props:
 * - items:     [{ id, label, icon, featured? }]. `icon` es un componente (como los de lucide-react). Con
 *              `featured: true` el ítem es el botón principal; su nombre queda solo para el lector de pantalla.
 * - value:     el id del destino actual (el principal no se marca como actual)
 * - onChange:  (id) => void, al tocar un ítem
 * - label:     el nombre accesible de la barra
 * - placement: 'fixed' (por defecto) la fija abajo de la pantalla; 'inline' la ancla abajo del contenedor más
 *              cercano que tenga `position: relative` (sirve para mostrarla dentro de un recuadro)
 *
 * Accesibilidad: es un <nav> con botones; el destino actual lleva aria-current="page". Con el teclado, Tab
 * recorre los botones y el foco enciende el borde. Respeta el área segura de los celulares con muesca.
 */
export default function BottomBar({ items, value, onChange, label, placement = 'fixed', className = '' }) {
  const barRef = useRef(null)
  const els = useRef({})
  const [box, setBox] = useState(null) // posición y ancho del destino actual, para la luz
  // La luz solo viaja (con transición) un rato después de elegir otro destino; si cambia el tamaño de la barra
  // se reacomoda al instante, para que no se vea barrer de un lado a otro.
  const [moving, setMoving] = useState(false)
  const lastValue = useRef(null)
  const settle = useRef(null)

  const current = items.some((i) => i.id === value && !i.featured) ? value : null

  const measure = () => {
    const el = current && els.current[current]
    if (!el) {
      setBox(null)
      return
    }
    if (lastValue.current !== null && lastValue.current !== current) {
      setMoving(true)
      clearTimeout(settle.current)
      settle.current = setTimeout(() => setMoving(false), 800)
    }
    lastValue.current = current
    setBox((prev) => (prev && prev.x === el.offsetLeft && prev.w === el.offsetWidth ? prev : { x: el.offsetLeft, w: el.offsetWidth }))
  }

  useEffect(() => () => clearTimeout(settle.current), [])

  useLayoutEffect(() => {
    measure()
  }, [current, items])

  // Si cambia el tamaño de la barra (girar el celular, cargar la tipografía), la luz se reajusta.
  useEffect(() => {
    const ro = new ResizeObserver(measure)
    if (barRef.current) ro.observe(barRef.current)
    return () => ro.disconnect()
  }, [current, items])

  return (
    <nav
      ref={barRef}
      aria-label={label}
      className={`bottombar ${className}`.trim()}
      data-placement={placement}
      data-moving={moving ? 'true' : undefined}
      style={box ? { '--x': `${box.x}px`, '--w': `${box.w}px` } : undefined}
    >
      <span className="bottombar-light" data-visible={box ? 'true' : 'false'} aria-hidden="true" />
      {items.map(({ id, label: name, icon: Icon, featured }) => {
        const isCurrent = id === current
        return (
          <button
            key={id}
            ref={(el) => {
              els.current[id] = el
            }}
            type="button"
            className="bottombar-item"
            data-featured={featured ? 'true' : undefined}
            data-current={isCurrent ? 'true' : undefined}
            aria-current={isCurrent ? 'page' : undefined}
            onClick={() => onChange?.(id)}
          >
            <Icon size={featured ? 24 : 22} strokeWidth={featured ? 2 : 1.75} aria-hidden="true" />
            <span className={featured ? 'sr-only' : 'bottombar-label'}>{name}</span>
          </button>
        )
      })}
    </nav>
  )
}
