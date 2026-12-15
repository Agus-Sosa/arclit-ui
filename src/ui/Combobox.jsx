import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cx } from './cx.js'
import { pickSide } from './placement.js'
import { highlightMatch, matchOptions } from './plain.js'
import { useT } from './Language.jsx'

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
 * Campo con búsqueda: un campo de texto con una lista de opciones que se filtra mientras escribís. Elige una sola.
 * Al escribir, se encienden las letras que coinciden y la mejor coincidencia queda con la luz puesta; la opción
 * elegida deja un punto encendido en la lista.
 *
 * - label:        el nombre del campo (se ve arriba)
 * - options:      [{ value, label, disabled? }]
 * - value / defaultValue: el `value` de la opción elegida (o null). Con `value` lo controlás vos.
 * - onChange(value): se llama al elegir una opción
 * - placeholder:  lo que se lee mientras no hay nada elegido ni escrito
 * - emptyText:    lo que dice la lista si nada coincide (por defecto "Sin coincidencias")
 * - name:         si lo ponés, el valor elegido viaja también en un formulario
 *
 * Busca sin tildes ni mayúsculas: "accion" encuentra "Acción"; las que empiezan igual van primero.
 * Teclado: escribir filtra; flechas, Inicio y Fin mueven la luz; Enter elige; Escape cierra y deja el valor como
 * estaba; Tab también cierra. Al cerrar sin elegir, el campo vuelve a mostrar la opción elegida.
 * Lo demás (id, disabled…) va al campo de texto.
 */
export function Combobox({
  label,
  options,
  value,
  defaultValue,
  onChange,
  placeholder,
  emptyText,
  name,
  className,
  style,
  ...props
}) {
  const t = useT()
  placeholder ??= t('combobox.placeholder')
  emptyText ??= t('combobox.empty')
  const uid = useId()
  const rootRef = useRef(null)
  const inputRef = useRef(null)
  const optionRefs = useRef({})
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('') // lo que se escribió; vacío = no se está buscando
  const [active, setActive] = useState(-1)
  const [side, setSide] = useState('bottom')
  const [maxHeight, setMaxHeight] = useState(LIST_HEIGHT)
  const controlled = value !== undefined
  const [inner, setInner] = useState(defaultValue ?? null)
  const current = controlled ? value : inner
  const selected = options.find((o) => o.value === current)

  const shown = matchOptions(options, query)
  const enabled = shown.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0)

  const openList = (at) => {
    if (props.disabled) return
    const rect = inputRef.current.getBoundingClientRect()
    const bounds = boundsOf(inputRef.current)
    const below = bounds.bottom - rect.bottom
    const above = rect.top - bounds.top
    const up = pickSide({ below, above, needed: LIST_HEIGHT, preferred: 'bottom' }) === 'top'
    setSide(up ? 'top' : 'bottom')
    setMaxHeight(Math.max(120, Math.min(LIST_HEIGHT, (up ? above : below) - 16)))
    if (!open) {
      const selectedAt = shown.findIndex((o) => o.value === current && !o.disabled)
      setActive(at ?? (selectedAt >= 0 ? selectedAt : (enabled[0] ?? -1)))
    }
    setOpen(true)
  }
  const closeList = () => {
    setOpen(false)
    setQuery('')
  }
  const choose = (index) => {
    const option = shown[index]
    if (!option || option.disabled) return
    if (!controlled) setInner(option.value)
    onChange?.(option.value)
    closeList()
  }

  // Un clic afuera cierra.
  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) closeList()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  // La opción con la luz siempre se ve dentro de la lista.
  useEffect(() => {
    if (open && active >= 0) optionRefs.current[active]?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const move = (delta) => {
    if (!enabled.length) return
    const at = enabled.indexOf(active)
    setActive(enabled[(at + delta + enabled.length) % enabled.length])
  }

  const onChangeText = (e) => {
    const text = e.target.value
    setQuery(text)
    // La mejor coincidencia (la primera que se puede elegir) queda con la luz puesta.
    const next = matchOptions(options, text)
    setActive(next.findIndex((o) => !o.disabled))
    openList(next.findIndex((o) => !o.disabled))
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) openList(e.key === 'ArrowUp' ? enabled[enabled.length - 1] : undefined)
      else move(e.key === 'ArrowDown' ? 1 : -1)
    } else if (!open) {
      return
    } else if (e.key === 'Home' && e.ctrlKey) (e.preventDefault(), setActive(enabled[0] ?? -1))
    else if (e.key === 'End' && e.ctrlKey) (e.preventDefault(), setActive(enabled[enabled.length - 1] ?? -1))
    else if (e.key === 'Enter') (e.preventDefault(), choose(active))
    else if (e.key === 'Escape') (e.preventDefault(), e.stopPropagation(), closeList())
    else if (e.key === 'Tab') closeList()
  }

  const listId = `${uid}-list`
  const optionId = (i) => `${uid}-option-${i}`
  const searching = query.trim() !== ''

  return (
    <div ref={rootRef} className={cx('combobox', className)} style={style}>
      <label htmlFor={`${uid}-input`} className="combobox-label">
        {label}
      </label>
      {name && <input type="hidden" name={name} value={current ?? ''} />}
      <div className="combobox-anchor">
        <div className="field arc-ring combobox-field" data-open={open || undefined}>
          <input
            ref={inputRef}
            id={`${uid}-input`}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
            autoComplete="off"
            spellCheck={false}
            className="combobox-input"
            placeholder={selected ? undefined : placeholder}
            value={open && searching ? query : (selected?.label ?? '')}
            onChange={onChangeText}
            onFocus={(e) => e.target.select()}
            onClick={(e) => {
              if (open) closeList()
              else (openList(), e.currentTarget.select()) // lo escrito reemplaza a la opción mostrada
            }}
            onKeyDown={onKeyDown}
            {...props}
          />
          <ChevronDown size={18} aria-hidden="true" className="combobox-chevron" />
        </div>

        {open && (
          <ul id={listId} role="listbox" aria-label={label} className="combobox-list" data-side={side} style={{ maxHeight }}>
            {shown.length === 0 && (
              <li role="presentation" className="combobox-empty">
                {emptyText}
              </li>
            )}
            {shown.map((option, i) => (
              <li
                key={option.value}
                id={optionId(i)}
                ref={(el) => (optionRefs.current[i] = el)}
                role="option"
                aria-selected={option.value === current}
                aria-disabled={option.disabled || undefined}
                data-active={i === active || undefined}
                className="combobox-option"
                onPointerEnter={() => !option.disabled && setActive(i)}
                onMouseDown={(e) => e.preventDefault()} // el foco no sale del campo
                onClick={() => choose(i)}
              >
                <span className="combobox-text" data-searching={searching || undefined}>
                  {highlightMatch(option.label, query).map((piece, k) =>
                    piece.match ? (
                      <mark key={k} className="combobox-match">
                        {piece.text}
                      </mark>
                    ) : (
                      <span key={k}>{piece.text}</span>
                    ),
                  )}
                </span>
                {option.value === current && <span className="combobox-dot" aria-hidden="true" />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
