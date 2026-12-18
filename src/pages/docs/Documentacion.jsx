import { Link } from 'react-router-dom'
import { Copy, Download, Keyboard, LayoutGrid, Palette, Sparkles } from 'lucide-react'
import { PageHeader, Section } from './parts.jsx'
import { d } from './i18n.js'

// Una guía: un enlace con ícono, nombre y una línea que dice qué vas a encontrar.
function Guide({ to, icon: Icon, title, text }) {
  return (
    <article className="arc-ring group relative flex flex-col gap-3 rounded-2xl border border-white/10 bg-black p-6 transition-colors hover:border-white/25 has-[a:focus-visible]:border-glow">
      <span className="grid size-10 place-items-center rounded-full bg-white/5 text-glow" aria-hidden="true">
        <Icon size={20} />
      </span>
      <h3 className="font-display text-base font-bold tracking-tight">
        <Link to={to} className="outline-none after:absolute after:inset-0 after:content-['']">
          {title}
        </Link>
      </h3>
      <p className="m-0 text-sm text-muted">{text}</p>
    </article>
  )
}

export default function Documentacion() {
  return (
    <>
      <PageHeader title={d("Documentación")}>{d("Guías para empezar, personalizar la luz, usar el teclado y seguir las versiones. Cada componente tiene, además, su propia página.")}</PageHeader>

      <Section title={d("Guías")} layout="stack">
        <div className="grid gap-5 sm:grid-cols-2">
          <Guide to="/documentacion/instalacion" icon={Download} title={d("Instalación")} text={d("El comando, los estilos y tres formas de personalizar.")} />
          <Guide to="/documentacion/luz" icon={Palette} title={d("Personalizar la luz")} text={d("Dos variables de CSS cambian el color de todo el sistema.")} />
          <Guide to="/documentacion/accesibilidad" icon={Keyboard} title={d("Teclado y accesibilidad")} text={d("Las teclas de cada componente y lo que se resuelve solo.")} />
          <Guide to="/documentacion/copiar" icon={Copy} title={d("Copiar componentes")} text={d("Llevá un componente a tu proyecto para modificarlo.")} />
          <Guide to="/documentacion/novedades" icon={Sparkles} title={d("Novedades")} text={d("Qué trae cada versión del paquete.")} />
          <Guide to="/componentes" icon={LayoutGrid} title={d("Componentes")} text={d("Cada pieza, con todas sus formas y estados.")} />
        </div>
      </Section>
    </>
  )
}
