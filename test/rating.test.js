import { test, before, after } from 'node:test'
import assert from 'node:assert'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { clampRating, starFill, stepRating, valueAt } from '../src/ui/ratingRules.js'

let vite, ui
before(async () => {
  vite = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' })
  ui = await vite.ssrLoadModule('/src/ui.jsx')
})
after(() => vite.close())

const html = (el) => renderToStaticMarkup(el)
const count = (s, re) => (s.match(re) || []).length

test('clampRating: deja el valor entre 0 y max y tolera lo que no es número', () => {
  assert.strictEqual(clampRating(3, 5), 3)
  assert.strictEqual(clampRating(9, 5), 5)
  assert.strictEqual(clampRating(-2, 5), 0)
  assert.strictEqual(clampRating(undefined, 5), 0)
  assert.strictEqual(clampRating('4', 5), 4)
})

test('starFill: llena de a una y reparte los decimales', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => starFill(i, 3.5)), [100, 100, 100, 50, 0])
  assert.strictEqual(starFill(0, 0), 0)
})

test('stepRating: flechas de a una, extremos con Inicio y Fin, sin pasarse', () => {
  assert.strictEqual(stepRating(2, 'ArrowRight', 5), 3)
  assert.strictEqual(stepRating(2, 'ArrowLeft', 5), 1)
  assert.strictEqual(stepRating(5, 'ArrowUp', 5), 5)
  assert.strictEqual(stepRating(1, 'ArrowDown', 5), 1)
  assert.strictEqual(stepRating(3, 'Home', 5), 1)
  assert.strictEqual(stepRating(3, 'End', 5), 5)
  assert.strictEqual(stepRating(3, 'a', 5), null)
})

test('Rating: es un grupo con nombre y una estrella elegible por cada punto', () => {
  const out = html(h(ui.Rating, { defaultValue: 3 }))
  assert.match(out, /role="radiogroup"/)
  assert.match(out, /aria-label="Puntuación"/)
  assert.strictEqual(count(out, /role="radio"/g), 5)
  assert.match(out, /aria-label="3 de 5 estrellas"/)
})

test('Rating: solo la estrella elegida está marcada, y la de la tecla Tab es esa', () => {
  const out = html(h(ui.Rating, { value: 4 }))
  assert.strictEqual(count(out, /aria-checked="true"/g), 1)
  assert.match(out, /aria-label="4 de 5 estrellas"[^>]*tabindex="0"|tabindex="0"[^>]*aria-label="4 de 5 estrellas"/)
  assert.strictEqual(count(out, /data-lit="true"/g), 4)
})

test('Rating: sin valor, ninguna marcada y la primera recibe el foco con Tab', () => {
  const out = html(h(ui.Rating, {}))
  assert.strictEqual(count(out, /aria-checked="true"/g), 0)
  assert.strictEqual(count(out, /tabindex="0"/g), 1)
})

test('Rating: max cambia la cantidad de estrellas', () => {
  assert.strictEqual(count(html(h(ui.Rating, { max: 10 })), /role="radio"/g), 10)
})

test('Rating: disabled apaga los botones', () => {
  assert.strictEqual(count(html(h(ui.Rating, { disabled: true, value: 2 })), /disabled=""/g), 5)
})

test('Rating: en solo lectura es una imagen con la nota dicha en palabras y admite decimales', () => {
  const out = html(h(ui.Rating, { readOnly: true, value: 4.5, label: 'Reseñas' }))
  assert.match(out, /role="img"/)
  assert.match(out, /aria-label="Reseñas: 4[.,]5 de 5"/)
  assert.ok(!/role="radio"/.test(out))
  assert.match(out, /width:50%/)
})

test('Rating: el nombre y las estrellas salen en inglés con el idioma inglés', () => {
  const out = html(h(ui.Language, { locale: 'en' }, h(ui.Rating, { value: 2 })))
  assert.match(out, /aria-label="Rating"/)
  assert.match(out, /aria-label="2 of 5 stars"/)
})

test('stepRating: con medias estrellas avanza de a 0,5 y no baja de 0,5', () => {
  assert.strictEqual(stepRating(2, 'ArrowRight', 5, 0.5), 2.5)
  assert.strictEqual(stepRating(2.5, 'ArrowLeft', 5, 0.5), 2)
  assert.strictEqual(stepRating(0.5, 'ArrowDown', 5, 0.5), 0.5)
  assert.strictEqual(stepRating(5, 'ArrowUp', 5, 0.5), 5)
  assert.strictEqual(stepRating(3, 'Home', 5, 0.5), 0.5)
})

test('valueAt: la mitad izquierda da media estrella y la derecha la entera, solo con allowHalf', () => {
  assert.strictEqual(valueAt(2, 0.2, true), 2.5)
  assert.strictEqual(valueAt(2, 0.7, true), 3)
  assert.strictEqual(valueAt(2, 0.2, false), 3)
})

test('Rating con allowHalf: es un deslizador con el valor y la nota dicha en palabras', () => {
  const out = html(h(ui.Rating, { allowHalf: true, value: 3.5 }))
  assert.match(out, /role="slider"/)
  assert.match(out, /aria-valuemin="0"/)
  assert.match(out, /aria-valuemax="5"/)
  assert.match(out, /aria-valuenow="3.5"/)
  assert.match(out, /aria-valuetext="3[.,]5 de 5"/)
  assert.strictEqual(count(out, /tabindex="0"/g), 1)
  assert.ok(!/role="radio"/.test(out))
  assert.match(out, /width:50%/)
})

test('Rating con allowHalf: disabled sale de la tecla Tab', () => {
  const out = html(h(ui.Rating, { allowHalf: true, disabled: true, value: 2 }))
  assert.match(out, /tabindex="-1"/)
  assert.match(out, /aria-disabled="true"/)
})
