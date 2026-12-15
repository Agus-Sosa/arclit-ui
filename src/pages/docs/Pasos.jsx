import { useState } from 'react'
import Stepper from '../../nav/stepper/Stepper.jsx'
import { Button } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete de los pasos, uno detrás del otro.
import stepperCode from '../../nav/stepper/Stepper.jsx?raw'
import stepperStyles from '../../nav/stepper/stepper.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const stepperSource = stepperCode + stepperStyles

const steps = localized(() => ([
  { label: d("Cuenta"), description: d("Tu correo") },
  { label: d("Local"), description: d("Nombre y dirección") },
  { label: d("Productos"), description: d("Tu primer menú") },
  { label: d("Listo") },
]))

const behaviors = localized(() => ([
  [d("La luz avanza"), d("Los pasos hechos están encendidos y unidos por un hilo de luz. Cuando avanzás, el hilo se enciende uno detrás del otro, como si la luz viajara de un paso al siguiente.")],
  [d("El actual"), d("Lleva el borde entero encendido y un halo. Los que faltan quedan apagados.")],
  [d("Volver atrás"), d("Con `onStepClick`, los pasos ya hechos son botones que llevan de vuelta a ese paso. Los que faltan no se pueden tocar: no se salta hacia adelante.")],
  [d("Accesibilidad"), d("Es una lista ordenada; el paso actual lleva aria-current=\"step\" y cada uno dice su estado en palabras (\"hecho\", \"actual\", \"pendiente\").")],
  [d("Qué hace"), d("Solo muestra dónde estás: quien lo usa maneja el índice `current` y el contenido de cada paso.")],
]))

export default function Pasos() {
  const [current, setCurrent] = useState(1)

  return (
    <>
      <PageHeader
        title={d("Pasos")}
        stamp={{ version: 'v1', name: 'pasos', file: 'src/nav/stepper/ (Stepper.jsx + stepper.css)', source: stepperSource }}
      >{d("El avance de un proceso largo. La luz viaja por el hilo hasta el paso donde estás.")}</PageHeader>

      <Section n="01" title={d("Avanzá y volvé")} note={d("Tocá un paso hecho para volver a él.")} layout="stack"
        code={`const steps = [
  { label: 'Cuenta', description: 'Tu correo' },
  { label: 'Local', description: 'Nombre y dirección' },
  { label: 'Listo' },
]

<Stepper steps={steps} current={current} onStepClick={setCurrent} label="Alta del local" />`}
      >
        <Preview className="flex-col gap-8 py-12">
          <div className="w-full max-w-2xl">
            <Stepper steps={steps()} current={current} onStepClick={setCurrent} label={d("Alta del local")} />
          </div>
          <div className="flex gap-3">
            <Button size="sm" variant="off" disabled={current <= 0} onClick={() => setCurrent((c) => Math.max(0, c - 1))}>{d("Atrás")}</Button>
            <Button size="sm" disabled={current >= steps().length} onClick={() => setCurrent((c) => Math.min(steps().length, c + 1))}>
              {current >= steps().length - 1 ? d("Terminar") : d("Siguiente")}
            </Button>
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
