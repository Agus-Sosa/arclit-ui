import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, ClipboardCheck, Copy, House, Inbox, Plus, Users } from 'lucide-react'
import IslandPreview from '../../nav/island/IslandPreview.jsx'
import DockPreview from '../../nav/dock/DockPreview.jsx'
import Navbar from '../../nav/navbar/Navbar.jsx'
import { Sidebar } from '../../nav/sidebar/Sidebar.jsx'
import Tabs from '../../nav/tabs/Tabs.jsx'
import {
  Accordion,
  ActivityFeed,
  Alert,
  EmptyState,
  AvatarGroup,
  Badge,
  Button,
  Card as UiCard,
  CardHeader,
  Checkbox,
  Divider,
  Kbd,
  Field,
  LineChart,
  Progress,
  RadioGroup,
  Skeleton,
  Spinner,
  SkeletonText,
  Slider,
  Switch,
  Table,
  Textarea,
} from '../../ui.jsx'
import Breadcrumbs from '../../nav/breadcrumbs/Breadcrumbs.jsx'
import Pagination from '../../nav/pagination/Pagination.jsx'
import Stepper from '../../nav/stepper/Stepper.jsx'
import { PageHeader, Section } from './parts.jsx'

/**
 * Tarjeta de un componente: vista previa en un rectángulo negro, nombre y cuánto trae.
 * La vista previa es solo de adorno (inert: no recibe foco ni clics); toda la tarjeta es un enlace.
 */
