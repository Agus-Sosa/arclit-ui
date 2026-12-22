// Rules of the Table, without React so they can be tested on their own.

/** What a column sorts and measures by: `sortValue(row)` if it has one, or the row's own field. */
export const cellValue = (column, row) => (column.sortValue ? column.sortValue(row) : row[column.key])

/** The largest number of a column (0 if it has none), to compare the others with. */
export const columnMax = (column, rows) =>
  rows.reduce((max, row) => {
    const value = cellValue(column, row)
    return typeof value === 'number' && value > max ? value : max
  }, 0)

/** How long the line under a number is, from 0 to 100. What is not a positive number has no line. */
export function meterWidth(value, max) {
  if (typeof value !== 'number' || !(value > 0) || !(max > 0)) return 0
  return Math.min(100, (value / max) * 100)
}
