import { test, before, after } from 'node:test'
import assert from 'node:assert'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

let vite, ui
before(async () => {
  vite = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' })
  ui = await vite.ssrLoadModule('/src/ui.jsx')
})
after(() => vite.close())

test('Spinner: the ring has a name for screen readers and its drawing is hidden from them', () => {
  const html = renderToStaticMarkup(h(ui.Spinner, { variant: 'ring' }))
  assert.match(html, /^<span role="status" aria-label="Cargando"/)
  assert.match(html, /<svg[^>]*aria-hidden="true"/)
})

test('Spinner: the ring is the default, also inside a loading button', () => {
  assert.match(renderToStaticMarkup(h(ui.Spinner)), /data-variant="ring"/)
  assert.match(renderToStaticMarkup(h(ui.Button, { loading: true }, 'Save')), /data-variant="ring" data-size="sm"/)
})

test('Spinner: only the ring draws an svg', () => {
  for (const variant of ['arc', 'dots', 'bars', 'pulse']) assert.doesNotMatch(renderToStaticMarkup(h(ui.Spinner, { variant })), /<svg/)
})

test('Spinner: the ring draws its veils only when they can be told apart', () => {
  for (const size of ['sm', 'md']) assert.doesNotMatch(renderToStaticMarkup(h(ui.Spinner, { size })), /spinner-veil/)
  for (const size of ['lg', 'xl']) assert.match(renderToStaticMarkup(h(ui.Spinner, { size })), /spinner-veil/)
})

test('Loading screen: the ring is written in index.html, from the same geometry as the Spinner', async () => {
  const { default: config } = await import('../vite.config.js')
  const { ARC_PATH } = await import('../src/ui/arcGeometry.js')
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const out = config.plugins.flat().find((p) => p?.name === 'arclit-boot-screen').transformIndexHtml(page)
  assert.notStrictEqual(out, page)
  assert.ok(out.includes(`d="${ARC_PATH}"`))
})
