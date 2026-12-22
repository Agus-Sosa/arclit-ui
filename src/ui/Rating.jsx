import { useId, useRef, useState } from 'react'
import { Star } from 'lucide-react'
import { cx } from './cx.js'
import { useLocaleTag, useT } from './Language.jsx'
import { clampRating, starFill, stepRating, valueAt } from './ratingRules.js'

const sizes = { sm: 18, md: 24, lg: 32 }

/**
 * Puntuación con estrellas. Las llenas se encienden con la luz.
 * - value / defaultValue: cuántas estrellas están elegidas (0 es ninguna). Con `value` lo controlás vos.
 * - onChange(value):      se llama al elegir una estrella.
 * - max:                  cuántas estrellas hay (5 por defecto).
 * - allowHalf:            deja elegir también medias estrellas (3.5). Pasa a ser un deslizador de estrellas: una sola
 *                         parada con Tab, flechas de a media estrella, y el mouse elige según la mitad que toques.
 * - readOnly:             solo muestra una puntuación; el valor puede tener decimales (3.5 llena media estrella).
 * - disabled:             no se puede cambiar.
 * - label:                el nombre del grupo para los lectores de pantalla (por defecto, "Puntuación").
 * - size:                 'sm' | 'md' (por defecto) | 'lg'
 * Teclado: las flechas suben y bajan de a una estrella; Inicio y Fin van a los extremos. Cada estrella se
 * anuncia como "3 de 5 estrellas".
 */
export function Rating({ value, defaultValue = 0, onChange, max = 5, allowHalf = false, readOnly = false, disabled = false, label, size = 'md', className, ...props }) {
  const t = useT()
  const tag = useLocaleTag()
  const uid = useId()
  const refs = useRef([])
  const controlled = value !== undefined
  const [inner, setInner] = useState(defaultValue)
  const [hover, setHover] = useState(null)
  const current = clampRating(controlled ? value : inner, max)
  const shown = hover ?? current
  const iconSize = sizes[size] ?? sizes.md
  const name = label ?? t('rating.label')

  const stars = Array.from({ length: max }, (_, i) => i)

  if (readOnly) {
    const text = new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(current)
    return (
      <span role="img" aria-label={`${name}: ${t('rating.value', text, max)}`} className={cx('rating', className)} data-size={size} {...props}>
        {stars.map((i) => (
          <span key={i} className="rating-star" aria-hidden="true">
            <Star size={iconSize} className="rating-base" />
            <span className="rating-fill" style={{ width: `${starFill(i, current)}%` }}>
              <Star size={iconSize} />
            </span>
          </span>
        ))}
      </span>
    )
  }

  if (allowHalf) {
    const step = 0.5
    const text = new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(current)
    const pick = (e) => {
      const star = e.target.closest('.rating-star')
      if (!star) return null
      const box = star.getBoundingClientRect()
      return valueAt(Number(star.dataset.index), (e.clientX - box.left) / box.width, true)
    }
    const move = (next) => {
      if (disabled) return
      if (!controlled) setInner(next)
      if (next !== current) onChange?.(next)
    }
    return (
      <div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={name}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={current}
        aria-valuetext={t('rating.value', text, max)}
        aria-disabled={disabled || undefined}
        data-size={size}
        data-disabled={disabled || undefined}
        data-half=""
        className={cx('rating', className)}
        onKeyDown={(e) => {
          const next = disabled ? null : stepRating(current, e.key, max, step)
          if (next === null) return
          e.preventDefault()
          move(next)
        }}
        onClick={(e) => {
          const v = pick(e)
          if (v !== null) move(v)
        }}
        onMouseMove={(e) => !disabled && setHover(pick(e))}
        onMouseLeave={() => setHover(null)}
        {...props}
      >
        {stars.map((i) => (
          <span key={i} className="rating-star" data-index={i} aria-hidden="true">
            <Star size={iconSize} className="rating-base" />
            <span className="rating-fill" style={{ width: `${starFill(i, shown)}%` }}>
              <Star size={iconSize} />
            </span>
          </span>
        ))}
      </div>
    )
  }

  const choose = (n, focus = false) => {
    if (disabled) return
    if (!controlled) setInner(n)
    if (n !== current) onChange?.(n)
    if (focus) refs.current[n - 1]?.focus()
  }

  const onKeyDown = (e) => {
    if (disabled) return
    const next = stepRating(current, e.key, max)
    if (next === null) return
    e.preventDefault()
    choose(next, true)
  }

  const tabStop = current > 0 ? Math.round(current) - 1 : 0

  return (
    <div
      role="radiogroup"
      aria-label={name}
      aria-disabled={disabled || undefined}
      data-size={size}
      data-disabled={disabled || undefined}
      className={cx('rating', className)}
      onKeyDown={onKeyDown}
      onMouseLeave={() => setHover(null)}
      {...props}
    >
      {stars.map((i) => (
        <button
          key={i}
          ref={(el) => (refs.current[i] = el)}
          id={`${uid}-${i}`}
          type="button"
          role="radio"
          aria-checked={i + 1 === Math.round(current)}
          aria-label={t('rating.star', i + 1, max)}
          disabled={disabled}
          tabIndex={i === tabStop ? 0 : -1}
          className="rating-star rating-button"
          data-lit={i < shown || undefined}
          onClick={() => choose(i + 1)}
          onMouseEnter={() => !disabled && setHover(i + 1)}
        >
          <Star size={iconSize} aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}
