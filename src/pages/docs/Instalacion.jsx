import { InstallCommand } from '../../ui.jsx'
import { PageHeader, Preview, Section } from './parts.jsx'

export default function Instalacion() {
  return (
    <>
      <PageHeader title="Instalación">
        La idea: un comando copia el componente a tu proyecto y el código pasa a ser tuyo. Todavía no está
        publicado, así que el comando es de ejemplo.
      </PageHeader>

      <Section n="01" title="Elegí tu gestor" layout="stack">
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <InstallCommand />
          </div>
        </Preview>
      </Section>

      <Section n="02" title="Cambiá el color de la luz" note="Una sola variable." layout="stack">
        <pre className="w-full max-w-xl overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-5 font-mono text-[13px] leading-7 text-fg">
          <code>
            <span className="text-muted">/* src/index.css */</span>
            {'\n'}
            :root {'{'}
            {'\n'}
            {'  '}--glow: <span className="text-glow">78 49 170</span>; <span className="text-muted">/* #4E31AA */</span>
            {'\n'}
            {'  '}--glow-light: <span className="text-glow">196 181 253</span>; <span className="text-muted">/* #C4B5FD */</span>
            {'\n'}
            {'}'}
          </code>
        </pre>
        <p className="w-full max-w-xl text-muted">
          <code className="font-mono text-sm text-fg">--glow</code> pinta los rellenos y los resplandores.{' '}
          <code className="font-mono text-sm text-fg">--glow-light</code> se usa para textos y bordes, que
          necesitan un tono más claro para leerse sobre fondo oscuro.
        </p>
      </Section>
    </>
  )
}
