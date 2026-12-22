import { useState } from 'react'
import { ArrowRight, ChartColumn, Clock3, Gauge, Layers, ShieldCheck, Users, Zap } from 'lucide-react'
import { Accordion, ActivityFeed, Badge, BarChart, Button, DonutChart, Field, Footer, PricingCard, Segmented, Stat } from '../../ui.jsx'
import Navbar from '../../nav/navbar/Navbar.jsx'
import LanguageSwitch from '../LanguageSwitch.jsx'
import { useSiteLanguage } from '../SiteLanguage.jsx'

// Una web completa de un producto inventado ("Faro"), hecha solo con componentes de Arclit. Sirve de ejemplo y, con una
// captura, de imagen del hero (la captura se regenera con `pnpm capture:hero`).

const featureIcons = [ChartColumn, Zap, ShieldCheck, Layers]
const visitValues = [3200, 3550, 3400, 4100, 4650, 2800, 3100]
const sourceValues = [4200, 2600, 1500, 900]
// Precio por mes: [mensual, anual]. Los textos de cada plan salen de copy.js.
const planPrices = [[0, 0], [19, 15], [79, 63]]
const faqIds = ['a', 'b', 'c', 'd']

export default function Landing() {
  const L = useSiteLanguage().c.landing
  const [page, setPage] = useState('producto')
  const [billing, setBilling] = useState('mes')
  const i = billing === 'mes' ? 0 : 1
  const priceText = (n) => (n === 0 ? L.free : L.currency + n)
  const visits = visitValues.map((value, k) => ({ label: L.days[k], value }))
  const sources = sourceValues.map((value, k) => ({ label: L.sources[k], value }))
  const plans = L.plans.map(([name, desc, features, cta], k) => ({ name, desc, features, cta, badge: k === 1 ? L.planBadge : undefined, featured: k === 1, price: planPrices[k] }))
  const faq = L.faq.map(([title, content], k) => ({ id: faqIds[k], title, content }))
  const footerColumns = L.columns.map(([title, links]) => ({ title, links: links.map((label) => ({ label })) }))

  return (
    <div data-example className="min-h-screen">
      <div className="mx-auto max-w-6xl px-6 pt-4">
        <Navbar
          label={L.label}
          sticky
          value={page}
          onChange={setPage}
          brand={
            <span className="text-lg font-semibold tracking-tight text-white">
              faro<span className="text-glow">.</span>
            </span>
          }
          items={[
            { id: 'producto', label: L.nav[0] },
            { id: 'precios', label: L.nav[1] },
            { id: 'recursos', label: L.nav[2] },
            { id: 'clientes', label: L.nav[3] },
          ]}
          actions={
            <>
              {/* En pantallas chicas el selector va dentro del menú (en la barra no entra). */}
              <span className="hidden sm:inline-flex">
                <LanguageSwitch />
              </span>
              <Button variant="ghost" shape="rect" size="sm">
                {L.signIn}
              </Button>
              <Button shape="rect" size="sm">
                {L.tryFree}
              </Button>
            </>
          }
          menuActions={<LanguageSwitch align="start" />}
        />

        <section className="mx-auto max-w-3xl pt-20 pb-14 text-center">
          <Badge tone="lit" dot>
            {L.badge}
          </Badge>
          <h1 className="mt-6 text-5xl leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:text-6xl">
            {L.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {L.text}
          </p>
          <form className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
            <Field type="email" placeholder={L.email} aria-label={L.emailLabel} className="flex-1" />
            <Button shape="rect" className="sm:h-12">
              {L.tryFree}
              <ArrowRight size={16} />
            </Button>
          </form>
          <p className="mt-4 text-sm text-muted">{L.trial}</p>
        </section>

        <section aria-label={L.summary} className="grid gap-4 pb-24 sm:grid-cols-3">
          <Stat label={L.stats[0][0]} value={L.stats[0][1]} delta={L.stats[0][2]} icon={Users} trend={[12, 14, 13, 17, 16, 20, 24]} />
          <Stat label={L.stats[1][0]} value={L.stats[1][1]} delta={L.stats[1][2]} icon={Gauge} featured trend={[2.1, 2.3, 2.2, 2.6, 2.9, 3.1, 3.4]} />
          <Stat label={L.stats[2][0]} value={L.stats[2][1]} delta={L.stats[2][2]} icon={Clock3} trend={[1.5, 1.7, 1.6, 1.9, 2.0, 2.1, 2.2]} />
        </section>

        <section data-capture className="grid items-center gap-12 pb-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 className="m-0 max-w-md text-3xl font-semibold tracking-tight text-white">{L.panelTitle}</h2>
            <ul className="mt-9 grid gap-6 p-0">
              {L.features.map(([title, text], k) => {
                const Icon = featureIcons[k]
                return (
                <li key={title} className="flex list-none gap-4">
                  <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-white/[0.06] text-glow">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="m-0 text-base font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
                )
              })}
            </ul>
          </div>

          <div className="min-w-0 rounded-[18px] bg-surface p-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12),0_30px_80px_-30px_rgb(var(--glow)/0.5)]" role="group" aria-label={L.panelLabel}>
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-sm text-muted">{L.thisWeek}</span>
            </div>
            <div className="grid gap-6">
              <div className="min-w-0">
                <p className="m-0 mb-3 text-sm font-medium text-white">{L.visitsPerDay}</p>
                <BarChart data={visits} label={L.visitsPerDay} height={130} />
              </div>
              <div className="min-w-0">
                <p className="m-0 mb-3 text-sm font-medium text-white">{L.whereFrom}</p>
                <DonutChart data={sources} label={L.sourcesLabel} centerLabel={L.visitsWord} height={120} />
              </div>
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <ActivityFeed
                label={L.changed}
                items={[
                  { id: 1, title: L.feed[0], time: L.today },
                  { id: 2, title: L.feed[1], time: L.yesterday },
                ]}
              />
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="m-0 text-3xl font-semibold tracking-tight text-white">{L.plansTitle}</h2>
            <Segmented
              label={L.billing}
              size="sm"
              value={billing}
              onChange={setBilling}
              options={[
                { value: 'mes', label: L.monthly },
                { value: 'año', label: L.yearly },
              ]}
            />
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {plans.map((p) => (
              <PricingCard
                key={p.name}
                name={p.name}
                price={priceText(p.price[i])}
                period={p.price[i] === 0 ? undefined : L.perMonth}
                note={p.price[i] === 0 ? L.forever : billing === 'año' ? L.billedYear : L.billedMonth}
                description={p.desc}
                features={p.features}
                featured={p.featured}
                badge={p.badge}
                action={
                  <Button shape="rect" variant={p.featured ? 'glow' : 'off'}>
                    {p.cta}
                  </Button>
                }
              />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-2xl pb-24">
          <h2 className="m-0 text-3xl font-semibold tracking-tight text-white">{L.faqTitle}</h2>
          <Accordion className="mt-8" items={faq} defaultOpen={['a']} />
        </section>

        <section
          aria-labelledby="cierre-titulo"
          className="relative mb-20 overflow-hidden rounded-[20px] px-6 py-14 text-center shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] sm:px-12 sm:py-20"
          style={{ background: 'var(--fill-strong)' }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050709]/70 via-transparent to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-[15%] bottom-0 h-px bg-gradient-to-r from-transparent via-[rgb(var(--glow-light))] to-transparent" />
          <div className="relative">
            <h2 id="cierre-titulo" className="m-0 mx-auto max-w-xl text-4xl text-balance font-semibold tracking-tight text-white sm:text-5xl">
              {L.closeTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[17px] leading-relaxed text-white/70">
              {L.closeText}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button shape="rect">
                {L.tryFree}
                <ArrowRight size={18} />
              </Button>
              <Button variant="off" shape="rect">
                {L.seePlans}
              </Button>
            </div>
            <p className="mt-4 text-sm text-white/55">{L.trial}</p>
          </div>
        </section>

        <Footer
          className="pb-24"
          brand="faro."
          description={L.footerDescription}
          newsletter={{ ...L.newsletter, onSubmit: () => new Promise((resolve) => setTimeout(resolve, 900)) }}
          columns={footerColumns}
          legal={L.legal}
          status={L.status}
        />
      </div>
    </div>
  )
}
