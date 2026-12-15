import { useState } from 'react'
import { NumberField } from '../../ui.jsx'
import numCode from '../../ui/NumberField.jsx?raw'
import numStyles from '../../ui/numberfield.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const numSource = numCode + numStyles

const behaviors = localized(() => ([
  [d("Botones"), d("Menos y más suman o restan `step`. Se apagan al llegar a `min` o `max`.")],
  [d("Teclado"), d("Flechas arriba y abajo suman y restan un salto; Re Pág y Av Pág, diez saltos. Los botones no entran en el Tab: el campo ya hace lo mismo.")],
  [d("Escribir"), d("Acepta solo números (con coma o punto). Al salir del campo, el valor se acomoda dentro de `min` y `max`.")],
  [d("Vacío"), d("Si el campo queda vacío, el valor es `null`.")],
  [d("El valor"), d("Con `value` y `onChange(número)` lo controlás vos; con `defaultValue` arranca con un número.")],
  [d("Accesibilidad"), d("El input es un `spinbutton` con su valor, mínimo y máximo. Los botones se nombran con `decrementLabel` y `incrementLabel`.")],
]))

export default function CampoNumerico() {
  const [qty, setQty] = useState(2)
  return (
    <>
      <PageHeader
        title={d("Campo numérico")}
        stamp={{ version: 'v1', name: 'campo-numerico', file: 'src/ui/ (NumberField.jsx + numberfield.css)', source: numSource }}
      >{d("Un número que se escribe o se ajusta con menos y más.")}</PageHeader>

      <Section n="01" title={d("Básico")} note={d("Tocá los botones, escribí o usá las flechas.")} layout="stack"
        code={`<NumberField label="Cantidad" min={1} max={10} value={qty} onChange={setQty} />`}
      >
        <Preview className="py-12">
          <div className="w-full max-w-xs">
            <NumberField label={d("Cantidad")} min={1} max={10} value={qty} onChange={setQty} />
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
