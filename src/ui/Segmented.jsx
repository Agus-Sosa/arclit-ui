import { useId, useRef, useState } from 'react'
import { cx } from './cx.js'

/**
 * Control segmentado: varias opciones en una barra, y se elige una. Una luz se desliza hasta la elegida.
 * - options:       [{ value, label, icon?, disabled? }]  (`icon` es un componente, por ejemplo uno de lucide-react)
 * - value / defaultValue: el `value` de la opción elegida (o null). Con `value` lo controlás vos.
 * - onChange(value): se llama al elegir una opción.
 * - label:         el nombre del grupo para los lectores de pantalla (si no hay texto visible que lo diga).
 * - size:          'sm' | 'md' (por defecto)
 * - block:         true -> ocupa todo el ancho; si no, mide lo que necesitan las opciones.
 * Todas las opciones miden lo mismo (como los botones de un interruptor de iOS).
 * Teclado: las flechas mueven y eligen, como en un grupo de opciones (radio); Inicio y Fin van a los extremos.
 */
export function Segmented({
  options,
  value,
  defaultValue = null,
  onChange,
  label,
  size = 'md',
  block = false,
  className,
  style,
  ...props
}) {
  const uid = useId()
  const refs = useRef({})
  const controlled = value !== undefined
  const [inner, setInner] = useState(defaultValue)
  const current = controlled ? value : inner
  const index = options.findIndex((o) => o.value === current)

  const enabled = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0)

  const choose = (i, focus = false) => {
    const option = options[i]
    if (!option || option.disabled) return
    if (!controlled) setInner(option.value)
    if (option.value !== current) onChange?.(option.value)
    if (focus) refs.current[i]?.focus()
  }

  const onKeyDown = (e) => {
    const at = enabled.indexOf(index >= 0 ? index : enabled[0])
    const moves = {
      ArrowRight: enabled[(at + 1) % enabled.length],
      ArrowDown: enabled[(at + 1) % enabled.length],
      ArrowLeft: enabled[(at - 1 + enabled.length) % enabled.length],
      ArrowUp: enabled[(at - 1 + enabled.length) % enabled.length],
      Home: enabled[0],
      End: enabled[enabled.length - 1],
    }
    if (moves[e.key] == null) return
    e.preventDefault()
    choose(moves[e.key], true)
  }

  // El único que se alcanza con Tab: el elegido (o el primero, si todavía no hay elegido).
  const tabStop = index >= 0 ? index : enabled[0]

  return (
    <div
      role="radiogroup"
      aria-label={label}
      data-size={size}
      data-block={block || undefined}
      className={cx('segmented', className)}
      style={{ '--n': options.length, '--i': Math.max(index, 0), ...style }}
      onKeyDown={onKeyDown}
      {...props}
    >
      <span className="segmented-thumb" data-hidden={index < 0 || undefined} aria-hidden="true" />
      {options.map((option, i) => {
        const Icon = option.icon
        return (
          <button
            key={option.value}
            ref={(el) => (refs.current[i] = el)}
            id={`${uid}-${i}`}
            type="button"
            role="radio"
            aria-checked={i === index}
            aria-disabled={option.disabled || undefined}
            aria-label={option['aria-label']}
            lang={option.lang}
            tabIndex={i === tabStop ? 0 : -1}
            className="segmented-option"
            onClick={() => choose(i)}
          >
            {Icon && <Icon size={size === 'sm' ? 15 : 17} aria-hidden="true" />}
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
