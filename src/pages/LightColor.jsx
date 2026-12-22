import { useEffect, useState } from 'react'
import { RingAnchor } from './LightThread.jsx'
import { useSiteLanguage } from './SiteLanguage.jsx'

/* Cuatro luces de ejemplo. Cada una es el par de variables que define el color de todo el sistema. */
const lights = [
  { id: 'violeta', glow: '78 49 170', light: '196 181 253', swatch: '#4E31AA' },
  { id: 'azul', glow: '37 84 200', light: '147 197 253', swatch: '#2554C8' },
  { id: 'verde', glow: '20 128 92', light: '134 239 172', swatch: '#14805C' },
  { id: 'ambar', glow: '176 100 16', light: '252 211 77', swatch: '#B06410' },
]

export default function LightColor({ on }) {
  const t = useSiteLanguage().c.light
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
          {t.title}
        </h2>
        <p className="mt-4 max-w-md text-[17px] leading-relaxed text-muted">
          {t.text}
        </p>
        <fieldset className="mt-8 border-0 p-0">
          <legend className="mb-3 text-sm font-medium text-white">{t.legend}</legend>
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
                  {t.names[l.id]}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* El aro cambia de color con la luz elegida: muestra lo mismo que dice la sección. */}
      <div className="relative isolate grid min-h-[min(100%,34rem)] place-items-center py-6">
        <RingAnchor on={on} className="absolute top-1/2 left-1/2 -z-10 w-[min(100%,34rem)] -translate-x-1/2 -translate-y-1/2" />
      <pre className="m-0 w-[84%] max-w-[26rem] md:w-[66%] lg:w-[84%] overflow-x-auto rounded-2xl border border-white/10 bg-[#07090c]/90 p-5 font-mono text-[13px] leading-7 text-fg backdrop-blur-sm">
        <code>
          <span className="text-muted">{t.step1}</span>
          {'\n'}
          <span className="text-muted select-none">$ </span>pnpm add arclit
          {'\n\n'}
          <span className="text-muted">{t.step2}</span>
          {'\n'}
          --glow: <span className="text-glow">{current.glow}</span>;{'\n'}
          --glow-light: <span className="text-glow">{current.light}</span>;
        </code>
      </pre>
      </div>
    </section>
  )
}
