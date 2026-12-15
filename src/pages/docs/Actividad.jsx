import { useState } from 'react'
import { CircleCheck, GitPullRequest, MessageSquare, Rocket, UserPlus } from 'lucide-react'
import { ActivityFeed, Button } from '../../ui.jsx'
import feedCode from '../../ui/ActivityFeed.jsx?raw'
import feedStyles from '../../ui/activityfeed.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const feedSource = feedCode + feedStyles

const withIcons = localized(() => ([
  { id: 1, icon: Rocket, title: d("Se publicó la versión 2.4"), text: d("Entraron las tablas con búsqueda y los gráficos nuevos."), time: 'hace 5 min' },
  { id: 2, icon: CircleCheck, title: d("Se cerró «Revisión de la agenda»"), time: 'hace 2 h' },
  { id: 3, icon: GitPullRequest, title: d("Ana abrió una propuesta de cambio"), text: d("Ordena las columnas por fecha de entrega."), time: 'ayer' },
  { id: 4, icon: UserPlus, title: d("Luis se sumó al equipo"), time: d("hace 3 días") },
]))

const withPeople = localized(() => ([
  { id: 1, avatar: { name: d("Ana Pérez") }, title: d("Ana Pérez comentó en «Rediseño del sitio»"), text: d("Falta la revisión final del menú."), time: 'hace 12 min' },
  { id: 2, avatar: { name: d("Luis Gómez") }, title: d("Luis Gómez subió 3 archivos"), time: 'hace 1 h' },
  { id: 3, avatar: { name: d("Marta Díaz") }, title: d("Marta Díaz asignó una tarea"), time: 'ayer' },
]))

const longText = localized(() => ([
  { id: 1, icon: MessageSquare, title: 'https://ejemplo.com/proyectos/rediseno-del-sitio-web/entregas/semana-48/archivos-adjuntos/version-final-revisada-por-el-equipo-de-diseno', text: d("Una dirección larga y sin espacios: se parte en lugar de ensanchar la lista."), time: 'hace 1 min' },
  { id: 2, icon: CircleCheck, title: d("Un evento corto"), time: 'hace 1 h' },
]))

const incoming = localized(() => ([
  [d("Se aprobó la entrega de «Panel de ventas»"), CircleCheck],
  [d("Marta dejó un comentario nuevo"), MessageSquare],
  [d("Se publicó una versión nueva"), Rocket],
]))

const behaviors = localized(() => ([
  [d("La mecha"), d("La luz está en lo último que pasó y se apaga hacia abajo, hacia lo viejo. El primer evento tiene el marcador encendido; los demás, apagados.")],
  [d("Un evento nuevo"), d("Si agregás un item arriba de la lista, entra deslizándose y recibe la luz con un destello; el que estaba encendido se apaga de a poco. Con `prefers-reduced-motion` aparece directo.")],
  [d("Marcadores"), d("Cada evento puede traer un `icon`, un `avatar` ({ name, src }) o nada: en ese caso el marcador es un punto.")],
  [d("Textos largos"), d("Los títulos y textos se parten, incluso una dirección larga sin espacios. La lista nunca se ensancha.")],
  [d("Sin eventos"), d("Con la lista vacía muestra \"Sin actividad todavía\" en lugar de dejar un hueco.")],
  [d("Accesibilidad"), d("Es una lista ordenada con nombre (`label`). Los marcadores son decorativos y el tiempo (\"hace 5 min\") se lee como parte de cada evento.")],
]))

export default function Actividad() {
  const [events, setEvents] = useState(withIcons())
  const [next, setNext] = useState(0)

  const add = () => {
    const [title, icon] = incoming()[next % incoming().length]
    setEvents((list) => [{ id: Date.now(), icon, title, time: d('ahora') }, ...list.map((e) => (e.time === d('ahora') ? { ...e, time: d("hace un momento") } : e))].slice(0, 6))
    setNext((n) => n + 1)
  }

  return (
    <>
      <PageHeader
        title={d("Actividad")}
        stamp={{ version: 'v1', name: 'actividad', file: 'src/ui/ (ActivityFeed.jsx + activityfeed.css)', source: feedSource }}
      >{d("Lo que fue pasando, con la luz en lo último y apagándose hacia lo viejo.")}</PageHeader>

      <Section n="01" title={d("Con íconos")} note={d("Lo más nuevo arriba.")} layout="stack"
        code={'<ActivityFeed\n  label="Actividad del proyecto"\n  items={[{ id: 1, icon: Rocket, title: \'Se publicó la versión 2.4\', time: \'hace 5 min\' }]}\n/>'}
      >
        <Preview className="py-10">
          <div className="w-full max-w-md">
            <ActivityFeed label={d("Actividad del proyecto")} items={withIcons()} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Con personas")} layout="stack"
        code={'<ActivityFeed label="Comentarios" items={[{ id: 1, avatar: { name: \'Ana Pérez\' }, title: \'Ana comentó\', time: \'hace 12 min\' }]} />'}
      >
        <Preview className="py-10">
          <div className="w-full max-w-md">
            <ActivityFeed label={d("Comentarios del equipo")} items={withPeople()} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Llega un evento nuevo")} note={d("Agregá uno: entra por arriba y recibe la luz.")} layout="stack"
        code={'setEvents((list) => [{ id: Date.now(), icon: Rocket, title: \'Se publicó una versión nueva\', time: \'ahora\' }, ...list])'}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-md gap-6">
            <div>
              <Button onClick={add}>{d("Agregar un evento")}</Button>
            </div>
            <ActivityFeed label={d("Actividad en vivo")} items={events} />
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("Textos largos y sin eventos")} layout="stack"
        code={'<ActivityFeed label="Sin actividad" items={[]} />'}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-3xl gap-10 md:grid-cols-2">
            <ActivityFeed label={d("Con un texto largo")} items={longText()} />
            <ActivityFeed label={d("Sin actividad")} items={[]} />
          </div>
        </Preview>
      </Section>

      <Section n="05" title={d("Cómo se comporta")} layout="stack">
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
