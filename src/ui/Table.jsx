import { useMemo, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Search, X } from 'lucide-react'
import { Checkbox } from './Checkbox.jsx'
import { cx } from './cx.js'
import { useLocaleTag, useT } from './Language.jsx'

// Para buscar sin importar mayúsculas ni tildes.
const plain = (text) => String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/**
 * Tabla: filas y columnas de datos. Se puede ordenar tocando el título de una columna y elegir filas con
 * casillas. Una luz marca la fila elegida y un riel se enciende a la izquierda de la que tenés el mouse encima.
 *
 * Props:
 * - columns:  [{ key, label, align?: 'right', sortable?, sortValue?, searchValue?, primary?, render?: (fila) => nodo }]
 *             La columna `primary` (por defecto, la primera) es la que se destaca: el resto de las celdas se atenúa.
 * - rows:     una lista de objetos; cada uno necesita un `id` (o pasá `getId`)
 * - label:    el nombre accesible de la tabla (obligatorio)
 * - caption:  un título que solo lee el lector de pantalla (opcional)
 * - defaultSort: { key, dir: 'asc' | 'desc' } para empezar ordenada
 * - selectable: agrega una columna de casillas (con una "elegir todas" arriba)
 * - selected / onSelectedChange: las filas elegidas, como un Set de ids (controlado o no)
 * - rowLabel: (fila) => texto, el nombre de la fila para el lector de pantalla (por defecto, la primera columna)
 * - empty:    qué mostrar si no hay filas
 * - title, description: una barra arriba con el título de la tabla (y una línea que lo explica)
 * - toolbar:  lo que va a la derecha de esa barra (botones, filtros…)
 * - search:   agrega un buscador en la barra (true, o el texto de ayuda). Filtra las filas por lo que escribas, sin
 *             importar mayúsculas ni tildes, mirando todas las columnas (o lo que devuelva `searchValue(fila)` de cada una)
 * - bulkActions: lo que se muestra cuando hay filas elegidas (botones). La barra pasa a decir cuántas hay elegidas, con
 *             esos botones y una cruz para soltarlas; se puede pasar un nodo o una función (ids) => nodo
 * - pageSize: filas por página. Agrega abajo "1–5 de 12" y los botones para pasar de página
 * - density:  'comfortable' (por defecto) | 'compact'
 * - footer:   lo que va abajo, a la izquierda (un total…). Con `pageSize` reemplaza al "1–5 de 12"
 * - rowActions: (fila) => nodo. Agrega una última columna con acciones que aparecen al pasar el mouse por la fila o
 *             al enfocarla con el teclado (por ejemplo un botón de "más")
 *
 * Ordenar: un clic ordena de menor a mayor, otro de mayor a menor, y un tercero la deja como estaba.
 * Con muchas columnas, la tabla se desplaza hacia los costados sin romper la página, y se puede recorrer con el teclado.
 */
