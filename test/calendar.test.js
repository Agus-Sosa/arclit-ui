import { test, before, after } from 'node:test'
import assert from 'node:assert'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { daysBetween, distance } from '../src/ui/calendarRules.js'

let vite, ui
before(async () => {
  vite = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' })
  ui = await vite.ssrLoadModule('/src/ui.jsx')
})
after(() => vite.close())

const day = (y, m, d) => new Date(y, m - 1, d)

test('daysBetween: counts whole days, also across years', () => {
  assert.strictEqual(daysBetween(day(2026, 12, 22), day(2026, 12, 31)), 9)
  assert.strictEqual(daysBetween(day(2026, 12, 22), day(2027, 1, 1)), 10)
  assert.strictEqual(daysBetween(day(2026, 12, 22), day(2026, 12, 21)), -1)
})

test('distance: uses days, then months, then years', () => {
  const today = day(2026, 12, 22)
  assert.deepStrictEqual(distance(today, today), [0, 'day'])
  assert.deepStrictEqual(distance(today, day(2026, 12, 31)), [9, 'day'])
  assert.deepStrictEqual(distance(today, day(2027, 3, 22)), [3, 'month'])
  assert.deepStrictEqual(distance(today, day(1996, 12, 22)), [-30, 'year'])
})

test('Calendar: only the days of the month are buttons, and the chosen one is marked', () => {
  const html = renderToStaticMarkup(h(ui.Calendar, { defaultValue: day(2026, 2, 10) }))
  assert.strictEqual(html.match(/class="calendar-day"/g).length, 28)
  assert.strictEqual(html.match(/role="gridcell"/g).length, 42)
  assert.strictEqual(html.match(/aria-selected="true"/g).length, 1)
})

test('Calendar: the month buttons say where they go', () => {
  const html = renderToStaticMarkup(h(ui.Calendar, { defaultValue: day(2026, 12, 10) }))
  assert.match(html, /aria-label="Mes anterior: noviembre"/)
  assert.match(html, /aria-label="Mes siguiente: enero"/)
})
