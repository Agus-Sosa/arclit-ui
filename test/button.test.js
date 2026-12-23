import { test } from 'node:test'
import assert from 'node:assert'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')

test('Button: every variant that dims when disabled stays whole while loading', () => {
  const css = read('../src/arclit.css')
  const classes = [...read('../src/ui/Button.jsx').matchAll(/^ {2}\w+: '(btn-\w+)'/gm)].map((m) => m[1])
  const whole = css.match(/((?:\.btn-\w+\[aria-busy="true"\]:disabled,?\s*)+)\{\s*opacity: 1;/)[1]
  assert.deepEqual(classes, ['btn-glow', 'btn-off', 'btn-ghost'])
  for (const name of classes) {
    assert.ok(css.includes(`.${name}:disabled {`), `${name} dims when disabled`)
    assert.ok(whole.includes(`.${name}[`), `${name} stays whole while loading`)
  }
})
