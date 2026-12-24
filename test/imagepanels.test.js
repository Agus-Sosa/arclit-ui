import { test, before, after } from 'node:test'
import assert from 'node:assert'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

let vite, ui
before(async () => {
  vite = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' })
  ui = await vite.ssrLoadModule('/src/ui.jsx')
})
after(() => vite.close())

const items = ['One', 'Two', 'Three'].map((caption, i) => ({ src: `/${i}.webp`, alt: `Photo ${i}`, caption, focus: [undefined, -20, 300][i] }))
const html = (props) => renderToStaticMarkup(h(ui.ImagePanels, { label: 'Places', items, ...props }))
const states = (out) => [...out.matchAll(/aria-expanded="(\w+)"/g)].map((m) => m[1])

test('ImagePanels: it is a named group with exactly one panel open', () => {
  assert.match(html(), /role="group" aria-label="Places"/)
  assert.deepStrictEqual(states(html()), ['true', 'false', 'false'])
  assert.deepStrictEqual(states(html({ defaultIndex: 1 })), ['false', 'true', 'false'])
})

test('ImagePanels: `index` rules over `defaultIndex`, and out of range it stays at the ends', () => {
  assert.deepStrictEqual(states(html({ index: 2, defaultIndex: 0 })), ['false', 'false', 'true'])
  assert.deepStrictEqual(states(html({ index: 99 })), ['false', 'false', 'true'])
  assert.deepStrictEqual(states(html({ index: -4 })), ['true', 'false', 'false'])
})

test('ImagePanels: the text of the closed ones is hidden from screen readers', () => {
  assert.deepStrictEqual([...html({ index: 1 }).matchAll(/panels-info" aria-hidden="(\w+)"/g)].map((m) => m[1]), ['true', 'false', 'true'])
})

test('ImagePanels: `focus` never leaves the photo short of the panel', () => {
  assert.deepStrictEqual([...html().matchAll(/--focus:(\d+)%/g)].map((m) => m[1]), ['50', '10', '90'])
})

test('ImagePanels: without items it does not break, and without a title the button uses the description', () => {
  assert.doesNotMatch(html({ items: [] }), /panels-light/)
  assert.match(html({ items: [{ src: '/a.webp', alt: 'A lake' }] }), /<button[^>]*aria-label="A lake"/)
})
