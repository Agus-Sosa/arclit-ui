import { test } from 'node:test'
import assert from 'node:assert'
import { filterGroups, searchAll } from '../src/ui/paletteSearch.js'

const groups = [
  { heading: 'Acciones', items: [{ id: 'a', label: 'Acción rápida' }, { id: 'b', label: 'Nueva carpeta', hint: 'Crear' }] },
  { heading: 'Ir a', items: [{ id: 'c', label: 'Tablero' }, { id: 'd', label: 'Reacción' }] },
]

test('filterGroups finds accented labels from an unaccented query', () => {
  const out = filterGroups(groups, 'accion')
  assert.deepStrictEqual(out.map((g) => g.items.map((i) => i.id)), [['a'], ['d']])
})

test('filterGroups drops the groups that end up empty', () => {
  const out = filterGroups(groups, 'tablero')
  assert.deepStrictEqual(out.map((g) => g.heading), ['Ir a'])
})

test('filterGroups with an empty query returns the groups untouched', () => {
  assert.deepStrictEqual(filterGroups(groups, '   '), groups)
})

test('filterGroups also matches the hint', () => {
  const out = filterGroups(groups, 'crear')
  assert.deepStrictEqual(out[0].items.map((i) => i.id), ['b'])
})

test('filterGroups puts the items that start with the query first, inside each group', () => {
  const out = filterGroups([{ heading: 'x', items: [{ id: '1', label: 'Reacción' }, { id: '2', label: 'Acción' }] }], 'acc')
  assert.deepStrictEqual(out[0].items.map((i) => i.id), ['2', '1'])
})

test('filterGroups does not modify the groups it receives', () => {
  const copy = JSON.parse(JSON.stringify(groups))
  filterGroups(groups, 'accion')
  assert.deepStrictEqual(groups, copy)
})

test('searchAll returns one flat list with the items that start with the query first', () => {
  const ids = searchAll(groups, 'acc').map((i) => i.id)
  assert.deepStrictEqual(ids, ['a', 'd'])
  assert.deepStrictEqual(searchAll(groups, 'zzz'), [])
})
