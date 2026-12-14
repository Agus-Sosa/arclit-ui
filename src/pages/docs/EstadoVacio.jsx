import { FolderOpen, Inbox, SearchX } from 'lucide-react'
import { Button, EmptyState } from '../../ui.jsx'
import emptyCode from '../../ui/EmptyState.jsx?raw'
import emptyStyles from '../../ui/emptystate.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const emptySource = emptyCode + emptyStyles

const behaviors = [
  ['La lámpara apagada', 'El ícono va dentro de un halo dibujado con líneas finas, sin luz. Todo el estado está apagado salvo la acción: la luz está en lo que conviene hacer ahora.'],
  ['Qué lleva', 'Un título que dice qué pasa, una frase que invita (opcional) y la acción (opcional). El ícono también es opcional.'],
  ['Sin acción', 'Si no hay nada para hacer (una búsqueda sin resultados, por ejemplo), la acción se omite y queda todo apagado.'],
  ['Textos largos', 'El título y la frase se parten, incluso una palabra larga sin espacios. El estado nunca ensancha la página.'],
  ['Accesibilidad', 'Es una región (`section`) con el título como encabezado. El ícono y el halo son decorativos.'],
]

export default function EstadoVacio() {
  return (
    <>
      <PageHeader
        title="Estado vacío"
        stamp={{ version: 'v1', name: 'estado-vacio', file: 'src/ui/ (EmptyState.jsx + emptystate.css)', source: emptySource }}
      >
        Lo que se ve cuando todavía no hay nada. Todo apagado, salvo lo que conviene hacer.
      </PageHeader>

      <Section n="01" title="Básico" layout="stack"
        code={'<EmptyState icon={Inbox} title="Todavía no hay mensajes">Cuando alguien te escriba, lo vas a ver acá.</EmptyState>'}
      >
        <Preview className="py-6">
          <EmptyState icon={Inbox} title="Todavía no hay mensajes">
            Cuando alguien te escriba, lo vas a ver acá.
          </EmptyState>
        </Preview>
      </Section>

      <Section n="02" title="Con acción" note="Lo único encendido es el botón." layout="stack"
        code={'<EmptyState\n  icon={FolderOpen}\n  title="Todavía no hay proyectos"\n  action={<Button>Crear un proyecto</Button>}\n>\n  Un proyecto reúne las tareas de un trabajo.\n</EmptyState>'}
      >
        <Preview className="py-6">
          <EmptyState icon={FolderOpen} title="Todavía no hay proyectos" action={<Button>Crear un proyecto</Button>}>
            Un proyecto reúne las tareas, los archivos y las personas de un trabajo.
          </EmptyState>
        </Preview>
      </Section>

      <Section n="03" title="Una búsqueda sin resultados y un texto largo" layout="stack"
        code={'<EmptyState icon={SearchX} title="Sin resultados para «zzz»" />'}
      >
        <Preview className="py-6">
          <div className="grid w-full gap-8 md:grid-cols-2">
            <EmptyState icon={SearchX} title="Sin resultados para «zzz»">
              Probá con otra palabra o revisá los filtros.
            </EmptyState>
            <EmptyState icon={Inbox} title="https://ejemplo.com/una/direccion/muy/larga/sin/espacios/que/se/parte/en/lugar/de/ensanchar">
              Un texto largo se parte y el estado sigue dentro de su columna.
            </EmptyState>
          </div>
        </Preview>
      </Section>

      <Section n="04" title="Cómo se comporta" layout="stack">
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
