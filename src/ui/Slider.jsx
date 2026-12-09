import { useId, useState } from 'react'
import { cx } from './cx.js'

/**
 * Deslizador: elige un número arrastrando una perilla. Está hecho sobre el `<input type="range">` nativo, así que
 * el teclado (flechas, Inicio, Fin, Re Pág, Av Pág), el toque y el lector de pantalla funcionan solos. Lo que
 * se dibuja es el tramo encendido de la pista y la perilla luminosa.
 *
 * Props:
 * - label:        el nombre (obligatorio)
 * - min, max, step
 * - value / defaultValue: controlado o no controlado
 * - onChange:     (valor: number) => void
 * - showValue:    muestra el valor actual a la derecha del nombre (por defecto, sí)
 * - format:       (valor) => texto, para mostrarlo como quieras (por ejemplo, con "%")
 */
export function Slider({
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue = 50,
  onChange,
  showValue = true,
  format = (v) => v,
  disabled = false,
  className,
  style,
  ...props
}) {
  const id = useId()
  const [inner, setInner] = useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : inner
  const percent = max === min ? 0 : ((current - min) / (max - min)) * 100

  return (
    <div className={cx('slider-field', className)} style={style}>
      <div className="slider-head">
        <label htmlFor={id}>{label}</label>
        {showValue && (
          <output htmlFor={id} className="slider-value">
            {format(current)}
          </output>
        )}
      </div>
      <input
        id={id}
        type="range"
        className="slider"
        min={min}
        max={max}
        step={step}
        value={current}
        disabled={disabled}
        style={{ '--p': `${percent}%` }}
        onChange={(e) => {
          const next = Number(e.target.value)
          if (!controlled) setInner(next)
          onChange?.(next)
        }}
        {...props}
      />
    </div>
  )
}
