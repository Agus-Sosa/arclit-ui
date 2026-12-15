// Saca la captura del hero: abre la página de ejemplo (/ejemplos/landing) en un Chrome sin interfaz y guarda
// src/assets/hero-landing.webp. Antes hay que haber corrido `pnpm build` (usa la versión construida).
//   pnpm capture:hero            (usa google-chrome; con otro: CHROME=chromium pnpm capture:hero)
//   pnpm capture:hero tablero    (otra página de ejemplo: /ejemplos/tablero -> src/assets/hero-tablero.webp)
//   pnpm capture:hero tablero en (la misma página en inglés -> src/assets/hero-tablero-en.webp)
import { spawn } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const page = process.argv[2] ?? 'landing'
const lang = process.argv[3] === 'en' ? 'en' : 'es'
const out = join(root, `src/assets/hero-${page}${lang === 'en' ? '-en' : ''}.webp`)
const PORT = 4791
const DEBUG = 9791
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const preview = spawn('node', ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { cwd: root, stdio: 'ignore' })
const chrome = spawn(
  process.env.CHROME ?? 'google-chrome',
  ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${DEBUG}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'arclit-'))}`, 'about:blank'],
  { stdio: 'ignore' },
)
const stop = () => {
  preview.kill()
  chrome.kill()
}

try {
  await wait(5000)
  const tabs = await (await fetch(`http://127.0.0.1:${DEBUG}/json`)).json()
  const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl)
  await new Promise((r) => (ws.onopen = r))
  let id = 0
  const pending = new Map()
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data)
    if (d.id && pending.has(d.id)) (pending.get(d.id)(d), pending.delete(d.id))
  }
  const send = (method, params = {}) =>
    new Promise((r) => {
      const i = ++id
      pending.set(i, r)
      ws.send(JSON.stringify({ id: i, method, params }))
    })

  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false })
  await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/#/ejemplos/${page}` })
  await wait(2000)
  // El idioma de la página sale de lo guardado en el navegador: se fija antes de recargar.
  await send('Runtime.evaluate', { expression: `localStorage.setItem('arclit-lang', '${lang}')` })
  await send('Page.reload', { ignoreCache: true })
  await wait(4500)
  // La isla flota arriba de la página: en la captura sobra.
  await send('Runtime.evaluate', {
    expression:
      "document.querySelectorAll('.island, [data-back-link]').forEach((e) => (e.style.display = 'none')); document.documentElement.style.scrollbarWidth = 'none'",
  })
  // Si la página marca una sección con data-capture, la captura empieza ahí (en vez de arriba de todo).
  await send('Runtime.evaluate', {
    expression:
      "(() => { const el = document.querySelector('[data-capture]'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90) })()",
  })
  await wait(500)
  const shot = await send('Page.captureScreenshot', { format: 'webp', quality: 88 })
  writeFileSync(out, Buffer.from(shot.result.data, 'base64'))
  console.log('captura guardada en', out)
} finally {
  stop()
}
process.exit(0)
