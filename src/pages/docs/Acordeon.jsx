import { Accordion } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del acordeón, uno detrás del otro.
import accordionCode from '../../ui/Accordion.jsx?raw'
import accordionStyles from '../../ui/accordion.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const accordionSource = accordionCode + accordionStyles

const faq = [
  {
    id: 'instalar',
    title: '¿Cómo se instala un componente?',
    content: 'Se instala el paquete (pnpm add arclit) y se importan los componentes. Todavía no está publicado: el comando es de ejemplo.',
  },
  {
    id: 'luz',
    title: '¿Qué significa la luz?',
    content: 'Que algo está activo o es importante. Lo secundario queda apagado, sin luz. Acá, el riel de la izquierda se enciende en el ítem abierto.',
  },
  {
    id: 'color',
    title: '¿Puedo cambiar el color?',
    content: 'Sí: la luz sale de una sola variable (--glow) en src/index.css. Cambiando ese valor cambia todo el sistema.',
  },
]

const behaviors = [
  ['Un riel de luz', 'A la izquierda de cada ítem hay un riel apagado; en el ítem abierto se enciende de arriba hacia abajo.'],
  ['Un ítem o varios', 'Con type="single" (por defecto) abrir uno cierra el anterior, y se puede cerrar todo. Con type="multiple" se abren los que quieras.'],
  ['Alto real', 'El contenido crece animando su alto verdadero (de 0fr a 1fr), no una altura fija, así que funciona con textos de cualquier largo.'],
  ['Teclado', 'Enter y Espacio abren y cierran. Flecha abajo y arriba pasan de un título al siguiente (la última salta a la primera); Inicio y Fin van a los extremos.'],
  ['Accesibilidad', 'Cada título es un botón con aria-expanded conectado a su región. Cerrado, el contenido no recibe foco ni lo lee el lector de pantalla.'],
]

export default function Acordeon() {
  return (
    <>
      <PageHeader
        title="Acordeón"
        stamp={{ version: 'v1', name: 'acordeón', file: 'src/ui/ (Accordion.jsx + accordion.css)', source: accordionSource }}
      >
        Una lista de títulos que abren y cierran su contenido. El que está abierto lleva un riel de luz a la
        izquierda.
      </PageHeader>

      <Section n="01" title="Uno a la vez" note="Probalo con el mouse y con las flechas." layout="stack"
        code={`const faq = [
  { id: 'luz', title: '¿Qué significa la luz?', content: 'Que algo está activo o es importante.' },
  // …
]

<Accordion items={faq} defaultOpen={['luz']} />`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <Accordion items={faq} defaultOpen={['luz']} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title="Varios abiertos" layout="stack"
        code={`<Accordion items={faq} type="multiple" defaultOpen={['instalar', 'color']} />`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <Accordion items={faq} type="multiple" defaultOpen={['instalar', 'color']} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title="Cómo se comporta" layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors.map(([term, text]) => (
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
