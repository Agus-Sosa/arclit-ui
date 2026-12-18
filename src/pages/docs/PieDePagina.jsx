import { Link } from 'react-router-dom'
import { Footer } from '../../ui.jsx'
import footerCode from '../../ui/Footer.jsx?raw'
import footerStyles from '../../ui/footer.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const footerSource = footerCode + footerStyles

const columns = localized(() => ([
  { title: d("Producto"), links: [{ label: d("Resumen") }, { label: d("Informes") }, { label: d("Precios") }] },
  { title: d("Recursos"), links: [{ label: d("Guías") }, { label: d("Documentación") }] },
  { title: d("Empresa"), links: [{ label: d("Sobre nosotros") }, { label: d("Contacto") }] },
]))

const behaviors = localized(() => ([
  [d("Qué lleva"), d("La marca con una frase, columnas de enlaces y una franja de abajo con el aviso legal y un estado. Todo es opcional.")],
  [d("Tres clases de enlace"), d("Con `to` usa el componente que le pases en `linkAs` (el Link del enrutador). Con `href`, un <a>. Con solo `onClick`, un <button>.")],
  [d("Cuánto miden"), d("Cada enlace mide al menos 44 px de alto en pantallas táctiles y 36 px en escritorio, y entre uno y otro hay un hueco.")],
  [d("Foco"), d("Con el teclado, el enlace enfocado muestra el anillo claro de Arclit y se enciende el texto.")],
  [d("Pantallas chicas"), d("Las columnas pasan de cuatro a tres y, en celular, a dos, con la marca arriba ocupando todo el ancho.")],
  [d("Accesibilidad"), d("Es un `footer`. Cada columna es una navegación (`nav`) con su título como nombre. El punto de luz es decorativo.")],
]))

export default function PieDePagina() {
  return (
    <>
      <PageHeader
        title={d("Pie de página")}
        stamp={{ version: 'v1', name: 'footer', file: 'src/ui/ (Footer.jsx + footer.css)', source: footerSource }}
      >{d("El cierre de un sitio: la marca, columnas de enlaces y una línea de luz que lo separa del resto.")}</PageHeader>

      <Section n="01" title={d("Completo")} layout="stack"
        code={`<Footer\n  brand="faro."\n  description="Entendé a tus usuarios sin armar un dashboard."\n  columns={[{ title: 'Producto', links: [{ label: 'Resumen', href: '#' }] }]}\n  legal="© 2026 faro."\n  status="Todos los sistemas funcionan"\n/>`}
      >
        <Preview className="py-2">
          <Footer
            className="w-full"
            brand="faro."
            description={d("Entendé a tus usuarios sin armar un dashboard.")}
            columns={columns()}
            legal={d("© 2026 faro.")}
            status={d("Todos los sistemas funcionan")}
          />
        </Preview>
      </Section>

      <Section n="02" title={d("Con el enrutador")} note={d("Los enlaces con `to` usan el Link que le pases.")} layout="stack"
        code={`import { Link } from 'react-router-dom'\n\n<Footer\n  linkAs={Link}\n  columns={[{ title: 'Empezar', links: [{ label: 'Instalación', to: '/instalacion' }] }]}\n/>`}
      >
        <Preview className="py-2">
          <Footer
            className="w-full"
            linkAs={Link}
            columns={[{ title: d("Empezar"), links: [{ label: d("Instalación"), to: '/documentacion/instalacion' }, { label: d("Todos los componentes"), to: '/componentes' }] }]}
          />
        </Preview>
      </Section>

      <Section n="03" title={d("Cómo se comporta")} layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors().map(([term, text]) => (
            <div key={term} className="contents">
              <dt className="font-medium text-fg">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}
