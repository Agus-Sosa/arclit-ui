import IslandPreview from '../../nav/island/IslandPreview.jsx'
// El hash del sello es el de los tres archivos del paquete de la isla, uno detrás del otro.
import islandCode from '../../nav/island/Island.jsx?raw'
import islandData from '../../nav/island/islandData.js?raw'
import islandStyles from '../../nav/island/island.css?raw'

import { PageHeader, Preview, Section } from './parts.jsx'

const islandSource = islandCode + islandData + islandStyles

const behaviors = [
  ['Mouse', 'Al entrar se abre despacio. Al salir se cierra casi enseguida (0,12 s de gracia y 0,4 s de animación).'],
  ['Secciones', 'Tocar “Componentes” desliza el menú y la isla se agranda con una tarjeta por página. La flecha de la izquierda vuelve al menú.'],
  ['Elegir', 'Al elegir una página la isla se cierra sola (a los 0,18 s, para que se vea la selección). Si el mouse sigue encima, no se reabre hasta que salga.'],
  ['Clic', 'En el botón grande: si está abierta, se cierra al instante; si está cerrada, se abre y queda fijada.'],
  ['Teclado', 'Tab la abre (solo el foco de teclado, no los clics). Escape la cierra.'],
  ['Toque', 'El botón grande abre y cierra. Tocar afuera la cierra.'],
  ['Scroll', 'Al bajar sube y sale de la pantalla; al subir (o al volver al inicio) vuelve. Abierta, no se esconde.'],
]

export default function Isla() {
  return (
    <>
      <PageHeader title="Isla dinámica" stamp={{ version: 'v2', name: 'isla', file: 'src/nav/island/ (Island.jsx + islandData.js + island.css)', source: islandSource }}>
        Es la barra de esta página. Flota arriba, en reposo muestra el logo y la pantalla donde estás, y se
        agranda cuando pasás el mouse.
      </PageHeader>

      <Section n="01" title="Abierta" layout="stack"
        code={`<Island />   // va una vez, en la raíz de la app (App.jsx)
// Es parte de este sitio: todavía no está en el paquete.`}
      >
        <Preview className="py-12">
          <IslandPreview />
        </Preview>
      </Section>

      <Section n="02" title="Componentes" note="El segundo nivel: se abre al tocar “Componentes”." layout="stack">
        <Preview className="py-12">
          <IslandPreview view="components" />
        </Preview>
      </Section>


      <Section n="03" title="Cómo se comporta" note="Probala arriba de esta página." layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[9rem_1fr]">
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
