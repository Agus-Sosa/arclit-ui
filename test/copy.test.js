import test from 'node:test'
import assert from 'node:assert/strict'
import { copy } from '../src/pages/copy.js'

// Las claves de cada nivel, recursivamente, con la forma de cada valor (texto, función o lista).
const shape = (v) => (Array.isArray(v) ? v.map(shape) : typeof v === 'function' ? 'fn' : typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : 'text')

test('la portada tiene la misma estructura en español y en inglés', () => {
  assert.deepEqual(shape(copy.en), shape(copy.es))
})

test('ningún texto en inglés está vacío', () => {
  const walk = (v) => (Array.isArray(v) ? v.forEach(walk) : typeof v === 'object' ? Object.values(v).forEach(walk) : typeof v === 'string' && assert.ok(v.trim().length > 0))
  walk(copy.en)
})

test('los textos con número lo reciben', () => {
  assert.equal(copy.en.catalog.text(47), 'Some of the 47 components, as they look. Each one has its own page with the code and how it behaves.')
})

import { exampleText } from '../src/pages/examples/text.js'

test('los ejemplos tienen la misma estructura en español y en inglés', () => {
  assert.deepEqual(shape(exampleText.en), shape(exampleText.es))
  // Las listas de datos (proyectos, turnos, actividad) también tienen el mismo largo.
  assert.equal(exampleText.en.tablero.projects.length, exampleText.es.tablero.projects.length)
  assert.equal(exampleText.en.agenda.turns.length, exampleText.es.agenda.turns.length)
})
