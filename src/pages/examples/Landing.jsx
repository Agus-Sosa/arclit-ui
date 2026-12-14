import { useState } from 'react'
import { ArrowRight, ChartColumn, Clock3, Gauge, Layers, ShieldCheck, Users, Zap } from 'lucide-react'
import { Accordion, ActivityFeed, Badge, BarChart, Button, DonutChart, Field, PricingCard, Segmented, Stat } from '../../ui.jsx'
import Navbar from '../../nav/navbar/Navbar.jsx'

// Una web completa de un producto inventado ("Faro"), hecha solo con componentes de Arclit. Sirve de ejemplo y, con una
// captura, de imagen del hero (la captura se regenera con `pnpm capture:hero`).

const features = [
  { icon: ChartColumn, title: 'Métricas que se entienden', text: 'Las cifras que importan, sin tablas infinitas ni filtros por todos lados.' },
  { icon: Zap, title: 'Listo en cinco minutos', text: 'Pegás una línea en tu sitio y empezás a ver visitas el mismo día.' },
  { icon: ShieldCheck, title: 'Privado por defecto', text: 'No usa cookies ni guarda datos personales de tus visitantes.' },
  { icon: Layers, title: 'Un panel para todo', text: 'Sitios, equipos y objetivos, ordenados en un solo lugar.' },
]

const visits = [
  { label: 'Lun', value: 3200 },
  { label: 'Mar', value: 3550 },
  { label: 'Mié', value: 3400 },
  { label: 'Jue', value: 4100 },
  { label: 'Vie', value: 4650 },
  { label: 'Sáb', value: 2800 },
  { label: 'Dom', value: 3100 },
]
const sources = [
  { label: 'Orgánico', value: 4200 },
  { label: 'Directo', value: 2600 },
  { label: 'Redes', value: 1500 },
  { label: 'Correo', value: 900 },
]

const plans = [
  { name: 'Gratis', price: [0, 0], desc: 'Para probar con un sitio.', features: ['1 sitio', '10.000 visitas al mes', 'Informes semanales'], cta: 'Empezar gratis' },
  { name: 'Equipo', price: [19, 15], desc: 'Para productos en crecimiento.', features: ['10 sitios', '500.000 visitas al mes', 'Objetivos y alertas', 'Soporte por correo'], cta: 'Probar 14 días', featured: true, badge: 'Más elegido' },
  { name: 'Empresa', price: [79, 63], desc: 'Para varias personas y marcas.', features: ['Sitios ilimitados', 'Visitas a medida', 'Acceso por equipos', 'Soporte prioritario'], cta: 'Hablar con ventas' },
]

const faq = [
  { id: 'a', title: '¿Necesito saber programar para instalarlo?', content: 'No. Copiás una línea en el encabezado de tu sitio y listo; si usás un gestor como WordPress, hay un complemento.' },
  { id: 'b', title: '¿Funciona sin cookies?', content: 'Sí. Faro cuenta visitas sin cookies ni datos personales, así que no necesitás un aviso de cookies.' },
  { id: 'c', title: '¿Puedo cancelar cuando quiera?', content: 'Sí, desde tu cuenta, sin llamadas ni letra chica. Tus informes siguen disponibles durante 30 días.' },
  { id: 'd', title: '¿Qué pasa si supero las visitas de mi plan?', content: 'Te avisamos antes de llegar al límite. Nunca cortamos tu panel: solo te sugerimos cambiar de plan.' },
]

const priceText = (n) => (n === 0 ? 'Gratis' : 'US$' + n)

