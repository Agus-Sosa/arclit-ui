// Las reglas del código de verificación, sin React, para poder probarlas solas.

/** Saca lo que no vale: con `numeric`, todo lo que no sea un dígito; si no, los espacios. */
export const cleanCode = (text, numeric = true) => (numeric ? text.replace(/\D/g, '') : text.replace(/\s/g, ''))

/**
 * Escribe `text` (un carácter, o varios si se pegó el código) desde la casilla `start`.
 * Devuelve { next, cursor }: el código nuevo y la casilla donde queda el foco, o null si no había nada que escribir.
 * Un código es siempre continuo: si quedara un hueco en el medio, el valor llega solo hasta ahí.
 */
export function writeCode(code, from, text, { length, numeric = true }) {
  const start = Math.min(from, code.length) // no se puede escribir más allá de la primera casilla vacía
  const chars = cleanCode(text, numeric).split('').filter(Boolean)
  if (!chars.length) return null
  const cells = Array.from({ length }, (_, i) => code[i] ?? '')
  chars.slice(0, length - start).forEach((ch, k) => {
    cells[start + k] = ch
  })
  const gap = cells.findIndex((c) => c === '')
  return {
    next: (gap === -1 ? cells : cells.slice(0, gap)).join(''),
    cursor: Math.min(start + chars.length, length - 1),
  }
}

/** Borra la casilla `index`. Si ya estaba vacía y `back` es true, borra la anterior y el foco vuelve a ella. */
export function eraseCode(code, index, back = false) {
  if (code[index]) return { next: code.slice(0, index) + code.slice(index + 1), cursor: index }
  if (back && index > 0) return { next: code.slice(0, index - 1) + code.slice(index), cursor: index - 1 }
  return null
}
