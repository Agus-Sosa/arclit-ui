import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { Button, Drawer, Field, RangeSlider, Select } from '../../ui.jsx'
import { Sidebar, SidebarUser } from '../../nav/sidebar/Sidebar.jsx'
import { demoBrand, demoGroups, demoMark } from './sidebarDemo.jsx'
// El hash del sello es el de los dos archivos del paquete del panel, uno detrás del otro.
import drawerCode from '../../ui/Drawer.jsx?raw'
import drawerStyles from '../../ui/drawer.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const drawerSource = drawerCode + drawerStyles

const brands = localized(() => ([d("Adidas"), d("Nike"), d("Puma"), d("Reebok"), d("Vans")].map((b) => ({ value: b.toLowerCase(), label: b }))))
const colors = localized(() => ([
  { value: 'rojo', label: d("Rojo") },
  { value: 'naranja', label: d("Naranja") },
  { value: 'azul', label: d("Azul") },
  { value: 'verde', label: d("Verde") },
  { value: 'negro', label: d("Negro") },
  { value: 'blanco', label: d("Blanco") },
]))
const genres = localized(() => ([
  { value: 'mujer', label: d("Mujer") },
  { value: 'hombre', label: d("Hombre") },
  { value: 'unisex', label: d("Unisex") },
]))
const sizes = localized(() => (['S', 'M', 'L', d("XL")].map((t) => ({ value: t, label: t }))))

const behaviors = localized(() => ([
  [d("Entrada"), d("Es una tarjeta flotante, con aire alrededor y las esquinas poco redondeadas. Entra desde un costado con un poco de elasticidad y trae la luz: sube desde abajo, el borde inferior se enciende y el lado por donde entra lleva un filo de luz. Al cerrar, la salida también se anima.")],
  [d("Ícono"), d("Con `icon` se muestra un ícono en un círculo con luz, a la izquierda del título, igual que en el Modal.")],
  [d("Fondo"), d("La página de atrás se desenfoca y se oscurece, igual que en el modal y en la isla.")],
  [d("Cerrar"), d("Con la cruz, con Escape o con un clic en el fondo. Todo llama a `onClose`: quien lo usa decide qué hacer.")],
  [d("Foco"), d("Al abrir, el foco queda atrapado adentro y el resto de la página no responde; al cerrar, vuelve al botón que lo abrió. Lo hace el <dialog> nativo del navegador.")],
  [d("Largo"), d("El título y los botones de abajo quedan fijos; si el contenido es largo, se desplaza solo el cuerpo.")],
  [d("Lado y tamaño"), d("side=\"right\" (por defecto), \"left\" o \"bottom\" (una hoja que sube desde abajo, pensada para celulares); size=\"md\" (por defecto), \"lg\" o \"nav\" (angosto, del ancho de una barra lateral). En pantallas angostas ocupa todo el ancho menos el aire de los costados.")],
  [d("Sin marco"), d("Con bare no dibuja cabecera, cuerpo ni pie: lo que le pasás ocupa todo el panel. Sirve para un menú: una Barra lateral con `embedded` y `onClose`. El título no se ve, pero sigue siendo el nombre accesible del panel.")],
  [d("Cuándo usarlo"), d("Para detalles, filtros o un formulario corto que no justifican una pantalla nueva. Para una pregunta rápida de sí o no, es mejor el Modal.")],
]))

export default function Panel() {
  const [side, setSide] = useState(null) // null: cerrado; 'right' o 'left': abierto de ese lado
  const [menu, setMenu] = useState(false) // el panel con el menú adentro
  const [item, setItem] = useState('tablero')
  const close = () => setSide(null)

  return (
    <>
      <PageHeader
        title={d("Panel lateral")}
        stamp={{ version: 'v1', name: 'panel', file: 'src/ui/ (Drawer.jsx + drawer.css)', source: drawerSource }}
      >{d("Una ventana que entra desde un costado y ocupa todo el alto. Se apoya en el diálogo nativo del navegador.")}</PageHeader>

      <Section n="01" title={d("Probalo")} note={d("Cerralo con Escape, con la cruz o con un clic afuera.")} layout="stack"
        code={`<Drawer
  open={open}
  onClose={close}
  side="right"             // o "left"
  icon={SlidersHorizontal}
  title="Filtros"
  description="Elegí qué querés ver."
  footer={<Button shape="rect" onClick={close}>Aplicar filtros</Button>}
>
  <Field variant="line" icon={Search} placeholder="Buscar filtro…" />
  <RangeSlider label="Precio" min={10} max={580} format={(v) => '$' + v} />
  <Select multiple label="Color" options={colors} />
</Drawer>`}
      >
        <Preview className="gap-4 py-12">
          <Button onClick={() => setSide('right')}>{d("Abrir a la derecha")}</Button>
          <Button variant="off" onClick={() => setSide('left')}>{d("Abrir a la izquierda")}</Button>
        </Preview>
      </Section>

      <Section n="02" title={d("Con un menú adentro")} note={d("Una barra lateral dentro de un panel sin marco.")} layout="stack"
        code={`<Drawer open={menu} onClose={() => setMenu(false)} side="left" size="nav" bare title="Menú principal">
  <Sidebar embedded label="Menú principal" groups={groups} value={item} onChange={setItem} />
</Drawer>`}
      >
        <Preview className="gap-4 py-12">
          <Button variant="off" onClick={() => setMenu(true)}>{d("Abrir el menú")}</Button>
        </Preview>
      </Section>

      <Section n="03" title={d("Cómo se comporta")} layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors().map(([term, text]) => (
            <div key={term} className="contents">
              <dt className="font-medium text-fg">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Drawer open={menu} onClose={() => setMenu(false)} side="left" size="nav" bare title={d("Menú principal")}>
        <Sidebar
          embedded
          label={d("Menú principal")}
          mark={demoMark}
          brand={demoBrand}
          groups={demoGroups()}
          value={item}
          onChange={(id) => {
            setItem(id)
            setMenu(false)
          }}
          onClose={() => setMenu(false)}
          footer={<SidebarUser name={d("Agustín Sosa")} role={d("Administrador")} onClick={() => {}} />}
        />
      </Drawer>

      <Drawer
        open={side !== null}
        onClose={close}
        side={side ?? 'right'}
        icon={SlidersHorizontal}
        title={d("Filtros")}
        description={d("Elegí qué querés ver.")}
        footer={
          <>
            <Button variant="off" shape="rect" onClick={close}>{d("Restablecer")}</Button>
            <Button shape="rect" className="flex-1" onClick={close}>{d("Aplicar filtros")}</Button>
          </>
        }
      >
        <div className="grid gap-6">
          <Field variant="line" icon={Search} placeholder={d("Buscar filtro…")} aria-label={d("Buscar filtro")} />
          <RangeSlider label={d("Precio")} min={10} max={580} step={10} defaultValue={[10, 420]} format={(v) => `$${v}`} />
          <Select label={d("Marca")} placeholder={d("Elegí la marca")} options={brands()} />
          <Select
            multiple
            label={d("Color")}
            placeholder={d("Elegí los colores")}
            defaultValue={['rojo', 'naranja', 'azul']}
            options={colors()}
          />
          <Select label={d("Género")} placeholder={d("Elegí el género")} options={genres()} />
          <Select label={d("Talle")} placeholder={d("Elegí el talle")} options={sizes()} />
        </div>
      </Drawer>
    </>
  )
}
