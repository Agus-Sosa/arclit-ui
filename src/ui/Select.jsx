import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { Chip } from './Chip.jsx'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

const EXIT_MS = 180
const LIST_HEIGHT = 260 // lo que hace falta de lugar para abrir hacia abajo (alto máximo de la lista)

// El lugar disponible: el del contenedor con scroll más cercano (por ejemplo, el cuerpo de un panel) o el de la ventana.
const boundsOf = (el) => {
  for (let p = el.parentElement; p; p = p.parentElement) {
    if (/(auto|scroll)/.test(getComputedStyle(p).overflowY) && p.scrollHeight > 0) {
      const r = p.getBoundingClientRect()
      return { top: r.top, bottom: r.bottom }
    }
  }
  return { top: 0, bottom: window.innerHeight }
}

/**
 * Selector: elige una opción de una lista que se abre debajo (o arriba, si abajo no hay lugar).
 * - options:       [{ value, label, disabled? }]
 * - value / defaultValue: el `value` de la opción elegida (o null). Con `value` lo controlás vos.
 * - onChange(value): se llama al elegir una opción.
 * - multiple:      true -> se pueden elegir varias. `value` y `defaultValue` son listas, `onChange` recibe la lista, la
 *                  lista no se cierra al elegir y las elegidas se ven debajo como chips que se pueden quitar.
 * - label:         el nombre del campo (se ve arriba).
 * - placeholder:   lo que se lee mientras no hay nada elegido.
 * - name:          si lo ponés, el valor viaja también en un formulario.
 * Teclado: flechas, Inicio y Fin mueven la luz; Enter o espacio eligen; Escape cierra; escribir una letra
 * salta a la opción que empieza con ella. Es un combobox de solo selección: el foco siempre queda en el botón.
 * Lo demás (id, disabled…) va al botón.
 */
