import { FolderOpen, Inbox, SearchX } from 'lucide-react'
import { Button, EmptyState } from '../../ui.jsx'
import emptyCode from '../../ui/EmptyState.jsx?raw'
import emptyStyles from '../../ui/emptystate.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const emptySource = emptyCode + emptyStyles

const behaviors = localized(() => ([
  [d("La lámpara apagada"), d("El ícono va dentro del arco de Arclit, sin luz. Todo el estado está apagado salvo la acción. Al apuntarla, con el mouse o con el teclado, el arco se enciende.")],
  [d("Qué lleva"), d("Un título que dice qué pasa, una frase que invita (opcional) y la acción (opcional). El ícono también es opcional.")],
  [d("Sin acción"), d("Si no hay nada para hacer (una búsqueda sin resultados, por ejemplo), la acción se omite y queda todo apagado.")],
  [d("Textos largos"), d("El título y la frase se parten, incluso una palabra larga sin espacios. El estado nunca ensancha la página.")],
  [d("Accesibilidad"), d("Es una región (`section`) con el título como encabezado. El ícono y el arco son decorativos.")],
]))

export default function EstadoVacio() {
  return (
    <>
      <PageHeader
        title={d("Estado vacío")}
        stamp={{ version: 'v1', name: 'estado-vacio', file: 'src/ui/ (EmptyState.jsx + emptystate.css)', source: emptySource }}
      >{d("Lo que se ve cuando todavía no hay nada. Todo apagado, salvo lo que conviene hacer.")}</PageHeader>

      <Section n="01" title={d("Básico")} layout="stack"
        code={'<EmptyState icon={Inbox} title="Todavía no hay mensajes">Cuando alguien te escriba, lo vas a ver acá.</EmptyState>'}
      >
        <Preview className="py-6">
          <EmptyState icon={Inbox} title={d("Todavía no hay mensajes")}>{d("Cuando alguien te escriba, lo vas a ver acá.")}</EmptyState>
        </Preview>
      </Section>

      <Section n="02" title={d("Con acción")} note={d("Apuntá el botón: el arco se enciende.")} layout="stack"
        code={'<EmptyState\n  icon={FolderOpen}\n  title="Todavía no hay proyectos"\n  action={<Button>Crear un proyecto</Button>}\n>\n  Un proyecto reúne las tareas de un trabajo.\n</EmptyState>'}
      >
        <Preview className="py-6">
          <EmptyState icon={FolderOpen} title={d("Todavía no hay proyectos")} action={<Button>{d("Crear un proyecto")}</Button>}>{d("Un proyecto reúne las tareas, los archivos y las personas de un trabajo.")}</EmptyState>
        </Preview>
      </Section>

      <Section n="03" title={d("Una búsqueda sin resultados y un texto largo")} layout="stack"
        code={'<EmptyState icon={SearchX} title="Sin resultados para «zzz»" />'}
      >
        <Preview className="py-6">
          <div className="grid w-full gap-8 md:grid-cols-2">
            <EmptyState icon={SearchX} title={d("Sin resultados para «zzz»")}>{d("Probá con otra palabra o revisá los filtros.")}</EmptyState>
            <EmptyState icon={Inbox} title="https://ejemplo.com/una/direccion/muy/larga/sin/espacios/que/se/parte/en/lugar/de/ensanchar">{d("Un texto largo se parte y el estado sigue dentro de su columna.")}</EmptyState>
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("Cómo se comporta")} layout="stack">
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
