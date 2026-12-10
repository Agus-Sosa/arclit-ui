import { useState } from 'react'
import { RangeSlider } from '../../ui.jsx'
import rangeCode from '../../ui/RangeSlider.jsx?raw'
import rangeStyles from '../../ui/rangeslider.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const rangeSource = rangeCode + rangeStyles

const behaviors = [
  ['Dos perillas', 'Se elige un mínimo y un máximo. El tramo entre las dos se enciende. Las perillas no se cruzan.'],
  ['Teclado', 'Cada perilla es un `input range` nativo: Tab para pasar de una a otra, flechas para mover, Inicio y Fin para los extremos.'],
  ['El valor', 'Con `value` y `onChange([mín, máx])` lo controlás vos; con `defaultValue` arranca en un rango.'],
  ['Formato', '`format` cambia cómo se escribe cada valor, por ejemplo con un signo de pesos. `showValue={false}` oculta el texto de arriba.'],
  ['Nombres', 'Cada perilla se anuncia como "etiqueta, mínimo" y "etiqueta, máximo".'],
]

export default function DeslizadorDeRango() {
  const [range, setRange] = useState([10, 420])
  return (
    <>
      <PageHeader
        title="Deslizador de rango"
        stamp={{ version: 'v1', name: 'deslizador-de-rango', file: 'src/ui/ (RangeSlider.jsx + rangeslider.css)', source: rangeSource }}
      >
        Dos perillas para elegir un mínimo y un máximo.
      </PageHeader>

      <Section n="01" title="Básico" note="Arrastrá cualquiera de las dos perillas." layout="stack"
        code={`<RangeSlider
  label="Precio"
  min={10}
  max={580}
  step={10}
  value={range}
  onChange={setRange}
  format={(v) => '$' + v}
/>`}
      >
        <Preview className="py-12">
          <div className="w-full max-w-sm">
            <RangeSlider label="Precio" min={10} max={580} step={10} value={range} onChange={setRange} format={(v) => '$' + v} />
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
