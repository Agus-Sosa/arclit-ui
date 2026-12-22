// Reglas de la puntuación, sin React, para poder probarlas solas.

/** Deja el valor entre 0 y `max`. Un valor que no es número cuenta como 0. */
export function clampRating(value, max) {
  const n = Number(value)
  if (!Number.isFinite(n)) return 0
  return Math.min(Math.max(n, 0), max)
}

/** Cuánto de la estrella `index` (0 es la primera) está llena, de 0 a 100. Sirve para mostrar 3,5 de 5. */
export function starFill(index, value) {
  return Math.round(Math.min(Math.max(value - index, 0), 1) * 100)
}

/** El valor al mover con el teclado: flechas de a `step` (1, o 0.5 con medias estrellas), Inicio y Fin a los
 *  extremos. Nunca baja de `step` ni pasa de `max`. Otra tecla devuelve null. */
export function stepRating(value, key, max, step = 1) {
  const moves = {
    ArrowRight: value + step,
    ArrowUp: value + step,
    ArrowLeft: value - step,
    ArrowDown: value - step,
    Home: step,
    End: max,
  }
  return key in moves ? Math.min(Math.max(moves[key], step), max) : null
}

/** El valor que corresponde a un punto sobre una estrella: `fraction` es de 0 a 1 (0 es el borde izquierdo).
 *  Con medias estrellas, la mitad izquierda da x,5 y la derecha da x+1. Sin ellas, siempre x+1. */
export function valueAt(index, fraction, allowHalf) {
  return allowHalf && fraction < 0.5 ? index + 0.5 : index + 1
}
