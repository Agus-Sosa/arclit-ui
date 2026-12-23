// The shape of the light arc, in a box of 100: the ring of the logo, open at the top. No React and no DOM.
// It is walked with `u`, from 0 (the left tip) to 1 (the right tip), going through the bottom.
export const START = 218
export const SWEEP = 256
export const RADIUS = 42

const rad = (deg) => (deg * Math.PI) / 180
const round = (n) => Math.round(n * 100) / 100

export function arcPoint(u, radius = RADIUS) {
  const angle = rad(START - SWEEP * u)
  return [round(50 + radius * Math.cos(angle)), round(50 + radius * Math.sin(angle))]
}

const from = arcPoint(0)
const to = arcPoint(1)
export const ARC_PATH = `M${from.join(' ')}A${RADIUS} ${RADIUS} 0 1 0 ${to.join(' ')}`

const STEPS = 72
const us = Array.from({ length: STEPS + 1 }, (_, i) => i / STEPS)

// A veil is a translucent layer wound around the arc. Its two edges cross now and then, so it looks like it twists.
function veil(index) {
  const wave = (u) => Math.sin(Math.PI * u) ** 0.7 * Math.sin(u * 2.2 * (5.2 + index * 1.1) + index * 2.1) * RADIUS * 0.075
  const side = (sign) => us.map((u) => arcPoint(u, RADIUS + sign * wave(u)).join(' '))
  const outer = side(1)
  return { fill: `M${[...outer, ...side(-1).reverse()].join('L')}Z`, edge: `M${outer.join('L')}` }
}
export const VEILS = [0, 1, 2].map(veil)

/** From 0 to 100 (whatever arrives) to a fraction from 0 to 1. */
export const toFraction = (value) => Math.min(100, Math.max(0, Number(value) || 0)) / 100

/** One ray for each number (from 0 to 1): where it starts and ends, and where it is along the arc. */
export function arcRays(values) {
  return values.map((value, i) => {
    const u = (i + 0.5) / values.length
    const inner = RADIUS * 1.13
    const [x1, y1] = arcPoint(u, inner)
    const [x2, y2] = arcPoint(u, inner + 0.8 + 12.5 * Math.min(1, Math.max(0, Number(value) || 0)))
    return { u, x1, y1, x2, y2 }
  })
}
