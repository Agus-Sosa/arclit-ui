import { Kbd } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete de la tecla, uno detrás del otro.
import kbdCode from '../../ui/Kbd.jsx?raw'
import kbdStyles from '../../ui/kbd.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const kbdSource = kbdCode + kbdStyles

const behaviors = localized(() => ([
  [d("Una tecla"), d("Una sola va como texto: <Kbd>Esc</Kbd>. Lleva un canto de abajo más grueso, que la hace parecer una tecla que se puede apretar.")],
  [d("Un atajo"), d("Varias van en `keys`: <Kbd keys={[\"Ctrl\", \"K\"]} />. Se muestran seguidas, con un \"+\" apagado en el medio.")],
  [d("Dentro de un texto"), d("Es del tamaño de una línea de texto, así que va bien en medio de una oración.")],
  [d("Accesibilidad"), d("Usa el elemento <kbd>, que es el correcto para esto: el lector de pantalla lo anuncia como una tecla. El \"+\" es decorativo y no se lee.")],
  [d("Sistema operativo"), d("No cambia solo \"Ctrl\" por \"⌘\" en Mac: eso lo decide quien lo usa, según el sistema de la persona.")],
]))

export default function Tecla() {
  return (
    <>
      <PageHeader
        title={d("Tecla")}
        stamp={{ version: 'v1', name: 'tecla', file: 'src/ui/ (Kbd.jsx + kbd.css)', source: kbdSource }}
      >{d("Muestra un atajo de teclado como una tecla de verdad.")}</PageHeader>

      <Section n="01" title={d("Una tecla y un atajo")} layout="stack"
        code={`<Kbd>Esc</Kbd>
<Kbd keys={['Ctrl', 'K']} />
<Kbd keys={['Ctrl', 'Shift', 'P']} />`}
      >
        <Preview className="py-10">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <Kbd>{d("Esc")}</Kbd>
            <Kbd>{d("Enter")}</Kbd>
            <Kbd keys={[d("Ctrl"), 'K']} />
            <Kbd keys={[d("Ctrl"), d("Shift"), 'P']} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Dentro de un texto")} layout="stack"
        code={`<p>Para cerrar cualquier panel, apretá <Kbd>Esc</Kbd>.</p>`}
      >
        <Preview className="py-10">
          <p className="m-0 max-w-md text-center leading-8 text-muted">{d("Para cerrar cualquier panel, apretá")} <Kbd>{d("Esc")}</Kbd>{d(". Para buscar, usá")} <Kbd keys={[d("Ctrl"), 'K']} />.
          </p>
        </Preview>
      </Section>

      <Section n="03" title={d("Cómo se comporta")} layout="stack">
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
