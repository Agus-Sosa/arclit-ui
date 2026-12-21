import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Segmented } from '../ui.jsx'
import { useSiteLanguage } from './SiteLanguage.jsx'
// Capturas de las páginas de /ejemplos. Se regeneran con `pnpm capture:hero <nombre>` (después de `pnpm build`).
import landing from '../assets/hero-landing.webp'
import tablero from '../assets/hero-tablero.webp'
import ajustes from '../assets/hero-ajustes.webp'
import agenda from '../assets/hero-agenda.webp'
import landingEn from '../assets/hero-landing-en.webp'
import tableroEn from '../assets/hero-tablero-en.webp'
import ajustesEn from '../assets/hero-ajustes-en.webp'
import agendaEn from '../assets/hero-agenda-en.webp'

// Cada ejemplo: su captura. Los textos salen de copy.js, por idioma.
const shots = {
  es: { landing, tablero, ajustes, agenda },
  en: { landing: landingEn, tablero: tableroEn, ajustes: ajustesEn, agenda: agendaEn },
}
const ids = ['landing', 'tablero', 'ajustes', 'agenda']

// `page`: cuando es la página propia de /ejemplos, el título es el encabezado principal (h1).
export default function Examples({ page = false }) {
  const Heading = page ? 'h1' : 'h2'
  const { c, locale } = useSiteLanguage()
  const t = c.examples
  const [id, setId] = useState('landing')
  const bar = useRef(null)
  // La opción elegida queda a la vista si la barra se desliza (en un celular).
  useEffect(() => {
    const el = bar.current
    const on = el?.querySelector('[aria-checked="true"]')
    if (el && on) el.scrollTo({ left: on.offsetLeft - (el.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' })
  }, [id])
  const examples = ids.map((k) => {
    const [label, title, text, alt] = t.items[k]
    return { id: k, label, title, text, alt, src: shots[locale][k] }
  })
  const current = examples.find((e) => e.id === id)

  return (
    <section aria-labelledby="ejemplos-titulo" className="py-20">
      <div className="mx-auto max-w-2xl text-center">
        <Heading id="ejemplos-titulo" className="m-0 text-3xl text-balance font-semibold tracking-tight text-white sm:text-4xl">
          {t.title}
        </Heading>
        <p className="mt-4 text-[17px] leading-relaxed text-muted">
          {t.text}
        </p>
        {/* En un celular las cuatro opciones no entran con aire: la barra mantiene su tamaño y se desliza hacia los costados. */}
        <div
          ref={bar}
          className="mx-auto mt-8 w-fit max-w-full overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <Segmented
            className="min-w-max"
            label={t.segmented}
            value={id}
            onChange={setId}
            options={examples.map((e) => ({ value: e.id, label: e.label }))}
          />
        </div>
      </div>

      <Link
        to={'/ejemplos/' + current.id}
        aria-label={t.openNamed(current.title)}
        className="group relative mt-10 block aspect-[16/10] overflow-hidden rounded-[14px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12),0_50px_100px_-50px_rgb(var(--glow)/0.7)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_rgb(var(--glow-light)/0.5),0_50px_100px_-46px_rgb(var(--glow)/0.9)]"
      >
        <img
          key={current.id}
          src={current.src}
          alt={current.alt}
          width="1440"
          height="900"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-[#050709] via-[#050709]/70 to-transparent"
        />
        <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg bg-black/60 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur-sm transition-colors group-hover:text-glow">
          {t.open}
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </Link>

      <div className="mx-auto mt-6 max-w-2xl text-center" aria-live="polite">
        <h3 className="m-0 text-[17px] font-semibold text-white">{current.title}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{current.text}</p>
        <p className="mt-3 text-[13px] text-muted/80">{t.note}</p>
      </div>
    </section>
  )
}
