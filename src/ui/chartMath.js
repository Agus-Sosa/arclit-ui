// Cuentas de los gráficos, sin React: así se pueden probar solas.

/**
 * Convierte puntos [x, y] en un trazo suave (curva de Catmull-Rom pasada a Bézier).
 * Es la misma curva que dibujaba `Stat` para su rastro de luz.
 */
export function smoothPath(points) {
  if (!points.length) return ''
  let d = `M ${points[0][0]} ${points[0][1]}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`
  }
  return d
}

/** Lleva un valor del dominio [a, b] al rango [c, d]. Si el dominio no tiene largo, devuelve el medio del rango. */
export const scaleLinear = ([d0, d1], [r0, r1]) => {
  const span = d1 - d0
  return (v) => (span === 0 ? (r0 + r1) / 2 : r0 + ((v - d0) / span) * (r1 - r0))
}

// Escalones de "número redondo": lo bastante finos para no desperdiciar alto (2480 se redondea a 2500, no a 5000).
const NICE_STEPS = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]

/** Redondea hacia arriba a un número redondo (1, 1,2, 1,5, 2, 2,5... por una potencia de diez). Cero, negativos y no finitos dan 1. */
export function niceMax(max) {
  if (!Number.isFinite(max) || max <= 0) return 1
  const unit = 10 ** Math.floor(Math.log10(max))
  const f = max / unit
  const nice = NICE_STEPS.find((step) => f <= step + 1e-9) ?? 10
  return Number((nice * unit).toPrecision(12))
}

/**
 * Reparte una vuelta entera entre los valores: [{ start, end, fraction }], con ángulos en vueltas de 0 a 1.
 * Los negativos o inválidos cuentan como 0. Si el total es 0 no hay nada que dibujar y devuelve [].
 */
export function donutArcs(values) {
  const clean = values.map((v) => (Number.isFinite(v) && v > 0 ? v : 0))
  const total = clean.reduce((a, b) => a + b, 0)
  if (total === 0) return []
  let run = 0
  return clean.map((v) => {
    const start = run / total
    run += v
    return { start, end: run / total, fraction: v / total }
  })
}

// Margen (en % del alto) para que el trazo y las barras no toquen el borde del gráfico.
const PAD = 4

const finite = (v) => (Number.isFinite(v) ? v : 0)

// Dominio vertical: siempre incluye el cero, y el máximo se redondea a un número "lindo".
function domainOf(values) {
  const clean = values.map(finite)
  return [Math.min(0, ...clean), niceMax(Math.max(0, ...clean))]
}

// Dominio de una línea: se acerca a los datos (con un 10 % de aire) para que la variación se vea, aunque no incluya el cero.
function tightDomainOf(values) {
  const clean = values.map(finite)
  if (!clean.length) return [0, 1]
  const lo = Math.min(...clean)
  const hi = Math.max(...clean)
  if (lo === hi) return [lo - 1, hi + 1]
  const air = (hi - lo) * 0.1
  return [lo - air, hi + air]
}

/**
 * Posiciones de los puntos de una línea, en % del área del gráfico (x de 0 a 100 de izquierda a derecha,
 * y de 0 a 100 de arriba hacia abajo). Un solo dato queda en el medio. `zero` es la altura de la línea del cero,
 * o `null` si el cero no entra en el gráfico.
 */
export function linePoints(values) {
  const [lo, hi] = tightDomainOf(values)
  const y = scaleLinear([lo, hi], [100 - PAD, PAD])
  const n = values.length
  return {
    lo,
    hi,
    zero: lo <= 0 && hi >= 0 ? y(0) : null,
    points: values.map((v, i) => ({ x: n === 1 ? 50 : (i / (n - 1)) * 100, y: y(finite(v)) })),
  }
}

/**
 * Rectángulos de las barras, en % del alto: cada una nace en la línea del cero (`zero`) y crece hacia arriba si el
 * valor es positivo o hacia abajo si es negativo. `top` y `height` van de 0 a 100.
 */
export function barRects(values) {
  const [lo, hi] = domainOf(values)
  const y = scaleLinear([lo, hi], [100 - PAD, PAD])
  const zero = y(0)
  return {
    lo,
    hi,
    zero,
    rects: values.map((v) => {
      const at = y(finite(v))
      return { top: Math.min(at, zero), height: Math.abs(zero - at), negative: finite(v) < 0 }
    }),
  }
}
