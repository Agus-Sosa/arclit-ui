import { Children, cloneElement, useId, useRef, useState } from 'react'
import { cx } from './cx.js'

// Lo que se espera con el mouse encima antes de mostrar el texto, para que no salte al pasar de largo.
const SHOW_DELAY_MS = 250

/**
 * Tooltip: un texto corto que aparece junto a un elemento al pasar el mouse o llegar con el teclado.
 *
 * - label:    el texto
 * - side:     'top' (por defecto) | 'bottom' | 'left' | 'right'
 * - children: UN solo elemento (un botón, un ícono…); recibe `aria-describedby` apuntando al texto
 *
 * Cumple lo que pide la accesibilidad: se puede cerrar con Escape (sin cerrar el modal que lo contenga),
 * se puede pasar el mouse por encima del texto sin que desaparezca, y el texto sigue ahí mientras se lo usa.
 * Limitación: no mide el espacio de la pantalla. Si el elemento está pegado al borde, elegí otro `side`.
 */
export function Tooltip({ label, side = 'top', children, className, ...props }) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const timer = useRef(null)

  const show = (delay = SHOW_DELAY_MS) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(true), delay)
  }
  const hide = () => {
    clearTimeout(timer.current)
    setOpen(false)
  }

  return (
    <span
      {...props}
      className={cx('tooltip-wrap', className)}
      onMouseEnter={() => show()}
      onMouseLeave={hide}
      onFocus={(e) => {
        // Solo el foco de teclado lo muestra al instante: un clic también da foco y no tiene que abrirlo.
        if (e.target.matches(':focus-visible')) show(0)
      }}
      onBlur={hide}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.preventDefault() // si está dentro de un modal, este Escape cierra solo el tooltip
          hide()
        }
      }}
    >
      {cloneElement(Children.only(children), { 'aria-describedby': id })}
      <span id={id} role="tooltip" className="tooltip" data-side={side} data-open={open}>
        {label}
      </span>
    </span>
  )
}
