import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui.jsx'
import { RingAnchor } from './LightThread.jsx'
import { useSiteLanguage } from './SiteLanguage.jsx'

// El cierre de la portada: el aro del logo rodea una última invitación, como en el inicio.
export default function Closing({ on }) {
  const t = useSiteLanguage().c.closing
  return (
    <section
      aria-labelledby="cierre-titulo"
      className="relative isolate mx-auto flex min-h-[32rem] max-w-3xl flex-col items-center justify-center overflow-x-clip py-20 text-center"
    >
      <RingAnchor on={on} className="absolute top-1/2 left-1/2 -z-10 w-[min(94vw,34rem)] -translate-x-1/2 -translate-y-1/2" />
      <h2 id="cierre-titulo" className="m-0 max-w-md text-3xl text-balance font-semibold tracking-tight text-white sm:text-4xl">
        {t.title}
      </h2>
      <p className="mt-4 max-w-[16.5rem] text-[17px] sm:max-w-sm leading-relaxed text-muted">{t.text}</p>
      <Button as={Link} to="/documentacion/instalacion" shape="rect" className="mt-8">
        {t.cta}
        <ArrowRight size={16} />
      </Button>
    </section>
  )
}
