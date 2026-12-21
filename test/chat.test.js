import { test, before, after } from 'node:test'
import assert from 'node:assert'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { groupMessages, isNearBottom } from '../src/ui/chatRules.js'

let vite, ui
before(async () => {
  vite = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' })
  ui = await vite.ssrLoadModule('/src/ui.jsx')
})
after(() => vite.close())

const html = (el) => renderToStaticMarkup(el)
const count = (s, re) => (s.match(re) || []).length
const msg = (id, from, name) => ({ id, from, name, text: `m${id}` })

test('groupMessages: marca el lugar de cada mensaje dentro de su grupo', () => {
  const out = groupMessages([msg(1, 'them', 'Ana'), msg(2, 'them', 'Ana'), msg(3, 'them', 'Ana'), msg(4, 'me'), msg(5, 'them', 'Ana')])
  assert.deepEqual(out.map((m) => m.position), ['first', 'middle', 'last', 'single', 'single'])
})

test('groupMessages: otra persona o un separador cortan el grupo', () => {
  const out = groupMessages([msg(1, 'them', 'Ana'), msg(2, 'them', 'Beto'), { type: 'divider', label: 'Hoy' }, msg(3, 'them', 'Beto'), msg(4, 'them', 'Beto')])
  assert.deepEqual(out.map((m) => m.position), ['single', 'single', undefined, 'first', 'last'])
})

test('groupMessages: no modifica la lista original y deja pasar separadores y avisos', () => {
  const input = [{ type: 'notice', text: 'x' }, msg(1, 'me')]
  const copy = JSON.stringify(input)
  const out = groupMessages(input)
  assert.strictEqual(JSON.stringify(input), copy)
  assert.strictEqual(out[0].type, 'notice')
  assert.deepEqual(groupMessages([]), [])
})

test('isNearBottom: está al final dentro del margen', () => {
  assert.ok(isNearBottom({ scrollTop: 920, scrollHeight: 1000, clientHeight: 100 }))
  assert.ok(isNearBottom({ scrollTop: 900, scrollHeight: 1000, clientHeight: 100 }))
  assert.ok(!isNearBottom({ scrollTop: 500, scrollHeight: 1000, clientHeight: 100 }))
})

test('ChatBubble: los tuyos llevan la luz, dicen "Vos" al lector de pantalla y no llevan avatar', () => {
  const out = html(h(ui.ChatBubble, { from: 'me', time: '12:41', status: 'read' }, 'Hola'))
  assert.match(out, /data-from="me"/)
  assert.match(out, /chat-bubble arc-ring/)
  assert.match(out, /Vos: /)
  assert.ok(!/chat-avatar/.test(out))
  assert.match(out, />12:41</)
  assert.match(out, /Leído/)
})

test('ChatBubble: los de otros dicen su nombre y el avatar sale solo en el último del grupo', () => {
  const last = html(h(ui.ChatBubble, { name: 'Ana Pérez', position: 'last' }, 'Hola'))
  assert.match(last, /Ana Pérez: /)
  assert.match(last, />AP</)
  const first = html(h(ui.ChatBubble, { name: 'Ana Pérez', position: 'first' }, 'Hola'))
  assert.ok(!/>AP</.test(first))
})

test('ChatBubble: la hora y el estado salen en el último del grupo, no en el medio', () => {
  assert.match(html(h(ui.ChatBubble, { from: 'me', time: '1', position: 'last' }, 'x')), /chat-meta/)
  assert.ok(!/chat-meta/.test(html(h(ui.ChatBubble, { from: 'me', time: '1', position: 'middle' }, 'x'))))
  assert.match(html(h(ui.ChatBubble, { from: 'me', time: '1', position: 'middle', showMeta: true }, 'x')), /chat-meta/)
})

test('ChatBubble: el estado fallido se dice en palabras', () => {
  assert.match(html(h(ui.ChatBubble, { from: 'me', status: 'failed' }, 'x')), /No se pudo enviar/)
})

test('ChatBubble: si falló, no tiene la luz de los enviados ni muestra la hora', () => {
  const out = html(h(ui.ChatBubble, { from: 'me', time: '12:41', status: 'failed' }, 'x'))
  assert.match(out, /data-failed="true"/)
  assert.ok(!/arc-ring/.test(out))
  assert.ok(!/12:41/.test(out))
  assert.ok(!/Enviado|Leído|Enviando/.test(out))
  assert.match(html(h(ui.ChatBubble, { from: 'me', time: '12:41', status: 'sent' }, 'x')), /arc-ring/)
})

test('ChatThread: es un log con nombre y lista cada mensaje, separador y aviso', () => {
  const out = html(h(ui.ChatThread, {
    label: 'Soporte',
    messages: [{ type: 'divider', label: 'Hoy' }, msg(1, 'them', 'Ana'), msg(2, 'me'), { type: 'notice', text: 'Ana se unió' }],
  }))
  assert.match(out, /role="log"/)
  assert.match(out, /aria-live="polite"/)
  assert.match(out, /aria-label="Soporte"/)
  assert.strictEqual(count(out, /class="chat-row"/g), 2)
  assert.match(out, /chat-divider/)
  assert.match(out, /Ana se unió/)
})

test('ChatThread: con typing agrega el indicador, dicho en palabras', () => {
  const out = html(h(ui.ChatThread, { messages: [msg(1, 'them', 'Ana')], typing: 'Ana' }))
  assert.match(out, /role="status"/)
  assert.match(out, /Ana está escribiendo/)
  assert.ok(!/está escribiendo/.test(html(h(ui.ChatThread, { messages: [msg(1, 'me')] }))))
})

test('ChatThread: sin mensajes no se rompe', () => {
  assert.doesNotThrow(() => html(h(ui.ChatThread, { messages: [] })))
})
