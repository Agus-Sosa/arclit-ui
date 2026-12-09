import { useEffect, useRef, useState } from 'react'
import { cx } from './cx.js'

/**
 * Casilla: marca una opción. Está hecha sobre el `<input type="checkbox">` nativo (que queda invisible pero
 * enfocable), así que el teclado, el toque y el lector de pantalla funcionan solos. Lo que se dibuja es la caja:
 * al marcarla se enciende por dentro y la tilde se traza con una línea de luz.
 *
 * Props:
 * - checked / defaultChecked: controlada o no controlada (como un <input>)
 * - onChange:    (checked: boolean) => void
 * - indeterminate: el estado "algunas, no todas" (por ejemplo, una casilla que resume a otras). Se muestra con
 *                una raya en lugar de la tilde
 * - disabled
 * - children:    el texto al lado. Hacer clic en el texto también la cambia
 */
export function Checkbox({ checked, defaultChecked = false, onChange, indeterminate = false, disabled = false, children, className, style, ...props }) {
  const ref = useRef(null)
  const [inner, setInner] = useState(defaultChecked)
  const controlled = checked !== undefined
  const on = controlled ? checked : inner

  // "Indeterminado" no es un atributo HTML: solo se puede poner desde el código.
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate
  }, [indeterminate, on])

  return (
    <label className={cx('check', className)} style={style} data-disabled={disabled}>
      <input
        ref={ref}
        type="checkbox"
        className="check-input"
        checked={on}
        disabled={disabled}
        onChange={(e) => {
          if (!controlled) setInner(e.target.checked)
          onChange?.(e.target.checked)
        }}
        {...props}
      />
      <span className="check-box" aria-hidden="true">
        <svg viewBox="0 0 16 16" className="check-mark">
          <path className="check-tick" pathLength="1" d="M3.5 8.5l3 3 6-7" />
          <path className="check-dash" pathLength="1" d="M4.5 8h7" />
        </svg>
      </span>
      {children && <span className="check-text">{children}</span>}
    </label>
  )
}
