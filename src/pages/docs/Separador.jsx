import { Divider } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del separador, uno detrás del otro.
import dividerCode from '../../ui/Divider.jsx?raw'
import dividerStyles from '../../ui/divider.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const dividerSource = dividerCode + dividerStyles

const behaviors = [
  ['La línea', 'Son dos mitades que se desvanecen hacia las puntas, así no hay un corte duro contra el borde.'],
  ['Con luz', 'Con `lit`, el tramo del medio se enciende. Es para una división importante, no para todas: si todas brillaran, ninguna destacaría.'],
  ['Con texto', 'Con un texto en el medio ("o", "Más opciones") se escribe en mayúsculas chicas, con la tipografía de los datos.'],
  ['Vertical', 'Con orientation="vertical" divide en columnas; el contenedor tiene que tener alto.'],
  ['Accesibilidad', 'Es un role="separator". Si es solo un adorno y no divide nada de verdad, usá `decorative` y el lector de pantalla lo ignora.'],
]

export default function Separador() {
  return (
    <>
      <PageHeader
        title="Separador"
        stamp={{ version: 'v1', name: 'separador', file: 'src/ui/ (Divider.jsx + divider.css)', source: dividerSource }}
      >
        Una línea fina que divide dos partes de una pantalla. Se desvanece en las puntas.
      </PageHeader>

      <Section n="01" title="Horizontal" layout="stack"
        code={`<Divider />
<Divider lit />
<Divider>o</Divider>
<Divider lit>Más opciones</Divider>`}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-md gap-8">
            <Divider />
            <Divider lit />
            <Divider>o</Divider>
            <Divider lit>Más opciones</Divider>
          </div>
        </Preview>
      </Section>

      <Section n="02" title="Vertical" layout="stack"
        code={`<Divider orientation="vertical" />
<Divider orientation="vertical" lit />`}
      >
        <Preview className="py-10">
          <div className="flex h-24 items-center gap-8 text-sm text-muted">
            <span>Inicio</span>
            <Divider orientation="vertical" />
            <span>Productos</span>
            <Divider orientation="vertical" lit />
            <span>Contacto</span>
          </div>
        </Preview>
      </Section>

      <Section n="03" title="Cómo se comporta" layout="stack">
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
