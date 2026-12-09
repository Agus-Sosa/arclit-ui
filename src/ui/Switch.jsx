import { useId, useState } from 'react'
import { cx } from './cx.js'

/**
 * Interruptor: enciende o apaga una opción. Apagado es una pista oscura con una perilla gris; encendido, la luz
 * sube por la pista y la perilla se ilumina y se desliza con un poco de elasticidad.
 *
 * Props:
 * - checked / defaultChecked: controlado o no controlado (como un <input>)
 * - onChange: (checked: boolean) => void
 * - disabled
 * - size:     'md' (por defecto) | 'sm'
 * - children: el texto al lado. Hacer clic en el texto también lo cambia.
 *             Sin texto, pasale `aria-label` (el lector de pantalla necesita un nombre).
 *
 * Es un <button role="switch">: Espacio y Enter lo cambian.
 */
export function Switch({ checked, defaultChecked = false, onChange, disabled = false, size = 'md', children, className, style, ...props }) {
  const labelId = useId()
  const [inner, setInner] = useState(defaultChecked)
  const controlled = checked !== undefined
  const on = controlled ? checked : inner

  const toggle = () => {
    const next = !on
    if (!controlled) setInner(next)
    onChange?.(next)
  }

  const control = (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-labelledby={children ? labelId : undefined}
      disabled={disabled}
      data-size={size}
      className={cx('switch', !children && className)}
      style={children ? undefined : style}
      onClick={toggle}
      {...props}
    >
      <span className="switch-thumb" aria-hidden="true" />
    </button>
  )

  if (!children) return control
  return (
    <label className={cx('switch-field', className)} style={style} data-disabled={disabled}>
      {control}
      <span id={labelId}>{children}</span>
    </label>
  )
}
