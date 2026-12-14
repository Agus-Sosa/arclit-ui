import { test } from 'node:test'
import assert from 'node:assert'
import { highlightMatch, matchOptions, plain } from '../src/ui/plain.js'

test('plain removes accents and lowercases', () => {
  assert.strictEqual(plain('Acción'), 'accion')
  assert.strictEqual(plain('ÁÉÍÓÚ ñ'), 'aeiou n')
})

test('matchOptions finds accented labels from an unaccented query', () => {
  const options = [{ label: 'Rápida acción' }, { label: 'Acción' }, { label: 'Otra' }]
  const found = matchOptions(options, 'accion')
  assert.deepStrictEqual(found.map((o) => o.label), ['Acción', 'Rápida acción'])
})

test('matchOptions with an empty query returns every option', () => {
  const options = [{ label: 'a' }, { label: 'b' }]
  assert.strictEqual(matchOptions(options, '   ').length, 2)
})

test('matchOptions with no matches returns an empty list', () => {
  assert.deepStrictEqual(matchOptions([{ label: 'a' }], 'zzz'), [])
})

test('highlightMatch marks the matching part and keeps the original text', () => {
  assert.deepStrictEqual(highlightMatch('Acción rápida', 'accion'), [
    { text: 'Acción', match: true },
    { text: ' rápida', match: false },
  ])
})

test('highlightMatch with no query or no match returns one plain piece', () => {
  assert.deepStrictEqual(highlightMatch('Hola', ''), [{ text: 'Hola', match: false }])
  assert.deepStrictEqual(highlightMatch('Hola', 'zzz'), [{ text: 'Hola', match: false }])
})
