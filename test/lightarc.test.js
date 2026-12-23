import { test, before, after } from 'node:test'
import assert from 'node:assert'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { arcPoint, arcRays, toFraction } from '../src/ui/arcGeometry.js'

let vite, ui
before(async () => {
  vite = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' })
  ui = await vite.ssrLoadModule('/src/ui.jsx')
})
after(() => vite.close())
const html = (component, props, children) => renderToStaticMarkup(h(component, props, children))

test('arc: it goes from the left tip to the right one through the bottom', () => {
  const [left, bottom, right] = [0, 0.5, 1].map((u) => arcPoint(u))
  assert.ok(left[0] < 50 && right[0] > 50 && left[1] < 50 && right[1] < 50)
  assert.deepStrictEqual(bottom, [50, 92])
})

test('arc: the value stays between 0 and 100 whatever arrives', () => {
  assert.deepStrictEqual([-5, 0, 50, 140, NaN, '25'].map(toFraction), [0, 0, 0.5, 1, 0, 0.25])
})

test('arc: one ray for each number, longer the higher it is', () => {
  const length = ({ x1, y1, x2, y2 }) => Math.hypot(x2 - x1, y2 - y1)
  const [low, high, over] = arcRays([0, 1, 9])
  assert.ok(length(low) < length(high))
  assert.ok(Math.abs(length(over) - length(high)) < 0.05)
})

test('LightArc: it is a meter only with a value and a name', () => {
  const full = html(ui.LightArc, { value: 72, label: 'Progress', valueText: '7 of 10' })
  assert.match(full, /role="meter" aria-label="Progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72" aria-valuetext="7 of 10"/)
  assert.doesNotMatch(html(ui.LightArc, { label: 'Progress' }), /role=/)
  assert.doesNotMatch(html(ui.LightArc, { value: 72 }), /role=/)
})

test('LightArc: only the rays within the value are lit', () => {
  const out = html(ui.LightArc, { value: 50, rays: [1, 1, 1, 1] })
  assert.strictEqual(out.match(/<line /g).length, 4)
  assert.strictEqual(out.match(/data-lit/g).length, 2)
})

test('Progress as an arc is announced like the bar', () => {
  const pick = (out) => out.match(/role="progressbar"[^>]*?aria-valuemax="100"( aria-valuenow="\d+")?/)[0]
  for (const value of [40, undefined]) {
    assert.strictEqual(pick(html(ui.Progress, { label: 'Up', value, shape: 'arc' })), pick(html(ui.Progress, { label: 'Up', value })))
  }
})

test('Stat: the goal is a drawing and only shows with `meter`', () => {
  assert.match(html(ui.Stat, { label: 'A', value: '1', meter: 0 }), /stat-meter[^>]*aria-hidden="true"/)
  assert.doesNotMatch(html(ui.Stat, { label: 'A', value: '1' }), /lightarc/)
})
