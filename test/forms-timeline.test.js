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
const count = (s, re) => (s.match(re) || []).length
const items = [{ title: 'Uno', time: '1 dic', dateTime: '2026-12-01' }, { title: 'Dos', description: 'Detalle' }, { title: 'Tres' }]

test('Timeline: sin current todos cuentan como hechos y no se dice ningún estado', () => {
  const out = html(h(ui.Timeline, { items }))
  assert.strictEqual(count(out, /data-state="done"/g), 3)
  assert.ok(!/aria-current/.test(out) && !/sr-only/.test(out))
  assert.match(out, /<time[^>]*datetime="2026-12-01"[^>]*>1 dic<\/time>/i)
})

test('Timeline: con current hay hechos, uno actual y pendientes, dichos en palabras', () => {
  const out = html(h(ui.Timeline, { items, current: 1 }))
  assert.strictEqual(count(out, /data-state="done"/g), 1)
  assert.strictEqual(count(out, /data-state="current"/g), 1)
  assert.strictEqual(count(out, /data-state="todo"/g), 1)
  assert.strictEqual(count(out, /aria-current="step"/g), 1)
  assert.match(out, /\(hecho\)/)
  assert.match(out, /\(actual\)/)
  assert.match(out, /\(pendiente\)/)
})

test('Timeline: es una lista ordenada con nombre', () => {
  assert.match(html(h(ui.Timeline, { items, label: 'Historial' })), /<ol[^>]*aria-label="Historial"/)
  assert.doesNotThrow(() => html(h(ui.Timeline, { items: [] })))
})

test('OtpInput: una casilla por carácter, dentro de un grupo con nombre', () => {
  const out = html(h(ui.OtpInput, { length: 4 }))
  assert.strictEqual(count(out, /<input/g), 4)
  assert.match(out, /role="group"[^>]*aria-label="Código de verificación"|aria-label="Código de verificación"[^>]*role="group"/)
  assert.match(out, /aria-label="Dígito 1 de 4"/)
  assert.strictEqual(count(out, /autoComplete="one-time-code"|autocomplete="one-time-code"/g), 1)
})

test('OtpInput: defaultValue llena las casillas y descarta lo que no es dígito o sobra', () => {
  const out = html(h(ui.OtpInput, { length: 4, defaultValue: '12a345' }))
  const values = [...out.matchAll(/<input[^>]*value="(\d?)"/g)].map((m) => m[1])
  assert.deepEqual(values, ['1', '2', '3', '4'])
})

test('OtpInput: invalid se avisa en el grupo y en cada casilla', () => {
  const out = html(h(ui.OtpInput, { length: 3, invalid: true }))
  assert.match(out, /data-invalid="true"/)
  assert.strictEqual(count(out, /aria-invalid="true"/g), 3)
})

test('FileDropzone: el campo de archivos real está adentro y lleva los límites', () => {
  const out = html(h(ui.FileDropzone, { accept: 'image/*', maxSize: 2 * 1024 * 1024, label: 'Fotos' }))
  assert.match(out, /<input[^>]*type="file"/)
  assert.match(out, /accept="image\/\*"/)
  assert.match(out, /multiple=""/)
  assert.match(out, /aria-label="Fotos"/)
  assert.match(out, /image\/\* · hasta 2 MB/)
})

test('FileDropzone: con multiple=false el campo no acepta varios', () => {
  assert.ok(!/multiple/.test(html(h(ui.FileDropzone, { multiple: false }))))
})

test('FileDropzone: lista los archivos, con peso y un botón para quitar cada uno', () => {
  const files = [{ name: 'a.pdf', size: 2048 }, { name: 'b.png', size: 10 }]
  const out = html(h(ui.FileDropzone, { value: files }))
  assert.strictEqual(count(out, /class="dropzone-file"/g), 2)
  assert.match(out, /aria-label="Quitar a.pdf"/)
  assert.match(out, />2 KB</)
  assert.ok(!/dropzone-list/.test(html(h(ui.FileDropzone, {}))))
})
