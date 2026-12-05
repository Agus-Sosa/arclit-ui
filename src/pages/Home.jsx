import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Bell, Plus, SlidersHorizontal } from 'lucide-react'
import { Button, Field } from '../ui.jsx'
import IslandPreview from '../nav/island/IslandPreview.jsx'
import Hero from './Hero.jsx'

function Tile({ title, text, to, className = '', children }) {
  return (
    <div className={`arc-ring flex flex-col rounded-3xl border border-white/10 bg-surface/60 p-6 ${className}`}>
      <div className="flex min-h-40 flex-1 items-center justify-center py-4">{children}</div>
      <div className="mt-5 border-t border-line pt-4">
        <h3 className="font-display text-base font-bold tracking-tight">{title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
        <Link to={to} className="mt-3 inline-flex items-center gap-1.5 text-sm text-glow hover:underline">
          Ver el detalle
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}

export default function Home() {
  const [filter, setFilter] = useState('todos')

  return (
    <>
      <Hero />

      <section className="py-10">
        <h2 className="font-display text-2xl font-bold tracking-tight">Lo que hay hoy</h2>
        <p className="mt-4 max-w-lg text-muted">
          Tres componentes y una barra de navegación. Probalos desde acá: son los mismos de la otra pantalla.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-6">
          <Tile
            className="md:col-span-4"
            to="/componentes/boton"
            title="Botón"
            text="Tres variantes (luminoso, apagado y fantasma), tres formas y siete estados, con el foco de teclado incluido."
          >
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button shape="circle" aria-label="Ajustes">
                <SlidersHorizontal size={22} />
              </Button>
              <Button shape="circle" variant="off" aria-label="Notificaciones">
                <Bell size={22} />
              </Button>
              <Button>
                <Plus size={18} />
                Nuevo ticket
              </Button>
              <Button variant="off">Cancelar</Button>
              <Button selected>Seleccionado</Button>
            </div>
          </Tile>

          <Tile
            className="md:col-span-2"
            to="/componentes/campo"
            title="Campo"
            text="Al enfocarlo, el borde se enciende y sube la luz de abajo. Todavía es un borrador."
          >
            <Field label="Cliente" placeholder="Mesa o nombre" className="w-full" />
          </Tile>

          <Tile
            className="md:col-span-3"
            to="/componentes/boton"
            title="Segmentado"
            text="Botones sueltos, no una barra pegada: solo se enciende el que elegiste."
          >
            <div role="group" aria-label="Filtro de ejemplo" className="flex flex-wrap justify-center gap-3">
              {['todos', 'pendientes', 'cobrados'].map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={filter === f ? 'glow' : 'off'}
                  selected={filter === f}
                  onClick={() => setFilter(f)}
                  className="capitalize"
                >
                  {f}
                </Button>
              ))}
            </div>
          </Tile>

          <Tile
            className="md:col-span-3"
            to="/componentes/navegacion/isla"
            title="Isla dinámica"
            text="La barra de esta página: flota, se expande despacio, se cierra con Escape y se usa con teclado o con toque."
          >
            <IslandPreview />
          </Tile>
        </div>
      </section>

      <section className="grid items-start gap-10 border-t border-line py-12 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">Un valor cambia toda la luz</h2>
          <p className="mt-3 text-muted">
            El código del componente se copia a tu proyecto. El color sale de una variable: la cambiás en un
            lugar y todos los botones, campos y bordes se tiñen distinto.
          </p>
        </div>
        <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-5 font-mono text-[13px] leading-7 text-fg">
          <code>
            <span className="text-muted"># 1. copiás el componente</span>
            {'\n'}
            <span className="text-muted select-none">$ </span>pnpm dlx arclit@latest add button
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
        <h2 className="font-display text-2xl font-bold tracking-tight">Todos los estados, en una pantalla</h2>
        <p className="mt-3 max-w-lg text-muted">
          Reposo, hover, presionado, seleccionado, foco y deshabilitado, uno al lado del otro.
        </p>
        <div className="mt-6">
          <Button as={Link} to="/componentes">
            Ver los componentes
            <ArrowRight size={18} />
          </Button>
        </div>
      </section>
    </>
  )
}
