import { useMemo, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Checkbox } from './Checkbox.jsx'
import { cx } from './cx.js'

/**
 * Tabla: filas y columnas de datos. Se puede ordenar tocando el título de una columna y elegir filas con
 * casillas. Una luz marca la fila elegida y un riel se enciende a la izquierda de la que tenés el mouse encima.
 *
 * Props:
 * - columns:  [{ key, label, align?: 'right', sortable?, sortValue?: (fila) => valor, render?: (fila) => nodo }]
 * - rows:     una lista de objetos; cada uno necesita un `id` (o pasá `getId`)
 * - label:    el nombre accesible de la tabla (obligatorio)
 * - caption:  un título que solo lee el lector de pantalla (opcional)
 * - defaultSort: { key, dir: 'asc' | 'desc' } para empezar ordenada
 * - selectable: agrega una columna de casillas (con una "elegir todas" arriba)
 * - selected / onSelectedChange: las filas elegidas, como un Set de ids (controlado o no)
 * - rowLabel: (fila) => texto, el nombre de la fila para el lector de pantalla (por defecto, la primera columna)
 * - empty:    qué mostrar si no hay filas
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
  getId = (row) => row.id,
  className,
  ...props
}) {
  const [sort, setSort] = useState(defaultSort)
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
      return String(x).localeCompare(String(y), 'es', { numeric: true })
    })
    return sort.dir === 'desc' ? out.reverse() : out
  }, [rows, columns, sort])

  const toggleSort = (key) =>
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, dir: 'asc' }
      return prev.dir === 'asc' ? { key, dir: 'desc' } : null
    })

  const ids = rows.map(getId)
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

  return (
    // Una región desplazable tiene que poder enfocarse con el teclado (tabIndex=0) para poder recorrerla.
    <div role="region" aria-label={label} tabIndex={0} className={cx('table-wrap arc-ring', className)} {...props}>
      <table className="table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {selectable && (
              <th scope="col" className="table-check">
                <Checkbox checked={allSelected} indeterminate={someSelected && !allSelected} onChange={toggleAll} aria-label="Elegir todas las filas" />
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
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 && (
            <tr>
              <td className="table-empty" colSpan={columns.length + (selectable ? 1 : 0)}>
                {empty}
              </td>
            </tr>
          )}
          {sorted.map((row) => {
            const id = getId(row)
            const isSelected = current.has(id)
            return (
              <tr key={id} data-selected={isSelected}>
                {selectable && (
                  <td className="table-check">
                    <Checkbox checked={isSelected} onChange={(checked) => toggleRow(id, checked)} aria-label={`Elegir ${nameOf(row)}`} />
                  </td>
                )}
                {columns.map((column) => (
                  <td key={column.key} data-align={column.align}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
