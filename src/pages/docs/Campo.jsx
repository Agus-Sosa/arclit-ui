import { Field } from '../../ui.jsx'
import fieldSource from '../../ui/Field.jsx?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

export default function Campo() {
  return (
    <>
      <PageHeader title="Campo" stamp={{ version: 'v1', name: 'campo', file: 'src/ui/Field.jsx', source: fieldSource }}>
        Primer borrador. Al enfocarlo, el borde se enciende y la luz de abajo sube, sin recuadro nuevo.
      </PageHeader>

      <Section n="01" title="Texto" note="Hacé clic o usá Tab para enfocar." layout="stack"
        code={`<Field label="Cliente" placeholder="Mesa o nombre" />
<Field label="Con valor" defaultValue="Mesa 4" />`}
      >
        <Preview>
          <div className="grid w-full max-w-xl gap-6 sm:grid-cols-2">
            <Field label="Cliente" placeholder="Mesa o nombre" />
            <Field label="Con valor" defaultValue="Mesa 4" />
          </div>
        </Preview>
      </Section>

      <Section n="02" title="Numérico" note="Abre el teclado numérico en el celular." layout="stack"
        code={`<Field label="Importe" placeholder="$ 0" inputMode="numeric" />`}
      >
        <Preview>
          <div className="w-full max-w-xs">
            <Field label="Importe" placeholder="$ 0" inputMode="numeric" />
          </div>
        </Preview>
      </Section>

      <Section title="Todavía falta" layout="stack">
        <ul className="list-disc space-y-2 pl-5 text-muted">
          <li>Estado de error, con mensaje.</li>
          <li>Estado deshabilitado.</li>
          <li>Campo de texto largo y menú desplegable.</li>
        </ul>
      </Section>
    </>
  )
}
