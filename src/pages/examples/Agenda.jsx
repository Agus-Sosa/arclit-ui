import { useEffect, useMemo, useState } from 'react'
import { CalendarPlus, CircleCheck, Ellipsis, Plus, Search, UserRoundPlus, X } from 'lucide-react'
import { Alert, Avatar, Badge, Button, Calendar, Checkbox, Combobox, CommandPalette, EmptyState, Kbd, Popover, Segmented, Table } from '../../ui.jsx'
import Navbar from '../../nav/navbar/Navbar.jsx'
import LanguageSwitch from '../LanguageSwitch.jsx'
import { useSiteLanguage } from '../SiteLanguage.jsx'
import { exampleText } from './text.js'

// Una agenda de turnos hecha solo con componentes de Arclit. Sirve de ejemplo y, con una captura, de imagen de la
// sección de ejemplos de la portada (la captura se regenera con `pnpm capture:hero agenda`).

const proIds = ['paz', 'rey', 'ferrer']
// Los pacientes que no tienen turno hoy (los nombres no se traducen).
const extraPatients = ['Ramiro Quiroga', 'Julieta Páez', 'Nicolás Vega']

const buildTurns = (A) => A.turns.map(([time, client, service, pro, state], i) => ({ id: i + 1, time, client, service, pro, state, lit: i === 2 }))

const buildColumns = (A) => [
  { key: 'time', label: A.columns.time, sortable: true, render: (t) => <span className="font-mono text-[13px] text-white">{t.time}</span> },
  {
    key: 'client',
    label: A.columns.patient,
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
  { key: 'pro', label: A.columns.pro, render: (t) => <span className="whitespace-nowrap">{t.pro}</span> },
  {
    key: 'state',
    label: A.columns.state,
    render: (t) => (
      <Badge tone={t.lit ? 'lit' : 'neutral'} dot={t.lit}>
        {t.state}
      </Badge>
    ),
  },
]

export default function Agenda() {
  const { locale } = useSiteLanguage()
  const A = exampleText[locale].agenda
  const turns = useMemo(() => buildTurns(A), [A])
  const columns = useMemo(() => buildColumns(A), [A])
  const patients = [...turns.map((t) => t.client), ...extraPatients].map((name) => ({ value: name, label: name }))
  const pros = proIds.map((value, i) => ({ value, label: A.pros[i] }))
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
      { heading: A.patients, items: turns.map((t) => ({ id: 'p' + t.id, label: t.client, hint: t.time, icon: UserRoundPlus })) },
      {
        heading: A.actions,
        items: [
          { id: 'new', label: A.newTurn, icon: CalendarPlus, shortcut: ['N'] },
          { id: 'week', label: A.viewWeek, icon: Plus },
        ],
      },
    ],
    [A, turns],
  )

  return (
    <div data-example className="min-h-screen">
      <div className="mx-auto max-w-6xl px-6 pt-4 pb-10">
        <Navbar
          label={A.label}
          value={page}
          onChange={setPage}
          brand={
            <span className="text-lg font-semibold tracking-tight text-white">
              {A.brand}<span className="text-glow">.</span>
            </span>
          }
          items={[
            { id: 'agenda', label: A.nav[0] },
            { id: 'pacientes', label: A.nav[1] },
            { id: 'informes', label: A.nav[2] },
            { id: 'ajustes', label: A.nav[3] },
          ]}
          actions={
            <>
              {/* En pantallas chicas el selector va dentro del menú (en la barra no entra). */}
              <span className="hidden sm:inline-flex">
                <LanguageSwitch />
              </span>
              <Button variant="off" shape="rect" size="sm" aria-label={A.goToLabel} onClick={() => setSearching(true)}>
                <Search size={15} />
                <span className="hidden sm:inline">{A.goTo}</span>
                <span className="hidden sm:inline-flex">
                  <Kbd keys={['Ctrl', 'K']} />
                </span>
              </Button>
              <Avatar name="Agustín Sosa" size="sm" status="online" />
            </>
          }
          menuActions={<LanguageSwitch align="start" />}
        />

        <header className="flex flex-wrap items-center justify-between gap-4 pt-12 pb-8">
          <div>
            <h1 className="m-0 text-3xl font-semibold tracking-tight text-white">{A.date}</h1>
            <p className="mt-1.5 text-[15px] text-muted">{A.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Segmented
              label={A.view}
              size="sm"
              value={view}
              onChange={setView}
              options={[
                { value: 'dia', label: A.views[0] },
                { value: 'semana', label: A.views[1] },
                { value: 'mes', label: A.views[2] },
              ]}
            />
            <Popover
              label={A.newTurn}
              placement="bottom-end"
              trigger={(p) => (
                <Button shape="rect" size="sm" {...p}>
                  <Plus size={16} />
                  {A.newTurn}
                </Button>
              )}
            >
              <div className="grid w-72 gap-4">
                <Combobox label={A.patient} options={patients} value={patient} onChange={setPatient} placeholder={A.searchPatient} />
                <Combobox label={A.professional} options={pros} value={pro} onChange={setPro} />
                <Button shape="rect" size="sm">
                  {A.book}
                </Button>
              </div>
            </Popover>
          </div>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
          <div className="grid gap-5">
            <Calendar defaultValue={new Date(2026, 11, 10)} />
            <div className="rounded-[14px] bg-surface shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]">
              <p className="m-0 px-5 pt-5 text-sm font-semibold text-white">{A.waiting}</p>
              <EmptyState icon={CalendarPlus} title={A.nobody} action={<Button shape="rect" size="sm">{A.addPatient}</Button>}>
                {A.waitingText}
              </EmptyState>
            </div>
            <div className="grid gap-3 rounded-[14px] bg-surface p-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]">
              <p className="m-0 text-sm font-semibold text-white">{A.professionals}</p>
              <Checkbox defaultChecked>{A.pros[0]}</Checkbox>
              <Checkbox defaultChecked>{A.pros[1]}</Checkbox>
              <Checkbox>{A.pros[2]}</Checkbox>
            </div>
          </div>

          <div className="grid gap-5">
            <Alert tone="lit" title={A.alertTitle}>
              {A.alertText}
            </Alert>
            <Table
              label={A.tableLabel}
              title={A.tableLabel}
              description={A.tableDescription}
              search={A.tableSearch}
              selectable
              selected={chosen}
              onSelectedChange={setChosen}
              rowLabel={(t) => t.client}
              bulkActions={
                <>
                  <Button variant="off" shape="rect" size="sm">
                    <CircleCheck size={15} />
                    {A.confirm}
                  </Button>
                  <Button variant="off" shape="rect" size="sm">
                    <X size={15} />
                    {A.cancelTurns}
                  </Button>
                </>
              }
              columns={columns}
              rows={turns}
              defaultSort={{ key: 'time', dir: 'asc' }}
              rowActions={(t) => (
                <Button variant="ghost" shape="circle" size="xs" aria-label={A.moreOf(t.client)}>
                  <Ellipsis size={16} />
                </Button>
              )}
              pageSize={8}
            />
          </div>
        </div>
      </div>
      <CommandPalette open={searching} onClose={() => setSearching(false)} groups={paletteGroups} label={A.paletteLabel} />
    </div>
  )
}
