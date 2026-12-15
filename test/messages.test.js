import test from 'node:test'
import assert from 'node:assert/strict'
import { messages, translate, localeTag } from '../src/ui/messages.js'

test('es y en tienen exactamente las mismas claves', () => {
  assert.deepEqual(Object.keys(messages.en).sort(), Object.keys(messages.es).sort())
})

test('ningún texto en inglés queda vacío ni igual al español sin querer', () => {
  const same = Object.keys(messages.es).filter((k) => messages.en[k] === messages.es[k] && typeof messages.es[k] === 'string')
  // Solo se permite que coincidan los nombres propios o iguales en ambos idiomas.
  assert.deepEqual(same.filter((k) => !['dock.home', 'island.home', 'alert.none'].includes(k)), [])
  for (const v of Object.values(messages.en)) assert.ok(typeof v === 'function' || v.length > 0)
})

test('translate usa el idioma pedido y cae al español si no existe', () => {
  assert.equal(translate('en', 'alert.close'), 'Close alert')
  assert.equal(translate('es', 'alert.close'), 'Cerrar alerta')
  assert.equal(translate('fr', 'alert.close'), 'Cerrar alerta')
})

test('los textos con datos reciben los valores', () => {
  assert.equal(translate('en', 'cmd.empty', 'zzz'), 'No results for “zzz”.')
  assert.equal(translate('es', 'pagination.goTo', 4), 'Ir a la página 4')
  assert.equal(translate('en', 'pagination.goTo', 4), 'Go to page 4')
})

test('localeTag devuelve la etiqueta para Intl', () => {
  assert.equal(localeTag('en'), 'en-US')
  assert.equal(localeTag('es'), 'es-AR')
  assert.equal(localeTag('xx'), 'es-AR')
})

test('una clave que no existe devuelve la clave, no undefined', () => {
  assert.equal(translate('en', 'no.existe'), 'no.existe')
})
