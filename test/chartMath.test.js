import { test } from 'node:test'
import assert from 'node:assert'
import { barRects, donutArcs, linePoints, niceMax, scaleLinear, smoothPath } from '../src/ui/chartMath.js'

// Valor fijado con el código que tenía Stat.jsx antes de mover la curva a este helper.
const POINTS = [
  [0, 28],
  [33.33333333333333, 18.4],
  [66.66666666666666, 23.200000000000003],
  [100, 4],
]
const GOLDEN =
  'M 0 28 C 5.5555555555555545 26.4 22.22222222222222 19.2 33.33333333333333 18.4 C 44.444444444444436 17.599999999999998 55.55555555555554 25.6 66.66666666666666 23.200000000000003 C 77.77777777777777 20.800000000000004 94.44444444444444 7.200000000000001 100 4'

test('smoothPath draws the same curve Stat used to draw', () => {
  assert.strictEqual(smoothPath(POINTS), GOLDEN)
})

test('smoothPath with one point is just a move, with none it is empty', () => {
  assert.strictEqual(smoothPath([[5, 6]]), 'M 5 6')
  assert.strictEqual(smoothPath([]), '')
})

test('scaleLinear maps the domain onto the range', () => {
  const y = scaleLinear([0, 10], [100, 0])
  assert.strictEqual(y(0), 100)
  assert.strictEqual(y(10), 0)
  assert.strictEqual(y(5), 50)
})

test('scaleLinear handles a domain that crosses zero', () => {
  assert.strictEqual(scaleLinear([-10, 10], [100, 0])(0), 50)
})

test('scaleLinear with a zero-length domain returns the middle of the range', () => {
  assert.strictEqual(scaleLinear([5, 5], [0, 100])(5), 50)
})

test('niceMax rounds up to a round number without wasting much room', () => {
  assert.strictEqual(niceMax(7), 8)
  assert.strictEqual(niceMax(130), 150)
  assert.strictEqual(niceMax(100), 100)
  assert.strictEqual(niceMax(0.3), 0.3)
  assert.strictEqual(niceMax(2480), 2500)
  assert.strictEqual(niceMax(9.1), 10)
})

test('niceMax returns 1 for zero, negative or non finite values', () => {
  assert.strictEqual(niceMax(0), 1)
  assert.strictEqual(niceMax(-4), 1)
  assert.strictEqual(niceMax(NaN), 1)
  assert.strictEqual(niceMax(Infinity), 1)
})

test('donutArcs splits a whole turn by proportion and ends exactly at 1', () => {
  const arcs = donutArcs([3, 1])
  assert.deepStrictEqual(arcs.map((a) => a.fraction), [0.75, 0.25])
  assert.strictEqual(arcs[0].start, 0)
  assert.strictEqual(arcs[1].end, 1)
})

test('donutArcs counts negative or invalid values as zero', () => {
  const arcs = donutArcs([2, -1, 2])
  assert.deepStrictEqual(arcs.map((a) => a.fraction), [0.5, 0, 0.5])
})

test('donutArcs returns no arcs for an empty list or a zero total', () => {
  assert.deepStrictEqual(donutArcs([]), [])
  assert.deepStrictEqual(donutArcs([0, 0]), [])
})

const finiteAll = (list) => list.every((n) => Number.isFinite(n))

test('linePoints spreads points from 0 to 100 and puts bigger values higher', () => {
  const { points } = linePoints([1, 3, 2])
  assert.deepStrictEqual(points.map((p) => p.x), [0, 50, 100])
  assert.ok(points[1].y < points[0].y, 'el valor mayor queda más arriba (y menor)')
})

test('linePoints with one value centres it instead of dividing by zero', () => {
  const { points } = linePoints([5])
  assert.strictEqual(points.length, 1)
  assert.strictEqual(points[0].x, 50)
  assert.ok(finiteAll([points[0].y]))
})

test('linePoints with an empty list gives no points but a usable scale', () => {
  const out = linePoints([])
  assert.deepStrictEqual(out.points, [])
  assert.ok(finiteAll([out.zero, out.hi]))
})

test('linePoints with all zeros or all equal values stays finite', () => {
  for (const values of [[0, 0, 0], [5, 5, 5]]) {
    const { points, zero } = linePoints(values)
    assert.ok(finiteAll(points.flatMap((p) => [p.x, p.y])), `finito para ${values}`)
    assert.ok(zero === null || Number.isFinite(zero))
    assert.strictEqual(new Set(points.map((p) => p.y)).size, 1, 'una línea plana')
  }
})

test('linePoints with negatives puts the zero line between the extremes', () => {
  const { points, zero } = linePoints([-5, 5])
  assert.ok(points[0].y > zero && zero > points[1].y)
})

test('barRects grows positive bars up and negative bars down from the zero line', () => {
  const { rects, zero } = barRects([2, -1])
  assert.strictEqual(rects[0].top + rects[0].height, zero)
  assert.strictEqual(rects[0].negative, false)
  assert.strictEqual(rects[1].top, zero)
  assert.strictEqual(rects[1].negative, true)
  assert.ok(rects[1].height > 0)
})

test('barRects with an empty list or all zeros stays finite and flat', () => {
  assert.deepStrictEqual(barRects([]).rects, [])
  const { rects } = barRects([0, 0])
  assert.ok(finiteAll(rects.flatMap((r) => [r.top, r.height])))
  assert.deepStrictEqual(rects.map((r) => r.height), [0, 0])
})

test('linePoints zooms into the data instead of starting at zero', () => {
  const { points, zero } = linePoints([100, 120])
  assert.ok(points[0].y - points[1].y > 70, 'la línea usa casi todo el alto')
  assert.strictEqual(zero, null, 'el cero queda fuera del gráfico, no hay línea del cero')
})

test('barRects uses most of the height for the biggest bar', () => {
  const { rects } = barRects([2480])
  assert.ok(rects[0].height > 85)
})
