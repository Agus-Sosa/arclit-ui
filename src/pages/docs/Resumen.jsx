import { Link, useLocation, useOutletContext } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Bell, ChevronDown, ClipboardCheck, Copy, House, Inbox, Plus, Search, User, Users } from 'lucide-react'
import IslandPreview from '../../nav/island/IslandPreview.jsx'
import DockPreview from '../../nav/dock/DockPreview.jsx'
import BottomBar from '../../nav/bottombar/BottomBar.jsx'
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
  Calendar,
  Carousel,
  CarouselImage,
  Testimonial,
  Timeline,
  OtpInput,
  Rating,
  FileDropzone,
  ChatBubble,
  Card as UiCard,
  Chip,
  DatePicker,
  NumberField,
  PricingCard,
  RangeSlider,
  Segmented,
  Select,
  Stat,
  CardHeader,
  Checkbox,
  Divider,
  Kbd,
  Field,
  LineChart,
  ImagePanels,
  LightArc,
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
 * Tarjeta de un componente, como en una galería: arriba el nombre (con la flecha que lleva a su página) y abajo
 * la vista previa. La vista previa es solo de adorno (inert: no recibe foco ni clics); toda la tarjeta es un enlace.
 */
function Card({ to, title, children }) {
  return (
    <article className="arc-ring group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-black transition-colors hover:border-white/25 has-[a:focus-visible]:border-glow">
      <h3 className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 font-display text-[15px] font-semibold tracking-tight">
        <Link to={to} className="outline-none after:absolute after:inset-0 after:content-['']">
          {title}
        </Link>
        <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-muted transition-colors group-hover:text-glow" />
      </h3>
      <div className="flex min-h-52 flex-1 items-center justify-center overflow-hidden p-5" aria-hidden="true" inert>
        {children}
      </div>
    </article>
  )
}

