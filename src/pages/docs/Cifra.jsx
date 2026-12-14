import { CalendarClock, ChartLine, FolderOpen } from 'lucide-react'
import { Stat } from '../../ui.jsx'
import statCode from '../../ui/Stat.jsx?raw'
import statStyles from '../../ui/stat.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const statSource = statCode + statStyles

const behaviors = [
  ['El rastro de luz', 'Con `trend` (una lista de números) dibuja debajo la evolución: el pasado queda apagado y el presente, el último punto, es lo que brilla.'],
  ['El cambio', '`delta` muestra una flecha y el cambio. Si empieza con "-" se ve apagado; si no, encendido. `deltaTone` lo fuerza.'],
  ['Destacada', '`featured` enciende la tarjeta entera. Conviene una sola por pantalla: si todas brillan, ninguna destaca.'],
  ['Accesibilidad', 'El rastro es decorativo y queda oculto. Con `trendLabel` ("Subió de 6 a 12") se anuncia como imagen con ese texto.'],
  ['Sin rastro', 'Sin `trend`, la tarjeta es solo la cifra con su nombre, y queda más baja.'],
]

export default function Cifra() {
  return (
    <>
      <PageHeader
        title="Cifra"
        stamp={{ version: 'v1', name: 'cifra', file: 'src/ui/ (Stat.jsx + stat.css)', source: statSource }}
      >
        Un número importante con su contexto. El rastro de luz muestra cómo llegó hasta acá.
      </PageHeader>

      <Section n="01" title="Básico" note="Una sola destacada por pantalla." layout="stack"
        code={`<Stat label="En curso" value="12" delta="+2" icon={FolderOpen} trend={[6, 7, 7, 9, 8, 10, 12]} />
<Stat label="Entregas esta semana" value="3" hint="Una vence mañana" featured trend={[1, 2, 2, 4, 3, 2, 3]} />`}
      >
        <Preview className="py-10">
          <div className="grid w-full gap-4 sm:grid-cols-3">
            <Stat label="En curso" value="12" delta="+2" icon={FolderOpen} trend={[6, 7, 7, 9, 8, 10, 12]} trendLabel="Subió de 6 a 12 proyectos" />
            <Stat label="Entregas esta semana" value="3" hint="Una vence mañana" icon={CalendarClock} featured trend={[1, 2, 2, 4, 3, 2, 3]} />
            <Stat label="Avance general" value="68%" delta="+6%" icon={ChartLine} trend={[41, 45, 50, 52, 58, 62, 68]} />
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
    </>
  )
}
