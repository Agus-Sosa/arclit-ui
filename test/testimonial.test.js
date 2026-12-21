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

const html = (el) => renderToStaticMarkup(el)

test('Testimonial: es una cita (figure, blockquote y figcaption) con el nombre del autor', () => {
  const out = html(h(ui.Testimonial, { name: 'Ana Pérez', role: 'Diseñadora' }, 'Muy buena'))
  assert.match(out, /<figure[^>]*class="[^"]*testimonial/)
  assert.match(out, /<blockquote[^>]*>Muy buena<\/blockquote>/)
  assert.match(out, /<figcaption/)
  assert.match(out, /<cite[^>]*>Ana Pérez<\/cite>/)
  assert.match(out, />Diseñadora</)
})

test('Testimonial: sin cargo no deja un hueco, y sin imagen salen las iniciales', () => {
  const out = html(h(ui.Testimonial, { name: 'Ana Pérez' }, 'Hola'))
  assert.ok(!/testimonial-role/.test(out))
  assert.match(out, />AP</)
})

test('Testimonial: el tono lit llega a la tarjeta', () => {
  assert.match(html(h(ui.Testimonial, { name: 'A', tone: 'lit' }, 'x')), /data-tone="lit"/)
  assert.match(html(h(ui.Testimonial, { name: 'A' }, 'x')), /data-tone="neutral"/)
})

test('Testimonial: el avatar no se lee dos veces (el nombre ya está en la cita)', () => {
  const out = html(h(ui.Testimonial, { name: 'Ana Pérez' }, 'x'))
  assert.ok(!/role="img"/.test(out))
})

test('TestimonialGrid: envuelve a sus hijos', () => {
  const out = html(h(ui.TestimonialGrid, null, h(ui.Testimonial, { name: 'A' }, 'x'), h(ui.Testimonial, { name: 'B' }, 'y')))
  assert.match(out, /class="testimonial-grid"/)
  assert.strictEqual((out.match(/<figure/g) || []).length, 2)
})

test('Testimonial photo: con foto la imagen llena la tarjeta y no repite el avatar', () => {
  const out = html(h(ui.Testimonial, { name: 'Ana Pérez', avatar: '/a.webp', variant: 'photo' }, 'x'))
  assert.match(out, /data-variant="photo"/)
  assert.match(out, /class="testimonial-photo"[^>]*src="\/a.webp"|src="\/a.webp"[^>]*class="testimonial-photo"/)
  assert.ok(!/class="avatar/.test(out))
  assert.match(out, /<cite[^>]*>Ana Pérez<\/cite>/)
})

test('Testimonial photo: sin foto vuelve a la tarjeta de siempre', () => {
  const out = html(h(ui.Testimonial, { name: 'Ana Pérez', variant: 'photo' }, 'x'))
  assert.ok(!/data-variant/.test(out))
  assert.match(out, />AP</)
})