export default function Landing() {
  const [page, setPage] = useState('producto')
  const [billing, setBilling] = useState('mes')
  const i = billing === 'mes' ? 0 : 1

  return (
    <div data-example className="min-h-screen">
      <div className="mx-auto max-w-6xl px-6 pt-4">
        <Navbar
          label="Faro"
          sticky
          value={page}
          onChange={setPage}
          brand={
            <span className="text-lg font-semibold tracking-tight text-white">
              faro<span className="text-glow">.</span>
            </span>
          }
          items={[
            { id: 'producto', label: 'Producto' },
            { id: 'precios', label: 'Precios' },
            { id: 'recursos', label: 'Recursos' },
            { id: 'clientes', label: 'Clientes' },
          ]}
          actions={
            <>
              <Button variant="ghost" shape="rect" size="sm">
                Entrar
              </Button>
              <Button shape="rect" size="sm">
                Probar gratis
              </Button>
            </>
          }
        />

        <section className="mx-auto max-w-3xl pt-20 pb-14 text-center">
          <Badge tone="lit" dot>
            Nuevo · Informes automáticos cada lunes
          </Badge>
          <h1 className="mt-6 text-5xl leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:text-6xl">
            Entendé a tus usuarios sin armar un dashboard.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Faro cuenta visitas, conversiones y objetivos de tu producto, y te muestra solo lo que cambió esta semana.
          </p>
          <form className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
            <Field type="email" placeholder="tu@correo.com" aria-label="Correo electrónico" className="flex-1" />
            <Button shape="rect" className="sm:h-12">
              Probar gratis
              <ArrowRight size={16} />
            </Button>
          </form>
          <p className="mt-4 text-sm text-muted">14 días gratis · Sin tarjeta</p>
        </section>

        <section aria-label="Resumen de la semana" className="grid gap-4 pb-24 sm:grid-cols-3">
          <Stat label="Visitas únicas" value="24,8 mil" delta="+12%" icon={Users} trend={[12, 14, 13, 17, 16, 20, 24]} />
          <Stat label="Conversión" value="3,4%" delta="+0,6" icon={Gauge} featured trend={[2.1, 2.3, 2.2, 2.6, 2.9, 3.1, 3.4]} />
          <Stat label="Tiempo en la página" value="2m 14s" delta="+8%" icon={Clock3} trend={[1.5, 1.7, 1.6, 1.9, 2.0, 2.1, 2.2]} />
        </section>

        <section className="grid items-center gap-12 pb-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 className="m-0 max-w-md text-3xl font-semibold tracking-tight text-white">Lo importante, en una pantalla.</h2>
            <ul className="mt-9 grid gap-6 p-0">
              {features.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex list-none gap-4">
                  <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-white/[0.06] text-glow">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="m-0 text-base font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-[18px] bg-surface p-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12),0_30px_80px_-30px_rgb(var(--glow)/0.5)]" role="group" aria-label="Vista del panel de Faro">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-sm text-muted">Esta semana · faro.app</span>
            </div>
            <div className="grid gap-6">
              <div className="min-w-0">
                <p className="m-0 mb-3 text-sm font-medium text-white">Visitas por día</p>
                <BarChart data={visits} label="Visitas por día" height={130} />
              </div>
              <div className="min-w-0">
                <p className="m-0 mb-3 text-sm font-medium text-white">De dónde llegan</p>
                <DonutChart data={sources} label="Fuentes de tráfico" centerLabel="visitas" height={120} />
              </div>
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <ActivityFeed
                label="Lo que cambió"
                items={[
                  { id: 1, title: 'La conversión subió a 3,4 %', time: 'hoy' },
                  { id: 2, title: 'Nuevo objetivo cumplido: registros', time: 'ayer' },
                ]}
              />
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="m-0 text-3xl font-semibold tracking-tight text-white">Planes simples.</h2>
            <Segmented
              label="Facturación"
              size="sm"
              value={billing}
              onChange={setBilling}
              options={[
                { value: 'mes', label: 'Mensual' },
                { value: 'año', label: 'Anual' },
              ]}
            />
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {plans.map((p) => (
              <PricingCard
                key={p.name}
                name={p.name}
                price={priceText(p.price[i])}
                period={p.price[i] === 0 ? undefined : '/mes'}
                note={p.price[i] === 0 ? 'Para siempre' : billing === 'año' ? 'Facturado una vez al año' : 'Facturado cada mes'}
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
          <h2 className="m-0 text-3xl font-semibold tracking-tight text-white">Preguntas frecuentes</h2>
          <Accordion className="mt-8" items={faq} defaultOpen={['a']} />
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-8 text-sm text-muted">
          <span>faro. · Hecho con Arclit</span>
          <span>Privacidad · Términos · Contacto</span>
        </footer>
      </div>
    </div>
  )
}
