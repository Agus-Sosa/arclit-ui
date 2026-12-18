import { X } from 'lucide-react'
import { Button, InstallCommand } from '../../ui.jsx'
import { CodeBlock, Demo, PageHeader, Preview, Section } from './parts.jsx'
import { d } from './i18n.js'

// Bloque de código sin resultado (con colores y botón de copiar).
function Code({ children }) {
  return <CodeBlock code={children} />
}

const mono = 'font-mono text-sm text-fg'
const text = 'w-full max-w-2xl text-muted'

export default function Instalacion() {
  return (
    <>
      <PageHeader title={d("Instalación")}>{d("Arclit es un paquete: lo instalás, importás los componentes y los personalizás con props, estilos o una variable de CSS.")}</PageHeader>

      <Section n="01" title={d("Instalalo")} layout="stack">
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <InstallCommand />
          </div>
        </Preview>
        <p className={text}>{d("Necesita")} <code className={mono}>{d("react")}</code>, <code className={mono}>{d("react-dom")}</code> y{' '}
          <code className={mono}>{d("lucide-react")}</code> {d("en tu proyecto. La barra superior, el panel lateral y las migas de pan también usan")} <code className={mono}>{d("react-router-dom")}</code>.
        </p>
      </Section>

      <Section n="02" title={d("Importalo")} note={d("Los estilos, una sola vez.")} layout="stack">
        <Code>
          {`// en tu archivo de entrada (main.jsx)
import 'arclit/styles.css'`}
        </Code>
        <Demo
          code={`import { Button } from 'arclit'

<Button variant="glow">Guardar</Button>`}
        >
          <Button variant="glow">{d("Guardar")}</Button>
        </Demo>
        <p className={text}>{d("Si tu proyecto ya tiene Tailwind, su propia tipografía o estilos base, importá")} <code className={mono}>arclit/styles.css</code> {d("antes que tu propio CSS. No trae reset ni variables de tema de Tailwind, y sus utilidades van en una capa que tus clases siempre pisan. Arclit define las variables")} <code className={mono}>--bg</code>, <code className={mono}>--fg</code>, <code className={mono}>--muted</code>, <code className={mono}>--line</code>, <code className={mono}>--surface</code>, <code className={mono}>--float</code> {d("y")} <code className={mono}>--glow</code> {d("en :root: si tu proyecto ya usa alguna con otro sentido, renombrala.")}</p>
        <p className={text}>{d("La navegación se importa de")} <code className={mono}>{d("arclit/nav")}</code>{d(". Dos archivos más son opcionales:")}{' '}
          <code className={mono}>{d("arclit/fonts.css")}</code> {d("carga las tipografías (instalá")}{' '}
          <code className={mono}>{d("@fontsource-variable/inter")}</code> y{' '}
          <code className={mono}>{d("jetbrains-mono")}</code>) y <code className={mono}>{d("arclit/page.css")}</code> {d("pone el fondo con luz en toda la página. Sin las tipografías, los componentes usan las del sistema.")}</p>
      </Section>

      <Section n="03" title={d("Tres formas de personalizarlo")} note={d("De menos a más.")} layout="stack">
        <h3 className="font-display text-base font-bold">{d("1. Props")}</h3>
        <Demo
          code={`// la forma, el tamaño y la variante
<Button variant="off" size="sm" shape="circle" aria-label="Cerrar">
  <X size={16} />
</Button>
<Button variant="ghost" size="sm">Cancelar</Button>
<Button variant="glow" size="md">Guardar</Button>`}
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="off" size="sm" shape="circle" aria-label={d("Cerrar")}>
              <X size={16} />
            </Button>
            <Button variant="ghost" size="sm">{d("Cancelar")}</Button>
            <Button variant="glow" size="md">{d("Guardar")}</Button>
          </div>
        </Demo>

        <h3 className="mt-4 font-display text-base font-bold">{d("2. style y className")}</h3>
        <Demo
          code={`// todos los componentes los aceptan (acá, con Button)
<Button style={{ borderRadius: 6 }} className="uppercase">
  Guardar
</Button>`}
        >
          <Button style={{ borderRadius: 6 }} className="uppercase">{d("Guardar")}</Button>
        </Demo>

        <h3 className="mt-4 font-display text-base font-bold">{d("3. Variables de CSS")}</h3>
        <Code>
          {`/* en tu CSS: cambia la luz de toda la página */
:root { --glow: 78 49 170; }         /* #4E31AA */`}
        </Code>
        <p className={text}>
          <code className={mono}>{d("--glow")}</code> {d("pinta los rellenos y los resplandores.")}{' '}
          <code className={mono}>{d("--glow-light")}</code> {d("se usa para textos y bordes, que necesitan un tono más claro para leerse sobre fondo oscuro. Para cambiar la luz de una sola parte, usá un tono en el contenedor:")}{' '}
          <code className={mono}>{d("danger")}</code> {d("(rojo) o")} <code className={mono}>{d("success")}</code> {d("(verde).")}</p>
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
            <Button>{d("Guardar")}</Button>
            <div data-tone="danger">
              <Button>{d("Eliminar")}</Button>
            </div>
            <div data-tone="success">
              <Button>{d("Listo")}</Button>
            </div>
          </div>
        </Demo>
      </Section>
    </>
  )
}
