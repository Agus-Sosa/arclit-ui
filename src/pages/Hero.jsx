import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Badge, InstallCommand } from '../ui.jsx'
import tablero from '../assets/hero-tablero.webp'
import tableroEn from '../assets/hero-tablero-en.webp'
import pkg from '../../package.json'
import { useSiteLanguage } from './SiteLanguage.jsx'
import './hero.css'

export default function Hero() {
  const { c } = useSiteLanguage()
  const h = c.hero
  const [lit, setLit] = useState(false)

  // El arco se enciende un cuadro después de montar, para que la transición se vea.
  useEffect(() => {
    const id = requestAnimationFrame(() => setLit(true))
    return () => cancelAnimationFrame(id)
  }, [])

  // La luz sigue al puntero a lo largo del arco (como mucho, 28° hacia cada lado).
  const follow = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)))
    e.currentTarget.style.setProperty('--hero-angle', `${(x * 28).toFixed(1)}deg`)
  }
  const rest = (e) => e.currentTarget.style.setProperty('--hero-angle', '0deg')

  return (
    <section
      data-lit={lit}
      onPointerMove={follow}
      onPointerLeave={rest}
      className="hero mx-auto w-full max-w-6xl px-2 py-24 text-center lg:py-36"
    >
      <div className="hero-horizon" aria-hidden="true">
        <div className="hero-shade" />
        <div className="hero-orb" />
      </div>

      <Badge tone="lit" dot pulse size="md">
        v{pkg.version} · {h.badge}
      </Badge>

      <h1 className="mx-auto mt-7 mb-0 max-w-4xl text-5xl leading-[1.05] text-balance font-semibold tracking-[-0.035em] text-white sm:text-7xl">
        {h.title}
      </h1>
      <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{h.text}</p>

      <div className="mx-auto mt-10 max-w-sm text-left">
        <InstallCommand />
      </div>

      <Link
        to="/componentes"
        className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-white transition-colors hover:text-glow"
      >
        {h.cta}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  )
}

/* La imagen fuerte: el Tablero de /ejemplos, con la luz saliendo desde atrás. */
export function HeroShot() {
  const { c, locale } = useSiteLanguage()
  const h = c.hero
  return (
    <section aria-label={h.shotLabel} className="relative pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[8%] -top-10 bottom-0 rounded-full bg-[radial-gradient(closest-side,rgb(var(--glow)/0.55),transparent)] blur-3xl transition-colors duration-500"
      />
      <Link
        to="/ejemplos/tablero"
        aria-label={h.shotLink}
        className="group relative block aspect-[16/10] overflow-hidden rounded-[14px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14),0_40px_90px_-40px_rgb(0_0_0/0.8)]"
      >
        <img
          src={locale === 'en' ? tableroEn : tablero}
          alt={h.shotAlt}
          width="1440"
          height="900"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg bg-black/60 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur-sm transition-colors group-hover:text-glow">
          {h.shotOpen}
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </Link>
    </section>
  )
}
