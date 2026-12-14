import { useEffect, useMemo, useState } from 'react'
import { CalendarClock, ChartLine, CircleCheck, Ellipsis, FileUp, FolderOpen, MessageSquare, Plus, Rocket, Search, SlidersHorizontal, UserPlus } from 'lucide-react'
import { ActivityFeed, AvatarGroup, Button, Combobox, CommandPalette, DonutChart, Kbd, LineChart, Popover, Progress, Segmented, Stat, Table } from '../../ui.jsx'
import { Sidebar, SidebarUser } from '../../nav/sidebar/Sidebar.jsx'
import { demoBrand, demoGroups, demoMark } from '../docs/sidebarDemo.jsx'

// Una pantalla completa hecha solo con componentes de Arclit. Sirve de ejemplo y, con una captura, de imagen del hero
// (la captura se regenera con `pnpm capture:hero`).

const team = {
  ana: { name: 'Ana Pérez', status: 'online' },
  luis: { name: 'Luis Gómez' },
  sofia: { name: 'Sofía Díaz', status: 'online' },
  marcos: { name: 'Marcos Ruiz' },
  ines: { name: 'Inés Vera' },
}

const projects = [
  { id: 1, name: 'Rediseño del sitio web', client: 'Casa Norte', people: [team.ana, team.luis, team.sofia], state: 'Vence mañana', lit: true, done: 86, due: '11 dic' },
  { id: 2, name: 'App de reservas', client: 'Parrilla Sur', people: [team.marcos, team.ines], state: 'En curso', done: 54, due: '19 dic' },
  { id: 3, name: 'Panel de ventas', client: 'Ferretería Rey', people: [team.luis, team.ana, team.marcos, team.ines], state: 'En revisión', done: 92, due: '15 dic' },
  { id: 4, name: 'Tienda en línea', client: 'Moda Sol', people: [team.sofia, team.ines], state: 'En curso', done: 31, due: '08 ene' },
  { id: 5, name: 'Identidad de marca', client: 'Café Faro', people: [team.sofia], state: 'En pausa', done: 18, due: '22 ene' },
  { id: 6, name: 'Campaña de verano', client: 'Moda Sol', people: [team.ana, team.sofia], state: 'En curso', done: 47, due: '29 ene' },
  { id: 7, name: 'Sistema de turnos', client: 'Clínica Alba', people: [team.luis, team.marcos], state: 'En revisión', done: 88, due: '17 dic' },
  { id: 8, name: 'Catálogo digital', client: 'Ferretería Rey', people: [team.ines], state: 'En curso', done: 63, due: '12 ene' },
  { id: 9, name: 'Portal de clientes', client: 'Estudio Brea', people: [team.marcos, team.ana, team.luis], state: 'En pausa', done: 25, due: '05 feb' },
  { id: 10, name: 'Manual de marca', client: 'Café Faro', people: [team.sofia, team.ines], state: 'En curso', done: 72, due: '14 ene' },
  { id: 11, name: 'App de pedidos', client: 'Parrilla Sur', people: [team.luis], state: 'En curso', done: 38, due: '26 ene' },
  { id: 12, name: 'Informe anual', client: 'Casa Norte', people: [team.ana], state: 'En revisión', done: 95, due: '18 dic' },
]

const columns = [
  {
    key: 'name',
    label: 'Proyecto',
    sortable: true,
    searchValue: (p) => p.name + ' ' + p.client,
    render: (p) => (
      <div className="grid">
        <span className="font-medium whitespace-nowrap text-white">{p.name}</span>
        <span className="text-[13px] text-muted">{p.client}</span>
      </div>
    ),
  },
  { key: 'people', label: 'Equipo', searchValue: () => '', render: (p) => <AvatarGroup label={`Equipo de ${p.name}`} size="sm" max={3} people={p.people} /> },
  {
    key: 'state',
    label: 'Estado',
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
    label: 'Avance',
    sortable: true,
    render: (p) => (
      <div className="flex items-center gap-3">
        <Progress value={p.done} label={`Avance de ${p.name}`} size="sm" className="w-20 [&_.progress-head]:sr-only" />
        <span className="w-9 font-mono text-[13px] text-white">{p.done}%</span>
      </div>
    ),
  },
  { key: 'due', label: 'Entrega', align: 'right', render: (p) => <span className="whitespace-nowrap">{p.due}</span> },
]

const clients = [...new Set(projects.map((p) => p.client))].sort().map((c) => ({ value: c, label: c }))

const progress = [41, 45, 50, 52, 58, 62, 64, 68].map((value, i) => ({ label: `Sem ${i + 1}`, value }))
const byState = [
  { label: 'En curso', value: 6 },
  { label: 'En revisión', value: 3 },
  { label: 'En pausa', value: 2 },
  { label: 'Por vencer', value: 1 },
]
const activity = [
  { id: 1, icon: Rocket, title: 'Se publicó «Panel de ventas»', text: 'Entró a revisión con Ferretería Rey.', time: 'hace 12 min' },
  { id: 2, icon: MessageSquare, title: 'Sofía comentó en «Rediseño del sitio web»', time: 'hace 1 h' },
  { id: 3, icon: CircleCheck, title: 'Se cerró «Informe anual»', time: 'hace 3 h' },
  { id: 4, icon: FileUp, title: 'Luis subió 3 archivos', time: 'ayer' },
  { id: 5, icon: UserPlus, title: 'Inés se sumó a «Catálogo digital»', time: 'ayer' },
]

