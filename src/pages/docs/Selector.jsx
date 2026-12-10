import { Select } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete, uno detrás del otro.
import selectCode from '../../ui/Select.jsx?raw'
import selectStyles from '../../ui/select.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const selectSource = selectCode + selectStyles

const zones = [
  { value: 'salon', label: 'Salón' },
  { value: 'terraza', label: 'Terraza' },
  { value: 'barra', label: 'Barra' },
  { value: 'patio', label: 'Patio', disabled: true },
  { value: 'vereda', label: 'Vereda' },
]

const behaviors = [
  ['Se abre', 'Con un clic, o con Enter, espacio o las flechas cuando tiene el foco. La luz queda en la opción elegida (o en la primera).'],
  ['Teclado', 'Las flechas, Inicio y Fin mueven la luz. Enter o espacio eligen, y Escape cierra. Escribir una letra salta a la opción que empieza con ella. El foco siempre queda en el botón.'],
  ['Se cierra', 'Al elegir, con Escape, con Tab o con un clic afuera.'],
  ['Dónde se abre', 'Debajo del botón. Si abajo no hay lugar y arriba sí, se abre hacia arriba.'],
  ['Opciones apagadas', 'Con `disabled: true` en una opción, se ve apagada y no se puede elegir ni con el teclado.'],
  ['En un formulario', 'Con `name`, el valor elegido viaja también en el formulario.'],
]

export default function Selector() {
  return (
    <>
      <PageHeader
        title="Selector"
        stamp={{ version: 'v1', name: 'selector', file: 'src/ui/ (Select.jsx + select.css)', source: selectSource }}
      >
        Elige una opción de una lista que se abre debajo del botón.
      </PageHeader>

      <Section n="01" title="Básico" note="Abrilo con un clic o con las flechas." layout="stack"
        code={`<Select label="Zona" options={zones} />`}
      >
        <Preview className="min-h-[24rem] items-start pt-10">
          <div className="w-full max-w-xs">
            <Select label="Zona" options={zones} />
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

      <Section title="Todavía falta" layout="stack">
        <ul className="list-disc space-y-2 pl-5 text-muted">
          <li>Elegir varias opciones a la vez.</li>
          <li>Buscar escribiendo dentro de la lista.</li>
          <li>Agrupar opciones con títulos.</li>
        </ul>
      </Section>
    </>
  )
}
