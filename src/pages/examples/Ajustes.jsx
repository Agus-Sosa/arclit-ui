import { useState } from 'react'
import { BellRing, CreditCard, KeyRound, Shield, UserRound } from 'lucide-react'
import { Avatar, Badge, Button, Combobox, EmptyState, Field, Popover, Progress, Segmented, Select, Switch, Textarea } from '../../ui.jsx'
import { Sidebar, SidebarUser } from '../../nav/sidebar/Sidebar.jsx'
import { demoBrand, demoMark } from '../docs/sidebarDemo.jsx'

// Una pantalla de ajustes de cuenta hecha solo con componentes de Arclit. Sirve de ejemplo y, con una captura, de
// imagen de la sección de ejemplos de la portada (la captura se regenera con `pnpm capture:hero ajustes`).

const groups = [
  {
    items: [
      { id: 'perfil', label: 'Perfil', icon: UserRound },
      { id: 'notificaciones', label: 'Notificaciones', icon: BellRing },
      { id: 'seguridad', label: 'Seguridad', icon: Shield },
      { id: 'facturacion', label: 'Facturación', icon: CreditCard },
    ],
  },
]

const languages = [
  { value: 'es', label: 'Español (Argentina)' },
  { value: 'en', label: 'English' },
  { value: 'pt', label: 'Português' },
]
const zones = [
  { value: 'ba', label: 'Buenos Aires (GMT-3)' },
  { value: 'sp', label: 'São Paulo (GMT-3)' },
  { value: 'scl', label: 'Santiago (GMT-3)' },
  { value: 'bog', label: 'Bogotá (GMT-5)' },
  { value: 'lim', label: 'Lima (GMT-5)' },
  { value: 'mx', label: 'Ciudad de México (GMT-6)' },
  { value: 'ny', label: 'Nueva York (GMT-5)' },
  { value: 'la', label: 'Los Ángeles (GMT-8)' },
  { value: 'lis', label: 'Lisboa (GMT+0)' },
  { value: 'mad', label: 'Madrid (GMT+1)' },
  { value: 'ber', label: 'Berlín (GMT+1)' },
  { value: 'rom', label: 'Roma (GMT+1)' },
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
  const [item, setItem] = useState('perfil')
  const [tab, setTab] = useState('general')

  return (
    <div data-example className="flex min-h-screen gap-4 p-4">
      <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] shrink-0 lg:block">
        <Sidebar
          label="Ajustes"
          mark={demoMark}
          brand={demoBrand}
          groups={groups}
          value={item}
          onChange={setItem}
          className="!rounded-[14px]"
          footer={<SidebarUser name="Agustín Sosa" role="Administrador" onClick={() => {}} />}
        />
      </aside>

      <main className="grid min-w-0 flex-1 content-start gap-6 py-2">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="m-0 text-2xl font-semibold tracking-tight text-white">Ajustes de la cuenta</h1>
            <p className="mt-1 text-[15px] text-muted">Tu perfil, tus avisos y tu plan.</p>
          </div>
          <Segmented
            label="Sección"
            size="sm"
            value={tab}
            onChange={setTab}
            options={[
              { value: 'general', label: 'General' },
              { value: 'equipo', label: 'Equipo' },
              { value: 'avanzado', label: 'Avanzado' },
            ]}
          />
        </header>

        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="grid gap-5">
            <Card title="Perfil" description="Así te ve el resto del equipo.">
              <div className="flex items-center gap-4">
                <Avatar name="Agustín Sosa" size="lg" status="online" />
                <div className="flex flex-wrap gap-2">
                  <Button variant="off" shape="rect" size="sm">
                    Cambiar foto
                  </Button>
                  <Button variant="ghost" shape="rect" size="sm">
                    Quitar
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
                <Field label="Nombre" defaultValue="Agustín Sosa" />
                <Field label="Correo" type="email" defaultValue="agus@estudio.com" />
                <Select label="Idioma" options={languages} defaultValue="es" />
                <Combobox label="Zona horaria" options={zones} defaultValue="ba" />
              </div>
              <Textarea label="Sobre mí" rows={3} defaultValue="Desarrollo interfaces y me gusta que cada pantalla tenga una sola cosa importante." />
              <div className="flex justify-end gap-3">
                <Button variant="off" shape="rect">
                  Descartar
                </Button>
                <Button shape="rect">Guardar cambios</Button>
              </div>
            </Card>
              <Card title="Claves de acceso" description="Para conectar Faro con tus herramientas.">
                <EmptyState icon={KeyRound} title="Todavía no creaste claves" action={<Button shape="rect" size="sm">Crear una clave</Button>} className="!py-4">
                  Una clave deja que otra herramienta lea tus informes.
                </EmptyState>
              </Card>
          </div>

          <div className="grid gap-5">
            <Card title="Notificaciones" description="Elegí qué querés recibir.">
              <div className="grid gap-5">
                <Row title="Resumen semanal" text="Un correo cada lunes con lo que cambió.">
                  <Switch defaultChecked aria-label="Resumen semanal" />
                </Row>
                <Row title="Menciones" text="Cuando alguien te nombra en un comentario.">
                  <Switch defaultChecked aria-label="Menciones" />
                </Row>
                <Row title="Novedades del producto" text="Funciones nuevas y mejoras.">
                  <Switch aria-label="Novedades del producto" />
                </Row>
              </div>
            </Card>

            <Card title="Tu plan" description="Se renueva el 28 de diciembre.">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[15px] font-medium text-white">Equipo</span>
                <div className="flex items-center gap-2">
                  <Popover
                    label="Qué incluye el plan Equipo"
                    placement="bottom-end"
                    trigger={(p) => (
                      <Button variant="ghost" shape="rect" size="xs" {...p}>
                        ¿Qué incluye?
                      </Button>
                    )}
                  >
                    <p className="m-0 mb-2 font-medium text-white">Plan Equipo</p>
                    <ul className="m-0 grid list-none gap-1.5 p-0 text-sm text-muted">
                      <li>10 sitios</li>
                      <li>500.000 visitas al mes</li>
                      <li>Objetivos y alertas</li>
                      <li>Soporte por correo</li>
                    </ul>
                  </Popover>
                  <Badge tone="lit" dot>
                    Activo
                  </Badge>
                </div>
              </div>
              <div className="grid gap-4">
                <Progress value={72} label="Visitas del mes" showValue />
                <Progress value={40} label="Sitios" showValue />
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
