import { useId, useState } from 'react'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

/**
 * Deslizador de rango: elige un mínimo y un máximo arrastrando dos perillas. El tramo entre las dos se enciende.
 * Está hecho sobre dos `<input type="range">` nativos, así que el teclado, el toque y el lector de pantalla funcionan.
 * - value / defaultValue: [mínimo, máximo]. Con `value` lo controlás vos.
 * - onChange([mínimo, máximo]): se llama al mover cualquiera de las dos perillas.
 * - min, max, step: el rango posible y el salto.
 * - label:         el nombre (se ve arriba, a la izquierda).
 * - format:        cómo se escribe cada valor, por ejemplo (v) => `$${v}`.
 * - showValue:     false para ocultar el texto "$10 – $580" de arriba a la derecha.
 * Las perillas no se cruzan: la de abajo se frena en la de arriba.
 */
export function RangeSlider({
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  onChange,
  showValue = true,
  format = (v) => v,
  disabled = false,
  className,
  style,
  ...props
}) {
  const t = useT()
  const id = useId()
  const controlled = value !== undefined
  const [inner, setInner] = useState(defaultValue ?? [min, max])
  const [lo, hi] = controlled ? value : inner
  const span = max === min ? 1 : max - min

  const update = (nextLo, nextHi) => {
    if (!controlled) setInner([nextLo, nextHi])
    onChange?.([nextLo, nextHi])
  }

  // Cuando las dos perillas quedan juntas en el extremo de arriba, la de abajo tiene que quedar por encima
  // para poder agarrarla y bajarla.
  const loOnTop = lo >= max - span * 0.1

  return (
    <div
      className={cx('range-field', className)}
      style={{ '--lo': (lo - min) / span, '--hi': (hi - min) / span, ...style }}
      {...props}
    >
      <div className="range-head">
        <span id={`${id}-label`}>{label}</span>
        {showValue && (
          <output className="range-value" aria-live="off">
            {format(lo)} – {format(hi)}
          </output>
        )}
      </div>
      <div className="range-body" role="group" aria-labelledby={`${id}-label`}>
        <span className="range-track" aria-hidden="true">
          <span className="range-fill" />
        </span>
        <input
          type="range"
          className="range-input"
          style={{ zIndex: loOnTop ? 2 : 1 }}
          aria-label={t('range.min', label)}
          min={min}
          max={max}
          step={step}
          value={lo}
          disabled={disabled}
          onChange={(e) => update(Math.min(Number(e.target.value), hi), hi)}
        />
        <input
          type="range"
          className="range-input"
          aria-label={t('range.max', label)}
          min={min}
          max={max}
          step={step}
          value={hi}
          disabled={disabled}
          onChange={(e) => update(lo, Math.max(Number(e.target.value), lo))}
        />
      </div>
    </div>
  )
}
