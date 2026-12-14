import { plain } from './plain.js'

const matches = (item, q) => plain(item.label).includes(q) || (item.hint ? plain(item.hint).includes(q) : false)

// Los que empiezan igual que la búsqueda van primero; el resto conserva su orden.
const startsFirst = (items, q) => [
  ...items.filter((i) => plain(i.label).startsWith(q)),
  ...items.filter((i) => !plain(i.label).startsWith(q)),
]

/**
 * Filtra los grupos de la paleta por lo que se escribió (sin tildes ni mayúsculas, en el nombre y en la pista).
 * Dentro de cada grupo, los que empiezan igual van primero. Los grupos que quedan vacíos desaparecen.
 * Sin texto devuelve los grupos tal cual. No modifica lo que recibe.
 */
export function filterGroups(groups, query) {
  const q = plain(query.trim())
  if (!q) return groups
  return groups
    .map((g) => ({ ...g, items: startsFirst(g.items.filter((i) => matches(i, q)), q) }))
    .filter((g) => g.items.length)
}

/** Lo mismo pero en una sola lista, sin grupos: lo que empieza igual que la búsqueda, primero, de todos los grupos. */
export function searchAll(groups, query) {
  const q = plain(query.trim())
  const all = groups.flatMap((g) => g.items)
  return q ? startsFirst(all.filter((i) => matches(i, q)), q) : all
}
