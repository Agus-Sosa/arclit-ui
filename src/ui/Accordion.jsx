import { useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cx } from './cx.js'

/**
 * Acordeón: una lista de títulos que abren y cierran su contenido. El que está abierto tiene un riel de luz
 * a la izquierda, que se enciende de arriba hacia abajo.
 *
 * Props:
 * - items:       [{ id, title, content }]
 * - type:        'single' (por defecto: solo uno abierto a la vez) | 'multiple' (todos los que quieras)
 * - defaultOpen: los ids abiertos al empezar
 *
 * Teclado: Enter y Espacio abren y cierran; las flechas arriba y abajo pasan de un título al siguiente
 * (y de la última a la primera), e Inicio y Fin van a los extremos.
 */
export function Accordion({ items, type = 'single', defaultOpen = [], className, ...props }) {
  const uid = useId()
  const [open, setOpen] = useState(() => new Set(defaultOpen))
  const triggers = useRef({})

  const toggle = (id) =>
    setOpen((prev) => {
      // En 'single' se parte de vacío: queda abierto solo este, o ninguno si ya lo estaba.
      const next = new Set(type === 'single' ? [] : prev)
      if (prev.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const onKeyDown = (e, index) => {
    let target = null
    if (e.key === 'ArrowDown') target = (index + 1) % items.length
    else if (e.key === 'ArrowUp') target = (index - 1 + items.length) % items.length
    else if (e.key === 'Home') target = 0
    else if (e.key === 'End') target = items.length - 1
    if (target == null) return
    e.preventDefault()
    triggers.current[items[target].id]?.focus()
  }

  return (
    <div className={cx('accordion', className)} {...props}>
      {items.map((item, index) => {
        const isOpen = open.has(item.id)
        return (
          <div key={item.id} className="accordion-item" data-open={isOpen}>
            <h3 className="accordion-heading">
              <button
                ref={(el) => (triggers.current[item.id] = el)}
                type="button"
                id={`${uid}-trigger-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-panel-${item.id}`}
                className="accordion-trigger"
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => onKeyDown(e, index)}
              >
                <span>{item.title}</span>
                <ChevronDown size={18} className="accordion-chevron" aria-hidden="true" />
              </button>
            </h3>
            {/* Cerrado, el contenido no recibe foco (inert) ni lo lee el lector de pantalla. */}
            <div
              id={`${uid}-panel-${item.id}`}
              role="region"
              aria-labelledby={`${uid}-trigger-${item.id}`}
              className="accordion-panel"
              inert={!isOpen}
            >
              <div className="accordion-panel-inner">
                <div className="accordion-content">{item.content}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
