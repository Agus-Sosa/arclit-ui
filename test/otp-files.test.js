import test from 'node:test'
import assert from 'node:assert/strict'
import { cleanCode, eraseCode, writeCode } from '../src/ui/otpRules.js'
import { formatBytes, matchesAccept, validateFiles } from '../src/ui/fileRules.js'

const o = { length: 6 }

test('otp: cleanCode deja solo dígitos o saca los espacios', () => {
  assert.equal(cleanCode('12 34-5a'), '12345')
  assert.equal(cleanCode('a b1', false), 'ab1')
})

test('otp: escribir un carácter avanza una casilla', () => {
  assert.deepEqual(writeCode('12', 2, '3', o), { next: '123', cursor: 3 })
})

test('otp: pegar el código entero lo llena y deja el foco en la última casilla', () => {
  assert.deepEqual(writeCode('', 0, '123 456', o), { next: '123456', cursor: 5 })
})

test('otp: lo que sobra al pegar se descarta', () => {
  assert.equal(writeCode('', 0, '123456789', o).next, '123456')
  assert.equal(writeCode('1234', 4, '5678', o).next, '123456')
})

test('otp: no se puede escribir más allá de la primera casilla vacía (el código es continuo)', () => {
  assert.deepEqual(writeCode('', 4, '5', o), { next: '5', cursor: 1 })
})

test('otp: escribir sobre una casilla llena la reemplaza', () => {
  assert.equal(writeCode('123456', 2, '9', o).next, '129456')
})

test('otp: texto sin dígitos no hace nada', () => {
  assert.equal(writeCode('12', 2, 'abc', o), null)
})

test('otp: borrar una casilla llena corre el resto; en una vacía borra la anterior', () => {
  assert.deepEqual(eraseCode('1234', 1), { next: '134', cursor: 1 })
  assert.deepEqual(eraseCode('12', 2, true), { next: '1', cursor: 1 })
  assert.equal(eraseCode('12', 2, false), null)
  assert.equal(eraseCode('', 0, true), null)
})

test('archivos: formatBytes elige la unidad', () => {
  assert.equal(formatBytes(0), '0 B')
  assert.equal(formatBytes(1536), '1,5 KB')
  assert.equal(formatBytes(5 * 1024 * 1024), '5 MB')
  assert.equal(formatBytes(1536, 'en'), '1.5 KB')
  assert.equal(formatBytes(-1), '')
})

test('archivos: matchesAccept entiende extensiones, tipos y comodines', () => {
  const png = { name: 'Foto.PNG', type: 'image/png' }
  const pdf = { name: 'a.pdf', type: 'application/pdf' }
  assert.ok(matchesAccept(png, 'image/*'))
  assert.ok(matchesAccept(png, 'image/png'))
  assert.ok(matchesAccept(png, '.png'))
  assert.ok(!matchesAccept(png, '.pdf,application/pdf'))
  assert.ok(matchesAccept(pdf, '.png, .pdf'))
  assert.ok(matchesAccept(pdf, undefined))
})

test('archivos: validateFiles separa tipo, peso y cantidad', () => {
  const f = (name, type, size) => ({ name, type, size })
  const a = f('a.png', 'image/png', 100)
  const big = f('b.png', 'image/png', 5000)
  const txt = f('c.txt', 'text/plain', 10)
  const d = f('d.png', 'image/png', 100)
  const r = validateFiles([a, big, txt, d], { accept: 'image/*', maxSize: 1000, maxFiles: 2 })
  assert.deepEqual(r.accepted.map((x) => x.name), ['a.png', 'd.png'])
  assert.deepEqual(r.rejected.map((x) => [x.file.name, x.reason]), [['b.png', 'size'], ['c.txt', 'type']])
  const full = validateFiles([a], { maxFiles: 2, current: [d, d] })
  assert.deepEqual(full.rejected.map((x) => x.reason), ['count'])
  assert.equal(full.next.length, 2)
})

test('archivos: con multiple=false el archivo nuevo reemplaza al anterior', () => {
  const old = { name: 'viejo.png', type: 'image/png', size: 1 }
  const nuevo = { name: 'nuevo.png', type: 'image/png', size: 1 }
  const r = validateFiles([nuevo], { current: [old], multiple: false })
  assert.deepEqual(r.next, [nuevo])
  const r2 = validateFiles([{ name: 'x.txt', type: 'text/plain', size: 1 }], { accept: 'image/*', current: [old], multiple: false })
  assert.deepEqual(r2.next, [old])
})
