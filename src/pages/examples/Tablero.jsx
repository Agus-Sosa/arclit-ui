import { useState } from 'react'
import { CalendarClock, ChartLine, Ellipsis, FolderOpen, Plus, SlidersHorizontal } from 'lucide-react'
import { Alert, AvatarGroup, Button, Calendar, Progress, Segmented, Stat, Table } from '../../ui.jsx'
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

export default function Tablero() {
  const [item, setItem] = useState('proyectos')
  const [range, setRange] = useState('mes')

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

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_19rem]">
          <Table
            label="Proyectos"
            title="Proyectos activos"
            description="Ordenados por fecha de entrega"
            search="Buscar proyecto…"
            pageSize={5}
            toolbar={
              <Button variant="off" shape="rect" size="sm">
                <SlidersHorizontal size={15} />
                Filtros
              </Button>
            }
            columns={columns}
            rows={projects}
            rowActions={(p) => (
              <Button variant="ghost" shape="circle" size="xs" aria-label={`Más acciones de ${p.name}`}>
                <Ellipsis size={16} />
              </Button>
            )}
          />
          <div className="grid gap-4">
            <Calendar defaultValue={new Date(2026, 11, 10)} />
            <Alert tone="lit" title="Rediseño del sitio web">Vence mañana. Falta la revisión final.</Alert>
          </div>
        </div>
      </main>
    </div>
  )
}
