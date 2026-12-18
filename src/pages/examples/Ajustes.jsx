import { useState } from 'react'
import { BellRing, CreditCard, KeyRound, Shield, TriangleAlert, UserRound } from 'lucide-react'
import { Avatar, Badge, Button, Combobox, ConfirmModal, Divider, EmptyState, Field, NumberField, Popover, Progress, RadioGroup, Segmented, Select, Slider, Switch, Textarea, Tooltip, useToast } from '../../ui.jsx'
import { Sidebar, SidebarUser } from '../../nav/sidebar/Sidebar.jsx'
import { demoBrand, demoMark } from '../docs/sidebarDemo.jsx'
import { useSiteLanguage } from '../SiteLanguage.jsx'
import { exampleText } from './text.js'

// Una pantalla de ajustes de cuenta hecha solo con componentes de Arclit. Sirve de ejemplo y, con una captura, de
// imagen de la sección de ejemplos de la portada (la captura se regenera con `pnpm capture:hero ajustes`).

const navIcons = [UserRound, BellRing, Shield, CreditCard]
const navIds = ['perfil', 'notificaciones', 'seguridad', 'facturacion']
const zoneIds = ['ba', 'sp', 'scl', 'bog', 'lim', 'mx', 'ny', 'la', 'lis', 'mad', 'ber', 'rom']
// El idioma de la lista es el de toda la página: elegirlo cambia el texto del ejemplo.
const languages = [
  { value: 'es', label: 'Español' },
  { value: 'en', label: 'English' },
]

function Card({ title, description, children }) {
  return (
    <section className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 rounded-[14px] bg-surface p-6 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]">
      <header>
        <h2 className="m-0 text-[17px] font-semibold text-white">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </header>
      {children}
    </section>
  )
}

function Row({ title, text, children }) {
  return (
    <div className="flex items-center justify-between gap-6">
      <div>
        <p className="m-0 text-[15px] font-medium text-white">{title}</p>
        <p className="mt-0.5 text-sm text-muted">{text}</p>
      </div>
      {children}
    </div>
  )
}

