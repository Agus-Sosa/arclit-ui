import { test } from 'node:test'
import assert from 'node:assert'
import { readFileSync } from 'node:fs'

test('Badge: the outline tone is only a border, with no fill', () => {
  const css = readFileSync(new URL('../src/ui/badge.css', import.meta.url), 'utf8')
  const rule = css.match(/\.badge\[data-tone="outline"\] \{([^}]*)\}/)[1]
  assert.match(rule, /background: none;/)
  assert.match(rule, /border-color: rgb/)
  assert.doesNotMatch(rule, /gradient/) // a gradient painted up to the border also fills the inside
})