// El molde de las tarjetas de esta pantalla (el mismo de Ajustes).
const panel = 'min-w-0 rounded-[14px] bg-surface p-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]'

export default function Tablero() {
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
        heading: 'Ir a',
        items: demoGroups.flatMap((g) => g.items).map((i) => ({ id: i.id, label: i.label, icon: i.icon, onSelect: () => setItem(i.id) })),
      },
      { heading: 'Acciones', items: [{ id: 'new', label: 'Nuevo proyecto', icon: Plus, shortcut: ['N'] }] },
    ],
    [],
  )

  return (
    <div data-example className="flex min-h-screen gap-4 p-4">
      <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] shrink-0 lg:block">
        <Sidebar
          label="Menú principal"
          mark={demoMark}
          brand={demoBrand}
          groups={demoGroups}
          value={item}
          onChange={setItem}
          className="!rounded-[14px]"
          footer={<SidebarUser name="Agustín Sosa" role="Administrador" onClick={() => {}} />}
        />
      </aside>

      <main className="grid min-w-0 flex-1 content-start gap-6 py-2">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="m-0 text-2xl font-semibold tracking-tight text-white">Proyectos</h1>
            <p className="mt-1 text-[15px] text-muted">12 activos · 3 con entrega esta semana</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="off" shape="rect" size="sm" onClick={() => setSearching(true)}>
              <Search size={15} />
              Buscar…
              <Kbd keys={['Ctrl', 'K']} />
            </Button>
            <Segmented
              label="Período"
              size="sm"
              value={range}
              onChange={setRange}
              options={[
                { value: 'semana', label: 'Semana' },
                { value: 'mes', label: 'Mes' },
                { value: 'trimestre', label: 'Trimestre' },
              ]}
            />
            <Button shape="rect" size="sm">
              <Plus size={16} />
              Nuevo proyecto
            </Button>
          </div>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="En curso" value="12" delta="+2" icon={FolderOpen} trend={[6, 7, 7, 9, 8, 10, 12]} trendLabel="Subió de 6 a 12 proyectos en siete semanas" />
          <Stat label="Entregas esta semana" value="3" hint="Una vence mañana" icon={CalendarClock} featured trend={[1, 2, 2, 4, 3, 2, 3]} />
          <Stat label="Avance general" value="68%" delta="+6%" icon={ChartLine} trend={[41, 45, 50, 52, 58, 62, 68]} />
        </div>

        <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <section className={panel} aria-label="Avance del equipo">
            <h2 className="m-0 text-[15px] font-semibold text-white">Avance del equipo</h2>
            <p className="mt-0.5 mb-4 text-sm text-muted">Últimas ocho semanas</p>
            <LineChart data={progress} label="Avance general por semana" format={(v) => `${v}%`} height={170} />
          </section>
          <section className={panel} aria-label="Proyectos por estado">
            <h2 className="m-0 text-[15px] font-semibold text-white">Proyectos por estado</h2>
            <p className="mt-0.5 mb-4 text-sm text-muted">12 activos</p>
            <DonutChart data={byState} label="Proyectos por estado" centerValue="12" centerLabel="activos" height={136} />
          </section>
        </div>

        <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_19rem]">
          <Table
            label="Proyectos"
            title="Proyectos activos"
            description="Ordenados por fecha de entrega"
            search="Buscar proyecto…"
            pageSize={5}
            toolbar={
              <Popover
                label="Filtros"
                placement="bottom-end"
                trigger={(p) => (
                  <Button variant="off" shape="rect" size="sm" {...p}>
                    <SlidersHorizontal size={15} />
                    Filtros
                  </Button>
                )}
              >
                <div className="grid w-64 gap-4">
                  <Combobox label="Cliente" options={clients} value={client} onChange={setClient} placeholder="Todos" />
                  <Segmented
                    label="Estado"
                    size="sm"
                    value={state}
                    onChange={setState}
                    options={[
                      { value: 'todos', label: 'Todos' },
                      { value: 'curso', label: 'En curso' },
                      { value: 'revision', label: 'Revisión' },
                    ]}
                  />
                </div>
              </Popover>
            }
            columns={columns}
            rows={projects}
            rowActions={(p) => (
              <Button variant="ghost" shape="circle" size="xs" aria-label={`Más acciones de ${p.name}`}>
                <Ellipsis size={16} />
              </Button>
            )}
          />
          <section className={panel} aria-label="Actividad">
            <h2 className="m-0 text-[15px] font-semibold text-white">Actividad</h2>
            <p className="mt-0.5 mb-5 text-sm text-muted">Lo último, arriba</p>
            <ActivityFeed label="Actividad del equipo" items={activity} />
          </section>
        </div>

        <CommandPalette open={searching} onClose={() => setSearching(false)} groups={paletteGroups} label="Buscar en el tablero" />
      </main>
    </div>
  )
}
