import { useState } from 'react'
import { Sidebar, SidebarUser } from '../../nav/sidebar/Sidebar.jsx'
// El hash del sello es el de los dos archivos del paquete de la barra lateral, uno detrás del otro.
import sidebarCode from '../../nav/sidebar/Sidebar.jsx?raw'
import sidebarStyles from '../../nav/sidebar/sidebar.css?raw'
import { demoBrand, demoGroups, demoMark } from './sidebarDemo.jsx'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const sidebarSource = sidebarCode + sidebarStyles

const behaviors = localized(() => ([
  [d("Abrirse sola"), d("Con `expandOnHover` no hay botón: queda colapsada y se abre sola, por encima del contenido, cuando pasás el mouse o la enfocás con el teclado; al salir, se cierra. Reserva el ancho de la colapsada, así la página no se mueve. Un clic con el mouse no la deja abierta.")],
  [d("Colapsar"), d("Con botón, el de arriba la achica de 16 rem a 4,75 rem. Los íconos no se mueven (siempre tienen el mismo relleno a la izquierda): los textos se desvanecen y su ancho baja a cero, así la barra se cierra por el costado sin que nada salte.")],
  [d("Colapsada"), d("Queda el logo corto (y, con botón, el de expandir). Cada ítem muestra su nombre como ayuda al pasar el mouse. Los contadores pasan a ser un puntito sobre el ícono, los títulos de grupo desaparecen y la línea que separa los grupos se mantiene.")],
  [d("Ítem activo"), d("Se llena de luz, igual que un botón seleccionado, con un fundido y sin cambiar de estilo. Pasar el mouse por otro ítem lo ilumina apenas.")],
  [d("Con enrutador"), d("Si cada ítem lleva `to`, es un NavLink y la página actual se detecta sola. Sin `to`, son botones y el activo lo dice `value`.")],
  [d("Grupos y contadores"), d("Cada grupo puede llevar un título y se separa del anterior con una línea. Un ítem con `badge` muestra un contador con luz a la derecha.")],
  [d("Usuario"), d("El pie es un espacio libre. SidebarUser pone un avatar con su nombre y su rol; colapsada, queda solo el avatar.")],
  [d("Teclado"), d("Tab recorre los ítems y el foco enciende el borde del ítem. El botón de colapsar, si lo hay, dice si el menú está expandido (aria-expanded).")],
  [d("Dentro de un panel"), d("Con la propiedad `embedded` no dibuja su propia superficie y ocupa todo lo que la contiene. Con `onClose`, el botón de arriba cierra en vez de colapsar. Así se usa dentro del Panel lateral.")],
  [d("Movimiento reducido"), d("Si el sistema lo pide, la barra cambia de ancho y los ítems de estado sin animación.")],
]))

export default function BarraLateral() {
  const [active, setActive] = useState('tablero')
  const [other, setOther] = useState('mensajes')

  return (
    <>
      <PageHeader
        title={d("Barra lateral")}
        stamp={{ version: 'v1', name: 'barra lateral', file: 'src/nav/sidebar/ (Sidebar.jsx + sidebar.css)', source: sidebarSource }}
      >{d("Un menú vertical con íconos que se puede colapsar a una columna angosta. El ítem actual se llena de luz, y abajo hay lugar para el usuario.")}</PageHeader>

      <Section n="01" title={d("Abierta y colapsada")} note={d("La de la derecha empieza colapsada: pasale el mouse por encima.")} layout="stack"
        code={`const groups = [
  {
    items: [
      { id: 'tablero', label: 'Tablero', icon: LayoutDashboard },
      { id: 'tareas', label: 'Tareas', icon: ClipboardCheck, badge: 3 },
    ],
  },
]

<Sidebar
  label="Menú principal"
  mark={mark}
  brand={brand}
  groups={groups}
  value={active}
  onChange={setActive}
  collapsible={false}      // siempre abierta
  footer={<SidebarUser name="Agustín Sosa" role="Administrador" />}
/>

<Sidebar … expandOnHover />   // colapsada: se abre al pasar el mouse`}
      >
        <Preview className="flex-col items-center gap-10 px-3 py-10 sm:flex-row sm:items-start sm:px-8">
          <div className="h-[42rem] max-w-full">
            <Sidebar
              label={d("Menú de ejemplo, abierta")}
              mark={demoMark}
              brand={demoBrand}
              groups={demoGroups()}
              value={active}
              onChange={setActive}
              collapsible={false}
              footer={<SidebarUser name={d("Agustín Sosa")} role={d("Administrador")} onClick={() => {}} />}
            />
          </div>
          <div className="h-[42rem] max-w-full">
            <Sidebar
              label={d("Menú de ejemplo, colapsada")}
              mark={demoMark}
              brand={demoBrand}
              groups={demoGroups()}
              value={other}
              onChange={setOther}
              expandOnHover
              footer={<SidebarUser name={d("Agustín Sosa")} role={d("Administrador")} onClick={() => {}} />}
            />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Cómo se comporta")} layout="stack">
        <dl className="grid w-full max-w-3xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors().map(([term, text]) => (
            <div key={term} className="contents">
              <dt className="font-medium text-fg">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}
