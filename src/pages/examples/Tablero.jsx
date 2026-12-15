import { useEffect, useMemo, useState } from 'react'
import { CalendarClock, ChartLine, CircleCheck, Ellipsis, FileUp, FolderOpen, MessageSquare, Plus, Rocket, Search, SlidersHorizontal, UserPlus } from 'lucide-react'
import { ActivityFeed, AvatarGroup, Button, Combobox, CommandPalette, DonutChart, Kbd, LineChart, Popover, Progress, Segmented, Stat, Table } from '../../ui.jsx'
import { Sidebar, SidebarUser } from '../../nav/sidebar/Sidebar.jsx'
import { demoBrand, demoGroups, demoMark } from '../docs/sidebarDemo.jsx'
import LanguageSwitch from '../LanguageSwitch.jsx'
import { useSiteLanguage } from '../SiteLanguage.jsx'
import { exampleText } from './text.js'

// Una pantalla completa hecha solo con componentes de Arclit. Sirve de ejemplo y, con una captura, de imagen del hero
// (la captura se regenera con `pnpm capture:hero`).

const team = {
  ana: { name: 'Ana Pérez', status: 'online' },
  luis: { name: 'Luis Gómez' },
  sofia: { name: 'Sofía Díaz', status: 'online' },
  marcos: { name: 'Marcos Ruiz' },
  ines: { name: 'Inés Vera' },
}

// Quién trabaja en cada proyecto, por posición (los nombres, estado y fecha salen de text.js).
const peopleOf = [
  [team.ana, team.luis, team.sofia], [team.marcos, team.ines], [team.luis, team.ana, team.marcos, team.ines], [team.sofia, team.ines],
  [team.sofia], [team.ana, team.sofia], [team.luis, team.marcos], [team.ines], [team.marcos, team.ana, team.luis], [team.sofia, team.ines],
  [team.luis], [team.ana],
]
const doneOf = [86, 54, 92, 31, 18, 47, 88, 63, 25, 72, 38, 95]
const progressValues = [41, 45, 50, 52, 58, 62, 64, 68]
const byStateValues = [6, 3, 2, 1]
const activityIcons = [Rocket, MessageSquare, CircleCheck, FileUp, UserPlus]

const buildProjects = (T) =>
  T.projects.map(([name, client, state, due], i) => ({ id: i + 1, name, client, state, due, people: peopleOf[i], done: doneOf[i], lit: i === 0 }))

const buildColumns = (T) => [
  {
    key: 'name',
    label: T.columns.project,
    sortable: true,
    searchValue: (p) => p.name + ' ' + p.client,
    render: (p) => (
      <div className="grid">
        <span className="font-medium whitespace-nowrap text-white">{p.name}</span>
        <span className="text-[13px] text-muted">{p.client}</span>
      </div>
    ),
  },
  { key: 'people', label: T.columns.team, searchValue: () => '', render: (p) => <AvatarGroup label={T.teamOf(p.name)} size="sm" max={3} people={p.people} /> },
  {
    key: 'state',
    label: T.columns.state,
    render: (p) => (
      <span className={`inline-flex items-center gap-2 whitespace-nowrap ${p.lit ? 'font-medium text-white' : 'text-muted'}`}>
        <span
          aria-hidden="true"
          className={`size-2 rounded-full ${p.lit ? 'bg-glow shadow-[0_0_10px_rgb(var(--glow))]' : 'bg-white/25'}`}
        />
        {p.state}
      </span>
    ),
  },
  {
    key: 'done',
    label: T.columns.progress,
    sortable: true,
    render: (p) => (
      <div className="flex items-center gap-3">
        <Progress value={p.done} label={T.progressOf(p.name)} size="sm" className="w-20 [&_.progress-head]:sr-only" />
        <span className="w-9 font-mono text-[13px] text-white">{p.done}%</span>
      </div>
    ),
  },
  { key: 'due', label: T.columns.due, align: 'right', render: (p) => <span className="whitespace-nowrap">{p.due}</span> },
]

// El molde de las tarjetas de esta pantalla (el mismo de Ajustes).
const panel = 'min-w-0 rounded-[14px] bg-surface p-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]'