function Card({ to, title, meta, children }) {
  return (
    <article className="arc-ring group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-black transition-colors hover:border-white/25 has-[a:focus-visible]:border-glow">
      <div className="flex min-h-44 flex-1 items-center justify-center p-6" aria-hidden="true" inert>
        {children}
      </div>
      <div className="border-t border-white/10 px-5 py-4">
        <h3 className="font-display text-base font-bold tracking-tight">
          <Link to={to} className="outline-none after:absolute after:inset-0 after:content-['']">
            {title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{meta}</p>
      </div>
    </article>
  )
}

export default function Resumen() {
  return (
    <>
      <PageHeader title="Componentes">
        Lo que hay hoy en Arclit. Cada tarjeta lleva a su página, con todas las formas y estados.
      </PageHeader>
      <div className="pb-2">
        <Button as={Link} to="/componentes/instalacion">
          Empezar
          <ArrowRight size={18} />
        </Button>
      </div>

      <Section title="Empezar" layout="stack">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Card to="/componentes/instalacion" title="Instalación" meta="El comando y el color de la luz">
            <code className="rounded-xl bg-white/5 px-4 py-3 font-mono text-xs whitespace-nowrap text-fg">
              <span className="text-muted">$ </span>pnpm dlx arclit add button
            </code>
          </Card>
        </div>
      </Section>

      <Section title="Componentes base" layout="stack">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Card to="/componentes/boton" title="Botón" meta="3 variantes · 3 formas · 7 estados">
            <div className="flex items-center gap-3">
              <Button shape="circle" size="sm" tabIndex={-1} aria-label="Ejemplo">
                <Plus size={18} />
              </Button>
              <Button size="sm" tabIndex={-1}>
                Cobrar
              </Button>
              <Button variant="off" size="sm" tabIndex={-1}>
                Cancelar
              </Button>
            </div>
          </Card>

          <Card to="/componentes/campo" title="Campo" meta="1 componente · en borrador">
            <Field label="Cliente" placeholder="Mesa o nombre" className="w-full max-w-[14rem]" tabIndex={-1} />
          </Card>

          <Card to="/componentes/acordeon" title="Acordeón" meta="2 modos · riel de luz">
            <div className="w-full max-w-[16rem]">
              <Accordion
                defaultOpen={['b']}
                items={[
                  { id: 'a', title: 'Instalación', content: 'Un comando.' },
                  { id: 'b', title: 'La luz', content: 'Marca lo activo.' },
                  { id: 'c', title: 'El color', content: 'Una variable.' },
                ]}
              />
            </div>
          </Card>

          <Card to="/componentes/avatar" title="Avatar" meta="5 tamaños · estado de luz · grupo">
            <AvatarGroup
              label="Ejemplo"
              max={3}
              people={[{ name: 'Ana Pérez', status: 'online' }, { name: 'Luis Gómez' }, { name: 'Marta Díaz' }, { name: 'Tomás Ruiz' }]}
            />
          </Card>

          <Card to="/componentes/insignia" title="Insignia" meta="3 tonos · punto de luz · contador">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge>Borrador</Badge>
              <Badge tone="lit" dot pulse>
                En vivo
              </Badge>
              <Badge tone="outline">Archivado</Badge>
            </div>
          </Card>

          <Card to="/componentes/modal" title="Modal" meta="Fondo desenfocado · diálogo nativo">
            <div className="modal" data-shown="true" style={{ display: 'block', width: '15rem', margin: 0 }}>
              <div className="modal-panel arc-ring" style={{ padding: '1rem', gap: '0.6rem' }}>
                <p className="modal-title" style={{ fontSize: '1rem' }}>
                  ¿Guardar cambios?
                </p>
                <p className="modal-description" style={{ fontSize: '13px' }}>
                  Se aplican a todo el proyecto.
                </p>
                <div className="modal-footer" style={{ paddingTop: 0 }}>
                  <Button variant="off" size="xs">
                    Cancelar
                  </Button>
                  <Button size="xs">Guardar</Button>
                </div>
              </div>
            </div>
          </Card>

          <Card to="/componentes/tooltip" title="Tooltip" meta="4 lados · mouse y teclado">
            <div className="pt-10">
              <span className="tooltip-wrap">
                <Button variant="off" shape="circle" aria-label="Copiar" tabIndex={-1}>
                  <Copy size={20} aria-hidden="true" />
                </Button>
                <span className="tooltip" data-open="true" data-side="top">
                  Copiar
                </span>
              </span>
            </div>
          </Card>

          <Card to="/componentes/campo-con-busqueda" title="Campo con búsqueda" meta="Las letras que coinciden se encienden">
            <div className="combobox w-full max-w-[14rem]">
              <div className="combobox-anchor">
                <div className="field arc-ring combobox-field" data-open="true">
                  <span className="combobox-input flex items-center">ac</span>
                  <ChevronDown size={18} aria-hidden="true" className="combobox-chevron" />
                </div>
                <ul className="combobox-list" style={{ position: 'relative', top: 'auto', marginTop: '0.5rem', animation: 'none' }}>
                  <li className="combobox-option" data-active="true">
                    <span className="combobox-text" data-searching="true">
                      <mark className="combobox-match">Ac</mark>
                      <span>ción</span>
                    </span>
                  </li>
                  <li className="combobox-option">
                    <span className="combobox-text" data-searching="true">
                      <span>Re</span>
                      <mark className="combobox-match">ac</mark>
                      <span>ción</span>
                    </span>
                    <span className="combobox-dot" aria-hidden="true" />
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          <Card to="/componentes/estado-vacio" title="Estado vacío" meta="Todo apagado, salvo la acción">
            <EmptyState icon={Inbox} title="Sin mensajes" action={<Button size="xs" tabIndex={-1}>Escribir</Button>} className="!p-2" />
          </Card>

          <Card to="/componentes/popover" title="Popover" meta="Un haz de luz une el botón con el panel">
            <div className="grid justify-items-center">
              <Button variant="off" size="xs" tabIndex={-1}>
                Más información
              </Button>
              <div className="popover" data-side="bottom" style={{ position: 'relative', marginTop: '10px', '--ax': '50%', width: '13rem', animation: 'none' }}>
                <span className="popover-beam" aria-hidden="true" />
                <p className="m-0 text-sm text-muted">El plan se renueva solo cada mes.</p>
              </div>
            </div>
          </Card>

          <Card to="/componentes/aviso" title="Aviso" meta="Se expande · línea de luz que se consume">
            <div className="toast" data-tone="lit" data-expanded="true" style={{ width: '16rem', animation: 'none' }}>
              <div className="toast-main">
                <p className="toast-title">Cambios guardados</p>
              </div>
              <div className="toast-more">
                <div className="toast-more-inner">
                  <p className="toast-description">Se aplicaron al proyecto.</p>
                </div>
              </div>
              <span className="toast-timer" style={{ transform: 'scaleX(0.6)', animation: 'none' }} />
            </div>
          </Card>

          <Card to="/componentes/interruptor" title="Interruptor" meta="2 tamaños · la luz sube por la pista">
            <div className="grid gap-4">
              <Switch defaultChecked tabIndex={-1}>
                Encendido
              </Switch>
              <Switch tabIndex={-1}>Apagado</Switch>
            </div>
          </Card>

          <Card to="/componentes/deslizador" title="Deslizador" meta="Pista encendida · perilla de luz">
            <div className="w-full max-w-[15rem]">
              <Slider label="Volumen" defaultValue={65} format={(v) => `${v}%`} tabIndex={-1} />
            </div>
          </Card>

          <Card to="/componentes/menu" title="Menú desplegable" meta="Una sola luz que viaja de opción en opción">
            <div className="menu" data-open="true" style={{ position: 'relative', top: 'auto', transform: 'none', visibility: 'visible', opacity: 1, minWidth: '11rem' }}>
              <span className="menu-light" data-on="true" style={{ '--top': '0.35rem', '--height': '2.3rem' }} />
              <span className="menu-item">Editar</span>
              <span className="menu-item">Duplicar</span>
              <span className="menu-item">Compartir</span>
            </div>
          </Card>

          <Card to="/componentes/tarjeta" title="Tarjeta" meta="Base · interactiva · encendida">
            <UiCard tone="lit" className="w-full max-w-[14rem]">
              <CardHeader title="Todo en orden" description="La luz ya está arriba." />
            </UiCard>
          </Card>

          <Card to="/componentes/area-de-texto" title="Área de texto" meta="Contador · crece sola">
            <div className="w-full max-w-[15rem]">
              <Textarea label="Comentario" rows={2} maxLength={80} defaultValue="Escribí acá…" tabIndex={-1} />
            </div>
          </Card>

          <Card to="/componentes/casilla" title="Casilla" meta="Tilde trazada con luz · indeterminada">
            <div className="grid gap-3">
              <Checkbox defaultChecked tabIndex={-1}>
                Marcada
              </Checkbox>
              <Checkbox indeterminate tabIndex={-1}>
                Algunas
              </Checkbox>
              <Checkbox tabIndex={-1}>Sin marcar</Checkbox>
            </div>
          </Card>

          <Card to="/componentes/opciones" title="Opciones" meta="Una sola · con descripción">
            <RadioGroup
              label="Plan"
              defaultValue="b"
              options={[{ value: 'a', label: 'Libre' }, { value: 'b', label: 'Equipo' }, { value: 'c', label: 'Empresa' }]}
            />
          </Card>

          <Card to="/componentes/alerta" title="Alerta" meta="En la página · apagada o encendida">
            <div className="w-full max-w-[17rem]">
              <Alert tone="lit" title="Proyecto publicado">
                Ya se puede ver.
              </Alert>
            </div>
          </Card>

          <Card to="/componentes/esqueleto" title="Esqueleto" meta="Una luz recorre lo que carga">
            <div className="flex w-full max-w-[15rem] items-center gap-3">
              <Skeleton width="3rem" height="3rem" rounded="full" />
              <SkeletonText lines={2} />
            </div>
          </Card>

          <Card to="/componentes/tabla" title="Tabla" meta="Ordena y elige filas">
            <div className="pointer-events-none w-full max-w-[17rem]">
              <Table
                label="Ejemplo"
                columns={[{ key: 'n', label: 'Producto' }, { key: 'p', label: 'Stock', align: 'right' }]}
                rows={[{ id: 1, n: 'Café', p: 48 }, { id: 2, n: 'Medialuna', p: 120 }]}
                selectable
                selected={new Set([2])}
                onSelectedChange={() => {}}
              />
            </div>
          </Card>

          <Card to="/componentes/separador" title="Separador" meta="Se desvanece · con luz">
            <div className="grid w-full max-w-[15rem] gap-5">
              <Divider />
              <Divider lit>o</Divider>
            </div>
          </Card>

          <Card to="/componentes/tecla" title="Tecla" meta="Un atajo de teclado">
            <Kbd keys={['Ctrl', 'K']} />
          </Card>

          <Card to="/componentes/paleta-de-comandos" title="Paleta de comandos" meta="Buscá y elegí con el teclado · Ctrl K">
            <Kbd keys={['Ctrl', 'K']} />
          </Card>

          <Card to="/componentes/actividad" title="Actividad" meta="Una mecha: la luz en lo último">
            <div className="w-full max-w-[14rem]">
              <ActivityFeed
                label="Ejemplo"
                items={[
                  { id: 1, title: 'Se publicó la versión', time: '5 min' },
                  { id: 2, title: 'Se cerró una tarea', time: '2 h' },
                  { id: 3, title: 'Luis se sumó', time: 'ayer' },
                ]}
              />
            </div>
          </Card>

          <Card to="/componentes/graficos" title="Gráficos" meta="Línea · barras · el dato activo brilla">
            <div className="w-full max-w-[16rem]">
              <LineChart
                label="Ejemplo"
                height={70}
                data={[
                  { label: 'L', value: 12 },
                  { label: 'M', value: 18 },
                  { label: 'X', value: 15 },
                  { label: 'J', value: 26 },
                  { label: 'V', value: 31 },
                ]}
              />
            </div>
          </Card>

          <Card to="/componentes/progreso" title="Progreso" meta="Con valor · indeterminado">
            <div className="grid w-full max-w-[15rem] gap-5">
              <Progress label="Subiendo" value={62} showValue />
              <Progress label="Buscando…" size="sm" />
            </div>
          </Card>

          <Card to="/componentes/cargando" title="Cargando" meta="Arco · puntos · barras · pulso">
            <div className="flex items-center gap-7">
              <Spinner label="Cargando" />
              <Spinner variant="dots" label="Cargando" />
              <Spinner variant="bars" label="Cargando" />
              <Spinner variant="pulse" label="Cargando" />
            </div>
          </Card>
        </div>
      </Section>

      <Section title="Navegación" layout="stack">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Card to="/componentes/navegacion/isla" title="Isla dinámica" meta="1 navegación · cerrada y abierta">
            <IslandPreview open={false} />
          </Card>

          <Card to="/componentes/navegacion/dock" title="Dock inferior" meta="1 navegación · abre hacia arriba">
            <DockPreview />
          </Card>

          <Card to="/componentes/navegacion/barra-superior" title="Barra superior" meta="1 navegación · la luz bajo la página actual">
            <div className="w-full max-w-[17rem]">
              <Navbar
                preview
                layout="wide"
                label="Ejemplo de barra superior"
                brand={<>arc<span className="text-glow">lit</span></>}
                value="botón"
                items={[{ id: 'inicio', label: 'Inicio' }, { id: 'botón', label: 'Botón' }]}
              />
            </div>
          </Card>

          <Card to="/componentes/navegacion/barra-lateral" title="Barra lateral" meta="1 navegación · abierta o colapsada">
            <div className="pointer-events-none h-44 select-none" aria-hidden="true">
              <Sidebar
                collapsible={false}
                defaultCollapsed
                label="Ejemplo de barra lateral"
                mark={<span className="text-lg font-bold text-white">a<span className="text-glow">·</span></span>}
                value="b"
                groups={[{ items: [{ id: 'a', label: 'Inicio', icon: House }, { id: 'b', label: 'Tareas', icon: ClipboardCheck, badge: 3 }, { id: 'c', label: 'Equipo', icon: Users }] }]}
              />
            </div>
          </Card>

          <Card to="/componentes/navegacion/pestanas" title="Pestañas con luz" meta="1 navegación · la luz se desliza">
            <Tabs
              preview
              size="sm"
              label="Ejemplo de pestañas"
              value="campo"
              items={[{ id: 'boton', label: 'Botón' }, { id: 'campo', label: 'Campo' }, { id: 'isla', label: 'Isla' }]}
            />
          </Card>

          <Card to="/componentes/navegacion/migas" title="Migas de luz" meta="1 navegación · un hilo de luz">
            <Breadcrumbs
              label="Ejemplo"
              maxItems={4}
              items={[{ label: 'Proyectos' }, { label: 'Ava' }, { label: 'Informes' }]}
            />
          </Card>

          <Card to="/componentes/navegacion/paginacion" title="Paginación" meta="1 navegación · la actual encendida">
            <Pagination page={3} pageCount={8} onChange={() => {}} siblings={0} />
          </Card>

          <Card to="/componentes/navegacion/pasos" title="Pasos" meta="1 navegación · la luz viaja por el hilo">
            <div className="w-full max-w-[17rem]">
              <Stepper steps={[{ label: 'Cuenta' }, { label: 'Local' }, { label: 'Listo' }]} current={1} />
            </div>
          </Card>
        </div>
      </Section>
    </>
  )
}
