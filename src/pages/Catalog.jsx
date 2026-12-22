import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  Alert, Badge, Button, Calendar, ChatBubble, Chip, Field, OtpInput, PricingCard, RangeSlider, Rating, Segmented, Switch,
} from '../ui.jsx'
import { groups } from './docs/DocsLayout.jsx'
import { useSiteLanguage } from './SiteLanguage.jsx'

// El total sale del menú de la documentación: cuenta todas las páginas de componentes.
const total = groups.find((g) => g.title === 'Componentes').items.filter((i) => i.indent).length

// Cada tile ocupa un lugar y un tamaño distinto en la grilla de 6 columnas (desde lg). `span` son clases completas
// de Tailwind, escritas enteras para que las encuentre.
const buildTiles = (c) => [
  {
    label: c.calendar,
    to: '/componentes/calendario',
    span: 'row-span-2 lg:col-span-2',
    view: <div className="w-[20rem] shrink-0 [zoom:0.72]"><Calendar defaultValue={new Date()} /></div>,
  },
  {
    label: c.button,
    to: '/componentes/boton',
    span: 'lg:col-span-2',
    view: (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button shape="rect">{c.save}</Button>
        <Button shape="rect" variant="off">{c.cancel}</Button>
        <Button shape="rect" selected>{c.chosen}</Button>
      </div>
    ),
  },
  {
    label: c.plan,
    to: '/componentes/tarjeta-de-plan',
    span: 'row-span-2 lg:col-span-2',
    view: (
      <PricingCard
        className="w-full max-w-[17rem]"
        name="Pro"
        price="$12"
        period={c.planPeriod}
        badge={c.planBadge}
        featured
        features={c.planFeatures}
        action={<Button shape="rect">{c.planAction}</Button>}
      />
    ),
  },
  {
    label: c.segmented,
    to: '/componentes/control-segmentado',
    span: 'lg:col-span-2',
    view: <Segmented label={c.view} defaultValue="semana" options={[{ value: 'dia', label: c.day }, { value: 'semana', label: c.week }, { value: 'mes', label: c.month }]} />,
  },
  {
    label: c.range,
    to: '/componentes/deslizador-de-rango',
    span: 'lg:col-span-3',
    view: <RangeSlider label={c.price} min={0} max={580} step={10} defaultValue={[60, 420]} format={(v) => '$' + v} className="max-w-sm" />,
  },
  {
    label: c.switch,
    to: '/componentes/interruptor',
    span: '',
    view: <Switch defaultChecked aria-label={c.active} />,
  },
  {
    label: c.chips,
    to: '/componentes/etiqueta',
    span: 'lg:col-span-2',
    view: (
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Chip onRemove={() => {}}>{c.red}</Chip>
        <Chip onRemove={() => {}}>{c.orange}</Chip>
        <Chip tone="glow">{c.fresh}</Chip>
        <Badge tone="lit" dot>{c.active}</Badge>
      </div>
    ),
  },
  {
    label: c.field,
    to: '/componentes/campo',
    span: 'lg:col-span-2',
    view: <Field label={c.client} placeholder={c.fieldPlaceholder} className="w-full max-w-xs" />,
  },
  {
    label: c.alert,
    to: '/componentes/alerta',
    span: 'lg:col-span-2',
    view: <Alert tone="lit" title={c.alertTitle}>{c.alertText}</Alert>,
  },
  {
    label: c.chat,
    to: '/componentes/burbujas-de-chat',
    span: 'lg:col-span-2',
    view: (
      <div className="flex w-full max-w-[16rem] flex-col gap-2">
        <ChatBubble name="Lucía">{c.chatThem}</ChatBubble>
        <ChatBubble from="me">{c.chatMe}</ChatBubble>
      </div>
    ),
  },
  {
    label: c.otp,
    to: '/componentes/codigo-de-verificacion',
    span: 'lg:col-span-2',
    view: <OtpInput length={4} defaultValue="48" label={c.otp} />,
  },
  {
    label: c.rating,
    to: '/componentes/puntuacion',
    span: 'lg:col-span-2',
    view: <Rating readOnly value={4.5} size="lg" label={c.rating} />,
  },
]

function Tile({ label, to, span, view }) {
  return (
    <Link
      to={to}
      className={`group relative flex min-h-0 flex-col overflow-hidden rounded-[14px] bg-surface/90 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_0_0_1px_rgb(var(--glow-light)/0.45),0_16px_40px_-22px_rgb(var(--glow)/0.9)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${span}`}
    >
      <div inert className="pointer-events-none flex flex-1 items-center justify-center overflow-hidden px-6 pt-6 pb-14">
        {view}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-5 py-4">
        <span className="text-[15px] font-medium text-white">{label}</span>
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="text-muted opacity-0 transition-opacity duration-200 group-hover:text-glow group-hover:opacity-100"
        />
      </div>
    </Link>
  )
}

export default function Catalog() {
  const c = useSiteLanguage().c.catalog
  const tiles = buildTiles(c)
  return (
    <section className="py-6">
      <h2 className="m-0 text-2xl font-semibold tracking-tight text-white">{c.title}</h2>
      <p className="mt-3 max-w-lg text-muted">
        {c.text(total)}
      </p>

      <div className="mt-10 grid auto-rows-[12.5rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {tiles.map((t) => (
          <Tile key={t.to} {...t} />
        ))}

        <Link
          to="/componentes"
          className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] bg-[radial-gradient(90%_80%_at_50%_130%,rgb(var(--glow)/0.4),transparent_70%)] p-6 shadow-[inset_0_0_0_1px_rgb(var(--glow-light)/0.4)] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:col-span-2 lg:col-span-2"
        >
          <span className="text-5xl leading-none font-semibold tracking-tight text-white">{total}</span>
          <span className="flex items-center justify-between gap-3 text-[15px] font-medium text-white">
            {c.all}
            <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </section>
  )
}
