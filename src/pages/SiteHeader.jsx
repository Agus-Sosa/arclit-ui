import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, ChartColumn, LayoutDashboard, Settings, Table2, ToggleRight, Globe, Layers, SquareMousePointer } from 'lucide-react'
import Navbar from '../nav/navbar/Navbar.jsx'
import { Button } from '../ui.jsx'
import { groups } from './docs/DocsLayout.jsx'

// Cuántos componentes hay: las páginas del grupo "Componentes" del menú de la documentación (sin los rótulos de subcategoría).
const componentCount = groups.find((g) => g.title === 'Componentes').items.filter((item) => item.to).length

// La barra del sitio, en la portada: la propia Barra superior de Arclit, con los enlaces a la vista.
// (En la documentación sigue la isla, que ahí acompaña a la barra lateral.)
const items = [
  { id: 'inicio', label: 'Inicio', to: '/' },
  {
    id: 'componentes',
    label: 'Componentes',
    children: [
      { id: 'boton', label: 'Botón', desc: 'Con el arco de luz al enfocar', icon: SquareMousePointer, to: '/componentes/boton' },
      { id: 'tabla', label: 'Tabla', desc: 'Búsqueda, páginas y selección', icon: Table2, to: '/componentes/tabla' },
      { id: 'calendario', label: 'Calendario', desc: 'Elegí un día, con teclado', icon: Calendar, to: '/componentes/calendario' },
      { id: 'cifra', label: 'Cifra', desc: 'Un número con su rastro de luz', icon: ChartColumn, to: '/componentes/cifra' },
      { id: 'interruptor', label: 'Interruptor', desc: 'Encendido o apagado', icon: ToggleRight, to: '/componentes/interruptor' },
      { id: 'todos', label: 'Ver todos', desc: `Los ${componentCount} componentes`, icon: Layers, to: '/componentes' },
    ],
  },
  {
    id: 'ejemplos',
    label: 'Ejemplos',
    children: [
      { id: 'landing', label: 'Landing', desc: 'El sitio de un producto', icon: Globe, to: '/ejemplos/landing' },
      { id: 'tablero', label: 'Tablero', desc: 'Proyectos, cifras y tabla', icon: LayoutDashboard, to: '/ejemplos/tablero' },
      { id: 'ajustes', label: 'Ajustes', desc: 'Formularios y avisos', icon: Settings, to: '/ejemplos/ajustes' },
      { id: 'agenda', label: 'Agenda', desc: 'Calendario y turnos', icon: Calendar, to: '/ejemplos/agenda' },
    ],
  },
  { id: 'instalacion', label: 'Instalación', to: '/componentes/instalacion' },
]

export default function SiteHeader() {
  return (
    <Navbar
      label="Arclit"
      sticky
      className="mt-4"
      brand={
        <Link to="/" className="text-lg font-bold tracking-tight text-white no-underline">
          arc<span className="text-glow">lit</span>
        </Link>
      }
      items={items}
      actions={
        <Button as={Link} to="/componentes" shape="rect" size="sm">
          Empezar
          <ArrowRight size={15} />
        </Button>
      }
      menuActions={
        <Button as={Link} to="/componentes" shape="rect" size="sm">
          Empezar
          <ArrowRight size={15} />
        </Button>
      }
    />
  )
}
