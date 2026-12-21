// Las reglas de la conversación, sin React, para poder probarlas solas.

const isMessage = (item) => item && item.type !== 'divider' && item.type !== 'notice'

// Dos mensajes seguidos son del mismo grupo si los escribió la misma persona.
const sameGroup = (a, b) => isMessage(a) && isMessage(b) && a.from === b.from && (a.name ?? '') === (b.name ?? '')

/**
 * Anota cada mensaje con su lugar dentro del grupo de mensajes seguidos de la misma persona:
 * 'single' (solo), 'first', 'middle' o 'last'. Los separadores y avisos cortan el grupo y no llevan posición.
 */
export function groupMessages(items) {
  return items.map((item, i) => {
    if (!isMessage(item)) return item
    const joinsPrev = sameGroup(items[i - 1], item)
    const joinsNext = sameGroup(item, items[i + 1])
    const position = joinsPrev ? (joinsNext ? 'middle' : 'last') : joinsNext ? 'first' : 'single'
    return { ...item, position }
  })
}

/** ¿El usuario está pegado al final? Si es así, un mensaje nuevo baja la vista; si leía más arriba, no. */
export const isNearBottom = ({ scrollTop, scrollHeight, clientHeight }, threshold = 80) =>
  scrollHeight - scrollTop - clientHeight <= threshold
