import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { InstallCommand } from '../ui.jsx'

export default function Hero() {
  return (
    <section className="mx-auto max-w-3xl py-20 text-center lg:py-28">
      <h1 className="m-0 text-5xl leading-[1.08] text-balance font-semibold tracking-[-0.03em] text-white sm:text-6xl">
        La luz marca lo que importa.
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
        Componentes de React donde solo se enciende lo que está activo. Todo lo demás espera.
      </p>

      <div className="mx-auto mt-10 max-w-sm text-left">
        <InstallCommand />
      </div>

      <Link
        to="/componentes"
        className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-white transition-colors hover:text-glow"
      >
        Ver los componentes
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  )
}
