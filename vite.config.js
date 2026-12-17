import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// El sitio vive en https://agus-sosa.github.io/arclit-ui/, por eso la base no es la raíz.
export default defineConfig({
  base: '/arclit-ui/',
  plugins: [react(), tailwindcss()],
})
