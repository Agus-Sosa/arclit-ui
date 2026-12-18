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
  Footer,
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
import { d } from './i18n.js'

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
      <PageHeader title={d("Componentes")}>{d("Lo que hay hoy en Arclit. Cada tarjeta lleva a su página, con todas las formas y estados.")}</PageHeader>
      <div className="pb-2">
        <Button as={Link} to="/documentacion/instalacion">{d("Empezar")}<ArrowRight size={18} />
        </Button>
      </div>

      <Section title={d("Empezar")} layout="stack">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Card to="/documentacion/instalacion" title={d("Instalación")} meta={d("El comando y el color de la luz")}>
            <code className="rounded-xl bg-white/5 px-4 py-3 font-mono text-xs whitespace-nowrap text-fg">
              <span className="text-muted">$ </span>pnpm add arclit</code>
          </Card>
        </div>
      </Section>

      <Section title={d("Componentes base")} layout="stack">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Card to="/componentes/boton" title={d("Botón")} meta={d("3 variantes · 3 formas · 7 estados")}>
            <div className="flex items-center gap-3">
              <Button shape="circle" size="sm" tabIndex={-1} aria-label={d("Ejemplo")}>
                <Plus size={18} />
              </Button>
              <Button size="sm" tabIndex={-1}>{d("Cobrar")}</Button>
              <Button variant="off" size="sm" tabIndex={-1}>{d("Cancelar")}</Button>
            </div>
          </Card>

          <Card to="/componentes/campo" title={d("Campo")} meta={d("1 componente · en borrador")}>
            <Field label={d("Cliente")} placeholder={d("Mesa o nombre")} className="w-full max-w-[14rem]" tabIndex={-1} />
          </Card>

          <Card to="/componentes/acordeon" title={d("Acordeón")} meta={d("2 modos · riel de luz")}>
            <div className="w-full max-w-[16rem]">
              <Accordion
                defaultOpen={['b']}
                items={[
                  { id: 'a', title: d("Instalación"), content: d("Un comando.") },
                  { id: 'b', title: d("La luz"), content: d("Marca lo activo.") },
                  { id: 'c', title: d("El color"), content: d("Una variable.") },
                ]}
              />
            </div>
          </Card>

          <Card to="/componentes/avatar" title={d("Avatar")} meta={d("5 tamaños · estado de luz · grupo")}>
            <AvatarGroup
              label={d("Ejemplo")}
              max={3}
              people={[{ name: d("Ana Pérez"), status: 'online' }, { name: d("Luis Gómez") }, { name: d("Marta Díaz") }, { name: d("Tomás Ruiz") }]}
            />
          </Card>

          <Card to="/componentes/insignia" title={d("Insignia")} meta={d("3 tonos · punto de luz · contador")}>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge>{d("Borrador")}</Badge>
              <Badge tone="lit" dot pulse>{d("En vivo")}</Badge>
              <Badge tone="outline">{d("Archivado")}</Badge>
            </div>
          </Card>

          <Card to="/componentes/modal" title={d("Modal")} meta={d("Fondo desenfocado · diálogo nativo")}>
            <div className="modal" data-shown="true" style={{ display: 'block', width: '15rem', margin: 0 }}>
              <div className="modal-panel arc-ring" style={{ padding: '1rem', gap: '0.6rem' }}>
                <p className="modal-title" style={{ fontSize: '1rem' }}>{d("¿Guardar cambios?")}</p>
                <p className="modal-description" style={{ fontSize: '13px' }}>{d("Se aplican a todo el proyecto.")}</p>
                <div className="modal-footer" style={{ paddingTop: 0 }}>
                  <Button variant="off" size="xs">{d("Cancelar")}</Button>
                  <Button size="xs">{d("Guardar")}</Button>
                </div>
              </div>
            </div>
          </Card>

          <Card to="/componentes/tooltip" title={d("Tooltip")} meta={d("4 lados · mouse y teclado")}>
            <div className="pt-10">
              <span className="tooltip-wrap">
                <Button variant="off" shape="circle" aria-label={d("Copiar")} tabIndex={-1}>
                  <Copy size={20} aria-hidden="true" />
                </Button>
                <span className="tooltip" data-open="true" data-side="top">{d("Copiar")}</span>
              </span>
            </div>
          </Card>

          <Card to="/componentes/campo-con-busqueda" title={d("Campo con búsqueda")} meta={d("Las letras que coinciden se encienden")}>
            <div className="combobox w-full max-w-[14rem]">
              <div className="combobox-anchor">
                <div className="field arc-ring combobox-field" data-open="true">
                  <span className="combobox-input flex items-center">{d("ac")}</span>
                  <ChevronDown size={18} aria-hidden="true" className="combobox-chevron" />
                </div>
                <ul className="combobox-list" style={{ position: 'relative', top: 'auto', marginTop: '0.5rem', animation: 'none' }}>
                  <li className="combobox-option" data-active="true">
                    <span className="combobox-text" data-searching="true">
                      <mark className="combobox-match">{d("Ac")}</mark>
                      <span>{d("ción")}</span>
                    </span>
                  </li>
                  <li className="combobox-option">
                    <span className="combobox-text" data-searching="true">
                      <span>{d("Re")}</span>
                      <mark className="combobox-match">{d("ac")}</mark>
                      <span>{d("ción")}</span>
                    </span>
                    <span className="combobox-dot" aria-hidden="true" />
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          <Card to="/componentes/estado-vacio" title={d("Estado vacío")} meta={d("Todo apagado, salvo la acción")}>
            <EmptyState icon={Inbox} title={d("Sin mensajes")} action={<Button size="xs" tabIndex={-1}>{d("Escribir")}</Button>} className="!p-2" />
          </Card>

          <Card to="/componentes/pie-de-pagina" title={d("Pie de página")} meta={d("Marca, enlaces y una línea de luz")}>
            <Footer
              className="!pt-4 !pb-0"
              brand="faro."
              columns={[{ title: d("Producto"), links: [{ label: d("Resumen") }] }]}
            />
          </Card>

          <Card to="/componentes/popover" title={d("Popover")} meta={d("Un haz de luz une el botón con el panel")}>
            <div className="grid justify-items-center">
              <Button variant="off" size="xs" tabIndex={-1}>{d("Más información")}</Button>
              <div className="popover" data-side="bottom" style={{ position: 'relative', marginTop: '10px', '--ax': '50%', width: '13rem', animation: 'none' }}>
                <span className="popover-beam" aria-hidden="true" />
                <p className="m-0 text-sm text-muted">{d("El plan se renueva solo cada mes.")}</p>
              </div>
            </div>
          </Card>

          <Card to="/componentes/recorrido" title={d("Recorrido")} meta={d("Todo apagado, salvo lo que se explica")}>
            <div className="relative h-24 w-60 overflow-hidden rounded-xl" aria-hidden="true">
              <span className="absolute top-4 left-4 h-2 w-24 rounded bg-white/15" />
              <span className="absolute top-4 right-4 h-2 w-10 rounded bg-white/15" />
              <span className="absolute bottom-4 left-4 h-2 w-16 rounded bg-white/15" />
              <span className="absolute top-9 left-1/2 h-9 w-24 -translate-x-1/2 rounded-lg bg-white/10" />
              <span className="tour-spot" style={{ position: 'absolute', top: '2.1rem', left: '50%', width: '7rem', height: '2.9rem', translate: '-50% 0', borderRadius: '0.8rem' }} />
            </div>
          </Card>

          <Card to="/componentes/aviso" title={d("Aviso")} meta={d("Se expande · línea de luz que se consume")}>
            <div className="toast" data-tone="lit" data-expanded="true" style={{ width: '16rem', animation: 'none' }}>
              <div className="toast-main">
                <p className="toast-title">{d("Cambios guardados")}</p>
              </div>
              <div className="toast-more">
                <div className="toast-more-inner">
                  <p className="toast-description">{d("Se aplicaron al proyecto.")}</p>
                </div>
              </div>
              <span className="toast-timer" style={{ transform: 'scaleX(0.6)', animation: 'none' }} />
            </div>
          </Card>

          <Card to="/componentes/interruptor" title={d("Interruptor")} meta={d("2 tamaños · la luz sube por la pista")}>
            <div className="grid gap-4">
              <Switch defaultChecked tabIndex={-1}>{d("Encendido")}</Switch>
              <Switch tabIndex={-1}>{d("Apagado")}</Switch>
            </div>
          </Card>

          <Card to="/componentes/deslizador" title={d("Deslizador")} meta={d("Pista encendida · perilla de luz")}>
            <div className="w-full max-w-[15rem]">
              <Slider label={d("Volumen")} defaultValue={65} format={(v) => `${v}%`} tabIndex={-1} />
            </div>
          </Card>

          <Card to="/componentes/menu" title={d("Menú desplegable")} meta={d("Una sola luz que viaja de opción en opción")}>
            <div className="menu" data-open="true" style={{ position: 'relative', top: 'auto', transform: 'none', visibility: 'visible', opacity: 1, minWidth: '11rem' }}>
              <span className="menu-light" data-on="true" style={{ '--top': '0.35rem', '--height': '2.3rem' }} />
              <span className="menu-item">{d("Editar")}</span>
              <span className="menu-item">{d("Duplicar")}</span>
              <span className="menu-item">{d("Compartir")}</span>
            </div>
          </Card>

          <Card to="/componentes/tarjeta" title={d("Tarjeta")} meta={d("Base · interactiva · encendida")}>
            <UiCard tone="lit" className="w-full max-w-[14rem]">
              <CardHeader title={d("Todo en orden")} description={d("La luz ya está arriba.")} />
            </UiCard>
          </Card>

          <Card to="/componentes/area-de-texto" title={d("Área de texto")} meta={d("Contador · crece sola")}>
            <div className="w-full max-w-[15rem]">
              <Textarea label={d("Comentario")} rows={2} maxLength={80} defaultValue={d("Escribí acá…")} tabIndex={-1} />
            </div>
          </Card>

          <Card to="/componentes/casilla" title={d("Casilla")} meta={d("Tilde trazada con luz · indeterminada")}>
            <div className="grid gap-3">
              <Checkbox defaultChecked tabIndex={-1}>{d("Marcada")}</Checkbox>
              <Checkbox indeterminate tabIndex={-1}>{d("Algunas")}</Checkbox>
              <Checkbox tabIndex={-1}>{d("Sin marcar")}</Checkbox>
            </div>
          </Card>

          <Card to="/componentes/opciones" title={d("Opciones")} meta={d("Una sola · con descripción")}>
            <RadioGroup
              label={d("Plan")}
              defaultValue="b"
              options={[{ value: 'a', label: d("Libre") }, { value: 'b', label: d("Equipo") }, { value: 'c', label: d("Empresa") }]}
            />
          </Card>

          <Card to="/componentes/alerta" title={d("Alerta")} meta={d("En la página · apagada o encendida")}>
            <div className="w-full max-w-[17rem]">
              <Alert tone="lit" title={d("Proyecto publicado")}>{d("Ya se puede ver.")}</Alert>
            </div>
          </Card>

          <Card to="/componentes/esqueleto" title={d("Esqueleto")} meta={d("Una luz recorre lo que carga")}>
            <div className="flex w-full max-w-[15rem] items-center gap-3">
              <Skeleton width="3rem" height="3rem" rounded="full" />
              <SkeletonText lines={2} />
            </div>
          </Card>

          <Card to="/componentes/tabla" title={d("Tabla")} meta={d("Ordena y elige filas")}>
            <div className="pointer-events-none w-full max-w-[17rem]">
              <Table
                label={d("Ejemplo")}
                columns={[{ key: 'n', label: d("Producto") }, { key: 'p', label: d("Stock"), align: 'right' }]}
                rows={[{ id: 1, n: d("Café"), p: 48 }, { id: 2, n: d("Medialuna"), p: 120 }]}
                selectable
                selected={new Set([2])}
                onSelectedChange={() => {}}
              />
            </div>
          </Card>

          <Card to="/componentes/separador" title={d("Separador")} meta={d("Se desvanece · con luz")}>
            <div className="grid w-full max-w-[15rem] gap-5">
              <Divider />
              <Divider lit>o</Divider>
            </div>
          </Card>

          <Card to="/componentes/tecla" title={d("Tecla")} meta={d("Un atajo de teclado")}>
            <Kbd keys={[d("Ctrl"), 'K']} />
          </Card>

          <Card to="/componentes/paleta-de-comandos" title={d("Paleta de comandos")} meta={d("Buscá y elegí con el teclado · Ctrl K")}>
            <Kbd keys={[d("Ctrl"), 'K']} />
          </Card>

          <Card to="/componentes/actividad" title={d("Actividad")} meta={d("Una mecha: la luz en lo último")}>
            <div className="w-full max-w-[14rem]">
              <ActivityFeed
                label={d("Ejemplo")}
                items={[
                  { id: 1, title: d("Se publicó la versión"), time: '5 min' },
                  { id: 2, title: d("Se cerró una tarea"), time: '2 h' },
                  { id: 3, title: d("Luis se sumó"), time: 'ayer' },
                ]}
              />
            </div>
          </Card>

          <Card to="/componentes/graficos" title={d("Gráficos")} meta={d("Línea · barras · el dato activo brilla")}>
            <div className="w-full max-w-[16rem]">
              <LineChart
                label={d("Ejemplo")}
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

          <Card to="/componentes/progreso" title={d("Progreso")} meta={d("Con valor · indeterminado")}>
            <div className="grid w-full max-w-[15rem] gap-5">
              <Progress label={d("Subiendo")} value={62} showValue />
              <Progress label={d("Buscando…")} size="sm" />
            </div>
          </Card>

          <Card to="/componentes/cargando" title={d("Cargando")} meta={d("Arco · puntos · barras · pulso")}>
            <div className="flex items-center gap-7">
              <Spinner label={d("Cargando")} />
              <Spinner variant="dots" label={d("Cargando")} />
              <Spinner variant="bars" label={d("Cargando")} />
              <Spinner variant="pulse" label={d("Cargando")} />
            </div>
          </Card>
        </div>
      </Section>

      <Section title={d("Navegación")} layout="stack">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Card to="/componentes/navegacion/isla" title={d("Isla dinámica")} meta={d("1 navegación · cerrada y abierta")}>
            <IslandPreview open={false} />
          </Card>

          <Card to="/componentes/navegacion/dock" title={d("Dock inferior")} meta={d("1 navegación · abre hacia arriba")}>
            <DockPreview />
          </Card>

          <Card to="/componentes/navegacion/barra-superior" title={d("Barra superior")} meta={d("1 navegación · la luz bajo la página actual")}>
            <div className="w-full max-w-[17rem]">
              <Navbar
                preview
                layout="wide"
                label={d("Ejemplo de barra superior")}
                brand={<>arc<span className="text-glow">lit</span></>}
                value={d("botón")}
                items={[{ id: 'inicio', label: d("Inicio") }, { id: 'botón', label: d("Botón") }]}
              />
            </div>
          </Card>

          <Card to="/componentes/navegacion/barra-lateral" title={d("Barra lateral")} meta={d("1 navegación · abierta o colapsada")}>
            <div className="pointer-events-none h-44 select-none" aria-hidden="true">
              <Sidebar
                collapsible={false}
                defaultCollapsed
                label={d("Ejemplo de barra lateral")}
                mark={<span className="text-lg font-bold text-white">a<span className="text-glow">·</span></span>}
                value="b"
                groups={[{ items: [{ id: 'a', label: d("Inicio"), icon: House }, { id: 'b', label: d("Tareas"), icon: ClipboardCheck, badge: 3 }, { id: 'c', label: d("Equipo"), icon: Users }] }]}
              />
            </div>
          </Card>

          <Card to="/componentes/navegacion/pestanas" title={d("Pestañas con luz")} meta={d("1 navegación · la luz se desliza")}>
            <Tabs
              preview
              size="sm"
              label={d("Ejemplo de pestañas")}
              value="campo"
              items={[{ id: 'boton', label: d("Botón") }, { id: 'campo', label: d("Campo") }, { id: 'isla', label: d("Isla") }]}
            />
          </Card>

          <Card to="/componentes/navegacion/migas" title={d("Migas de luz")} meta={d("1 navegación · un hilo de luz")}>
            <Breadcrumbs
              label={d("Ejemplo")}
              maxItems={4}
              items={[{ label: d("Proyectos") }, { label: d("Ava") }, { label: d("Informes") }]}
            />
          </Card>

          <Card to="/componentes/navegacion/paginacion" title={d("Paginación")} meta={d("1 navegación · la actual encendida")}>
            <Pagination page={3} pageCount={8} onChange={() => {}} siblings={0} />
          </Card>

          <Card to="/componentes/navegacion/pasos" title={d("Pasos")} meta={d("1 navegación · la luz viaja por el hilo")}>
            <div className="w-full max-w-[17rem]">
              <Stepper steps={[{ label: d("Cuenta") }, { label: d("Local") }, { label: d("Listo") }]} current={1} />
            </div>
          </Card>
        </div>
      </Section>
    </>
  )
}
