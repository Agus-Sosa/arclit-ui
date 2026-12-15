import { useId, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

/**
 * Campo numérico con botones de menos y más.
 * - value / defaultValue: el número (o null si está vacío). Con `value` lo controlás vos.
 * - onChange(número | null): se llama al escribir o tocar un botón.
 * - min, max, step: límites y salto. Al salir del campo, el valor se acomoda dentro de los límites.
 * - label, decrementLabel, incrementLabel: nombres para lectores de pantalla en los botones.
 * className y style van al contenedor; el resto de las props, al input.
 * Teclado: flechas arriba y abajo suman y restan `step`; Re Pág y Av Pág, diez saltos.
 */
export function NumberField({
  label,
  value,
  defaultValue = null,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  decrementLabel,
  incrementLabel,
  disabled = false,
  className,
  style,
  ...props
}) {
  const t = useT()
  decrementLabel ??= t('number.decrement')
  incrementLabel ??= t('number.increment')
  const id = useId()
  const controlled = value !== undefined
  const [inner, setInner] = useState(defaultValue)
  const current = controlled ? value : inner
  const [text, setText] = useState(null) // lo que se está escribiendo; null: se muestra el número
  const shown = text ?? (current == null ? '' : String(current))

  const clamp = (n) => Math.min(max, Math.max(min, n))
  const commit = (n) => {
    if (!controlled) setInner(n)
    onChange?.(n)
  }
  const bump = (dir, times = 1) => {
    const base = current ?? (min > 0 ? min - step : 0)
    // se redondea para evitar 0.1 + 0.2 = 0.30000000000000004
    const decimals = (String(step).split('.')[1] ?? '').length
    const next = clamp(Number((base + dir * step * times).toFixed(decimals)))
    setText(null)
    commit(next)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp') (e.preventDefault(), bump(1))
    else if (e.key === 'ArrowDown') (e.preventDefault(), bump(-1))
    else if (e.key === 'PageUp') (e.preventDefault(), bump(1, 10))
    else if (e.key === 'PageDown') (e.preventDefault(), bump(-1, 10))
  }

  const onInput = (e) => {
    const raw = e.target.value
    if (!/^-?\d*[.,]?\d*$/.test(raw)) return
    setText(raw)
    const n = parseFloat(raw.replace(',', '.'))
    commit(Number.isNaN(n) ? null : n)
  }

  const onBlur = () => {
    if (current != null) commit(clamp(current))
    setText(null)
  }

  return (
    <div className={cx('numfield', className)} style={style}>
      {label && (
        <label htmlFor={id} className="numfield-label">
          {label}
        </label>
      )}
      <div className="field arc-ring numfield-box" data-disabled={disabled || undefined}>
        <button
          type="button"
          className="numfield-btn"
          aria-label={decrementLabel}
          tabIndex={-1}
          disabled={disabled || (current != null && current <= min)}
          onClick={() => bump(-1)}
        >
          <Minus size={16} aria-hidden="true" />
        </button>
        <input
          id={id}
          role="spinbutton"
          inputMode="decimal"
          autoComplete="off"
          className="numfield-input"
          aria-valuenow={current ?? undefined}
          aria-valuemin={Number.isFinite(min) ? min : undefined}
          aria-valuemax={Number.isFinite(max) ? max : undefined}
          value={shown}
          disabled={disabled}
          onChange={onInput}
          onKeyDown={onKeyDown}
          onBlur={onBlur}
          {...props}
        />
        <button
          type="button"
          className="numfield-btn"
          aria-label={incrementLabel}
          tabIndex={-1}
          disabled={disabled || (current != null && current >= max)}
          onClick={() => bump(1)}
        >
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
