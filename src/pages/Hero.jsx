import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Badge, InstallCommand } from '../ui.jsx'
import tablero from '../assets/hero-tablero.webp'
import tableroEn from '../assets/hero-tablero-en.webp'
import pkg from '../../package.json'
import Ring from './Ring.jsx'
import { useSiteLanguage } from './SiteLanguage.jsx'
import './hero.css'

export default function Hero() {
  const { c } = useSiteLanguage()
  const h = c.hero

  return (
    <section className="hero mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-2 py-16 text-center">
      {/* El logo en grande, rodeando el titular. */}
      <Ring className="hero-ring" />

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
