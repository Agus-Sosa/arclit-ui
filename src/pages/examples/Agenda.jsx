import { useEffect, useMemo, useState } from 'react'
import { CalendarPlus, CircleCheck, Ellipsis, Plus, Search, UserRoundPlus, X } from 'lucide-react'
import { Alert, Avatar, Badge, Button, Calendar, Checkbox, Combobox, CommandPalette, EmptyState, Kbd, Popover, Segmented, Table } from '../../ui.jsx'
import Navbar from '../../nav/navbar/Navbar.jsx'

// Una agenda de turnos hecha solo con componentes de Arclit. Sirve de ejemplo y, con una captura, de imagen de la
// sección de ejemplos de la portada (la captura se regenera con `pnpm capture:hero agenda`).

const turns = [
  { id: 1, time: '09:00', client: 'Lucía Fernández', service: 'Consulta inicial', pro: 'Dra. Paz', state: 'Confirmado' },
  { id: 2, time: '10:30', client: 'Martín Ibarra', service: 'Control mensual', pro: 'Dr. Rey', state: 'Confirmado' },
  { id: 3, time: '11:15', client: 'Camila Soto', service: 'Estudio completo', pro: 'Dra. Paz', state: 'En sala', lit: true },
  { id: 4, time: '12:00', client: 'Tomás Acuña', service: 'Consulta inicial', pro: 'Dr. Rey', state: 'Pendiente' },
  { id: 5, time: '15:30', client: 'Valentina Ríos', service: 'Control mensual', pro: 'Dra. Paz', state: 'Pendiente' },
]

const patients = [...turns.map((t) => t.client), 'Ramiro Quiroga', 'Julieta Páez', 'Nicolás Vega'].map((name) => ({ value: name, label: name }))
const pros = [
  { value: 'paz', label: 'Dra. Paz' },
  { value: 'rey', label: 'Dr. Rey' },
  { value: 'ferrer', label: 'Lic. Ferrer' },
]

const columns = [
  { key: 'time', label: 'Hora', sortable: true, render: (t) => <span className="font-mono text-[13px] text-white">{t.time}</span> },
  {
    key: 'client',
    label: 'Paciente',
    primary: true,
    searchValue: (t) => t.client + ' ' + t.service,
    render: (t) => (
      <div className="flex items-center gap-3">
        <Avatar name={t.client} size="sm" />
        <div className="grid">
          <span className="font-medium whitespace-nowrap text-white">{t.client}</span>
          <span className="text-[13px] whitespace-nowrap text-muted">{t.service}</span>
        </div>
      </div>
    ),
  },
  { key: 'pro', label: 'Profesional', render: (t) => <span className="whitespace-nowrap">{t.pro}</span> },
  {
    key: 'state',
    label: 'Estado',
    render: (t) => (
      <Badge tone={t.lit ? 'lit' : 'neutral'} dot={t.lit}>
        {t.state}
      </Badge>
    ),
  },
]

