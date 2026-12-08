import { X } from 'lucide-react'
import { Button, InstallCommand } from '../../ui.jsx'
import { Demo, PageHeader, Preview, Section } from './parts.jsx'

// Bloque de código simple (sin resultado): el texto va tal cual, sin colores.
function Code({ children }) {
  return (
    <pre className="w-full overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-5 font-mono text-[13px] leading-7 text-fg">
      <code>{children}</code>
    </pre>
  )
}

const mono = 'font-mono text-sm text-fg'
const text = 'w-full max-w-2xl text-muted'

export default function Instalacion() {
  return (
    <>
      <PageHeader title="Instalación">
        Arclit es un paquete: lo instalás, importás los componentes y los personalizás con props, estilos o una
        variable de CSS. Todavía no está publicado, así que el comando es de ejemplo.
      </PageHeader>

      <Section n="01" title="Instalalo" layout="stack">
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <InstallCommand />
          </div>
        </Preview>
        <p className={text}>
          Necesita <code className={mono}>react</code>, <code className={mono}>react-dom</code> y{' '}
          <code className={mono}>lucide-react</code> en tu proyecto. La barra superior, el panel lateral y las
          migas de pan también usan <code className={mono}>react-router-dom</code>.
        </p>
      </Section>

      <Section n="02" title="Importalo" note="Los estilos, una sola vez." layout="stack">
        <Code>
          {`// en tu archivo de entrada (main.jsx)
import 'arclit/styles.css'`}
        </Code>
        <Demo
          code={`import { Button } from 'arclit'

<Button variant="glow">Guardar</Button>`}
        >
          <Button variant="glow">Guardar</Button>
        </Demo>
        <p className={text}>
          La navegación se importa de <code className={mono}>arclit/nav</code>. Dos archivos más son opcionales:{' '}
          <code className={mono}>arclit/fonts.css</code> carga las tipografías (instalá{' '}
          <code className={mono}>@fontsource-variable/syne</code>, <code className={mono}>schibsted-grotesk</code>{' '}
          y <code className={mono}>martian-mono</code>) y <code className={mono}>arclit/page.css</code> pone el
          fondo con luz en toda la página. Sin las tipografías, los componentes usan las del sistema.
        </p>
      </Section>

      <Section n="03" title="Tres formas de personalizarlo" note="De menos a más." layout="stack">
        <h3 className="font-display text-base font-bold">1. Props</h3>
        <Demo
          code={`// la forma, el tamaño y la variante
<Button variant="off" size="sm" shape="circle" aria-label="Cerrar">
  <X size={16} />
</Button>
<Button variant="ghost" size="sm">Cancelar</Button>
<Button variant="glow" size="md">Guardar</Button>`}
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="off" size="sm" shape="circle" aria-label="Cerrar">
              <X size={16} />
            </Button>
            <Button variant="ghost" size="sm">
              Cancelar
            </Button>
            <Button variant="glow" size="md">
              Guardar
            </Button>
          </div>
        </Demo>

        <h3 className="mt-4 font-display text-base font-bold">2. style y className</h3>
        <Demo
          code={`// pasan directo al elemento (acá, con Button)
<Button style={{ borderRadius: 6 }} className="uppercase">
  Guardar
</Button>`}
        >
          <Button style={{ borderRadius: 6 }} className="uppercase">
            Guardar
          </Button>
        </Demo>

        <h3 className="mt-4 font-display text-base font-bold">3. Variables de CSS</h3>
        <Code>
          {`/* en tu CSS: cambia la luz de toda la página */
:root { --glow: 78 49 170; }         /* #4E31AA */`}
        </Code>
        <p className={text}>
          <code className={mono}>--glow</code> pinta los rellenos y los resplandores.{' '}
          <code className={mono}>--glow-light</code> se usa para textos y bordes, que necesitan un tono más claro
          para leerse sobre fondo oscuro. Para cambiar la luz de una sola parte, usá un tono en el contenedor:{' '}
          <code className={mono}>danger</code> (rojo) o <code className={mono}>success</code> (verde).
        </p>
        <Demo
          code={`<Button>Guardar</Button>

<div data-tone="danger">
  <Button>Eliminar</Button>
</div>

<div data-tone="success">
  <Button>Listo</Button>
</div>`}
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button>Guardar</Button>
            <div data-tone="danger">
              <Button>Eliminar</Button>
            </div>
            <div data-tone="success">
              <Button>Listo</Button>
            </div>
          </div>
        </Demo>
      </Section>
    </>
  )
}
