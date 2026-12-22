import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Badge, Button, ChatBubble, InstallCommand, Progress, Rating, Switch } from '../ui.jsx'
import tablero from '../assets/hero-tablero.webp'
import tableroEn from '../assets/hero-tablero-en.webp'
import pkg from '../../package.json'
import { RingAnchor } from './LightThread.jsx'
import { useSiteLanguage } from './SiteLanguage.jsx'
import './hero.css'

// The hero. `on` is the light of the whole landing: the switch inside the ring controls it.
export default function Hero({ on, onChange }) {
  const { c } = useSiteLanguage()
  const h = c.hero

  return (
    <section className="hero grid items-center gap-10 py-16 lg:grid-cols-[1.02fr_1fr] lg:gap-6 lg:py-10">
      <RingAnchor hero on={on} className="hero-ring-back" />

      <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
        <Badge tone="lit" dot pulse size="md">
          v{pkg.version} · {h.badge}
        </Badge>

        <h1 className="mt-7 mb-0 max-w-4xl text-5xl leading-[1.03] text-balance font-semibold tracking-[-0.035em] text-white sm:text-7xl lg:text-6xl xl:text-7xl">
          {h.title}
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{h.text}</p>

        <div className="mt-10 w-full max-w-xl text-left">
          <InstallCommand />
        </div>

        <Button as={Link} to="/componentes" className="mt-8 gap-2 no-underline">
          {h.cta}
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>

      {/* The ring as a stage: real components, and a switch that turns the light on and off. */}
      <div className="hero-stage" data-on={on} role="group" aria-label={h.stage}>
        <RingAnchor hero on={on} className="hero-ring" />

        <div className="flex flex-col items-center gap-4">
          <Switch checked={on} onChange={onChange} aria-label={h.light} className="scale-150" />
          <p className="m-0 mt-2 text-[15px] font-medium text-white" aria-hidden="true">{on ? h.lightOn : h.lightOff}</p>
        </div>

        <div className="hero-piece top-[17%] left-[2%]">
          <ChatBubble name="Lucía">{h.chatThem}</ChatBubble>
        </div>
        <div className="hero-piece top-[31%] right-[1%]">
          <ChatBubble from="me">{h.chatMe}</ChatBubble>
        </div>
        <div className="hero-piece bottom-[21%] left-[1%] rounded-2xl border border-white/10 bg-[#0a0d11] px-4 py-3">
          <Rating defaultValue={4.5} allowHalf label={h.rating} />
        </div>
        <div className="hero-piece right-[2%] bottom-[12%] min-w-52 rounded-2xl border border-white/10 bg-[#0a0d11] px-4 py-3.5">
          <Progress value={on ? 72 : 0} label={h.progress} showValue size="sm" />
        </div>
      </div>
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
