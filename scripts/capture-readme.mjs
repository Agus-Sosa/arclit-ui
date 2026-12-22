// Takes the README pictures from the real site, in both languages: docs/images/hero-*.webp and components-*.webp.
//   pnpm build && pnpm capture:readme
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { root, wait, withPage } from './chrome.mjs'

await withPage(async ({ send, evaluate, open }) => {
  const save = async (name, clip) => {
    const shot = await send('Page.captureScreenshot', { format: 'webp', quality: 86, clip: clip && { ...clip, scale: 1 } })
    writeFileSync(join(root, 'docs/images', name), Buffer.from(shot.result.data, 'base64'))
    console.log('saved docs/images/' + name)
  }
  for (const lang of ['en', 'es']) {
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 2, mobile: false })
    await open('/', lang)
    await save(`hero-${lang}.webp`)

    // The gallery is taller than the screen: the window grows so all of it is painted.
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 1500, deviceScaleFactor: 2, mobile: false })
    await evaluate("document.querySelectorAll('.navbar').forEach((e) => (e.style.visibility = 'hidden'))")
    await evaluate("document.querySelector('.calendar').closest('section').scrollIntoView({ block: 'start', behavior: 'instant' })")
    await wait(2500)
    const box = await evaluate(
      "(() => { const b = document.querySelector('.calendar').closest('section').getBoundingClientRect(); return { x: 0, y: Math.max(0, b.top) + scrollY, width: innerWidth, height: Math.min(b.height, innerHeight - Math.max(0, b.top)) } })()",
    )
    await save(`components-${lang}.webp`, box)
  }
})
process.exit(0)
