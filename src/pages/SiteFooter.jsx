import { Link } from 'react-router-dom'
import { Footer } from '../ui.jsx'
import { useSiteLanguage } from './SiteLanguage.jsx'

// El pie del sitio (solo en la portada), con el componente Footer. Los enlaces son reales.
export default function SiteFooter() {
  const f = useSiteLanguage().c.footer
  const columns = [
    {
      title: f.start,
      links: [
        { label: f.docs, to: '/documentacion' },
        { label: f.install, to: '/documentacion/instalacion' },
        { label: f.allComponents, to: '/componentes' },
      ],
    },
    {
      title: f.components,
      links: [
        { label: f.button, to: '/componentes/boton' },
        { label: f.table, to: '/componentes/tabla' },
        { label: f.charts, to: '/componentes/graficos' },
        { label: f.palette, to: '/componentes/paleta-de-comandos' },
      ],
    },
    {
      title: f.examples,
      links: [
        { label: f.landing, to: '/ejemplos/landing' },
        { label: f.board, to: '/ejemplos/tablero' },
        { label: f.settings, to: '/ejemplos/ajustes' },
        { label: f.agenda, to: '/ejemplos/agenda' },
      ],
    },
  ]
  return (
    <Footer
      linkAs={Link}
      brand={
        <span className="inline-flex items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}arclit-mark.svg`} alt="" aria-hidden="true" className="size-6" />
          <span>
            arc<span className="text-[rgb(var(--glow-light))]">lit</span>
          </span>
        </span>
      }
      description={f.description}
      columns={columns}
      legal={f.legal}
      status={f.status}
    />
  )
}
