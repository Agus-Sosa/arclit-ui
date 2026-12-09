import { cx } from './cx.js'

/**
 * Progreso: una barra que se llena con luz. La punta del tramo lleno brilla, como la luz que viaja hasta ahí.
 *
 * Props:
 * - value:     de 0 a 100. Si no se pasa, la barra es "indeterminada": una luz que va y viene, para cuando no se
 *              sabe cuánto falta.
 * - label:     el nombre (para el lector de pantalla y, si se muestra, encima de la barra)
 * - showValue: muestra el porcentaje a la derecha del nombre (solo con `value`)
 * - size:      'md' (por defecto) | 'sm'
 */
export function Progress({ value, label, showValue = false, size = 'md', className, style, ...props }) {
  const indeterminate = value == null
  const clamped = indeterminate ? 0 : Math.min(100, Math.max(0, value))
  const rounded = Math.round(clamped)

  return (
    <div className={cx('progress', className)} style={style} data-size={size} {...props}>
      {(label || showValue) && (
        <div className="progress-head">
          <span>{label}</span>
          {showValue && !indeterminate && <span className="progress-value">{rounded}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={indeterminate ? undefined : rounded}
        data-indeterminate={indeterminate}
        data-complete={!indeterminate && clamped >= 100}
        className="progress-track"
      >
        <span className="progress-fill" style={indeterminate ? undefined : { width: `${clamped}%` }} />
      </div>
    </div>
  )
}
