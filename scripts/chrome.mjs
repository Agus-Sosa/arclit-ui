// Opens the built site in a headless Chrome and hands it over to take screenshots. Run `pnpm build` first.
// Uses google-chrome; to use another one: CHROME=chromium pnpm capture:readme
import { spawn } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

export const root = fileURLToPath(new URL('..', import.meta.url))
export const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// Its own ports, so several captures can run at the same time.
const PORT = 20000 + (process.pid % 10000)
const DEBUG = PORT + 10000

const BASE = '/arclit-ui/'
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' }

/** Serves dist/, only to this computer. Vite allows one server per project; this way several captures can run at once. */
const serve = () =>
  new Promise((ready) => {
    const server = createServer(async (req, res) => {
      const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
      const file = normalize('/' + path.slice(BASE.length)) // normalize keeps it inside dist
      try {
        if (!path.startsWith(BASE)) throw new Error('outside the site')
        const body = await readFile(join(root, 'dist', file === '/' ? 'index.html' : file))
        res.writeHead(200, { 'content-type': types[extname(file)] ?? types['.html'] }).end(body)
      } catch {
        res.writeHead(404).end()
      }
    })
    server.listen(PORT, '127.0.0.1', () => ready(server))
  })

/** Asks again and again until there is an answer (or it gives up after 15 seconds). */
async function until(ask) {
  for (let i = 0; i < 150; i++) {
    const answer = await Promise.resolve().then(ask).catch(() => null)
    if (answer) return answer
    await wait(100)
  }
  throw new Error('Chrome or the site did not answer')
}

/** Runs `use({ send, evaluate, open })` with a page ready, and closes everything at the end. */
export async function withPage(use) {
  const server = await serve()
  // It draws with the graphics card: without it, the faint glows of the light are rounded to grey.
  const chrome = spawn(
    process.env.CHROME ?? 'google-chrome',
    ['--headless=new', '--no-sandbox', '--ignore-gpu-blocklist', '--use-angle=gl-egl', `--remote-debugging-port=${DEBUG}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'arclit-'))}`, 'about:blank'],
    { stdio: 'ignore' },
  )
  try {
    const tab = await until(async () => (await (await fetch(`http://127.0.0.1:${DEBUG}/json`)).json()).find((t) => t.type === 'page'))
    const ws = new WebSocket(tab.webSocketDebuggerUrl)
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
    const evaluate = async (expression) =>
      (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.result?.value
    /** Opens a route of the site in a language. The language is read from what the browser has stored, hence the reload. */
    const open = async (route, lang) => {
      await send('Page.navigate', { url: `http://127.0.0.1:${PORT}${BASE}#${route}` })
      await until(() => evaluate("location.protocol === 'http:' && document.readyState === 'complete'"))
      await evaluate(`localStorage.setItem('arclit-lang', '${lang}')`)
      await send('Page.reload', { ignoreCache: true })
      await wait(300)
      await until(() => evaluate("document.readyState === 'complete' && !!document.querySelector('h1, h2')"))
      await evaluate('document.fonts.ready.then(() => true)')
      await wait(2000) // the entrance animations
      await evaluate("document.documentElement.style.scrollbarWidth = 'none'")
    }
    await use({ send, evaluate, open })
  } finally {
    server.close()
    chrome.kill()
  }
}
