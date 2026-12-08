import { useEffect, useState } from 'react'
import { Button, Progress } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del progreso, uno detrás del otro.
import progressCode from '../../ui/Progress.jsx?raw'
import progressStyles from '../../ui/progress.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const progressSource = progressCode + progressStyles

const behaviors = [
  ['La luz', 'El tramo lleno va del color del sistema a un celeste, y su punta brilla, como la luz que viaja hasta ahí. Al llegar al 100 %, la punta se apaga: ya no hay a dónde viajar.'],
  ['Determinado', 'Con `value` de 0 a 100 el ancho se anima con una transición suave. Con `showValue` se escribe el porcentaje.'],
  ['Indeterminado', 'Sin `value`, una luz va y viene sobre la pista: sirve cuando no se sabe cuánto falta. Con "movimiento reducido", queda quieta.'],
  ['Accesibilidad', 'Usa role="progressbar" con aria-valuenow; en el indeterminado no se declara ningún valor, que es lo correcto. Pasale siempre un `label`.'],
]

export default function Progreso() {
  const [value, setValue] = useState(35)
  const [running, setRunning] = useState(false)

  // Simula una carga: sube de a poco hasta llegar a 100.
  useEffect(() => {
    if (!running) return undefined
    const timer = setInterval(() => {
      setValue((v) => {
        if (v >= 100) {
          setRunning(false)
          return 100
        }
        return Math.min(100, v + 4)
      })
    }, 140)
    return () => clearInterval(timer)
  }, [running])

  return (
    <>
      <PageHeader
        title="Progreso"
        stamp={{ version: 'v1', name: 'progreso', file: 'src/ui/ (Progress.jsx + progress.css)', source: progressSource }}
      >
        Una barra que se llena con luz. La punta del tramo lleno brilla.
      </PageHeader>

      <Section n="01" title="Con valor" note="Probá las tres acciones." layout="stack"
        code={`<Progress label="Subiendo archivos" value={value} showValue />`}
      >
        <Preview className="flex-col gap-6 py-12">
          <div className="w-full max-w-md">
            <Progress label="Subiendo archivos" value={value} showValue />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="off" size="sm" onClick={() => setValue((v) => Math.max(0, v - 10))}>
              −10
            </Button>
            <Button variant="off" size="sm" onClick={() => setValue((v) => Math.min(100, v + 10))}>
              +10
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setValue(0)
                setRunning(true)
              }}
            >
              Simular una carga
            </Button>
          </div>
        </Preview>
      </Section>

      <Section n="02" title="Indeterminado" layout="stack"
        code={`<Progress label="Buscando…" />   // sin value: indeterminado`}
      >
        <Preview className="py-12">
          <div className="w-full max-w-md">
            <Progress label="Buscando…" />
          </div>
        </Preview>
      </Section>

      <Section n="03" title="Tamaños" layout="stack"
        code={`<Progress label="Mediano" value={70} />
<Progress label="Chico" value={70} size="sm" />`}
      >
        <Preview className="flex-col gap-8 py-12">
          <div className="w-full max-w-md">
            <Progress label="Mediano" value={70} />
          </div>
          <div className="w-full max-w-md">
            <Progress label="Chico" value={70} size="sm" />
          </div>
        </Preview>
      </Section>

      <Section n="04" title="Cómo se comporta" layout="stack">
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
