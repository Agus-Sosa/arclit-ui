import { DatePicker } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete, uno detrás del otro.
import pickerCode from '../../ui/DatePicker.jsx?raw'
import pickerStyles from '../../ui/datepicker.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const pickerSource = pickerCode + pickerStyles

const behaviors = [
  ['Se abre', 'Con un clic, o con Enter o espacio cuando tiene el foco. El foco pasa al día elegido (o a hoy) y se maneja con el teclado del calendario.'],
  ['Se cierra', 'Al elegir un día, al hacer clic afuera o con Escape. Con Escape y al elegir, el foco vuelve al campo.'],
  ['El calendario', '`min`, `max`, `isDateDisabled`, `years`, `locale` y `weekStart` pasan directo al calendario. Tocando su título se elige el año y el mes.'],
  ['El valor', 'Es un `Date` (o null mientras no hay fecha). Con `value` y `onChange` lo controlás vos.'],
  ['Fecha de nacimiento', 'Con `max` en hoy y `years` (por ejemplo, de 1930 a este año), el calendario baja los años a una lista corta.'],
]

export default function CampoDeFecha() {
  return (
    <>
      <PageHeader
        title="Campo de fecha"
        stamp={{ version: 'v1', name: 'campo-de-fecha', file: 'src/ui/ (DatePicker.jsx + datepicker.css)', source: pickerSource }}
      >
        Un campo que abre el calendario debajo para elegir el día.
      </PageHeader>

      <Section n="01" title="Básico" note="Abrilo con un clic o con Enter." layout="stack"
        code={`<DatePicker label="Fecha de entrega" />`}
      >
        <Preview className="min-h-[36rem] items-start pt-10">
          <div className="w-full max-w-xs">
            <DatePicker label="Fecha de entrega" />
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
          <li>Escribir la fecha a mano.</li>
          <li>Abrir hacia arriba cuando no hay lugar debajo.</li>
          <li>Rango de fechas.</li>
        </ul>
      </Section>
    </>
  )
}
