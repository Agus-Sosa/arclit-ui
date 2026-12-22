import { test, before, after } from 'node:test'
import assert from 'node:assert'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { cellValue, columnMax, meterWidth } from '../src/ui/tableRules.js'

let vite, ui
before(async () => {
  vite = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' })
  ui = await vite.ssrLoadModule('/src/ui.jsx')
})
after(() => vite.close())

const rows = [{ id: 1, name: 'Tea', stock: 40 }, { id: 2, name: 'Coffee', stock: 80 }, { id: 3, name: 'Cake', stock: 0 }]
const columns = [{ key: 'name', label: 'Name', sortable: true }, { key: 'stock', label: 'Stock', sortable: true, meter: true }]
const render = (props) => renderToStaticMarkup(h(ui.Table, { label: 'Menu', columns, rows, ...props }))

test('columnMax: uses sortValue, and ignores what is not a number', () => {
  assert.strictEqual(columnMax({ key: 'stock' }, rows), 80)
  assert.strictEqual(columnMax({ key: 'name' }, rows), 0)
  assert.strictEqual(cellValue({ key: 'stock', sortValue: (r) => r.stock * 2 }, rows[0]), 80)
})

test('meterWidth: a share of the largest, never above 100 or below 0', () => {
  assert.strictEqual(meterWidth(40, 80), 50)
  assert.strictEqual(meterWidth(90, 80), 100)
  for (const [value, max] of [[0, 80], [-5, 80], [null, 80], ['40', 80], [NaN, 80], [5, 0]]) assert.strictEqual(meterWidth(value, max), 0)
})

test('Table: the sorted column is marked in its title and in every row', () => {
  const html = render({ defaultSort: { key: 'stock', dir: 'desc' } })
  assert.match(html, /aria-sort="descending"/)
  assert.strictEqual(html.match(/data-sorted="true"/g).length, 3)
  assert.ok(html.indexOf('Coffee') < html.indexOf('Tea'))
})

test('Table: the meter line follows the value and is hidden from screen readers', () => {
  const html = render({})
  assert.match(html, /class="table-meter" aria-hidden="true"><span style="width:50%"/)
  // Cake has no stock: no line at all.
  assert.strictEqual(html.match(/table-meter/g).length, 2)
})

test('Table: its own messages follow the language', () => {
  assert.match(render({ rows: [] }), /No hay nada para mostrar/)
  assert.match(renderToStaticMarkup(h(ui.Language, { locale: 'en' }, h(ui.Table, { label: 'x', columns, rows: [] }))), /Nothing to show/)
})
