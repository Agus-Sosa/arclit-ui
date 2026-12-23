import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { ARC_PATH, VEILS } from './src/ui/arcGeometry.js'

// The ring of the loading screen goes written in index.html, because there is no JavaScript yet when it is seen.
const line = `d="${ARC_PATH}" pathLength="1"`
const run = (length, more = '') => `<path ${line} class="run" style="--l:${length}"${more}/>`
const bootRing = `<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
<mask id="boot-near" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><path ${line} stroke="#fff" stroke-opacity=".35" stroke-width="14"/>${run(0.48, ' stroke="#fff" stroke-width="14"')}</mask>
<path ${line} class="track"/>
<g mask="url(#boot-near)">${VEILS.map((veil) => `<path d="${veil.fill}" class="veil"/><path d="${veil.edge}" class="edge"/>`).join('')}</g>
<g class="light">${[0.56, 0.48, 0.4, 0.32, 0.24, 0.16, 0.08].map((length) => run(length)).join('')}</g>
</svg>`
const bootScreen = {
  name: 'arclit-boot-screen',
  transformIndexHtml: (html) => html.replace(/<!-- boot-ring.*?-->/, bootRing),
}

// El sitio vive en https://agus-sosa.github.io/arclit-ui/, por eso la base no es la raíz.
export default defineConfig({
  base: '/arclit-ui/',
  plugins: [react(), tailwindcss(), bootScreen],
})
