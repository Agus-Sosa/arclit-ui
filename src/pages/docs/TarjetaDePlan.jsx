import { useState } from 'react'
import { Button, PricingCard, Segmented } from '../../ui.jsx'
import planCode from '../../ui/PricingCard.jsx?raw'
import planStyles from '../../ui/pricing.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const planSource = planCode + planStyles

const behaviors = [
  ['Plan destacado', '`featured` hace que la luz suba desde abajo y marque el borde: es el plan que querés recomendar. Conviene destacar uno solo.'],
  ['Precio', 'Lo escribís vos ya formateado (`"$12"`, `"Gratis"`), con `period` al lado y `note` debajo. La tarjeta no calcula ni convierte nada.'],
  ['Botón', '`action` recibe el botón que quieras. Así el componente no decide qué pasa al elegir un plan.'],
  ['Etiqueta', '`badge` pone un texto chico arriba a la derecha, por ejemplo "Más elegido".'],
  ['Lista', '`features` es una lista de textos con una tilde delante de cada uno.'],
]

const plans = [
  { name: 'Gratis', price: ['$0', '$0'], desc: 'Para probar con un proyecto.', features: ['1 proyecto', 'Componentes básicos', 'Soporte por la comunidad'], cta: 'Empezar' },
  { name: 'Pro', price: ['$12', '$9'], desc: 'Para quien trabaja todos los días.', features: ['Proyectos ilimitados', 'Todos los componentes', 'Actualizaciones al día', 'Soporte por correo'], cta: 'Elegir Pro', featured: true, badge: 'Más elegido' },
  { name: 'Equipo', price: ['$29', '$24'], desc: 'Para varias personas trabajando juntas.', features: ['Todo lo de Pro', '5 personas incluidas', 'Tema compartido', 'Soporte prioritario'], cta: 'Elegir Equipo' },
]

export default function TarjetaDePlan() {
  const [billing, setBilling] = useState('mes')
  const i = billing === 'mes' ? 0 : 1
  return (
    <>
      <PageHeader
        title="Tarjeta de plan"
        stamp={{ version: 'v1', name: 'tarjeta-de-plan', file: 'src/ui/ (PricingCard.jsx + pricing.css)', source: planSource }}
      >
        Un plan de suscripción o de pago, con su precio, lo que incluye y un botón.
      </PageHeader>

      <Section n="01" title="Básico" note="Cambiá entre mensual y anual." layout="stack"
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
            label="Facturación"
            size="sm"
            value={billing}
            onChange={setBilling}
            options={[
              { value: 'mes', label: 'Mensual' },
              { value: 'año', label: 'Anual' },
            ]}
          />
          <div className="grid w-full gap-4 md:grid-cols-3">
            {plans.map((p) => (
              <PricingCard
                key={p.name}
                name={p.name}
                price={p.price[i]}
                period={p.price[i] === '$0' ? undefined : '/mes'}
                note={p.price[i] === '$0' ? 'Sin costo, sin tarjeta' : billing === 'año' ? 'Facturado una vez al año' : 'Facturado cada mes'}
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

      <Section n="02" title="Cómo se comporta" layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors.map(([term, text]) => (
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