export default function Resumen() {
  // La galería se muestra sin menú lateral: el buscador lo abre este botón (o Ctrl K).
  const { openSearch } = useOutletContext() ?? {}
  // La portada muestra las primeras 6 de cada grupo; "Ver todos" lleva a la página con todas (con el menú lateral).
  const all = useLocation().pathname.endsWith('/todos')
  return (
    <>
      <PageHeader title={all ? d("Todos los componentes") : d("Componentes")}>{d("Lo que hay hoy en Arclit. Cada tarjeta lleva a su página, con todas las formas y estados.")}</PageHeader>
      <div className="flex flex-wrap items-center gap-3 pb-2">
        <Button as={Link} to="/documentacion/instalacion">{d("Empezar")}<ArrowRight size={18} />
        </Button>
        {openSearch && (
          <Button variant="off" onClick={openSearch} aria-keyshortcuts="Control+K">
            <Search size={16} aria-hidden="true" />
            {d("Buscar componente")}
          </Button>
        )}
      </div>

      <Section title={d("Entrada|grupo")} layout="stack">
        <div className={`grid gap-5 sm:grid-cols-2 xl:grid-cols-3 ${all ? '' : '[&>article:nth-child(n+7)]:hidden'}`}>
          <Card to="/componentes/boton" title={d("Botón")}>
            <div className="flex items-center gap-3">
              <Button shape="circle" size="sm" tabIndex={-1} aria-label={d("Ejemplo")}>
                <Plus size={18} />
              </Button>
              <Button size="sm" tabIndex={-1}>{d("Cobrar")}</Button>
              <Button variant="off" size="sm" tabIndex={-1}>{d("Cancelar")}</Button>
            </div>
          </Card>

          <Card to="/componentes/campo" title={d("Campo")}>
            <Field label={d("Cliente")} placeholder={d("Mesa o nombre")} className="w-full max-w-[14rem]" tabIndex={-1} />
          </Card>

          <Card to="/componentes/area-de-texto" title={d("Área de texto")}>
            <div className="w-full max-w-[15rem]">
              <Textarea label={d("Comentario")} rows={2} maxLength={80} defaultValue={d("Escribí acá…")} tabIndex={-1} />
            </div>
          </Card>

          <Card to="/componentes/casilla" title={d("Casilla")}>
            <div className="grid gap-3">
              <Checkbox defaultChecked tabIndex={-1}>{d("Marcada")}</Checkbox>
              <Checkbox indeterminate tabIndex={-1}>{d("Algunas")}</Checkbox>
              <Checkbox tabIndex={-1}>{d("Sin marcar")}</Checkbox>
            </div>
          </Card>

          <Card to="/componentes/opciones" title={d("Opciones")}>
            <RadioGroup
              label={d("Plan")}
              defaultValue="b"
              options={[{ value: 'a', label: d("Libre") }, { value: 'b', label: d("Equipo") }, { value: 'c', label: d("Empresa") }]}
            />
          </Card>

          <Card to="/componentes/interruptor" title={d("Interruptor")}>
            <div className="grid gap-4">
              <Switch defaultChecked tabIndex={-1}>{d("Encendido")}</Switch>
              <Switch tabIndex={-1}>{d("Apagado")}</Switch>
            </div>
          </Card>

          <Card to="/componentes/deslizador" title={d("Deslizador")}>
            <div className="w-full max-w-[15rem]">
              <Slider label={d("Volumen")} defaultValue={65} format={(v) => `${v}%`} tabIndex={-1} />
            </div>
          </Card>

          <Card to="/componentes/calendario" title={d("Calendario")}>
              <div className="[zoom:0.55]"><Calendar defaultValue={new Date()} /></div>
          </Card>

          <Card to="/componentes/campo-de-fecha" title={d("Campo de fecha")}>
              <div className="w-full max-w-[14rem]"><DatePicker label={d("Fecha de entrega")} tabIndex={-1} /></div>
          </Card>

          <Card to="/componentes/selector" title={d("Selector")}>
              <div className="w-full max-w-[14rem]"><Select label={d("Zona")} options={[{ value: 'salon', label: d("Salón") }, { value: 'terraza', label: d("Terraza") }]} defaultValue="salon" /></div>
          </Card>

          <Card to="/componentes/campo-numerico" title={d("Campo numérico")}>
              <div className="w-full max-w-[12rem]"><NumberField label={d("Cantidad")} min={1} max={10} defaultValue={3} /></div>
          </Card>

          <Card to="/componentes/control-segmentado" title={d("Control segmentado")}>
              <Segmented label={d("Vista")} defaultValue="semana" options={[{ value: 'dia', label: d("Día") }, { value: 'semana', label: d("Semana") }, { value: 'mes', label: d("Mes") }]} />
          </Card>

          <Card to="/componentes/deslizador-de-rango" title={d("Deslizador de rango")}>
              <div className="w-full max-w-[15rem]"><RangeSlider label={d("Precio")} min={10} max={580} step={10} defaultValue={[60, 420]} format={(v) => '$' + v} /></div>
          </Card>

          <Card to="/componentes/codigo-de-verificacion" title={d("Código de verificación")}>
              <OtpInput length={4} defaultValue="48" label={d("Código de verificación")} />
          </Card>

          <Card to="/componentes/puntuacion" title={d("Puntuación")}>
              <Rating defaultValue={4} label={d("Puntuación")} />
          </Card>

          <Card to="/componentes/subida-de-archivos" title={d("Subida de archivos")}>
              <div className="w-full max-w-[16rem]">
                <FileDropzone label={d("Adjuntos")} />
              </div>
          </Card>

          <Card to="/componentes/menu" title={d("Menú desplegable")}>
            <div className="menu" data-open="true" style={{ position: 'relative', top: 'auto', transform: 'none', visibility: 'visible', opacity: 1, minWidth: '11rem' }}>
              <span className="menu-light" data-on="true" style={{ '--top': '0.35rem', '--height': '2.3rem' }} />
              <span className="menu-item">{d("Editar")}</span>
              <span className="menu-item">{d("Duplicar")}</span>
              <span className="menu-item">{d("Compartir")}</span>
            </div>
          </Card>
        </div>
      </Section>

      <Section title={d("Contenido")} layout="stack">
        <div className={`grid gap-5 sm:grid-cols-2 xl:grid-cols-3 ${all ? '' : '[&>article:nth-child(n+7)]:hidden'}`}>
          <Card to="/componentes/acordeon" title={d("Acordeón")}>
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

          <Card to="/componentes/alerta" title={d("Alerta")}>
            <div className="w-full max-w-[17rem]">
              <Alert tone="lit" title={d("Proyecto publicado")}>{d("Ya se puede ver.")}</Alert>
            </div>
          </Card>

          <Card to="/componentes/avatar" title={d("Avatar")}>
            <AvatarGroup
              label={d("Ejemplo")}
              max={3}
              people={[{ name: d("Ana Pérez"), status: 'online' }, { name: d("Luis Gómez") }, { name: d("Marta Díaz") }, { name: d("Tomás Ruiz") }]}
            />
          </Card>

          <Card to="/componentes/esqueleto" title={d("Esqueleto")}>
            <div className="flex w-full max-w-[15rem] items-center gap-3">
              <Skeleton width="3rem" height="3rem" rounded="full" />
              <SkeletonText lines={2} />
            </div>
          </Card>

          <Card to="/componentes/separador" title={d("Separador")}>
            <div className="grid w-full max-w-[15rem] gap-5">
              <Divider />
              <Divider lit>o</Divider>
            </div>
          </Card>

          <Card to="/componentes/tabla" title={d("Tabla")}>
            <div className="pointer-events-none w-[17rem] shrink-0 [zoom:0.55] sm:[zoom:0.6] 2xl:[zoom:0.85]">
              <Table
                label={d("Ejemplo")}
                columns={[{ key: 'n', label: d("Producto") }, { key: 'p', label: d("Stock"), align: 'right', meter: true }]}
                defaultSort={{ key: 'p', dir: 'desc' }}
                rows={[{ id: 1, n: d("Café"), p: 48 }, { id: 2, n: d("Medialuna"), p: 120 }, { id: 3, n: d("Brownie"), p: 14 }]}
                selectable
                selected={new Set([2])}
                onSelectedChange={() => {}}
              />
            </div>
          </Card>

          <Card to="/componentes/tecla" title={d("Tecla")}>
            <Kbd keys={[d("Ctrl"), 'K']} />
          </Card>

          <Card to="/componentes/insignia" title={d("Insignia")}>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge>{d("Borrador")}</Badge>
              <Badge tone="lit" dot pulse>{d("En vivo")}</Badge>
              <Badge tone="outline">{d("Archivado")}</Badge>
            </div>
          </Card>

          <Card to="/componentes/burbujas-de-chat" title={d("Burbujas de chat")}>
              <div className="flex w-full max-w-[16rem] flex-col gap-2">
                <ChatBubble name="Lucía">{d("¿Hablamos mañana?")}</ChatBubble>
                <ChatBubble from="me" time="10:04" status="read">{d("Dale, mañana.")}</ChatBubble>
              </div>
          </Card>

          <Card to="/componentes/linea-de-tiempo" title={d("Línea de tiempo")}>
              <div className="w-full max-w-[16rem]">
                <Timeline current={1} label={d("Ejemplo")} items={[{ title: d("Recibido") }, { title: d("Preparando") }, { title: d("Entregado") }]} />
              </div>
          </Card>

          <Card to="/componentes/testimonio" title={d("Testimonio")}>
              <div className="w-full max-w-[16rem]">
                <Testimonial name={d("Lucía Paz")} role={d("Diseñadora")}>{d("Se siente distinto: la luz marca dónde mirar.")}</Testimonial>
              </div>
          </Card>

          <Card to="/componentes/paneles-de-imagenes" title={d("Paneles de imágenes")}>
            <ImagePanels
              label={d("Ejemplo")}
              height="9rem"
              items={[
                { src: `${import.meta.env.BASE_URL}ejemplos/paisaje.webp`, alt: d("Un lago de montaña al amanecer, con neblina") },
                { src: `${import.meta.env.BASE_URL}ejemplos/producto.webp`, alt: d("Unos auriculares negros con reflejos violetas") },
                { src: `${import.meta.env.BASE_URL}ejemplos/cafe.webp`, alt: d("Un café con espuma y una medialuna sobre una mesa de madera") },
              ]}
            />
          </Card>

          <Card to="/componentes/carrusel" title={d("Carrusel")}>
              <div className="w-full max-w-[16rem]">
                <Carousel label={d("Ejemplo")} ratio="1 / 1" controls={false}>
                  <CarouselImage src={`${import.meta.env.BASE_URL}ejemplos/paisaje.webp`} alt="" caption={d("Paisaje")} />
                  <CarouselImage src={`${import.meta.env.BASE_URL}ejemplos/producto.webp`} alt="" caption={d("Producto")} />
                </Carousel>
              </div>
          </Card>

          <Card to="/componentes/etiqueta" title={d("Etiqueta")}>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <Chip onRemove={() => {}}>{d("Rojo")}</Chip>
                <Chip tone="glow">{d("Nuevo")}</Chip>
              </div>
          </Card>

          <Card to="/componentes/tarjeta" title={d("Tarjeta")}>
            <UiCard tone="lit" className="w-full max-w-[14rem]">
              <CardHeader title={d("Todo en orden")} description={d("La luz ya está arriba.")} />
            </UiCard>
          </Card>

          <Card to="/componentes/tarjeta-de-plan" title={d("Tarjeta de plan")}>
              <div className="[zoom:0.62]"><PricingCard className="w-[17rem]" name="Pro" price="$12" period={d("/mes")} featured features={[d("Proyectos sin límite"), d("Soporte prioritario")]} action={<Button shape="rect" tabIndex={-1}>{d("Elegir plan")}</Button>} /></div>
          </Card>

          <Card to="/componentes/cifra" title={d("Cifra")}>
              <div className="w-full max-w-[13rem]"><Stat label={d("En curso")} value="12" delta="+2" trend={[6, 7, 7, 9, 8, 10, 12]} trendLabel={d("Ejemplo")} /></div>
          </Card>

          <Card to="/componentes/graficos" title={d("Gráficos")}>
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

          <Card to="/componentes/actividad" title={d("Actividad")}>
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

          <Card to="/componentes/estado-vacio" title={d("Estado vacío")}>
            <EmptyState icon={Inbox} title={d("Sin mensajes")} action={<Button size="xs" tabIndex={-1}>{d("Escribir")}</Button>} className="!p-2" />
          </Card>

          <Card to="/componentes/pie-de-pagina" title={d("Pie de página")}>
            <Footer
              className="!pt-4 !pb-0"
              brand="faro."
              columns={[{ title: d("Producto"), links: [{ label: d("Resumen") }] }]}
            />
          </Card>

          <Card to="/componentes/arco-de-luz" title={d("Arco de luz")}>
            <LightArc value={72} label={d("Avance")} className="!w-36">
              <span className="text-2xl font-semibold">72%</span>
            </LightArc>
          </Card>

          <Card to="/componentes/progreso" title={d("Progreso")}>
            <div className="grid w-full max-w-[15rem] gap-5">
              <Progress label={d("Subiendo")} value={62} showValue />
              <Progress label={d("Buscando…")} size="sm" />
            </div>
          </Card>

          <Card to="/componentes/cargando" title={d("Cargando")}>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Spinner label={d("Cargando")} />
              <Spinner variant="arc" label={d("Cargando")} />
              <Spinner variant="dots" label={d("Cargando")} />
              <Spinner variant="bars" label={d("Cargando")} />
              <Spinner variant="pulse" label={d("Cargando")} />
            </div>
          </Card>
        </div>
      </Section>

      <Section title={d("Superposiciones")} layout="stack">
        <div className={`grid gap-5 sm:grid-cols-2 xl:grid-cols-3 ${all ? '' : '[&>article:nth-child(n+7)]:hidden'}`}>
          <Card to="/componentes/modal" title={d("Modal")}>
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

          <Card to="/componentes/panel" title={d("Panel lateral")}>
              <div className="relative h-36 w-56 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]" aria-hidden="true">
                <span className="absolute top-3 left-3 h-2 w-20 rounded bg-white/15" />
                <span className="absolute top-8 left-3 h-2 w-14 rounded bg-white/10" />
                <div className="absolute inset-y-0 right-0 w-24 border-l border-white/15 bg-black p-3">
                  <span className="block h-2 w-12 rounded bg-white/25" />
                  <span className="mt-3 block h-1.5 w-16 rounded bg-white/10" />
                  <span className="mt-2 block h-1.5 w-10 rounded bg-white/10" />
                </div>
              </div>
          </Card>

          <Card to="/componentes/tooltip" title={d("Tooltip")}>
            <div className="pt-10">
              <span className="tooltip-wrap">
                <Button variant="off" shape="circle" aria-label={d("Copiar")} tabIndex={-1}>
                  <Copy size={20} aria-hidden="true" />
                </Button>
                <span className="tooltip" data-open="true" data-side="top">{d("Copiar")}</span>
              </span>
            </div>
          </Card>

          <Card to="/componentes/aviso" title={d("Aviso")}>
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

          <Card to="/componentes/paleta-de-comandos" title={d("Paleta de comandos")}>
            <Kbd keys={[d("Ctrl"), 'K']} />
          </Card>

          <Card to="/componentes/popover" title={d("Popover")}>
            <div className="grid justify-items-center">
              <Button variant="off" size="xs" tabIndex={-1}>{d("Más información")}</Button>
              <div className="popover" data-side="bottom" style={{ position: 'relative', marginTop: '10px', '--ax': '50%', width: '13rem', animation: 'none' }}>
                <span className="popover-beam" aria-hidden="true" />
                <p className="m-0 text-sm text-muted">{d("El plan se renueva solo cada mes.")}</p>
              </div>
            </div>
          </Card>

          <Card to="/componentes/recorrido" title={d("Recorrido")}>
            <div className="relative h-24 w-60 overflow-hidden rounded-xl" aria-hidden="true">
              <span className="absolute top-4 left-4 h-2 w-24 rounded bg-white/15" />
              <span className="absolute top-4 right-4 h-2 w-10 rounded bg-white/15" />
              <span className="absolute bottom-4 left-4 h-2 w-16 rounded bg-white/15" />
              <span className="absolute top-9 left-1/2 h-9 w-24 -translate-x-1/2 rounded-lg bg-white/10" />
              <span className="tour-spot" style={{ position: 'absolute', top: '2.1rem', left: '50%', width: '7rem', height: '2.9rem', translate: '-50% 0', borderRadius: '0.8rem' }} />
            </div>
          </Card>

          <Card to="/componentes/campo-con-busqueda" title={d("Campo con búsqueda")}>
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
        </div>
      </Section>

      <Section title={d("Navegación")} layout="stack">
        <div className={`grid gap-5 sm:grid-cols-2 xl:grid-cols-3 ${all ? '' : '[&>article:nth-child(n+7)]:hidden'}`}>
          <Card to="/componentes/navegacion/isla" title={d("Isla dinámica")}>
            <IslandPreview open={false} />
          </Card>

          <Card to="/componentes/navegacion/dock" title={d("Dock inferior")}>
            <DockPreview />
          </Card>

          <Card to="/componentes/navegacion/barra-superior" title={d("Barra superior")}>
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

          <Card to="/componentes/navegacion/barra-lateral" title={d("Barra lateral")}>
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

          <Card to="/componentes/navegacion/barra-inferior" title={d("Barra inferior")}>
              <BottomBar
                placement="inline"
                label={d("Ejemplo de barra inferior")}
                value="inicio"
                onChange={() => {}}
                items={[{ id: 'inicio', label: d("Inicio"), icon: House }, { id: 'avisos', label: d("Avisos"), icon: Bell }, { id: 'perfil', label: d("Perfil"), icon: User }]}
              />
          </Card>

          <Card to="/componentes/navegacion/pestanas" title={d("Pestañas con luz")}>
            <Tabs
              preview
              size="sm"
              label={d("Ejemplo de pestañas")}
              value="campo"
              items={[{ id: 'boton', label: d("Botón") }, { id: 'campo', label: d("Campo") }, { id: 'isla', label: d("Isla") }]}
            />
          </Card>

          <Card to="/componentes/navegacion/migas" title={d("Migas de luz")}>
            <Breadcrumbs
              label={d("Ejemplo")}
              maxItems={4}
              items={[{ label: d("Proyectos") }, { label: d("Ava") }, { label: d("Informes") }]}
            />
          </Card>

          <Card to="/componentes/navegacion/paginacion" title={d("Paginación")}>
            <Pagination page={3} pageCount={8} onChange={() => {}} siblings={0} />
          </Card>

          <Card to="/componentes/navegacion/pasos" title={d("Pasos")}>
            <div className="w-full max-w-[17rem]">
              <Stepper steps={[{ label: d("Cuenta") }, { label: d("Local") }, { label: d("Listo") }]} current={1} />
            </div>
          </Card>
        </div>
      </Section>
      {!all && (
        <div className="flex justify-center pt-4">
          <Button as={Link} to="/componentes/todos">
            {d("Ver todos")}
            <ArrowRight size={18} aria-hidden="true" />
          </Button>
        </div>
      )}
    </>
  )
}
