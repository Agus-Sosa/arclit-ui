import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { CornerDownLeft, Search } from 'lucide-react'
import { Kbd } from './Kbd.jsx'
import { cx } from './cx.js'
import { filterGroups, searchAll } from './paletteSearch.js'
import { highlightMatch } from './plain.js'
import { useT } from './Language.jsx'

/**
 * Paleta de comandos: un cuadro centrado, con el fondo desenfocado, para buscar y elegir con el teclado.
 * Lo que escribís enciende las letras que coinciden y apaga el resto; una sola luz elástica recorre los resultados
 * y se queda en el que vas a elegir.
 *
 * - open / onClose:  la abrís y la cerrás vos (por ejemplo, con Ctrl K). Elegir un resultado o apretar Escape la cierra.
 * - groups:          [{ heading, icon?, items: [{ id, label, hint?, icon?, shortcut?, onSelect }] }]
 *                    `hint` es una pista a la derecha y también se busca; `shortcut` es una lista de teclas ('Ctrl', 'N').
 * - idleGroups:      lo que se ve mientras no se escribió nada (por ejemplo, recientes primero). Por defecto, `groups`.
 * - resultsHeading:  (cantidad) => título. Si lo pasás, al escribir los resultados se juntan en una sola lista con ese título.
 * - label:           el nombre del cuadro, para lectores de pantalla
 * - placeholder, emptyText: textos. `emptyText` puede ser una función (búsqueda) => texto.
 *
 * Teclado: flechas para moverse (dan la vuelta), Enter elige, Escape cierra. El foco vuelve a donde estaba.
 * Elegir llama al `onSelect` del resultado.
 */
export function CommandPalette({
  open,
  onClose,
  groups,
  idleGroups,
  resultsHeading,
  label,
  placeholder,
  emptyText,
  className,
  ...props
}) {
  const t = useT()
  label ??= t('cmd.label')
  placeholder ??= t('cmd.placeholder')
  emptyText ??= (q) => t('cmd.empty', q)
  const uid = useId()
  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  const optionEls = useRef({})
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [light, setLight] = useState({ top: 0, height: 0 })
  const q = query.trim()

  const sections = useMemo(() => {
    if (!q) return idleGroups ?? groups
    if (resultsHeading) {
      const items = searchAll(groups, q)
      return [{ heading: resultsHeading(items.length), items }]
    }
    return filterGroups(groups, q)
  }, [q, groups, idleGroups, resultsHeading])
  const flat = sections.flatMap((s) => s.items)

  // Se abre antes de medir la luz (más abajo): un cuadro cerrado no tiene medidas.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) {
      setQuery('')
      setActive(0)
      dialog.showModal()
      inputRef.current?.focus()
    } else if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => setActive(0), [q])

  // La luz se coloca sobre el resultado activo (mide su posición y su alto) y la lista lo trae a la vista.
  useLayoutEffect(() => {
    const el = optionEls.current[active]
    if (!el) return
    setLight({ top: el.offsetTop, height: el.offsetHeight })
    el.scrollIntoView({ block: 'nearest' })
  }, [active, sections, open])

  const choose = (item) => {
    if (!item) return
    onClose()
    item.onSelect?.(item)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' && flat.length) (e.preventDefault(), setActive((a) => (a + 1) % flat.length))
    else if (e.key === 'ArrowUp' && flat.length) (e.preventDefault(), setActive((a) => (a - 1 + flat.length) % flat.length))
    else if (e.key === 'Enter') (e.preventDefault(), choose(flat[active]))
  }

  let n = -1
  return (
    <dialog
      ref={dialogRef}
      className={cx('cmdk', className)}
      aria-label={label}
      onCancel={(e) => (e.preventDefault(), onClose())}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      {...props}
    >
      <div className="cmdk-bar">
        <Search size={18} aria-hidden="true" className="cmdk-search-icon" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={`${uid}-list`}
          aria-activedescendant={flat[active] ? `${uid}-opt-${active}` : undefined}
          aria-label={label}
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          className="cmdk-input"
        />
        <Kbd>Esc</Kbd>
      </div>

      <div id={`${uid}-list`} role="listbox" aria-label={t('cmd.results')} className="cmdk-list">
        {flat.length > 0 && <span className="cmdk-light" aria-hidden="true" style={{ '--top': `${light.top}px`, '--height': `${light.height}px` }} />}
        {!flat.length && (
          <p role="status" className="cmdk-empty">
            {typeof emptyText === 'function' ? emptyText(q) : emptyText}
          </p>
        )}
        {flat.length > 0 &&
          sections.map((section) => (
            <div key={section.heading} role="presentation">
              <p className="cmdk-heading">
                {section.icon && <section.icon size={13} aria-hidden="true" />}
                {section.heading}
              </p>
              {section.items.map((item) => {
                n += 1
                const i = n
                const Icon = item.icon
                return (
                  <div
                    key={`${section.heading}-${item.id}`}
                    ref={(el) => (optionEls.current[i] = el)}
                    id={`${uid}-opt-${i}`}
                    role="option"
                    aria-selected={i === active}
                    data-active={i === active}
                    className="cmdk-item"
                    onMouseMove={() => active !== i && setActive(i)}
                    onClick={() => choose(item)}
                  >
                    {Icon && <Icon size={17} aria-hidden="true" className="cmdk-item-icon" />}
                    <span className="cmdk-label" data-searching={q ? '' : undefined}>
                      {highlightMatch(item.label, q).map((piece, k) =>
                        piece.match ? (
                          <mark key={k} className="cmdk-match">
                            {piece.text}
                          </mark>
                        ) : (
                          <span key={k}>{piece.text}</span>
                        ),
                      )}
                    </span>
                    <span className="cmdk-meta">
                      {item.hint}
                      {item.shortcut ? <Kbd keys={item.shortcut} /> : i === active && <CornerDownLeft size={13} aria-hidden="true" />}
                    </span>
                  </div>
                )
              })}
            </div>
          ))}
      </div>
    </dialog>
  )
}
