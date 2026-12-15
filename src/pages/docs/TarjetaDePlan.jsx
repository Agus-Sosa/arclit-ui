import { useState } from 'react'
import { Button, PricingCard, Segmented } from '../../ui.jsx'
import planCode from '../../ui/PricingCard.jsx?raw'
import planStyles from '../../ui/pricing.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const planSource = planCode + planStyles

const behaviors = localized(() => ([
  [d("Plan destacado"), d("`featured` hace que la luz suba desde abajo y marque el borde: es el plan que querés recomendar. Conviene destacar uno solo.")],
  [d("Precio"), d("Lo escribís vos ya formateado (`\"$12\"`, `\"Gratis\"`), con `period` al lado y `note` debajo. La tarjeta no calcula ni convierte nada.")],
  [d("Botón"), d("`action` recibe el botón que quieras. Así el componente no decide qué pasa al elegir un plan.")],
  [d("Etiqueta"), d("`badge` pone un texto chico arriba a la derecha, por ejemplo \"Más elegido\".")],
  [d("Lista"), d("`features` es una lista de textos con una tilde delante de cada uno.")],
]))

const plans = localized(() => ([
  { name: d("Gratis"), price: ['$0', '$0'], desc: d("Para probar con un proyecto."), features: ['1 proyecto', d("Componentes básicos"), d("Soporte por la comunidad")], cta: d("Empezar") },
  { name: d("Pro"), price: ['$12', '$9'], desc: d("Para quien trabaja todos los días."), features: [d("Proyectos ilimitados"), d("Todos los componentes"), d("Actualizaciones al día"), d("Soporte por correo")], cta: d("Elegir Pro"), featured: true, badge: d("Más elegido") },
  { name: d("Equipo"), price: ['$29', '$24'], desc: d("Para varias personas trabajando juntas."), features: [d("Todo lo de Pro"), '5 personas incluidas', d("Tema compartido"), d("Soporte prioritario")], cta: d("Elegir Equipo") },
]))

export default function TarjetaDePlan() {
  const [billing, setBilling] = useState('mes')
  const i = billing === 'mes' ? 0 : 1
  return (
    <>
      <PageHeader
        title={d("Tarjeta de plan")}
        stamp={{ version: 'v1', name: 'tarjeta-de-plan', file: 'src/ui/ (PricingCard.jsx + pricing.css)', source: planSource }}
      >{d("Un plan de suscripción o de pago, con su precio, lo que incluye y un botón.")}</PageHeader>

      <Section n="01" title={d("Básico")} note={d("Cambiá entre mensual y anual.")} layout="stack"
        code={`<PricingCard
  name="Pro"
  price="$12"
  period="/mes"
  description="Para quien trabaja todos los días."
  features={['Proyectos ilimitados', 'Todos los componentes']}
  badge="Más elegido"
  featured
  action={<Button shape="rect">Elegir Pro</Button>}
/>`}
      >
        <Preview className="flex-col gap-8 py-12">
          <Segmented
            label={d("Facturación")}
            size="sm"
            value={billing}
            onChange={setBilling}
            options={[
              { value: 'mes', label: d("Mensual") },
              { value: 'año', label: d("Anual") },
            ]}
          />
          <div className="grid w-full gap-4 md:grid-cols-3">
            {plans().map((p) => (
              <PricingCard
                key={p.name}
                name={p.name}
                price={p.price[i]}
                period={p.price[i] === '$0' ? undefined : '/mes'}
                note={p.price[i] === '$0' ? d("Sin costo, sin tarjeta") : billing === 'año' ? d("Facturado una vez al año") : d("Facturado cada mes")}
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
        </Preview>
      </Section>

      <Section n="02" title={d("Cómo se comporta")} layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors().map(([term, text]) => (
            <div key={term} className="contents">
              <dt className="font-medium text-fg">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}
