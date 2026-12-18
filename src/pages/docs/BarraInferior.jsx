import { useState } from 'react'
import { Bell, CirclePlus, House, Search, User } from 'lucide-react'
import BottomBar from '../../nav/bottombar/BottomBar.jsx'
// El hash del sello es el de los dos archivos del paquete de la barra, uno detrás del otro.
import barCode from '../../nav/bottombar/BottomBar.jsx?raw'
import barStyles from '../../nav/bottombar/bottombar.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const barSource = barCode + barStyles

const full = () => [
  { id: 'inicio', label: d("Inicio"), icon: House },
  { id: 'avisos', label: d("Avisos"), icon: Bell },
  { id: 'nuevo', label: d("Nuevo"), icon: CirclePlus, featured: true },
  { id: 'buscar', label: d("Buscar"), icon: Search },
  { id: 'perfil', label: d("Perfil"), icon: User },
]

const behaviors = localized(() => ([
  [d("Destino actual"), d("Se enciende con la luz subiendo desde abajo, el ícono claro, el nombre en blanco y una rayita de luz abajo. La luz es una sola pieza que se desliza, con un poco de elasticidad, hasta el destino que elegís. Lleva aria-current=\"page\".")],
  [d("Botón principal"), d("Un ítem con featured es un círculo con luz que sobresale de la barra. Sirve para la acción que más se usa, como buscar o crear. No se marca como destino actual, y su nombre queda solo para el lector de pantalla.")],
  [d("Sin router"), d("No depende de ninguna librería de rutas: cada toque llama a onChange con el id, y quien la usa decide a dónde ir.")],
  [d("Posición"), d("Va fija abajo de la pantalla, con un margen y el área segura de los celulares con muesca. Con placement=\"inline\" se ancla abajo de su contenedor, como en esta página.")],
  [d("Teclado"), d("Tab recorre los botones y el foco enciende el borde, como en el resto del sistema.")],
  [d("Movimiento reducido"), d("Si el sistema lo pide, no hay transiciones ni el pequeño salto del botón principal.")],
]))

export default function BarraInferior() {
  const [value, setValue] = useState('inicio')
  const [plain, setPlain] = useState('inicio')

  return (
    <>
      <PageHeader
        title={d("Barra inferior")}
        stamp={{ version: 'v1', name: d("barra inferior"), file: 'src/nav/bottombar/ (BottomBar.jsx + bottombar.css)', source: barSource }}
      >{d("La navegación de un celular: una barra abajo con un ícono y un nombre por destino, y la luz en el que estás.")}</PageHeader>

      <Section n="01" title={d("Con botón principal")} note={d("Tocá un destino. El del medio es el botón principal.")} layout="stack"
        code={`import { House, Bell, CirclePlus, Search, User } from 'lucide-react'
import { BottomBar } from 'arclit/nav'

const items = [
  { id: 'inicio', label: 'Inicio', icon: House },
  { id: 'avisos', label: 'Avisos', icon: Bell },
  { id: 'nuevo', label: 'Nuevo', icon: CirclePlus, featured: true },
  { id: 'buscar', label: 'Buscar', icon: Search },
  { id: 'perfil', label: 'Perfil', icon: User },
]

<BottomBar items={items} value={value} onChange={setValue} label="Principal" />`}
      >
        <Preview className="relative h-56 items-end">
          <BottomBar items={full()} value={value} onChange={setValue} label={d("Ejemplo de barra inferior")} placement="inline" />
        </Preview>
      </Section>

      <Section n="02" title={d("Sin botón principal")} note={d("Con cuatro destinos iguales.")} layout="stack"
        code={`<BottomBar items={items.filter((i) => !i.featured)} value={value} onChange={setValue} label="Principal" />`}
      >
        <Preview className="relative h-44 items-end">
          <BottomBar
            items={full().filter((i) => !i.featured)}
            value={plain}
            onChange={setPlain}
            label={d("Ejemplo sin botón principal")}
            placement="inline"
          />
        </Preview>
      </Section>

      <Section n="03" title={d("Cómo se comporta")} layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[9rem_1fr]">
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
