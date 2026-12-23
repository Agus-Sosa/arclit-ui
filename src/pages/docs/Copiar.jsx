import { CodeBlock, PageHeader, Section } from './parts.jsx'
import { d } from './i18n.js'

const mono = 'font-mono text-sm text-fg'
const text = 'w-full max-w-2xl text-muted'

export default function Copiar() {
  return (
    <>
      <PageHeader title={d("Copiar componentes")}>{d("Sacá un componente del paquete y llevalo a tu proyecto para modificarlo a fondo.")}</PageHeader>

      <Section n="01" title={d("Cuándo conviene")} layout="stack">
        <p className={text}>
          {d("Para usar Arclit tal cual, instalá el paquete: es lo más simple y recibís las mejoras al actualizar. Copiar un componente sirve cuando necesitás cambiarlo por dentro, más de lo que permiten las propiedades y las variables de color. Desde ese momento el archivo es tuyo y no se actualiza solo.")}
        </p>
      </Section>

      <Section n="02" title={d("Dónde están los fuentes")} layout="stack">
        <p className={text}>
          {d("El paquete trae una carpeta")} <code className={mono}>registry</code> {d("con una copia de los fuentes y una ficha por componente:")}
        </p>
        <CodeBlock
          code={`node_modules/arclit/registry/
  components/   Button.jsx, Modal.jsx, modal.css, cx.js…
  manifests/    button.json, modal.json… e index.json`}
        />
        <p className={text}>
          {d("La ficha de un componente dice qué archivos tiene, de qué otros componentes depende y qué paquetes necesita. Por ejemplo, la del Botón:")}
        </p>
        <CodeBlock
          code={`{
  "name": "button",
  "version": "0.1.11",
  "files": [{ "path": "Button.jsx", "hash": "f6b148e6…" }],
  "dependencies": [],
  "requires": ["cx", "spinner"],
  "styles": "arclit/styles.css",
  "needsTailwind": true
}`}
        />
        <ul className={`${text} m-0 flex list-disc flex-col gap-2 pl-5`}>
          <li><code className={mono}>files</code> {d("son los archivos del componente, cada uno con su hash SHA-256.")}</li>
          <li><code className={mono}>requires</code> {d("son otros archivos de Arclit que el componente importa. Hay que copiarlos también, y los de ellos, que tienen su propia ficha.")}</li>
          <li><code className={mono}>dependencies</code> {d("son paquetes de npm que tenés que instalar, como lucide-react.")}</li>
          <li><code className={mono}>needsTailwind</code> {d("avisa si el componente usa clases de Tailwind. Si es true, tu proyecto necesita Tailwind para que se vea igual. Es una estimación.")}</li>
        </ul>
      </Section>

      <Section n="03" title={d("Copiarlo")} layout="stack">
        <p className={text}>{d("Por ejemplo, el Botón. Primero mirá qué necesita:")}</p>
        <CodeBlock code={`cat node_modules/arclit/registry/manifests/button.json`} />
        <p className={text}>
          {d("Dice que requiere")} <code className={mono}>cx</code> {d("y")} <code className={mono}>spinner</code>{d(", y el spinner a su vez requiere")} <code className={mono}>arcgeometry</code>, <code className={mono}>cx</code> {d("y")} <code className={mono}>language</code>{d(". Copiá todos esos archivos, desde la raíz de tu proyecto, a una misma carpeta, porque se importan entre sí con rutas como")} <code className={mono}>./cx.js</code>:
        </p>
        <CodeBlock
          code={`mkdir -p src/arclit
cp node_modules/arclit/registry/components/{Button.jsx,Spinner.jsx,spinner.css,arcGeometry.js,Language.jsx,messages.js,cx.js} src/arclit/`}
        />
        <p className={text}>
          {d("Después importalo desde tu carpeta en lugar de desde el paquete:")}
        </p>
        <CodeBlock
          code={`import { Button } from './arclit/Button.jsx'`}
        />
        <p className={text}>
          {d("Seguí importando")} <code className={mono}>arclit/styles.css</code> {d("una vez en tu archivo de entrada: de ahí salen los colores, la luz y los estilos de los componentes. Si querés cambiar también el CSS de un componente, copiá su archivo")} <code className={mono}>.css</code> {d("e importalo vos desde tu copia.")}
        </p>
      </Section>

      <Section n="04" title={d("Saber si lo tocaste")} layout="stack">
        <p className={text}>
          {d("Cada archivo de una ficha trae su hash. Si calculás el hash de tu copia y coincide, es idéntica a la del paquete; si no, la modificaste:")}
        </p>
        <CodeBlock code={`sha256sum src/arclit/Button.jsx`} />
        <p className={text}>
          {d("Las fichas están pensadas para que Sigil, el sistema de versiones del mismo autor, o cualquier otra herramienta las lea: son JSON simple y no hace falta saber nada de Arclit.")}
        </p>
      </Section>
    </>
  )
}
