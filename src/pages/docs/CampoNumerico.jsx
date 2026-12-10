import { useState } from 'react'
import { NumberField } from '../../ui.jsx'
import numCode from '../../ui/NumberField.jsx?raw'
import numStyles from '../../ui/numberfield.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const numSource = numCode + numStyles

const behaviors = [
  ['Botones', 'Menos y más suman o restan `step`. Se apagan al llegar a `min` o `max`.'],
  ['Teclado', 'Flechas arriba y abajo suman y restan un salto; Re Pág y Av Pág, diez saltos. Los botones no entran en el Tab: el campo ya hace lo mismo.'],
  ['Escribir', 'Acepta solo números (con coma o punto). Al salir del campo, el valor se acomoda dentro de `min` y `max`.'],
  ['Vacío', 'Si el campo queda vacío, el valor es `null`.'],
  ['El valor', 'Con `value` y `onChange(número)` lo controlás vos; con `defaultValue` arranca con un número.'],
  ['Accesibilidad', 'El input es un `spinbutton` con su valor, mínimo y máximo. Los botones se nombran con `decrementLabel` y `incrementLabel`.'],
]

export default function CampoNumerico() {
  const [qty, setQty] = useState(2)
  return (
    <>
      <PageHeader
        title="Campo numérico"
        stamp={{ version: 'v1', name: 'campo-numerico', file: 'src/ui/ (NumberField.jsx + numberfield.css)', source: numSource }}
      >
        Un número que se escribe o se ajusta con menos y más.
      </PageHeader>

      <Section n="01" title="Básico" note="Tocá los botones, escribí o usá las flechas." layout="stack"
        code={`<NumberField label="Cantidad" min={1} max={10} value={qty} onChange={setQty} />`}
      >
        <Preview className="py-12">
          <div className="w-full max-w-xs">
            <NumberField label="Cantidad" min={1} max={10} value={qty} onChange={setQty} />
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
