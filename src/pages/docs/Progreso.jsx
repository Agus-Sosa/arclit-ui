import { useEffect, useState } from 'react'
import { Button, Progress } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del progreso, uno detrás del otro.
import progressCode from '../../ui/Progress.jsx?raw'
import progressStyles from '../../ui/progress.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const progressSource = progressCode + progressStyles

const behaviors = localized(() => ([
  [d("La luz"), d("El tramo lleno va del color del sistema a un celeste, y su punta brilla, como la luz que viaja hasta ahí. Al llegar al 100 %, la punta se apaga: ya no hay a dónde viajar.")],
  [d("Determinado"), d("Con `value` de 0 a 100 el ancho se anima con una transición suave. Con `showValue` se escribe el porcentaje.")],
  [d("Indeterminado"), d("Sin `value`, una luz va y viene sobre la pista: sirve cuando no se sabe cuánto falta. Con \"movimiento reducido\", queda quieta.")],
  [d("En arco"), d("Con `shape=\"arc\"` es el arco de luz: el porcentaje va en el centro y el nombre, debajo. Se anuncia igual que la barra.")],
  [d("Accesibilidad"), d("Usa role=\"progressbar\" con aria-valuenow; en el indeterminado no se declara ningún valor, que es lo correcto. Pasale siempre un `label`.")],
]))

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
        title={d("Progreso")}
        stamp={{ version: 'v1', name: 'progreso', file: 'src/ui/ (Progress.jsx + progress.css)', source: progressSource }}
      >{d("Una barra que se llena con luz. La punta del tramo lleno brilla.")}</PageHeader>

      <Section n="01" title={d("Con valor")} note={d("Probá las tres acciones.")} layout="stack"
        code={`<Progress label="Subiendo archivos" value={value} showValue />`}
      >
        <Preview className="flex-col gap-6 py-12">
          <div className="w-full max-w-md">
            <Progress label={d("Subiendo archivos")} value={value} showValue />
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
            >{d("Simular una carga")}</Button>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Indeterminado")} layout="stack"
        code={`<Progress label="Buscando…" />   // sin value: indeterminado`}
      >
        <Preview className="py-12">
          <div className="w-full max-w-md">
            <Progress label={d("Buscando…")} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Tamaños")} layout="stack"
        code={`<Progress label="Mediano" value={70} />
<Progress label="Chico" value={70} size="sm" />`}
      >
        <Preview className="flex-col gap-8 py-12">
          <div className="w-full max-w-md">
            <Progress label={d("Mediano")} value={70} />
          </div>
          <div className="w-full max-w-md">
            <Progress label={d("Chico")} value={70} size="sm" />
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("En arco")} note={d("Para cuando la carga es lo único que hay que mirar.")} layout="stack"
        code={`<Progress shape="arc" label="Subiendo archivos" value={value} showValue />
<Progress shape="arc" label="Buscando…" />
<Progress shape="arc" label="Chico" value={70} size="sm" showValue />`}
      >
        <Preview className="flex-wrap items-end gap-12 py-12">
          <Progress shape="arc" label={d("Subiendo archivos")} value={value} showValue />
          <Progress shape="arc" label={d("Buscando…")} />
          <Progress shape="arc" label={d("Chico")} value={70} size="sm" showValue />
        </Preview>
      </Section>

      <Section n="05" title={d("Cómo se comporta")} layout="stack">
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