export default function Ajustes() {
  const { locale, setLocale } = useSiteLanguage()
  const T = exampleText[locale].ajustes
  const groups = [{ items: navIds.map((id, i) => ({ id, label: T.nav[i], icon: navIcons[i] })) }]
  const zones = zoneIds.map((value, i) => ({ value, label: T.zones[i] }))
  const [item, setItem] = useState('perfil')
  const [tab, setTab] = useState('general')
  const { toast } = useToast()
  const [frequency, setFrequency] = useState('dia')
  const [idle, setIdle] = useState(30)
  const [attempts, setAttempts] = useState(5)
  const [deleting, setDeleting] = useState(false)

  return (
    <div data-example className="flex min-h-screen gap-4 p-4">
      <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] shrink-0 lg:block">
        <Sidebar
          label={T.sidebar}
          mark={demoMark}
          brand={demoBrand}
          groups={groups}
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
          <Segmented
            label={T.section}
            size="sm"
            value={tab}
            onChange={setTab}
            options={[
              { value: 'general', label: T.sections[0] },
              { value: 'equipo', label: T.sections[1] },
              { value: 'avanzado', label: T.sections[2] },
            ]}
          />
        </header>

        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="grid gap-5">
            <Card title={T.profile} description={T.profileSub}>
              <div className="flex items-center gap-4">
                <Avatar name="Agustín Sosa" size="lg" status="online" />
                <div className="flex flex-wrap gap-2">
                  <Button variant="off" shape="rect" size="sm">
                    {T.changePhoto}
                  </Button>
                  <Tooltip label={T.removeTip} side="bottom">
                    <Button variant="ghost" shape="rect" size="sm">
                      {T.remove}
                    </Button>
                  </Tooltip>
                </div>
              </div>
              <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
                <Field label={T.name} defaultValue="Agustín Sosa" />
                <Field label={T.email} type="email" defaultValue="agus@estudio.com" />
                <Select label={T.language} options={languages} value={locale} onChange={setLocale} />
                <Combobox label={T.zone} options={zones} defaultValue="ba" />
              </div>
              <Textarea label={T.about} rows={3} defaultValue={T.aboutText} />
              <div className="flex justify-end gap-3">
                <Button variant="off" shape="rect">
                  {T.discard}
                </Button>
                <Button shape="rect" onClick={() => toast({ title: T.saved, description: T.savedText, tone: 'lit' })}>{T.save}</Button>
              </div>
            </Card>
              <Card title={T.keys} description={T.keysSub}>
                <EmptyState icon={KeyRound} title={T.noKeys} action={<Button shape="rect" size="sm">{T.createKey}</Button>} className="!py-4">
                  {T.keysText}
                </EmptyState>
              </Card>
            <Card title={T.securityTitle} description={T.securitySub}>
              <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                <Slider label={T.idle} min={5} max={60} step={5} value={idle} onChange={setIdle} format={T.minutes} />
                <NumberField label={T.attempts} min={3} max={10} value={attempts} onChange={setAttempts} className="sm:w-40" />
              </div>
              <Divider />
              <div data-tone="danger">
                <Row title={T.deleteTitle} text={T.deleteText}>
                  <Button variant="off" shape="rect" size="sm" onClick={() => setDeleting(true)}>
                    {T.deleteAction}
                  </Button>
                </Row>
              </div>
            </Card>
          </div>

          <div className="grid gap-5">
            <Card title={T.notifications} description={T.notificationsSub}>
              <div className="grid gap-5">
                <Row title={T.rows[0][0]} text={T.rows[0][1]}>
                  <Switch defaultChecked aria-label={T.rows[0][0]} />
                </Row>
                <Row title={T.rows[1][0]} text={T.rows[1][1]}>
                  <Switch defaultChecked aria-label={T.rows[1][0]} />
                </Row>
                <Row title={T.rows[2][0]} text={T.rows[2][1]}>
                  <Switch aria-label={T.rows[2][0]} />
                </Row>
              </div>
              <Divider />
              <RadioGroup
                label={T.frequency}
                value={frequency}
                onChange={setFrequency}
                options={[
                  { value: 'ya', label: T.frequencies[0] },
                  { value: 'dia', label: T.frequencies[1] },
                  { value: 'semana', label: T.frequencies[2] },
                ]}
              />
            </Card>

            <Card title={T.plan} description={T.planSub}>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[15px] font-medium text-white">{T.planName}</span>
                <div className="flex items-center gap-2">
                  <Popover
                    label={T.planPopover}
                    placement="bottom-end"
                    trigger={(p) => (
                      <Button variant="ghost" shape="rect" size="xs" {...p}>
                        {T.whatsIncluded}
                      </Button>
                    )}
                  >
                    <p className="m-0 mb-2 font-medium text-white">{T.planTitle}</p>
                    <ul className="m-0 grid list-none gap-1.5 p-0 text-sm text-muted">
                      {T.planItems.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </Popover>
                  <Badge tone="lit" dot>
                    {T.active}
                  </Badge>
                </div>
              </div>
              <div className="grid gap-4">
                <Progress value={72} label={T.monthVisits} showValue />
                <Progress value={40} label={T.sites} showValue />
              </div>
            </Card>
          </div>
        </div>
      </main>

      <ConfirmModal
        open={deleting}
        tone="danger"
        icon={TriangleAlert}
        title={T.deleteAsk}
        description={T.deleteBody}
        confirmLabel={T.deleteConfirm}
        cancelLabel={T.cancel}
        onCancel={() => setDeleting(false)}
        onConfirm={() => {
          setDeleting(false)
          toast({ title: T.deleted, description: T.deletedText })
        }}
      />
    </div>
  )
}
