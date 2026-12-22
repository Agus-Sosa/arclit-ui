import { test, before, after } from 'node:test'
import assert from 'node:assert'
import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { isEmail } from '../src/ui/newsletterRules.js'

let vite, ui
before(async () => {
  vite = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' })
  ui = await vite.ssrLoadModule('/src/ui.jsx')
})
after(() => vite.close())

const columns = [
  { title: 'Product', links: [{ label: 'Pricing', href: '/pricing' }] },
  { title: 'Company', links: [{ label: 'About', href: '/about' }] },
]
const render = (props) => renderToStaticMarkup(h(ui.Footer, { brand: 'faro.', columns, ...props }))

test('isEmail: accepts real addresses and catches typos', () => {
  for (const ok of ['ana@mail.com', ' ana@mail.com ', 'a.b+c@sub.mail.com.ar']) assert.ok(isEmail(ok), ok)
  for (const bad of ['', 'ana', 'ana@', 'ana@mail', '@mail.com', 'ana@mail.', 'ana@.com', 'a na@mail.com', 'a@b@c.com']) assert.ok(!isEmail(bad), bad)
})

test('Footer: by default, one named navigation per column and nothing extra', () => {
  const html = render()
  assert.match(html, /<nav aria-label="Product">/)
  assert.match(html, /<nav aria-label="Company">/)
  assert.doesNotMatch(html, /<form|footer-cta|footer-social/)
})

test('Footer: centered and compact join the links of every column in one navigation', () => {
  for (const layout of ['centered', 'compact']) {
    const html = render({ layout })
    assert.strictEqual(html.match(/<nav/g).length, 1)
    assert.match(html, /Pricing/)
    assert.match(html, /About/)
  }
})

test('Footer: newsletter asks for the email in a form named by its title', () => {
  const html = render({ newsletter: { title: 'News' } })
  const id = html.match(/<p id="([^"]+)" class="newsletter-title">News/)[1]
  assert.ok(html.includes(`<form noValidate="" class="newsletter-form" aria-labelledby="${id}"`))
  assert.match(html, /type="email"/)
  assert.match(html, /type="submit"/)
})

test('Footer: social links have a name, the icon does not', () => {
  const html = render({ social: [{ label: 'Blog', icon: (props) => h('svg', props), href: '/blog' }] })
  assert.match(html, /<a href="\/blog" aria-label="Blog"/)
  assert.match(html, /<svg[^>]*aria-hidden="true"/)
})
