import { useEffect, useMemo, useRef, useState } from 'react'
import { CornerDownLeft, History, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import './searchPalette.css'

// Sin tildes ni mayúsculas, para que "boton" encuentre "Botón".
const plain = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const RECENT_KEY = 'arclit-recent'
const readRecent = () => {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY)) ?? []
  } catch {
    return []
  }
}

/** Lista plana de lo que se puede buscar, a partir de los grupos del menú: { to, label, category }. */
function flatten(groups) {
  const out = []
  for (const g of groups) {
    let category = g.title
    for (const item of g.items) {
      if (item.subtitle) category = item.subtitle
      else out.push({ to: item.to, label: item.label, category })
    }
  }
  return out
}

/**
 * Buscador de la documentación. Se abre con Ctrl K (o Cmd K) o con "/", y desde el botón `trigger`.
 * Flechas para moverse, Enter para ir, Escape para cerrar. Guarda los últimos que elegiste.
 */
export default function SearchPalette({ groups, open, onClose }) {
  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [recent, setRecent] = useState([])

  const all = useMemo(() => flatten(groups), [groups])
  const q = plain(query.trim())

  // Lo que se muestra: con texto, lo que coincide (primero lo que empieza igual); sin texto, recientes y después todo.
  const rows = useMemo(() => {
    if (q) {
      const hits = all.filter((i) => plain(i.label).includes(q) || plain(i.category).includes(q))
      hits.sort((a, b) => Number(!plain(a.label).startsWith(q)) - Number(!plain(b.label).startsWith(q)))
      return [{ heading: `${hits.length} ${hits.length === 1 ? 'resultado' : 'resultados'}`, items: hits }]
    }
    const recents = recent.map((to) => all.find((i) => i.to === to)).filter(Boolean)
    return [
      ...(recents.length ? [{ heading: 'Búsquedas recientes', icon: true, items: recents }] : []),
      { heading: 'Todos los componentes', items: all },
    ]
  }, [q, all, recent])
  const flat = rows.flatMap((r) => r.items)

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) {
      setQuery('')
      setActive(0)
      setRecent(readRecent())
      dialog.showModal()
      inputRef.current?.focus()
    } else if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => setActive(0), [q])

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active, open])

  const go = (item) => {
    if (!item) return
    localStorage.setItem(RECENT_KEY, JSON.stringify([item.to, ...readRecent().filter((t) => t !== item.to)].slice(0, 5)))
    onClose()
    navigate(item.to)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' && flat.length) (e.preventDefault(), setActive((a) => (a + 1) % flat.length))
    else if (e.key === 'ArrowUp' && flat.length) (e.preventDefault(), setActive((a) => (a - 1 + flat.length) % flat.length))
    else if (e.key === 'Enter') (e.preventDefault(), go(flat[active]))
  }

  let n = -1
  return (
    <dialog
      ref={dialogRef}
      className="palette"
      aria-label="Buscar en la documentación"
      onCancel={(e) => (e.preventDefault(), onClose())}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-5">
        <Search size={18} aria-hidden="true" className="shrink-0 text-muted" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={flat[active] ? `palette-${active}` : undefined}
          aria-label="Buscar componente"
          autoComplete="off"
          spellCheck={false}
          placeholder="Escribí para buscar…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          className="h-14 min-w-0 flex-1 bg-transparent text-lg text-white outline-none placeholder:text-muted"
        />
        <kbd className="rounded border border-line px-1.5 py-0.5 text-[11px] text-muted">Esc</kbd>
      </div>

      <div ref={listRef} id="palette-list" role="listbox" aria-label="Resultados" className="min-h-0 flex-1 overflow-y-auto p-2">
        {!flat.length && (
          <p role="status" className="px-3 py-8 text-center text-sm text-muted">
            No hay componentes que coincidan con «{query.trim()}».
          </p>
        )}
        {flat.length > 0 &&
          rows.map((row) => (
            <div key={row.heading} role="presentation">
              <p className="flex items-center gap-2 px-3 pt-3 pb-1.5 text-[11px] font-medium tracking-[0.14em] text-muted/80 uppercase">
                {row.icon && <History size={13} aria-hidden="true" />}
                {row.heading}
              </p>
              {row.items.map((item) => {
                n += 1
                const i = n
                return (
                  <div
                    key={`${row.heading}-${item.to}`}
                    id={`palette-${i}`}
                    role="option"
                    aria-selected={i === active}
                    data-active={i === active}
                    onMouseMove={() => active !== i && setActive(i)}
                    onClick={() => go(item)}
                    className="flex cursor-pointer items-center justify-between gap-4 rounded-[10px] px-3 py-2.5 text-[15px] text-fg/90 data-[active=true]:bg-white/10 data-[active=true]:text-white"
                  >
                    <span>{item.label}</span>
                    <span className="flex items-center gap-2 text-xs text-muted">
                      {item.category}
                      {i === active && <CornerDownLeft size={13} aria-hidden="true" />}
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
