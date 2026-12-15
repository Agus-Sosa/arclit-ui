import { CalendarDays, CalendarRange, Calendar as CalendarIcon } from 'lucide-react'
import { Segmented } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete, uno detrás del otro.
import segmentedCode from '../../ui/Segmented.jsx?raw'
import segmentedStyles from '../../ui/segmented.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const segmentedSource = segmentedCode + segmentedStyles

const views = localized(() => ([
  { value: 'dia', label: d("Día"), icon: CalendarIcon },
  { value: 'semana', label: d("Semana"), icon: CalendarRange },
  { value: 'mes', label: d("Mes"), icon: CalendarDays },
]))

const behaviors = localized(() => ([
  [d("La luz"), d("Una sola luz se desliza hasta la opción elegida. Todas las opciones miden lo mismo.")],
  [d("Teclado"), d("Con Tab se llega a la opción elegida. Las flechas mueven y eligen a la vez, como en un grupo de opciones, y Inicio y Fin van a los extremos. Se saltean las opciones apagadas.")],
  [d("Tamaños"), d("`size=\"sm\"` o `\"md\"` (por defecto). Con `block` ocupa todo el ancho.")],
  [d("Iconos"), d("Cada opción puede llevar un `icon` (un componente de lucide-react) delante del texto.")],
  [d("El valor"), d("Con `value` y `onChange` lo controlás vos; con `defaultValue` arranca elegida una opción. Sin ninguna, la luz no se ve.")],
  [d("Accesibilidad"), d("Es un grupo de opciones (`radiogroup`). Si no hay un texto visible que lo nombre, ponele `label`.")],
]))

export default function ControlSegmentado() {
  return (
    <>
      <PageHeader
        title={d("Control segmentado")}
        stamp={{ version: 'v1', name: 'control-segmentado', file: 'src/ui/ (Segmented.jsx + segmented.css)', source: segmentedSource }}
      >{d("Varias opciones en una barra. Una luz se desliza hasta la elegida.")}</PageHeader>

      <Section n="01" title={d("Básico")} note={d("Elegí una opción, o usá las flechas del teclado.")} layout="stack"
        code={`<Segmented label="Vista" defaultValue="semana" options={views} />`}
      >
        <Preview className="py-12">
          <Segmented label={d("Vista")} defaultValue="semana" options={views()} />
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
