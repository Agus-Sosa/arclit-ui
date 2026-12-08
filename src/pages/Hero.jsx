import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui.jsx'

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center py-12 text-center lg:py-16">
      <h1 className="font-display text-4xl leading-[1.1] font-bold tracking-tight sm:text-6xl">
        Componentes donde la luz marca lo importante.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
        Componentes de interfaz para React: botones, campos, barras de navegación y más. Se instalan como un
        paquete y se personalizan con props, estilos o una variable de CSS.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button as={Link} to="/componentes/instalacion">
          Empezar
          <ArrowRight size={18} />
        </Button>
        <Button as={Link} to="/componentes/boton" variant="off">
          Ver los componentes
        </Button>
      </div>
      <p className="mt-5 text-sm text-muted">Todavía en construcción: el comando de instalación es de ejemplo.</p>
    </section>
  )
}