export default function Agenda() {
  const [page, setPage] = useState('agenda')
  const [view, setView] = useState('dia')
  const [chosen, setChosen] = useState(() => new Set())
  const [searching, setSearching] = useState(false)
  const [patient, setPatient] = useState(null)
  const [pro, setPro] = useState('paz')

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
      { heading: 'Pacientes', items: turns.map((t) => ({ id: 'p' + t.id, label: t.client, hint: t.time, icon: UserRoundPlus })) },
      {
        heading: 'Acciones',
        items: [
          { id: 'new', label: 'Nuevo turno', icon: CalendarPlus, shortcut: ['N'] },
          { id: 'week', label: 'Ver la semana', icon: Plus },
        ],
      },
    ],
    [],
  )

  return (
    <div data-example className="min-h-screen">
      <div className="mx-auto max-w-6xl px-6 pt-4 pb-10">
        <Navbar
          label="Turnos"
          value={page}
          onChange={setPage}
          brand={
            <span className="text-lg font-semibold tracking-tight text-white">
              turnos<span className="text-glow">.</span>
            </span>
          }
          items={[
            { id: 'agenda', label: 'Agenda' },
            { id: 'pacientes', label: 'Pacientes' },
            { id: 'informes', label: 'Informes' },
            { id: 'ajustes', label: 'Ajustes' },
          ]}
          actions={
            <>
              <Button variant="off" shape="rect" size="sm" aria-label="Ir a… (Ctrl K)" onClick={() => setSearching(true)}>
                <Search size={15} />
                <span className="hidden sm:inline">Ir a…</span>
                <span className="hidden sm:inline-flex">
                  <Kbd keys={['Ctrl', 'K']} />
                </span>
              </Button>
              <Avatar name="Agustín Sosa" size="sm" status="online" />
            </>
          }
        />

        <header className="flex flex-wrap items-center justify-between gap-4 pt-12 pb-8">
          <div>
            <h1 className="m-0 text-3xl font-semibold tracking-tight text-white">Jueves 10 de diciembre</h1>
            <p className="mt-1.5 text-[15px] text-muted">5 turnos hoy · 1 en sala</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Segmented
              label="Vista"
              size="sm"
              value={view}
              onChange={setView}
              options={[
                { value: 'dia', label: 'Día' },
                { value: 'semana', label: 'Semana' },
                { value: 'mes', label: 'Mes' },
              ]}
            />
            <Popover
              label="Nuevo turno"
              placement="bottom-end"
              trigger={(p) => (
                <Button shape="rect" size="sm" {...p}>
                  <Plus size={16} />
                  Nuevo turno
                </Button>
              )}
            >
              <div className="grid w-72 gap-4">
                <Combobox label="Paciente" options={patients} value={patient} onChange={setPatient} placeholder="Buscar paciente" />
                <Combobox label="Profesional" options={pros} value={pro} onChange={setPro} />
                <Button shape="rect" size="sm">
                  Reservar a las 16:30
                </Button>
              </div>
            </Popover>
          </div>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
          <div className="grid gap-5">
            <Calendar defaultValue={new Date(2026, 11, 10)} />
            <div className="rounded-[14px] bg-surface shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]">
              <p className="m-0 px-5 pt-5 text-sm font-semibold text-white">Lista de espera</p>
              <EmptyState icon={CalendarPlus} title="Nadie en lista de espera" action={<Button shape="rect" size="sm">Agregar paciente</Button>}>
                Si se libera un horario, lo vas a ver acá.
              </EmptyState>
            </div>
            <div className="grid gap-3 rounded-[14px] bg-surface p-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]">
              <p className="m-0 text-sm font-semibold text-white">Profesionales</p>
              <Checkbox defaultChecked>Dra. Paz</Checkbox>
              <Checkbox defaultChecked>Dr. Rey</Checkbox>
              <Checkbox>Lic. Ferrer</Checkbox>
            </div>
          </div>

          <div className="grid gap-5">
            <Alert tone="lit" title="Camila Soto está en sala">
              Su turno de las 11:15 con la Dra. Paz puede empezar.
            </Alert>
            <Table
              label="Turnos de hoy"
              title="Turnos de hoy"
              description="Ordenados por hora"
              search="Buscar paciente…"
              selectable
              selected={chosen}
              onSelectedChange={setChosen}
              rowLabel={(t) => t.client}
              bulkActions={
                <>
                  <Button variant="off" shape="rect" size="sm">
                    <CircleCheck size={15} />
                    Confirmar
                  </Button>
                  <Button variant="off" shape="rect" size="sm">
                    <X size={15} />
                    Cancelar turnos
                  </Button>
                </>
              }
              columns={columns}
              rows={turns}
              defaultSort={{ key: 'time', dir: 'asc' }}
              rowActions={(t) => (
                <Button variant="ghost" shape="circle" size="xs" aria-label={'Más acciones de ' + t.client}>
                  <Ellipsis size={16} />
                </Button>
              )}
              pageSize={8}
            />
          </div>
        </div>
      </div>
      <CommandPalette open={searching} onClose={() => setSearching(false)} groups={paletteGroups} label="Ir a un paciente o una acción" />
    </div>
  )
}
