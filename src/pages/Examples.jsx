import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Segmented } from '../ui.jsx'
// Capturas de las páginas de /ejemplos. Se regeneran con `pnpm capture:hero <nombre>` (después de `pnpm build`).
import landing from '../assets/hero-landing.webp'
import tablero from '../assets/hero-tablero.webp'
import ajustes from '../assets/hero-ajustes.webp'
import agenda from '../assets/hero-agenda.webp'

const examples = [
  {
    id: 'landing',
    label: 'Landing',
    src: landing,
    title: 'El sitio de un producto',
    text: 'Barra superior, título con formulario, cifras con su rastro de luz, un panel de producto con gráficos y actividad, planes y preguntas frecuentes.',
    alt: 'Un sitio web de producto hecho con Arclit: barra superior, título, formulario, cifras con su rastro de luz y planes.',
  },
  {
    id: 'tablero',
    label: 'Tablero',
    src: tablero,
    title: 'Un tablero de proyectos',
    text: 'Barra lateral, cifras, gráfico de avance y dona por estado, una tabla con filtros, actividad y una paleta de comandos con Ctrl K.',
    alt: 'Un tablero de proyectos hecho con Arclit: barra lateral, cifras, tabla de proyectos y calendario.',
  },
  {
    id: 'ajustes',
    label: 'Ajustes',
    src: ajustes,
    title: 'Los ajustes de una cuenta',
    text: 'Formularios con campos, un selector de zona horaria con búsqueda, interruptores de avisos, el plan con su detalle y un estado vacío para las claves.',
    alt: 'Una pantalla de ajustes de cuenta hecha con Arclit: perfil, notificaciones y plan.',
  },
  {
    id: 'agenda',
    label: 'Agenda',
    src: agenda,
    title: 'Una agenda de turnos',
    text: 'Calendario, un aviso encendido, una lista de espera vacía, una tabla ordenable y una paleta Ctrl K para saltar a un paciente.',
    alt: 'Una agenda de turnos hecha con Arclit: calendario, filtros, aviso y tabla de turnos.',
  },
]

export default function Examples() {
  const [id, setId] = useState('landing')
  const current = examples.find((e) => e.id === id)

  return (
    <section aria-labelledby="ejemplos-titulo" className="py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 id="ejemplos-titulo" className="m-0 text-3xl text-balance font-semibold tracking-tight text-white sm:text-4xl">
          Pantallas completas, hechas solo con Arclit.
        </h2>
        <p className="mt-4 text-[17px] leading-relaxed text-muted">
          Cada ejemplo es una página real que podés abrir y recorrer.
        </p>
        <div className="mt-8 flex justify-center">
          <Segmented
            label="Ejemplo"
            value={id}
            onChange={setId}
            options={examples.map((e) => ({ value: e.id, label: e.label }))}
          />
        </div>
      </div>

      <Link
        to={'/ejemplos/' + current.id}
        aria-label={'Abrir el ejemplo: ' + current.title}
        className="group relative mt-10 block aspect-[16/10] overflow-hidden rounded-[14px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12),0_50px_100px_-50px_rgb(var(--glow)/0.7)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_rgb(var(--glow-light)/0.5),0_50px_100px_-46px_rgb(var(--glow)/0.9)]"
      >
        <img
          key={current.id}
          src={current.src}
          alt={current.alt}
          width="1440"
          height="900"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg bg-black/60 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur-sm transition-colors group-hover:text-glow">
          Abrir el ejemplo
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </Link>

      <div className="mx-auto mt-6 max-w-2xl text-center" aria-live="polite">
        <h3 className="m-0 text-[17px] font-semibold text-white">{current.title}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{current.text}</p>
      </div>
    </section>
  )
}
