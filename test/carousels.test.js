import { test, before, after } from 'node:test'
import assert from 'node:assert'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { dragTarget } from '../src/ui/dragScroll.js'

// Los componentes son .jsx: los carga Vite en modo servidor y se renderizan a HTML.
let vite, ui
before(async () => {
  vite = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' })
  ui = await vite.ssrLoadModule('/src/ui.jsx')
})
after(() => vite.close())

const items = [
  { src: '/a.webp', alt: 'A', title: 'Uno', eyebrow: 'Ojo', text: 'Texto uno' },
  { src: '/b.webp', alt: 'B', title: 'Dos' },
  { src: '/c.webp', alt: 'C', title: 'Tres' },
]
const html = (el) => renderToStaticMarkup(el)
const count = (s, re) => (s.match(re) || []).length

test('Carousel: solo la diapositiva activa queda fuera de inert', () => {
  const out = html(h(ui.Carousel, { label: 'x' }, ...items.map((it) => h(ui.CarouselImage, { key: it.src, src: it.src, alt: it.alt }))))
  assert.strictEqual(count(out, /class="carousel-slide"/g), 3)
  assert.strictEqual(count(out, /class="carousel-slide"[^>]*>/g), 3)
  assert.strictEqual(count(out, /inert=""/g), 2)
  assert.match(out, /data-active="true"[^>]*class="carousel-slide"/)
})

test('Carousel: defaultIndex elige la diapositiva activa', () => {
  const out = html(h(ui.Carousel, { label: 'x', defaultIndex: 2 }, ...items.map((it) => h(ui.CarouselImage, { key: it.src, src: it.src, alt: it.alt }))))
  const tags = out.match(/<div role="group"[^>]*class="carousel-slide">/g)
  assert.strictEqual(tags.length, 3)
  assert.ok(/inert/.test(tags[0]) && /inert/.test(tags[1]))
  assert.ok(!/inert/.test(tags[2]) && /data-active/.test(tags[2]))
})

test('Carousel: sin diapositivas no se rompe', () => {
  assert.doesNotThrow(() => html(h(ui.Carousel, { label: 'x' })))
})

test('CarouselImage: el texto largo solo aparece con descripción y el botón de info lo controla', () => {
  const con = html(h(ui.CarouselImage, { src: '/a.webp', alt: 'A', caption: 'T', text: 'Detalle' }))
  assert.match(con, /aria-expanded="false"/)
  assert.match(con, /Detalle/)
  const sin = html(h(ui.CarouselImage, { src: '/a.webp', alt: 'A', caption: 'T' }))
  assert.ok(!/aria-expanded/.test(sin))
})

test('CarouselThumbs: una miniatura por imagen y la actual marcada con aria-current', () => {
  const out = html(h(ui.CarouselThumbs, { label: 'x', items, defaultIndex: 1 }))
  assert.strictEqual(count(out, /class="thumbs-thumb"/g), 3)
  assert.strictEqual(count(out, /aria-current="true"/g), 1)
  assert.match(out, /aria-current="true"[^>]*tabindex="0"|tabindex="0"[^>]*aria-current="true"/)
  assert.strictEqual(count(out, /tabindex="-1"/g), 2)
})

test('CarouselThumbs: el índice fuera de rango se acota y la lista vacía no se rompe', () => {
  assert.doesNotThrow(() => html(h(ui.CarouselThumbs, { label: 'x', items, defaultIndex: 99 })))
  assert.doesNotThrow(() => html(h(ui.CarouselThumbs, { label: 'x', items: [] })))
})

test('CarouselCurved: una tarjeta por elemento, solo la activa visible para el lector, y el panel muestra su título', () => {
  const out = html(h(ui.CarouselCurved, { label: 'x', items, defaultIndex: 1 }))
  assert.strictEqual(count(out, /class="curved-card"/g), 3)
  assert.strictEqual(count(out, /aria-hidden="true" class="curved-card"/g), 2)
  assert.match(out, /class="curved-panel" role="region" aria-label="Dos"/)
  assert.doesNotThrow(() => html(h(ui.CarouselCurved, { label: 'x', items, defaultIndex: -5 })))
  assert.doesNotThrow(() => html(h(ui.CarouselCurved, { label: 'x', items: [] })))
})

test('Carousel and CarouselThumbs: the arrows live in one bar with the position, away from the text', () => {
  const slides = items.map((it) => h(ui.CarouselImage, { key: it.src, src: it.src, alt: it.alt }))
  const bar = (props) => html(h(ui.Carousel, { label: 'x', ...props }, ...slides)).match(/<div class="carousel-bar">(.*?)<\/div>/)?.[1] ?? ''
  const parts = (out) => [...out.matchAll(/class="carousel-(arrow|dot)"/g)].map((m) => m[1]).join()
  assert.strictEqual(parts(bar()), 'arrow,dot,dot,dot,arrow')
  assert.strictEqual(parts(bar({ dots: false })), 'arrow,arrow')
  assert.strictEqual(parts(bar({ controls: false })), 'dot,dot,dot')
  assert.strictEqual(bar({ controls: false, dots: false }), '')
  const thumbs = html(h(ui.CarouselThumbs, { label: 'x', items })).match(/<div class="thumbs-bar">.*?<\/div>/)[0]
  assert.strictEqual(count(thumbs, /thumbs-arrow/g), 2)
  assert.match(thumbs, /thumbs-count/)
})

test('dragging: a short pull passes one slide, a tiny one goes back, and the ends hold', () => {
  assert.strictEqual(dragTarget(1.2, 90, 4), 2)
  assert.strictEqual(dragTarget(0.8, -90, 4), 0)
  assert.strictEqual(dragTarget(1.05, 20, 4), 1)
  assert.strictEqual(dragTarget(0.95, -20, 4), 1)
  assert.strictEqual(dragTarget(3, 40, 4), 3)
  assert.strictEqual(dragTarget(0, -40, 4), 0)
})

test('Carousel: it can be dragged only when there is somewhere to go', () => {
  const slide = (it) => h(ui.CarouselImage, { key: it.src, src: it.src, alt: it.alt })
  assert.match(html(h(ui.Carousel, { label: 'x' }, ...items.map(slide))), /data-draggable/)
  assert.doesNotMatch(html(h(ui.Carousel, { label: 'x' }, slide(items[0]))), /data-draggable/)
})
