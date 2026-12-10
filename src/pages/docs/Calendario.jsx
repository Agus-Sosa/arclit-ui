import { Calendar } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del calendario, uno detrás del otro.
import calendarCode from '../../ui/Calendar.jsx?raw'
import calendarStyles from '../../ui/calendar.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const calendarSource = calendarCode + calendarStyles

const behaviors = [
  ['La luz', 'El día elegido se enciende por dentro, como un botón seleccionado. Hoy lleva un punto de luz debajo del número.'],
  ['Año y mes', 'Tocá el título ("Diciembre de 2026") y arriba del calendario se abre un mini modal para elegir primero el año y después el mes. Sirve para llegar rápido a una fecha lejana, como una fecha de nacimiento. Se cierra con Escape o con un clic afuera.'],
  ['Seis filas', 'Siempre muestra seis semanas, así el calendario no cambia de alto al pasar de un mes a otro.'],
  ['Teclado', 'Las flechas mueven el foco de a un día o una semana. Inicio y Fin van al principio y al final de la semana. Re Pág y Av Pág cambian de mes, y con Mayús, de año. Enter o espacio eligen el día. En el mini modal, las flechas se mueven de a uno (o de a fila) y Enter elige.'],
  ['Opciones', '`min` y `max` limitan los días que se pueden elegir. `isDateDisabled` apaga días puntuales (por ejemplo, los fines de semana). `years` fija el rango de la lista de años. Los días apagados siguen alcanzándose con el teclado, pero no se pueden elegir.'],
  ['El valor', 'Es un `Date` (o null mientras no hay fecha). Con `value` y `onChange` lo controlás vos.'],
  ['Idioma', 'Los nombres de los meses y los días salen del navegador (`Intl`), según `locale`. La semana empieza en lunes; con `weekStart={0}` empieza en domingo.'],
]

export default function Calendario() {
  return (
    <>
      <PageHeader
        title="Calendario"
        stamp={{ version: 'v1', name: 'calendario', file: 'src/ui/ (Calendar.jsx + calendar.css)', source: calendarSource }}
      >
        Elige un día. Muestra un mes entero y el día elegido se enciende.
      </PageHeader>

      <Section n="01" title="Básico" note="Elegí un día, o tocá el título para elegir el año." layout="stack"
        code={`<Calendar />`}
      >
        <Preview className="min-h-[38rem] items-end pb-10">
          <Calendar />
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
          <li>Elegir un rango de fechas (desde y hasta).</li>
        </ul>
      </Section>
    </>
  )
}
