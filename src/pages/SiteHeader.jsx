import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Navbar from '../nav/navbar/Navbar.jsx'
import { Button } from '../ui.jsx'
import LanguageSwitch from './LanguageSwitch.jsx'
import { useSiteLanguage } from './SiteLanguage.jsx'

// La barra del sitio, en la portada: la propia Barra superior de Arclit, con los enlaces a la vista.
// (En la documentación sigue la isla, que ahí acompaña a la barra lateral.)
const buildItems = (h) => [
  { id: 'inicio', label: h.home, to: '/' },
  { id: 'componentes', label: h.components, to: '/componentes' },
  { id: 'ejemplos', label: h.examples, to: '/ejemplos' },
  { id: 'documentacion', label: h.docs, to: '/documentacion' },
]

export default function SiteHeader() {
  const h = useSiteLanguage().c.header
  return (
    <Navbar
      label={h.label}
      sticky
      className="mt-4"
      brand={
        <Link to="/" className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-white no-underline">
          <img src={`${import.meta.env.BASE_URL}arclit-mark.svg`} alt="" aria-hidden="true" className="size-6" />
          <span>
            arc<span className="text-glow">lit</span>
          </span>
        </Link>
      }
      items={buildItems(h)}
      actions={
        <>
          <LanguageSwitch />
          <Button as={Link} to="/componentes" shape="rect" size="sm" data-wide-only>
            {h.start}
            <ArrowRight size={15} />
          </Button>
        </>
      }
      menuActions={
        <>
          <Button as={Link} to="/componentes" shape="rect" size="sm">
            {h.start}
            <ArrowRight size={15} />
          </Button>
        </>
      }
    />
  )
}
