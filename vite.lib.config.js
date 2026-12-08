// Build del paquete (npm run build:lib). El sitio de documentación se construye con vite.config.js.
import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Lo que el paquete NO lleva adentro: lo pone quien lo instala.
const external = (id) => /^(react|react-dom|lucide-react|react-router-dom)(\/|$)/.test(id)

// page.css (fondo con luz de la página) y fonts.css (tipografías) se publican tal cual y son opcionales.
const optionalCss = {
  name: 'arclit-optional-css',
  generateBundle() {
    for (const file of ['page.css', 'fonts.css']) {
      this.emitFile({ type: 'asset', fileName: file, source: readFileSync(`src/${file}`, 'utf-8') })
    }
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), optionalCss],
  publicDir: false, // la carpeta public/ es del sitio de documentación
  build: {
    outDir: 'dist-lib',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: { arclit: 'src/lib.js', nav: 'src/lib-nav.js' },
      formats: ['es'],
      cssFileName: 'styles',
    },
    rollupOptions: { external },
  },
})