export function Select({
  label,
  options,
  value,
  defaultValue,
  onChange,
  multiple = false,
  placeholder,
  name,
  className,
  style,
  ...props
}) {
  const t = useT()
  placeholder ??= t('select.placeholder')
  const uid = useId()
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const optionRefs = useRef({})
  const hideTimer = useRef(null)
  const typed = useRef({ text: '', timer: null })

  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false) // sigue montada un momento después de cerrar, para animar la salida
  const [side, setSide] = useState('bottom')
  const [maxHeight, setMaxHeight] = useState(LIST_HEIGHT)
  const [active, setActive] = useState(-1)
  const controlled = value !== undefined
  const [inner, setInner] = useState(defaultValue ?? (multiple ? [] : null))
  const current = controlled ? value : inner
  const chosen = multiple ? (current ?? []) : []
  const isChosen = (v) => (multiple ? chosen.includes(v) : v === current)
  const selected = multiple ? null : options.find((o) => o.value === current)

  const enabled = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0)

  const openList = (at) => {
    if (props.disabled) return
    clearTimeout(hideTimer.current)
    const rect = triggerRef.current.getBoundingClientRect()
    const bounds = boundsOf(triggerRef.current)
    const below = bounds.bottom - rect.bottom
    const above = rect.top - bounds.top
    const up = below < LIST_HEIGHT && above > below
    setSide(up ? 'top' : 'bottom')
    setMaxHeight(Math.max(120, Math.min(LIST_HEIGHT, (up ? above : below) - 16)))
    const selectedAt = options.findIndex((o) => isChosen(o.value) && !o.disabled)
    setActive(at ?? (selectedAt >= 0 ? selectedAt : (enabled[0] ?? -1)))
    setOpen(true)
    setVisible(true)
  }
  const closeList = () => {
    if (!open) return
    setOpen(false)
    hideTimer.current = setTimeout(() => setVisible(false), EXIT_MS)
  }
  const choose = (index) => {
    const option = options[index]
    if (!option || option.disabled) return
    if (multiple) {
      // Se agrega o se quita; la lista sigue abierta para poder elegir más.
      update(chosen.includes(option.value) ? chosen.filter((v) => v !== option.value) : [...chosen, option.value])
      return
    }
    if (!controlled) setInner(option.value)
    onChange?.(option.value)
    closeList()
    triggerRef.current?.focus()
  }
  const update = (next) => {
    if (!controlled) setInner(next)
    onChange?.(next)
  }

  useEffect(
    () => () => {
      clearTimeout(hideTimer.current)
      clearTimeout(typed.current.timer)
    },
    [],
  )

  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) closeList()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- closeList solo usa refs y setState
  }, [open])

  // La opción con la luz siempre se ve dentro de la lista.
  useEffect(() => {
    if (open && active >= 0) optionRefs.current[active]?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const move = (delta) => {
    const at = enabled.indexOf(active)
    setActive(enabled[(at + delta + enabled.length) % enabled.length])
  }

  const typeahead = (char) => {
    clearTimeout(typed.current.timer)
    typed.current.text += char.toLowerCase()
    typed.current.timer = setTimeout(() => (typed.current.text = ''), 600)
    const text = typed.current.text
    const from = text.length === 1 ? enabled.indexOf(active) + 1 : enabled.indexOf(active)
    const order = [...enabled.slice(from), ...enabled.slice(0, from)]
    const hit = order.find((i) => options[i].label.toLowerCase().startsWith(text))
    if (hit != null) {
      if (open) setActive(hit)
      else openList(hit)
    }
  }

  const onKeyDown = (e) => {
    if (!enabled.length) return
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault()
        openList(e.key === 'ArrowUp' ? enabled[enabled.length - 1] : undefined)
      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) typeahead(e.key)
      return
    }
    if (e.key === 'ArrowDown') (e.preventDefault(), move(1))
    else if (e.key === 'ArrowUp') (e.preventDefault(), move(-1))
    else if (e.key === 'Home') (e.preventDefault(), setActive(enabled[0]))
    else if (e.key === 'End') (e.preventDefault(), setActive(enabled[enabled.length - 1]))
    else if (e.key === 'Enter' || e.key === ' ') (e.preventDefault(), choose(active))
    else if (e.key === 'Escape') (e.preventDefault(), e.stopPropagation(), closeList())
    else if (e.key === 'Tab') closeList()
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) typeahead(e.key)
  }

  const listId = `${uid}-list`
  const optionId = (i) => `${uid}-option-${i}`

  return (
    <div ref={rootRef} className={cx('select', className)} style={style}>
      <label id={`${uid}-label`} htmlFor={`${uid}-trigger`} className="select-label">
        {label}
      </label>
      {name && !multiple && <input type="hidden" name={name} value={current ?? ''} />}
      {name && multiple && chosen.map((v) => <input key={v} type="hidden" name={name} value={v} />)}
      <div className="select-anchor">
        <button
          ref={triggerRef}
          type="button"
          id={`${uid}-trigger`}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
          className="field arc-ring select-trigger"
          data-empty={(multiple ? true : !selected) || undefined}
          onClick={() => (open ? closeList() : openList())}
          onKeyDown={onKeyDown}
          {...props}
        >
          <span>{selected ? selected.label : placeholder}</span>
          <ChevronDown size={18} aria-hidden="true" />
        </button>

        {visible && (
          <ul
            id={listId}
            role="listbox"
            aria-labelledby={`${uid}-label`}
            aria-multiselectable={multiple || undefined}
            className="select-list"
            data-side={side}
            data-leaving={!open || undefined}
            style={{ maxHeight }}
          >
            {options.map((option, i) => (
              <li
                key={option.value}
                id={optionId(i)}
                ref={(el) => (optionRefs.current[i] = el)}
                role="option"
                aria-selected={isChosen(option.value)}
                aria-disabled={option.disabled || undefined}
                data-active={i === active || undefined}
                className="select-option"
                onPointerEnter={() => !option.disabled && setActive(i)}
                onMouseDown={(e) => e.preventDefault()} // el foco no sale del botón
                onClick={() => choose(i)}
              >
                <span>{option.label}</span>
                {isChosen(option.value) && <Check size={16} aria-hidden="true" />}
              </li>
            ))}
          </ul>
        )}
      </div>

      {multiple && chosen.length > 0 && (
        <div className="select-chips">
          {chosen.map((v) => {
            const option = options.find((o) => o.value === v)
            return (
              <Chip key={v} onRemove={() => update(chosen.filter((x) => x !== v))}>
                {option?.label ?? String(v)}
              </Chip>
            )
          })}
        </div>
      )}

    </div>
  )
}
