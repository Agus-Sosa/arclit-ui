import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  Alert, Avatar, Badge, Button, Calendar, Chip, Field, NumberField, PricingCard, Progress, RangeSlider, Segmented,
  Switch,
} from '../ui.jsx'
import { groups } from './docs/DocsLayout.jsx'

// El total sale del menú de la documentación: cuenta todas las páginas de componentes.
const total = groups.find((g) => g.title === 'Componentes').items.filter((i) => i.to).length

// Cada tile ocupa un lugar y un tamaño distinto en la grilla de 6 columnas (desde lg). `span` son clases completas
// de Tailwind, escritas enteras para que las encuentre.
const tiles = [
  {
    label: 'Calendario',
    to: '/componentes/calendario',
    span: 'row-span-2 lg:col-span-2',
    view: <Calendar defaultValue={new Date()} />,
  },
  {
    label: 'Botón',
    to: '/componentes/boton',
    span: 'lg:col-span-2',
    view: (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button shape="rect">Guardar</Button>
        <Button shape="rect" variant="off">Cancelar</Button>
        <Button shape="rect" selected>Elegido</Button>
      </div>
    ),
  },
  {
    label: 'Tarjeta de plan',
    to: '/componentes/tarjeta-de-plan',
    span: 'row-span-2 lg:col-span-2',
    view: (
      <PricingCard
        className="w-full max-w-[17rem]"
        name="Pro"
        price="$12"
        period="/mes"
        badge="Más elegido"
        featured
        features={['Proyectos ilimitados', 'Todos los componentes']}
        action={<Button shape="rect">Elegir Pro</Button>}
      />
    ),
  },
  {
    label: 'Control segmentado',
    to: '/componentes/control-segmentado',
    span: 'lg:col-span-2',
    view: <Segmented label="Vista" defaultValue="semana" options={[{ value: 'dia', label: 'Día' }, { value: 'semana', label: 'Semana' }, { value: 'mes', label: 'Mes' }]} />,
  },
  {
    label: 'Deslizador de rango',
    to: '/componentes/deslizador-de-rango',
    span: 'lg:col-span-3',
    view: <RangeSlider label="Precio" min={0} max={580} step={10} defaultValue={[60, 420]} format={(v) => '$' + v} className="max-w-sm" />,
  },
  {
    label: 'Interruptor',
    to: '/componentes/interruptor',
    span: '',
    view: <Switch defaultChecked aria-label="Activo" />,
  },
  {
    label: 'Etiquetas',
    to: '/componentes/etiqueta',
    span: 'lg:col-span-2',
    view: (
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Chip onRemove={() => {}}>Rojo</Chip>
        <Chip onRemove={() => {}}>Naranja</Chip>
        <Chip tone="glow">Nuevo</Chip>
        <Badge tone="lit" dot>Activo</Badge>
      </div>
    ),
  },
  {
    label: 'Campo',
    to: '/componentes/campo',
    span: 'lg:col-span-2',
    view: <Field label="Cliente" placeholder="Mesa o nombre" className="w-full max-w-xs" />,
  },
  {
    label: 'Alerta',
    to: '/componentes/alerta',
    span: 'lg:col-span-2',
    view: <Alert tone="lit" title="Cambios guardados">Se aplicaron a todo el equipo.</Alert>,
  },
]

function Tile({ label, to, span, view }) {
  return (
    <Link
      to={to}
      className={`group relative flex min-h-0 flex-col overflow-hidden rounded-[14px] bg-surface/70 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_0_0_1px_rgb(var(--glow-light)/0.45),0_16px_40px_-22px_rgb(var(--glow)/0.9)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${span}`}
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
  return (
    <section className="py-6">
      <h2 className="m-0 text-2xl font-semibold tracking-tight text-white">Lo que hay hoy</h2>
      <p className="mt-3 max-w-lg text-muted">
        Algunos de los {total} componentes, tal como se ven. Cada uno tiene su página con el código y cómo se comporta.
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
            Ver todos los componentes
            <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </section>
  )
}
