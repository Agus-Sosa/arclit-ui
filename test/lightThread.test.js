import { test } from 'node:test'
import assert from 'node:assert'
import { ringHold, ringPoint, strength, threadPoint, veilEdges, VEILS } from '../src/pages/lightThread.js'

const near = (a, b, d = 0.5) => assert.ok(Math.abs(a - b) <= d, `${a} vs ${b}`)

test('ringPoint: draws the logo ring, open at the top and through the bottom', () => {
  const ring = { cx: 32, cy: 32, r: 26 }
  near(ringPoint(0, ring).x, 11.51)
  near(ringPoint(0, ring).y, 15.99)
  near(ringPoint(0.5, ring).y, 58)
  near(ringPoint(1, ring).x, 52.49)
})

test('threadPoint: stays inside the screen and goes from bottom to top', () => {
  for (const [width, height] of [[360, 780], [1920, 1000]]) {
    let before = Infinity
    for (let i = 0; i <= 20; i += 1) {
      const p = threadPoint(i / 20, { width, height, phase: i })
      assert.ok(p.x > 0 && p.x < width && p.y > 0 && p.y < height)
      assert.ok(p.y < before)
      before = p.y
    }
  }
})

test('ringHold: the hero is a perfect ring until you scroll, then lets go', () => {
  const at = (scrollY) => ringHold({ hero: true, cy: 0, height: 1000, scrollY })
  assert.strictEqual(at(0), 1)
  assert.strictEqual(at(20), 1)
  assert.ok(at(300) > 0 && at(300) < 1)
  assert.strictEqual(at(700), 0)
})

test('ringHold: the other rings close when they reach the middle of the screen', () => {
  const at = (cy) => ringHold({ hero: false, cy, height: 1000, scrollY: 5000 })
  assert.strictEqual(at(500), 1)
  assert.strictEqual(at(1200), 0)
  assert.strictEqual(at(-200), 0)
})

test('strength: brightest in the middle and never fully off at the tips', () => {
  assert.ok(strength(0.5) > 0.99)
  assert.ok(strength(0) > 0 && strength(0) < 0.3)
})

test('veilEdges: the edges cross and never leave their range, as a ring and loose', () => {
  for (let veil = 0; veil < VEILS; veil += 1) {
    for (const loose of [0, 0.5, 1]) {
      const gaps = Array.from({ length: 60 }, (_, i) => {
        const [a, b] = veilEdges(i / 59, veil, { phase: 3, loose })
        assert.ok(Math.abs(a) <= 1 && Math.abs(b) <= 1)
        return a - b
      })
      assert.ok(Math.min(...gaps) < 0 && Math.max(...gaps) > 0)
    }
  }
})

test('veilEdges: as a ring, both edges stay at the same distance from the line', () => {
  for (let veil = 0; veil < VEILS; veil += 1) {
    for (const u of [0.2, 0.5, 0.8]) {
      const [a, b] = veilEdges(u, veil, { phase: 3, loose: 0 })
      assert.ok(Math.abs(a + b) < 1e-9)
    }
  }
})

test('veilEdges: as a ring, every veil closes at both tips', () => {
  for (let veil = 0; veil < VEILS; veil += 1) {
    for (const u of [0, 1]) for (const edge of veilEdges(u, veil, { phase: 3, loose: 0 })) assert.ok(Math.abs(edge) < 1e-6)
  }
})
