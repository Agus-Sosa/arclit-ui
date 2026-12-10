import { useState } from 'react'
import { Chip } from '../../ui.jsx'
import chipCode from '../../ui/Chip.jsx?raw'
import chipStyles from '../../ui/chip.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const chipSource = chipCode + chipStyles

const behaviors = [
  ['Forma', 'Esquinas poco redondeadas: es una etiqueta, no un botón.'],
  ['Quitar', 'Con `onRemove` aparece una cruz y se llama al tocarla. Quien lo usa decide qué quitar de su lista.'],
  ['Nombre de la cruz', 'Para los lectores de pantalla dice "Quitar" más el texto del chip. Se cambia con `removeLabel`.'],
  ['Tono', '`tone="neutral"` (por defecto) o `"glow"`, con la luz violeta.'],
  ['Dentro del Selector', 'El Selector con `multiple` usa chips para mostrar lo elegido.'],
]

export default function Etiqueta() {
  const [tags, setTags] = useState(['Rojo', 'Naranja', 'Azul'])
  return (
    <>
      <PageHeader
        title="Etiqueta"
        stamp={{ version: 'v1', name: 'etiqueta', file: 'src/ui/ (Chip.jsx + chip.css)', source: chipSource }}
      >
        Una etiqueta chica. Con cruz, sirve para quitar algo que se eligió.
      </PageHeader>

      <Section n="01" title="Básico" note="Quitá las que quieras con la cruz." layout="stack"
        code={`<Chip onRemove={() => quitar('Rojo')}>Rojo</Chip>
<Chip tone="glow">Nuevo</Chip>`}
      >
        <Preview className="gap-3 py-12">
          {tags.map((t) => (
            <Chip key={t} onRemove={() => setTags(tags.filter((x) => x !== t))}>
              {t}
            </Chip>
          ))}
          <Chip tone="glow">Nuevo</Chip>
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
