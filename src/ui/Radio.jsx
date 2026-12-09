import { useId, useState } from 'react'
import { cx } from './cx.js'

/**
 * Grupo de opciones: se elige una sola. Está hecho sobre los `<input type="radio">` nativos dentro de un
 * <fieldset>, así que el teclado (las flechas cambian de opción, Tab entra y sale del grupo) y el lector de
 * pantalla funcionan solos. Lo que se dibuja es el círculo: la elegida se enciende y una luz crece adentro.
 *
 * Props:
 * - label:       el nombre del grupo (obligatorio: es la pregunta que se contesta)
 * - options:     [{ value, label, description?, disabled? }]
 * - value / defaultValue: controlado o no controlado
 * - onChange:    (value) => void
 * - orientation: 'vertical' (por defecto) | 'horizontal'
 * - disabled:    desactiva todo el grupo
 * - name:        el nombre del grupo para un formulario (si no, se genera uno)
 */
export function RadioGroup({ label, options, value, defaultValue = null, onChange, orientation = 'vertical', disabled = false, name, className, style, ...props }) {
  const generated = useId()
  const [inner, setInner] = useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : inner

  return (
    <fieldset className={cx('radios', className)} style={style} data-orientation={orientation} disabled={disabled} {...props}>
      <legend className="radios-legend">{label}</legend>
      <div className="radios-list">
        {options.map((option) => (
          <label key={option.value} className="radio" data-disabled={disabled || option.disabled}>
            <input
              type="radio"
              className="radio-input"
              name={name ?? generated}
              value={option.value}
              checked={current === option.value}
              disabled={option.disabled}
              onChange={() => {
                if (!controlled) setInner(option.value)
                onChange?.(option.value)
              }}
            />
            <span className="radio-dot" aria-hidden="true" />
            <span className="radio-text">
              <span className="radio-label">{option.label}</span>
              {option.description && <span className="radio-description">{option.description}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
