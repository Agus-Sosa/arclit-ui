import { useState } from 'react'
import { Button, Checkbox, Drawer, RadioGroup } from '../../ui.jsx'
import { Sidebar, SidebarUser } from '../../nav/sidebar/Sidebar.jsx'
import { demoBrand, demoGroups, demoMark } from './sidebarDemo.jsx'
// El hash del sello es el de los dos archivos del paquete del panel, uno detrás del otro.
import drawerCode from '../../ui/Drawer.jsx?raw'
import drawerStyles from '../../ui/drawer.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const drawerSource = drawerCode + drawerStyles

const behaviors = [
  ['Entrada', 'Es una tarjeta flotante, con aire alrededor y las cuatro esquinas redondeadas. Entra desde un costado con un poco de elasticidad y trae la luz subiendo desde abajo. Al cerrar, la salida también se anima.'],
  ['Fondo', 'La página de atrás se desenfoca y se oscurece, igual que en el modal y en la isla.'],
  ['Cerrar', 'Con la cruz, con Escape o con un clic en el fondo. Todo llama a `onClose`: quien lo usa decide qué hacer.'],
  ['Foco', 'Al abrir, el foco queda atrapado adentro y el resto de la página no responde; al cerrar, vuelve al botón que lo abrió. Lo hace el <dialog> nativo del navegador.'],
  ['Largo', 'El título y los botones de abajo quedan fijos; si el contenido es largo, se desplaza solo el cuerpo.'],
  ['Lado y tamaño', 'side="right" (por defecto) o "left"; size="md" (por defecto), "lg" o "nav" (angosto, del ancho de una barra lateral). En pantallas angostas ocupa todo el ancho menos el aire de los costados.'],
  ['Sin marco', 'Con bare no dibuja cabecera, cuerpo ni pie: lo que le pasás ocupa todo el panel. Sirve para un menú: una Barra lateral con `embedded` y `onClose`. El título no se ve, pero sigue siendo el nombre accesible del panel.'],
  ['Cuándo usarlo', 'Para detalles, filtros o un formulario corto que no justifican una pantalla nueva. Para una pregunta rápida de sí o no, es mejor el Modal.'],
]

export default function Panel() {
  const [side, setSide] = useState(null) // null: cerrado; 'right' o 'left': abierto de ese lado
  const [menu, setMenu] = useState(false) // el panel con el menú adentro
  const [item, setItem] = useState('tablero')
  const close = () => setSide(null)

  return (
    <>
      <PageHeader
        title="Panel lateral"
        stamp={{ version: 'v1', name: 'panel', file: 'src/ui/ (Drawer.jsx + drawer.css)', source: drawerSource }}
      >
        Una ventana que entra desde un costado y ocupa todo el alto. Se apoya en el diálogo nativo del navegador.
      </PageHeader>

      <Section n="01" title="Probalo" note="Cerralo con Escape, con la cruz o con un clic afuera." layout="stack"
        code={`<Drawer
  open={open}
  onClose={close}
  side="right"             // o "left"
  title="Filtros"
  description="Elegí qué querés ver en la lista."
  footer={<Button onClick={close}>Aplicar</Button>}
>
  …el contenido…
</Drawer>`}
      >
        <Preview className="gap-4 py-12">
          <Button onClick={() => setSide('right')}>Abrir a la derecha</Button>
          <Button variant="off" onClick={() => setSide('left')}>
            Abrir a la izquierda
          </Button>
        </Preview>
      </Section>

      <Section n="02" title="Con un menú adentro" note="Una barra lateral dentro de un panel sin marco." layout="stack"
        code={`<Drawer open={menu} onClose={() => setMenu(false)} side="left" size="nav" bare title="Menú principal">
  <Sidebar embedded label="Menú principal" groups={groups} value={item} onChange={setItem} />
</Drawer>`}
      >
        <Preview className="gap-4 py-12">
          <Button variant="off" onClick={() => setMenu(true)}>
            Abrir el menú
          </Button>
        </Preview>
      </Section>

      <Section n="03" title="Cómo se comporta" layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors.map(([term, text]) => (
            <div key={term} className="contents">
              <dt className="font-medium text-fg">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Drawer open={menu} onClose={() => setMenu(false)} side="left" size="nav" bare title="Menú principal">
        <Sidebar
          embedded
          label="Menú principal"
          mark={demoMark}
          brand={demoBrand}
          groups={demoGroups}
          value={item}
          onChange={(id) => {
            setItem(id)
            setMenu(false)
          }}
          onClose={() => setMenu(false)}
          footer={<SidebarUser name="Agustín Sosa" role="Administrador" onClick={() => {}} />}
        />
      </Drawer>

      <Drawer
        open={side !== null}
        onClose={close}
        side={side ?? 'right'}
        title="Filtros"
        description="Elegí qué querés ver en la lista."
        footer={
          <>
            <Button variant="off" onClick={close}>
              Limpiar
            </Button>
            <Button onClick={close}>Aplicar</Button>
          </>
        }
      >
        <div className="grid gap-7">
          <RadioGroup
            label="Ordenar por"
            defaultValue="fecha"
            options={[
              { value: 'fecha', label: 'Más recientes' },
              { value: 'precio', label: 'Menor precio' },
              { value: 'nombre', label: 'Nombre' },
            ]}
          />
          <div className="grid gap-3">
            <p className="m-0 text-sm font-medium text-white">Mostrar</p>
            <Checkbox defaultChecked>Con stock</Checkbox>
            <Checkbox>Agotados</Checkbox>
            <Checkbox defaultChecked>Ofertas</Checkbox>
          </div>
        </div>
      </Drawer>
    </>
  )
}
