// Geometry of the landing's light: a ring that loosens into a thread as you scroll. No React and no DOM, so it can
// be tested on its own. Every curve is walked with `u`, from 0 (the ring's left tip) to 1 (its right tip).

const clamp01 = (n) => Math.min(Math.max(n, 0), 1)

export const lerp = (a, b, t) => a + (b - a) * t

export function smoothstep(from, to, n) {
  const t = clamp01((n - from) / (to - from))
  return t * t * (3 - 2 * t)
}

// Same shape as the logo: open at the top, 218° to -38° going through the bottom.
const START = (218 * Math.PI) / 180
const SWEEP = (256 * Math.PI) / 180

export function ringPoint(u, { cx, cy, r }) {
  const angle = START - SWEEP * u
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) }
}

/** The loose thread: an S down the screen. The right tip of the ring stays at the top and the left tip falls to the
 *  bottom, so the ring unrolls. `phase` grows with the scroll and makes the wave travel. `loose` (0 to 1) opens the
 *  wave: it stays straight while the ring is letting go, otherwise the line would cross itself and tie a knot. */
export function threadPoint(u, { width, height, phase, loose = 1 }) {
  const v = 1 - u
  const reach = Math.min(width * 0.42, 780) * smoothstep(0.45, 1, loose)
  const swing = Math.cos(v * Math.PI * 2.3 + phase) * (0.75 + 0.25 * Math.sin(v * Math.PI))
  return { x: width / 2 + reach * swing, y: height * (0.06 + 0.88 * v) }
}

/** How much the light holds the ring's shape: 1 is a perfect ring, 0 is the loose thread.
 *  The hero ring lets go as soon as you start scrolling; the others close when they reach the middle. */
export function ringHold({ hero, cy, height, scrollY }) {
  if (hero) return 1 - smoothstep(height * 0.04, height * 0.6, scrollY)
  return 1 - smoothstep(0.14, 0.55, Math.abs(cy - height / 2) / height)
}

/** The light is strongest in the middle of the line and fades towards both tips. */
export const strength = (u) => 0.22 + 0.78 * Math.sin(Math.PI * clamp01(u)) ** 0.8

export const VEILS = 3

/** The two edges of one veil, as distances from the line (in the range -1 to 1). Both waves have different lengths, so
 *  the edges cross now and then and the veil looks like it twists. As a ring (`loose` 0) it twists more times, closes at
 *  the tips and keeps the same width on both sides of the line, so the ring stays round; it unwinds as it lets go. */
export function veilEdges(u, veil, { phase, loose }) {
  const middle = Math.sin(Math.PI * clamp01(u))
  const open = lerp(middle ** 0.7, 0.3 + 0.7 * middle, loose)
  const turn = phase * (0.55 + veil * 0.2) + veil * 2.1
  const w = u * lerp(2.2, 1, loose)
  const first = Math.sin(w * (5.2 + veil * 1.1) + turn)
  const second = 0.85 * Math.sin(w * (3.6 + veil * 1.5) - turn * 0.7 + 1.3)
  return [open * first, open * lerp(-first, second, loose)]
}
