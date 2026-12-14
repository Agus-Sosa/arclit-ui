// Texto sin tildes ni mayúsculas, para que "accion" encuentre "Acción".
export const plain = (text) =>
  String(text)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

/**
 * Filtra opciones ({ label }) por lo que se escribió, sin tildes ni mayúsculas.
 * Las que empiezan igual van primero; el resto conserva su orden. Sin texto devuelve todas.
 */
export function matchOptions(options, query) {
  const q = plain(query.trim())
  if (!q) return options
  const hits = options.filter((o) => plain(o.label).includes(q))
  return [...hits.filter((o) => plain(o.label).startsWith(q)), ...hits.filter((o) => !plain(o.label).startsWith(q))]
}

/**
 * Parte `text` en tramos y marca cuál coincide con la búsqueda (sin tildes ni mayúsculas).
 * Devuelve el texto original: [{ text, match }]. Sin búsqueda o sin coincidencia, un solo tramo sin marcar.
 */
export function highlightMatch(text, query) {
  const q = plain(query.trim())
  if (!q) return [{ text, match: false }]

  // Quitar tildes puede cambiar el largo; se guarda de qué letra original viene cada letra simplificada.
  let flat = ''
  const origin = []
  Array.from(text).forEach((ch, i) => {
    const p = plain(ch)
    for (let k = 0; k < p.length; k++) origin.push(i)
    flat += p
  })

  const at = flat.indexOf(q)
  if (at === -1) return [{ text, match: false }]

  const chars = Array.from(text)
  const from = origin[at]
  const to = origin[at + q.length - 1] + 1
  return [
    ...(from > 0 ? [{ text: chars.slice(0, from).join(''), match: false }] : []),
    { text: chars.slice(from, to).join(''), match: true },
    ...(to < chars.length ? [{ text: chars.slice(to).join(''), match: false }] : []),
  ]
}
