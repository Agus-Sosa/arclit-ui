import { useState } from 'react'
import { CircleCheck, GitPullRequest, MessageSquare, Rocket, UserPlus } from 'lucide-react'
import { ActivityFeed, Button } from '../../ui.jsx'
import feedCode from '../../ui/ActivityFeed.jsx?raw'
import feedStyles from '../../ui/activityfeed.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const feedSource = feedCode + feedStyles

const withIcons = [
  { id: 1, icon: Rocket, title: 'Se publicó la versión 2.4', text: 'Entraron las tablas con búsqueda y los gráficos nuevos.', time: 'hace 5 min' },
  { id: 2, icon: CircleCheck, title: 'Se cerró «Revisión de la agenda»', time: 'hace 2 h' },
  { id: 3, icon: GitPullRequest, title: 'Ana abrió una propuesta de cambio', text: 'Ordena las columnas por fecha de entrega.', time: 'ayer' },
  { id: 4, icon: UserPlus, title: 'Luis se sumó al equipo', time: 'hace 3 días' },
]

const withPeople = [
  { id: 1, avatar: { name: 'Ana Pérez' }, title: 'Ana Pérez comentó en «Rediseño del sitio»', text: 'Falta la revisión final del menú.', time: 'hace 12 min' },
  { id: 2, avatar: { name: 'Luis Gómez' }, title: 'Luis Gómez subió 3 archivos', time: 'hace 1 h' },
  { id: 3, avatar: { name: 'Marta Díaz' }, title: 'Marta Díaz asignó una tarea', time: 'ayer' },
]

const longText = [
  { id: 1, icon: MessageSquare, title: 'https://ejemplo.com/proyectos/rediseno-del-sitio-web/entregas/semana-48/archivos-adjuntos/version-final-revisada-por-el-equipo-de-diseno', text: 'Una dirección larga y sin espacios: se parte en lugar de ensanchar la lista.', time: 'hace 1 min' },
  { id: 2, icon: CircleCheck, title: 'Un evento corto', time: 'hace 1 h' },
]

const incoming = [
  ['Se aprobó la entrega de «Panel de ventas»', CircleCheck],
  ['Marta dejó un comentario nuevo', MessageSquare],
  ['Se publicó una versión nueva', Rocket],
]

const behaviors = [
  ['La mecha', 'La luz está en lo último que pasó y se apaga hacia abajo, hacia lo viejo. El primer evento tiene el marcador encendido; los demás, apagados.'],
  ['Un evento nuevo', 'Si agregás un item arriba de la lista, entra deslizándose y recibe la luz con un destello; el que estaba encendido se apaga de a poco. Con `prefers-reduced-motion` aparece directo.'],
  ['Marcadores', 'Cada evento puede traer un `icon`, un `avatar` ({ name, src }) o nada: en ese caso el marcador es un punto.'],
  ['Textos largos', 'Los títulos y textos se parten, incluso una dirección larga sin espacios. La lista nunca se ensancha.'],
  ['Sin eventos', 'Con la lista vacía muestra "Sin actividad todavía" en lugar de dejar un hueco.'],
  ['Accesibilidad', 'Es una lista ordenada con nombre (`label`). Los marcadores son decorativos y el tiempo ("hace 5 min") se lee como parte de cada evento.'],
]

export default function Actividad() {
  const [events, setEvents] = useState(withIcons)
  const [next, setNext] = useState(0)

  const add = () => {
    const [title, icon] = incoming[next % incoming.length]
    setEvents((list) => [{ id: Date.now(), icon, title, time: 'ahora' }, ...list.map((e) => (e.time === 'ahora' ? { ...e, time: 'hace un momento' } : e))].slice(0, 6))
    setNext((n) => n + 1)
  }

  return (
    <>
      <PageHeader
        title="Actividad"
        stamp={{ version: 'v1', name: 'actividad', file: 'src/ui/ (ActivityFeed.jsx + activityfeed.css)', source: feedSource }}
      >
        Lo que fue pasando, con la luz en lo último y apagándose hacia lo viejo.
      </PageHeader>

      <Section n="01" title="Con íconos" note="Lo más nuevo arriba." layout="stack"
        code={'<ActivityFeed\n  label="Actividad del proyecto"\n  items={[{ id: 1, icon: Rocket, title: \'Se publicó la versión 2.4\', time: \'hace 5 min\' }]}\n/>'}
      >
        <Preview className="py-10">
          <div className="w-full max-w-md">
            <ActivityFeed label="Actividad del proyecto" items={withIcons} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title="Con personas" layout="stack"
        code={'<ActivityFeed label="Comentarios" items={[{ id: 1, avatar: { name: \'Ana Pérez\' }, title: \'Ana comentó\', time: \'hace 12 min\' }]} />'}
      >
        <Preview className="py-10">
          <div className="w-full max-w-md">
            <ActivityFeed label="Comentarios del equipo" items={withPeople} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title="Llega un evento nuevo" note="Agregá uno: entra por arriba y recibe la luz." layout="stack"
        code={'setEvents((list) => [{ id: Date.now(), icon: Rocket, title: \'Se publicó una versión nueva\', time: \'ahora\' }, ...list])'}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-md gap-6">
            <div>
              <Button onClick={add}>Agregar un evento</Button>
            </div>
            <ActivityFeed label="Actividad en vivo" items={events} />
          </div>
        </Preview>
      </Section>

      <Section n="04" title="Textos largos y sin eventos" layout="stack"
        code={'<ActivityFeed label="Sin actividad" items={[]} />'}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-3xl gap-10 md:grid-cols-2">
            <ActivityFeed label="Con un texto largo" items={longText} />
            <ActivityFeed label="Sin actividad" items={[]} />
          </div>
        </Preview>
      </Section>

      <Section n="05" title="Cómo se comporta" layout="stack">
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
