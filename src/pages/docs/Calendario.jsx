import { Calendar } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del calendario, uno detrás del otro.
import calendarCode from '../../ui/Calendar.jsx?raw'
import calendarStyles from '../../ui/calendar.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const calendarSource = calendarCode + calendarStyles

const behaviors = localized(() => ([
  [d("La luz"), d("El aro del logo rodea el día elegido y se enciende. Hoy lleva el mismo aro, apagado. Los días que ya pasaron se ven más tenues.")],
  [d("Los meses vecinos"), d("Están a los costados del título, con su nombre. La línea de abajo son los doce meses del año y se enciende el que estás viendo.")],
  [d("Cuánto falta"), d("Abajo se lee el día elegido, o el que tiene el mouse, y a qué distancia está: \"mañana\", \"dentro de 9 días\". Si mirás otro mes aparece \"Hoy\" para volver.")],
  [d("Año y mes"), d("Tocá el título (\"Diciembre de 2026\") y arriba del calendario se abre un mini modal para elegir primero el año y después el mes. Sirve para llegar rápido a una fecha lejana, como una fecha de nacimiento. Se cierra con Escape o con un clic afuera.")],
  [d("Seis filas"), d("Siempre muestra seis semanas, así el calendario no cambia de alto al pasar de un mes a otro. Los lugares de otros meses son puntos y no se pueden elegir.")],
  [d("Teclado"), d("Las flechas mueven el foco de a un día o una semana. Inicio y Fin van al principio y al final de la semana. Re Pág y Av Pág cambian de mes, y con Mayús, de año. Enter o espacio eligen el día. En el mini modal, las flechas se mueven de a uno (o de a fila) y Enter elige.")],
  [d("Opciones"), d("`min` y `max` limitan los días que se pueden elegir. `isDateDisabled` apaga días puntuales (por ejemplo, los fines de semana). `years` fija el rango de la lista de años. Los días apagados siguen alcanzándose con el teclado, pero no se pueden elegir.")],
  [d("El valor"), d("Es un `Date` (o null mientras no hay fecha). Con `value` y `onChange` lo controlás vos.")],
  [d("Idioma"), d("Los nombres de los meses y los días salen del navegador (`Intl`), según `locale`. La semana empieza en lunes; con `weekStart={0}` empieza en domingo.")],
]))

export default function Calendario() {
  return (
    <>
      <PageHeader
        title={d("Calendario")}
        stamp={{ version: 'v2', name: 'calendario', file: 'src/ui/ (Calendar.jsx + calendar.css)', source: calendarSource }}
      >{d("Elige un día. El aro de luz lo rodea y abajo dice cuánto falta.")}</PageHeader>

      <Section n="01" title={d("Básico")} note={d("Elegí un día, o tocá el título para elegir el año.")} layout="stack"
        code={`<Calendar />`}
      >
        <Preview className="min-h-[38rem] items-end pb-10">
          <Calendar />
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

      <Section title={d("Todavía falta")} layout="stack">
        <ul className="list-disc space-y-2 pl-5 text-muted">
          <li>{d("Elegir un rango de fechas (desde y hasta).")}</li>
        </ul>
      </Section>
    </>
  )
}
