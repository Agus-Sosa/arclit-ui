import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { InstallCommand } from '../ui.jsx'
import tablero from '../assets/hero-tablero.webp'

export default function Hero() {
  return (
    <section className="mx-auto max-w-3xl py-20 text-center lg:py-28">
      <h1 className="m-0 text-5xl leading-[1.08] text-balance font-semibold tracking-[-0.03em] text-white sm:text-6xl">
        La luz marca lo que importa.
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
        Solo se enciende lo que está activo. Un valor cambia todo el color. Todo funciona con el teclado.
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

/* La imagen fuerte: el Tablero de /ejemplos, con la luz saliendo desde atrás. */
export function HeroShot() {
  return (
    <section aria-label="Un tablero hecho con Arclit" className="relative pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[8%] -top-10 bottom-0 rounded-full bg-[radial-gradient(closest-side,rgb(var(--glow)/0.55),transparent)] blur-3xl transition-colors duration-500"
      />
      <Link
        to="/ejemplos/tablero"
        aria-label="Abrir el ejemplo: un tablero de proyectos"
        className="group relative block aspect-[16/10] overflow-hidden rounded-[14px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14),0_40px_90px_-40px_rgb(0_0_0/0.8)]"
      >
        <img
          src={tablero}
          alt="Un tablero de proyectos hecho con Arclit: barra lateral, cifras, gráfico de avance, proyectos por estado, tabla y actividad."
          width="1440"
          height="900"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg bg-black/60 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur-sm transition-colors group-hover:text-glow">
          Abrir el ejemplo
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </Link>
    </section>
  )
}
