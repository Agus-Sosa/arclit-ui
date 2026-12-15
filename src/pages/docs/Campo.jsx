import { Field } from '../../ui.jsx'
import fieldSource from '../../ui/Field.jsx?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d } from './i18n.js'

export default function Campo() {
  return (
    <>
      <PageHeader title={d("Campo")} stamp={{ version: 'v1', name: 'campo', file: 'src/ui/Field.jsx', source: fieldSource }}>{d("Primer borrador, con dos diseños: en caja, donde el borde se enciende y sube la luz de abajo, y de línea, donde la luz recorre una línea.")}</PageHeader>

      <Section n="01" title={d("Texto")} note={d("Hacé clic o usá Tab para enfocar.")} layout="stack"
        code={`<Field label="Cliente" placeholder="Mesa o nombre" />
<Field label="Con valor" defaultValue="Mesa 4" />`}
      >
        <Preview>
          <div className="grid w-full max-w-xl gap-6 sm:grid-cols-2">
            <Field label={d("Cliente")} placeholder={d("Mesa o nombre")} />
            <Field label={d("Con valor")} defaultValue={d("Mesa 4")} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("De línea")} note={d("Sin caja: al enfocar, la luz recorre la línea.")} layout="stack"
        code={`<Field variant="line" label="Cliente" placeholder="Mesa o nombre" />
<Field variant="line" label="Con valor" defaultValue="Mesa 4" />`}
      >
        <Preview>
          <div className="grid w-full max-w-xl gap-6 sm:grid-cols-2">
            <Field variant="line" label={d("Cliente")} placeholder={d("Mesa o nombre")} />
            <Field variant="line" label={d("Con valor")} defaultValue={d("Mesa 4")} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Numérico")} note={d("Abre el teclado numérico en el celular.")} layout="stack"
        code={`<Field label="Importe" placeholder="$ 0" inputMode="numeric" />`}
      >
        <Preview>
          <div className="w-full max-w-xs">
            <Field label={d("Importe")} placeholder="$ 0" inputMode="numeric" />
          </div>
        </Preview>
      </Section>

      <Section title={d("Todavía falta")} layout="stack">
        <ul className="list-disc space-y-2 pl-5 text-muted">
          <li>{d("Estado de error, con mensaje.")}</li>
          <li>{d("Estado deshabilitado.")}</li>
          <li>{d("Campo de texto largo y menú desplegable.")}</li>
        </ul>
      </Section>
    </>
  )
}
