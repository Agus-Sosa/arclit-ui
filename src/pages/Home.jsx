import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui.jsx'
import Catalog from './Catalog.jsx'
import Examples from './Examples.jsx'
import Hero from './Hero.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Examples />
      <Catalog />

      <section className="grid items-start gap-10 border-t border-line py-12 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">Un valor cambia toda la luz</h2>
          <p className="mt-3 text-muted">
            Instalás el paquete y importás los componentes. El color sale de una variable: la cambiás en un
            lugar y todos los botones, campos y bordes se tiñen distinto.
          </p>
        </div>
        <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-5 font-mono text-[13px] leading-7 text-fg">
          <code>
            <span className="text-muted"># 1. instalás el paquete</span>
            {'\n'}
            <span className="text-muted select-none">$ </span>pnpm add arclit
            {'\n\n'}
            <span className="text-muted"># 2. en tu index.css, elegís el color de la luz</span>
            {'\n'}
            --glow: <span className="text-glow">78 49 170</span>;
            {'\n\n'}
            <span className="text-muted"># el comando es de ejemplo: todavía no está publicado</span>
          </code>
        </pre>
      </section>

      <section className="border-t border-line py-12">
        <h2 className="font-display text-2xl font-bold tracking-tight">Empezá por el principio</h2>
        <p className="mt-3 max-w-lg text-muted">La instalación, los componentes y el color de la luz, en orden.</p>
        <div className="mt-6">
          <Button as={Link} to="/componentes/instalacion" shape="rect">
            Ir a la instalación
            <ArrowRight size={18} />
          </Button>
        </div>
      </section>
    </>
  )
}
