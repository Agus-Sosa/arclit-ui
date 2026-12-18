import IslandPreview from '../../nav/island/IslandPreview.jsx'
// El hash del sello es el de los tres archivos del paquete de la isla, uno detrás del otro.
import islandCode from '../../nav/island/Island.jsx?raw'
import islandData from '../../nav/island/islandData.js?raw'
import islandStyles from '../../nav/island/island.css?raw'

import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const islandSource = islandCode + islandData + islandStyles

const behaviors = localized(() => ([
  [d("Mouse"), d("Al entrar se abre despacio. Al salir se cierra casi enseguida (0,12 s de gracia y 0,4 s de animación).")],
  [d("Secciones"), d("Tocar “Componentes” desliza el menú y la isla se agranda con una tarjeta por página. La flecha de la izquierda vuelve al menú.")],
  [d("Elegir"), d("Al elegir una página la isla se cierra sola (a los 0,18 s, para que se vea la selección). Si el mouse sigue encima, no se reabre hasta que salga.")],
  [d("Clic"), d("En el botón grande: si está abierta, se cierra al instante; si está cerrada, se abre y queda fijada.")],
  [d("Teclado"), d("Tab la abre (solo el foco de teclado, no los clics). Escape la cierra.")],
  [d("Toque"), d("El botón grande abre y cierra. Tocar afuera la cierra.")],
  [d("Scroll"), d("Al bajar sube y sale de la pantalla; al subir (o al volver al inicio) vuelve. Abierta, no se esconde.")],
  [d("Filas"), d("Cada fila de items es un enlace directo ({ to, label, desc }) o una sección ({ key, label, base, items }) que se abre con una tarjeta por página. Las secciones pueden repartir sus páginas en pestañas con groups.")],
  [d("Fondo"), d("Mientras está abierta, la página se oscurece y se desenfoca. Con backdrop={false} no pasa.")],
]))

export default function Isla() {
  return (
    <>
      <PageHeader title={d("Isla dinámica")} stamp={{ version: 'v2', name: 'isla', file: 'src/nav/island/ (Island.jsx + islandData.js + island.css)', source: islandSource }}>{d("Es la barra de esta página. Flota arriba, en reposo muestra el logo y la pantalla donde estás, y se agranda cuando pasás el mouse.")}</PageHeader>

      <Section n="01" title={d("Abierta")} layout="stack"
        code={`import { Island } from 'arclit/nav'

// va una vez, en la raíz de la app (App.jsx)
<Island
  brand={<Link to="/">Mi app</Link>}
  items={[
    { to: '/', label: 'Inicio', desc: 'La portada' },
    { to: '/precios', label: 'Precios', desc: 'Planes y pagos' },
    // una sección: al tocarla, muestra una tarjeta por página
    {
      key: 'docs', label: 'Documentación', base: '/docs', overview: '/docs',
      items: [{ to: '/docs/instalar', label: 'Instalar', desc: 'El comando', icon: Download }],
    },
  ]}
/>`}
      >
        <Preview className="py-12">
          <IslandPreview />
        </Preview>
      </Section>

      <Section n="02" title={d("Componentes")} note={d("El segundo nivel: se abre al tocar “Componentes”.")} layout="stack">
        <Preview className="py-12">
          <IslandPreview view="components" />
        </Preview>
      </Section>


      <Section n="03" title={d("Cómo se comporta")} note={d("Probala arriba de esta página.")} layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[9rem_1fr]">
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
