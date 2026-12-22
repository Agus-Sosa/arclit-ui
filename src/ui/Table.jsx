import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import { Checkbox } from './Checkbox.jsx'
import { cx } from './cx.js'
import { useLocaleTag, useT } from './Language.jsx'
import { cellValue, columnMax, meterWidth } from './tableRules.js'

// Para buscar sin importar mayúsculas ni tildes.
const plain = (text) => String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/**
 * Tabla: filas y columnas de datos. Se puede ordenar tocando el título de una columna y elegir filas con
 * casillas. La columna que ordena se enciende: la luz cae desde su título y se apaga hacia abajo. Las filas elegidas que
 * están seguidas se unen en un solo bloque de luz.
 *
 * Props:
 * - columns:  [{ key, label, align?: 'right', sortable?, sortValue?, searchValue?, primary?, meter?, render?: (fila) => nodo }]
 *             La columna `primary` (por defecto, la primera) es la que se destaca: el resto de las celdas se atenúa.
 *             Con `meter` cada número lleva debajo una línea de luz, tan larga como su valor comparado con el más grande
 *             de la columna (o con el número que le pases: `meter: 100`). Es un adorno: el dato lo dice el número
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
  empty,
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
    const value = (row) => cellValue(column, row)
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

  // El valor más grande de cada columna con `meter`, mirando todas las filas: la línea no cambia al buscar o paginar.
  const maxOf = useMemo(
    () => Object.fromEntries(columns.filter((c) => c.meter).map((c) => [c.key, typeof c.meter === 'number' ? c.meter : columnMax(c, rows)])),
    [columns, rows],
  )

  const pageCount = pageSize ? Math.max(1, Math.ceil(filtered.length / pageSize)) : 1
  const safePage = Math.min(page, pageCount)
  const visible = pageSize ? filtered.slice((safePage - 1) * pageSize, safePage * pageSize) : filtered

  // Al ordenar, cada fila viaja desde donde estaba hasta su lugar nuevo; las que recién aparecen se encienden.
  const body = useRef(null)
  const places = useRef(new Map())
  const lastSort = useRef(sort)
  useLayoutEffect(() => {
    const before = places.current
    const trs = [...body.current.querySelectorAll('tr[data-row]')]
    places.current = new Map(trs.map((tr) => [tr.dataset.row, tr.offsetTop]))
    if (lastSort.current === sort) return
    lastSort.current = sort
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    trs.forEach((tr) => {
      const from = before.get(tr.dataset.row)
      const move = from === undefined ? null : from - tr.offsetTop
      if (move === 0) return
      tr.animate(
        move === null ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: `translateY(${move}px)` }, { transform: 'none' }],
        { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      )
    })
  })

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
                    <button type="button" className="table-sort" data-dir={active ? sort.dir : undefined} onClick={() => toggleSort(column.key)}>
                      {column.label}
                      <span className="table-sort-icons" aria-hidden="true">
                        <i />
                        <i />
                        <i />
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
        <tbody ref={body}>
          {visible.length === 0 && (
            <tr>
              <td className="table-empty" colSpan={columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)}>
                {query.trim() ? t('table.noMatch', query.trim()) : (empty ?? t('table.empty'))}
              </td>
            </tr>
          )}
          {visible.map((row, i) => {
            const id = getId(row)
            const isSelected = current.has(id)
            return (
              <tr key={id} data-row={id} data-selected={isSelected} style={{ '--i': i }}>
                {selectable && (
                  <td className="table-check">
                    <Checkbox checked={isSelected} onChange={(checked) => toggleRow(id, checked)} aria-label={t('table.pick', nameOf(row))} />
                  </td>
                )}
                {columns.map((column) => (
                  <td
                    key={column.key}
                    data-align={column.align}
                    data-sorted={sort?.key === column.key || undefined}
                    className={column.key === primaryKey ? 'table-primary' : undefined}
                  >
                    {column.render ? column.render(row) : row[column.key]}
                    {column.meter && meterWidth(cellValue(column, row), maxOf[column.key]) > 0 && (
                      <span className="table-meter" aria-hidden="true">
                        <span style={{ width: `${meterWidth(cellValue(column, row), maxOf[column.key])}%` }} />
                      </span>
                    )}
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
              {/* Una línea por página, y la actual encendida. Con muchas páginas quedan solo los números. */}
              {pageCount <= 12 && (
                <span className="table-pages" aria-hidden="true">
                  {Array.from({ length: pageCount }, (_, i) => (
                    <span key={i} data-on={i + 1 === safePage || undefined} />
                  ))}
                </span>
              )}
              <span className={pageCount <= 12 ? 'sr-only' : 'table-pager-text'}>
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