export function Table({
  columns,
  rows,
  label,
  caption,
  defaultSort = null,
  selectable = false,
  selected,
  onSelectedChange,
  rowLabel,
  empty = 'No hay nada para mostrar.',
  title,
  description,
  toolbar,
  search = false,
  bulkActions,
  pageSize,
  density = 'comfortable',
  footer,
  rowActions,
  getId = (row) => row.id,
  className,
  ...props
}) {
  const t = useT()
  const tag = useLocaleTag()
  const [sort, setSort] = useState(defaultSort)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [innerSelected, setInnerSelected] = useState(() => new Set())
  const controlled = selected !== undefined
  const current = controlled ? selected : innerSelected

  const setSelected = (next) => {
    if (!controlled) setInnerSelected(next)
    onSelectedChange?.(next)
  }

  const sorted = useMemo(() => {
    const column = sort && columns.find((c) => c.key === sort.key)
    if (!column) return rows
    const value = (row) => (column.sortValue ? column.sortValue(row) : row[column.key])
    const out = [...rows].sort((a, b) => {
      const x = value(a)
      const y = value(b)
      if (typeof x === 'number' && typeof y === 'number') return x - y
      return String(x).localeCompare(String(y), tag, { numeric: true })
    })
    return sort.dir === 'desc' ? out.reverse() : out
  }, [rows, columns, sort, tag])

  const filtered = useMemo(() => {
    const q = plain(query.trim())
    if (!q) return sorted
    return sorted.filter((row) =>
      columns.some((c) => plain(c.searchValue ? c.searchValue(row) : row[c.key]).includes(q)),
    )
  }, [sorted, columns, query])

  const pageCount = pageSize ? Math.max(1, Math.ceil(filtered.length / pageSize)) : 1
  const safePage = Math.min(page, pageCount)
  const visible = pageSize ? filtered.slice((safePage - 1) * pageSize, safePage * pageSize) : filtered

  const toggleSort = (key) => {
    setPage(1)
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, dir: 'asc' }
      return prev.dir === 'asc' ? { key, dir: 'desc' } : null
    })
  }

  const ids = visible.map(getId)
  const allSelected = ids.length > 0 && ids.every((id) => current.has(id))
  const someSelected = ids.some((id) => current.has(id))
  const toggleAll = (checked) => setSelected(checked ? new Set(ids) : new Set())
  const toggleRow = (id, checked) => {
    const next = new Set(current)
    if (checked) next.add(id)
    else next.delete(id)
    setSelected(next)
  }
  const nameOf = (row) => (rowLabel ? rowLabel(row) : String(row[columns[0].key]))

  const count = current.size
  const bulk = count > 0 && bulkActions
  const hasBar = title || toolbar || search || bulk
  const primaryKey = (columns.find((c) => c.primary) ?? columns[0]).key
  const first = filtered.length === 0 ? 0 : (safePage - 1) * (pageSize ?? filtered.length) + 1
  const last = pageSize ? Math.min(safePage * pageSize, filtered.length) : filtered.length

  return (
    <div className={cx('table-card', className)} data-density={density} {...props}>
      {hasBar && (
        <div className="table-bar" data-bulk={bulk ? 'true' : undefined}>
          {bulk ? (
            <>
              <div className="table-bulk">
                <button type="button" className="table-icon-button" aria-label={t('table.clear')} onClick={() => setSelected(new Set())}>
                  <X size={16} aria-hidden="true" />
                </button>
                <span className="table-bulk-count" role="status">
                  {t('table.selected', count)}
                </span>
              </div>
              <div className="table-toolbar">{typeof bulkActions === 'function' ? bulkActions([...current]) : bulkActions}</div>
            </>
          ) : (
            <>
              <div>
                {title && <h3 className="table-title">{title}</h3>}
                {description && <p className="table-description">{description}</p>}
              </div>
              {(search || toolbar) && (
                <div className="table-toolbar">
                  {search && (
                    <label className="table-search">
                      <Search size={15} aria-hidden="true" />
                      <input
                        type="search"
                        value={query}
                        placeholder={typeof search === 'string' ? search : t('table.search')}
                        aria-label={typeof search === 'string' ? search : t('table.searchLabel')}
                        onChange={(e) => {
                          setQuery(e.target.value)
                          setPage(1)
                        }}
                      />
                    </label>
                  )}
                  {toolbar}
                </div>
              )}
            </>
          )}
        </div>
      )}
      {/* Una región desplazable tiene que poder enfocarse con el teclado (tabIndex=0) para poder recorrerla. */}
      <div role="region" aria-label={label} tabIndex={0} className="table-wrap">
      <table className="table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {selectable && (
              <th scope="col" className="table-check">
                <Checkbox checked={allSelected} indeterminate={someSelected && !allSelected} onChange={toggleAll} aria-label={t('table.selectAll')} />
              </th>
            )}
            {columns.map((column) => {
              const active = sort?.key === column.key
              return (
                <th
                  key={column.key}
                  scope="col"
                  data-align={column.align}
                  aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}
                >
                  {column.sortable ? (
                    <button type="button" className="table-sort" data-active={active} onClick={() => toggleSort(column.key)}>
                      {column.label}
                      <span className="table-sort-icons" aria-hidden="true">
                        <ChevronUp size={12} data-on={active && sort.dir === 'asc'} />
                        <ChevronDown size={12} data-on={active && sort.dir === 'desc'} />
                      </span>
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              )
            })}
            {rowActions && (
              <th scope="col" className="table-actions">
                <span className="sr-only">{t('table.actions')}</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {visible.length === 0 && (
            <tr>
              <td className="table-empty" colSpan={columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)}>
                {query.trim() ? 'Nada coincide con «' + query.trim() + '».' : empty}
              </td>
            </tr>
          )}
          {visible.map((row) => {
            const id = getId(row)
            const isSelected = current.has(id)
            return (
              <tr key={id} data-selected={isSelected}>
                {selectable && (
                  <td className="table-check">
                    <Checkbox checked={isSelected} onChange={(checked) => toggleRow(id, checked)} aria-label={t('table.pick', nameOf(row))} />
                  </td>
                )}
                {columns.map((column) => (
                  <td key={column.key} data-align={column.align} className={column.key === primaryKey ? 'table-primary' : undefined}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
                {rowActions && (
                  <td className="table-actions">
                    <div className="table-actions-inner">{rowActions(row)}</div>
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
      </div>
      {(footer || pageSize) && (
        <div className="table-footer">
          <div aria-live="polite">{footer ?? (filtered.length > 0 ? t('table.range', first, last, filtered.length) : '')}</div>
          {pageSize && pageCount > 1 && (
            <nav className="table-pager" aria-label={t('table.pages')}>
              <button type="button" className="table-icon-button" aria-label={t('pagination.prev')} disabled={safePage === 1} onClick={() => setPage(safePage - 1)}>
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <span className="table-pager-text">
                {safePage} / {pageCount}
              </span>
              <button type="button" className="table-icon-button" aria-label={t('pagination.next')} disabled={safePage === pageCount} onClick={() => setPage(safePage + 1)}>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      )}
    </div>
  )
}
