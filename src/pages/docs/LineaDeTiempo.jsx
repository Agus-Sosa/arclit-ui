import { useState } from 'react'
import { Button, Timeline } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete, uno detrás del otro.
import timelineCode from '../../ui/Timeline.jsx?raw'
import timelineStyles from '../../ui/timeline.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const timelineSource = timelineCode + timelineStyles

const history = localized(() => ([
  { time: d("18 dic"), dateTime: '2026-12-18', title: d("Versión 0.1.5"), description: d("La isla dinámica pasó a ser parte del paquete.") },
  { time: d("20 dic"), dateTime: '2026-12-20', title: d("Versión 0.1.6"), description: d("Llegaron los carruseles y se arregló el foco de las miniaturas.") },
  { time: d("21 dic"), dateTime: '2026-12-21', title: d("Versión 0.1.7"), description: d("Testimonios, línea de tiempo, código de verificación, subida de archivos y burbujas de chat.") },
]))

const order = localized(() => ([
  { title: d("Pedido recibido"), description: d("Ya tenemos tu compra.") },
  { title: d("Preparando"), description: d("Estamos armando el paquete.") },
  { title: d("En camino"), description: d("El correo lo lleva a tu casa.") },
  { title: d("Entregado") },
]))

const behaviors = localized(() => ([
  [d("Un historial"), d("Sin `current`, todos los hechos cuentan como hechos: el hilo está encendido de punta a punta. Sirve para versiones, actividad o cualquier registro.")],
  [d("Un proceso"), d("Con `current`, los hechos anteriores quedan encendidos, el actual lleva un halo y los que siguen quedan apagados. Quien lo usa maneja el índice.")],
  [d("La luz baja"), d("Al avanzar, el hilo se enciende un tramo detrás del otro, como si la luz bajara de un punto al siguiente.")],
  [d("Fechas"), d("`time` es el texto de la fecha. Con `dateTime` (en formato ISO) el navegador la entiende como una fecha de verdad.")],
  [d("Accesibilidad"), d("Es una lista ordenada con nombre. Con `current`, cada hecho dice su estado en palabras (\"hecho\", \"actual\", \"pendiente\") y el actual lleva aria-current=\"step\".")],
  [d("Movimiento"), d("Con \"reducir movimiento\" el hilo y los puntos cambian sin animación.")],
]))

export default function LineaDeTiempo() {
  const [step, setStep] = useState(1)
  const steps = order()

  return (
    <>
      <PageHeader
        title={d("Línea de tiempo")}
        stamp={{ version: 'v1', name: 'linea-de-tiempo', file: 'src/ui/ (Timeline.jsx + timeline.css)', source: timelineSource }}
      >{d("Una lista vertical de hechos en orden, unidos por un hilo de luz.")}</PageHeader>

      <Section n="01" title={d("Un historial")} layout="stack"
        code={`<Timeline
  items={[
    { time: '18 dic', dateTime: '2026-12-18', title: 'Versión 0.1.5', description: '…' },
    { time: '20 dic', title: 'Versión 0.1.6', description: '…' },
  ]}
/>`}
      >
        <Preview className="px-4 py-8 sm:px-8">
          <div className="w-full max-w-md">
            <Timeline items={history()} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Un proceso")} note={d("Avanzá y retrocedé para ver cómo baja la luz.")} layout="stack"
        code={`const [step, setStep] = useState(1)

<Timeline items={steps} current={step} label="Estado del pedido" />`}
      >
        <Preview className="flex-col gap-8 px-4 py-8 sm:px-8">
          <div className="w-full max-w-md">
            <Timeline items={steps} current={step} label={d("Estado del pedido")} />
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setStep((s) => Math.max(s - 1, 0))} disabled={step === 0}>{d("Anterior")}</Button>
            <Button onClick={() => setStep((s) => Math.min(s + 1, steps.length - 1))} disabled={step === steps.length - 1}>{d("Siguiente")}</Button>
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Cómo se comporta")} layout="stack">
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
