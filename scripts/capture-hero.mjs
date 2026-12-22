// Saca la captura del hero: abre la página de ejemplo (/ejemplos/landing) en un Chrome sin interfaz y guarda
// src/assets/hero-landing.webp. Antes hay que haber corrido `pnpm build` (usa la versión construida).
//   pnpm capture:hero            (usa google-chrome; con otro: CHROME=chromium pnpm capture:hero)
//   pnpm capture:hero tablero    (otra página de ejemplo: /ejemplos/tablero -> src/assets/hero-tablero.webp)
//   pnpm capture:hero tablero en (la misma página en inglés -> src/assets/hero-tablero-en.webp)
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { root, wait, withPage } from './chrome.mjs'

const page = process.argv[2] ?? 'landing'
const lang = process.argv[3] === 'en' ? 'en' : 'es'
const out = join(root, `src/assets/hero-${page}${lang === 'en' ? '-en' : ''}.webp`)

await withPage(async ({ send, evaluate, open }) => {
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false })
  await open(`/ejemplos/${page}`, lang)
  // La isla flota arriba de la página: en la captura sobra.
  await evaluate("document.querySelectorAll('.island, [data-back-link]').forEach((e) => (e.style.display = 'none'))")
  // Si la página marca una sección con data-capture, la captura empieza ahí (en vez de arriba de todo).
  await evaluate(
    "(() => { const el = document.querySelector('[data-capture]'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90) })()",
  )
  await wait(500)
  const shot = await send('Page.captureScreenshot', { format: 'webp', quality: 88 })
  writeFileSync(out, Buffer.from(shot.result.data, 'base64'))
  console.log('captura guardada en', out)
})
process.exit(0)
