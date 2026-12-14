import { test } from 'node:test'
import assert from 'node:assert'
import { pickSide } from '../src/ui/placement.js'

test('pickSide keeps the preferred side when it has room', () => {
  assert.strictEqual(pickSide({ below: 300, above: 50, needed: 200, preferred: 'bottom' }), 'bottom')
  assert.strictEqual(pickSide({ below: 50, above: 300, needed: 200, preferred: 'top' }), 'top')
})

test('pickSide flips to the other side when the preferred one is too small', () => {
  assert.strictEqual(pickSide({ below: 50, above: 300, needed: 200, preferred: 'bottom' }), 'top')
  assert.strictEqual(pickSide({ below: 300, above: 50, needed: 200, preferred: 'top' }), 'bottom')
})

test('pickSide picks the larger side when neither fits', () => {
  assert.strictEqual(pickSide({ below: 80, above: 120, needed: 200, preferred: 'bottom' }), 'top')
  assert.strictEqual(pickSide({ below: 120, above: 80, needed: 200, preferred: 'top' }), 'bottom')
})