export default function Tablero() {
  const { locale } = useSiteLanguage()
  const T = exampleText[locale].tablero
  const projects = useMemo(() => buildProjects(T), [T])
  const columns = useMemo(() => buildColumns(T), [T])
  const clients = useMemo(() => [...new Set(projects.map((p) => p.client))].sort().map((c) => ({ value: c, label: c })), [projects])
  const progress = progressValues.map((value, i) => ({ label: T.week(i + 1), value }))
  const byState = byStateValues.map((value, i) => ({ label: T.byState[i], value }))
  const activity = T.activity.map(([title, text, time], i) => ({ id: i + 1, icon: activityIcons[i], title, text: text || undefined, time }))
  const sidebarGroups = demoGroups().map((g) => ({ ...g, title: g.title ? T.more : undefined, items: g.items.map((i) => ({ ...i, label: T.nav[i.id] })) }))
  const [item, setItem] = useState('proyectos')
  const [range, setRange] = useState('mes')
  const [searching, setSearching] = useState(false)
  const [client, setClient] = useState(null)
  const [state, setState] = useState('todos')

  // Ctrl K (o Cmd K) abre la paleta.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearching(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const paletteGroups = useMemo(
    () => [
      {
        heading: T.goTo,
        items: sidebarGroups.flatMap((g) => g.items).map((i) => ({ id: i.id, label: i.label, icon: i.icon, onSelect: () => setItem(i.id) })),
      },
      { heading: T.actions, items: [{ id: 'new', label: T.newProject, icon: Plus, shortcut: ['N'] }] },
    ],
    [T],
  )

  return (
    <div data-example className="flex min-h-screen gap-4 p-4">
      <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] shrink-0 lg:block">
        <Sidebar
          label={T.sidebar}
          mark={demoMark}
          brand={demoBrand}
          groups={sidebarGroups}
          value={item}
          onChange={setItem}
          className="!rounded-[14px]"
          footer={<SidebarUser name="Agustín Sosa" role={T.role} onClick={() => {}} />}
        />
      </aside>

      <main className="grid min-w-0 flex-1 content-start gap-6 py-2">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="m-0 text-2xl font-semibold tracking-tight text-white">{T.title}</h1>
            <p className="mt-1 text-[15px] text-muted">{T.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitch />
            <Button variant="off" shape="rect" size="sm" onClick={() => setSearching(true)}>
              <Search size={15} />
              {T.search}
              <Kbd keys={['Ctrl', 'K']} />
            </Button>
            <Segmented
              label={T.period}
              size="sm"
              value={range}
              onChange={setRange}
              options={[
                { value: 'semana', label: T.periods[0] },
                { value: 'mes', label: T.periods[1] },
                { value: 'trimestre', label: T.periods[2] },
              ]}
            />
            <Button shape="rect" size="sm">
              <Plus size={16} />
              {T.newProject}
            </Button>
          </div>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label={T.stats[0][0]} value={T.stats[0][1]} delta={T.stats[0][2]} icon={FolderOpen} trend={[6, 7, 7, 9, 8, 10, 12]} trendLabel={T.trendLabel} />
          <Stat label={T.stats[1][0]} value={T.stats[1][1]} hint={T.stats[1][2]} icon={CalendarClock} featured trend={[1, 2, 2, 4, 3, 2, 3]} />
          <Stat label={T.stats[2][0]} value={T.stats[2][1]} delta={T.stats[2][2]} icon={ChartLine} trend={[41, 45, 50, 52, 58, 62, 68]} />
        </div>

        <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <section className={panel} aria-label={T.progressTitle}>
            <h2 className="m-0 text-[15px] font-semibold text-white">{T.progressTitle}</h2>
            <p className="mt-0.5 mb-4 text-sm text-muted">{T.progressSub}</p>
            <LineChart data={progress} label={T.progressLabel} format={(v) => `${v}%`} height={170} />
          </section>
          <section className={panel} aria-label={T.stateTitle}>
            <h2 className="m-0 text-[15px] font-semibold text-white">{T.stateTitle}</h2>
            <p className="mt-0.5 mb-4 text-sm text-muted">{T.stateSub}</p>
            <DonutChart data={byState} label={T.stateLabel} centerValue="12" centerLabel={T.active} height={136} />
          </section>
        </div>

        <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_19rem]">
          <Table
            label={T.tableLabel}
            title={T.tableTitle}
            description={T.tableDescription}
            search={T.tableSearch}
            pageSize={5}
            toolbar={
              <Popover
                label={T.filters}
                placement="bottom-end"
                trigger={(p) => (
                  <Button variant="off" shape="rect" size="sm" {...p}>
                    <SlidersHorizontal size={15} />
                    {T.filters}
                  </Button>
                )}
              >
                <div className="grid w-64 gap-4">
                  <Combobox label={T.client} options={clients} value={client} onChange={setClient} placeholder={T.all} />
                  <Segmented
                    label={T.stateLabel}
                    size="sm"
                    value={state}
                    onChange={setState}
                    options={[
                      { value: 'todos', label: T.filterStates[0] },
                      { value: 'curso', label: T.filterStates[1] },
                      { value: 'revision', label: T.filterStates[2] },
                    ]}
                  />
                </div>
              </Popover>
            }
            columns={columns}
            rows={projects}
            rowActions={(p) => (
              <Button variant="ghost" shape="circle" size="xs" aria-label={T.moreOf(p.name)}>
                <Ellipsis size={16} />
              </Button>
            )}
          />
          <section className={panel} aria-label={T.activityTitle}>
            <h2 className="m-0 text-[15px] font-semibold text-white">{T.activityTitle}</h2>
            <p className="mt-0.5 mb-5 text-sm text-muted">{T.activitySub}</p>
            <ActivityFeed label={T.activityLabel} items={activity} />
          </section>
        </div>

        <CommandPalette open={searching} onClose={() => setSearching(false)} groups={paletteGroups} label={T.paletteLabel} />
      </main>
    </div>
  )
}
