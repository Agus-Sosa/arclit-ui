import { useEffect, useState } from 'react'

/* Cuatro luces de ejemplo. Cada una es el par de variables que define el color de todo el sistema. */
const lights = [
  { id: 'violeta', label: 'Violeta', glow: '78 49 170', light: '196 181 253', swatch: '#4E31AA' },
  { id: 'azul', label: 'Azul', glow: '37 84 200', light: '147 197 253', swatch: '#2554C8' },
  { id: 'verde', label: 'Verde', glow: '20 128 92', light: '134 239 172', swatch: '#14805C' },
  { id: 'ambar', label: 'Ámbar', glow: '176 100 16', light: '252 211 77', swatch: '#B06410' },
]

export default function LightColor() {
  const [id, setId] = useState('violeta')
  const current = lights.find((l) => l.id === id)

  // Cambia las variables en <html> (donde se calculan --fill y el resto) y las devuelve al salir de la portada.
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--glow', current.glow)
    root.style.setProperty('--glow-light', current.light)
    return () => {
      root.style.removeProperty('--glow')
      root.style.removeProperty('--glow-light')
    }
  }, [current])

  return (
    <section
      aria-labelledby="luz-titulo"
      className="grid items-center gap-10 border-t border-line py-16 md:grid-cols-[0.9fr_1.1fr] md:gap-14"
    >
      <div>
        <h2 id="luz-titulo" className="m-0 text-3xl text-balance font-semibold tracking-tight text-white sm:text-4xl">
          Un valor cambia toda la luz.
        </h2>
        <p className="mt-4 max-w-md text-[17px] leading-relaxed text-muted">
          El color sale de una variable. Cambiala en un lugar y todos los botones, campos y bordes se tiñen distinto. Probalo
          acá: está cambiando esta misma página.
        </p>
        <fieldset className="mt-8 border-0 p-0">
          <legend className="mb-3 text-sm font-medium text-white">Color de la luz</legend>
          <div className="flex flex-wrap gap-3">
            {lights.map((l) => (
              <label key={l.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="luz"
                  value={l.id}
                  checked={id === l.id}
                  onChange={() => setId(l.id)}
                  className="peer sr-only"
                />
                <span className="flex items-center gap-2.5 rounded-xl bg-surface px-3.5 py-2.5 text-sm text-muted shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] transition peer-checked:text-white peer-checked:shadow-[inset_0_0_0_1px_rgb(var(--glow-light)/0.7)] peer-focus-visible:shadow-[inset_0_0_0_2px_rgb(221_214_254)]">
                  <span aria-hidden="true" className="size-4 rounded-full" style={{ background: l.swatch }} />
                  {l.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <pre className="m-0 overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-5 font-mono text-[13px] leading-7 text-fg">
        <code>
          <span className="text-muted"># 1. instalás el paquete</span>
          {'\n'}
          <span className="text-muted select-none">$ </span>pnpm add arclit
          {'\n\n'}
          <span className="text-muted"># 2. en tu index.css, elegís el color de la luz</span>
          {'\n'}
          --glow: <span className="text-glow">{current.glow}</span>;{'\n'}
          --glow-light: <span className="text-glow">{current.light}</span>;{'\n\n'}
          <span className="text-muted"># el comando es de ejemplo: todavía no está publicado</span>
        </code>
      </pre>
    </section>
  )
}
