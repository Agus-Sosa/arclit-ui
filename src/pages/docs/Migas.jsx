import { useState } from 'react'
import Breadcrumbs from '../../nav/breadcrumbs/Breadcrumbs.jsx'
import { Button } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete de las migas, uno detrás del otro.
import breadcrumbsCode from '../../nav/breadcrumbs/Breadcrumbs.jsx?raw'
import breadcrumbsStyles from '../../nav/breadcrumbs/breadcrumbs.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const breadcrumbsSource = breadcrumbsCode + breadcrumbsStyles

// Un árbol de ejemplo para recorrer: cada paso agrega un eslabón.
const steps = localized(() => ([d("Proyectos"), d("Ava Solution"), d("Sistemas"), d("Punto de venta"), d("Informes"), d("Ventas del mes")]))

const behaviors = localized(() => ([
  [d("El hilo"), d("Los eslabones anteriores son botones o enlaces apagados, unidos por un hilo de luz que se enciende más cuanto más cerca está de donde estás.")],
  [d("Donde estás"), d("El último eslabón es el único encendido: lleva el relleno y el arco de un botón seleccionado, y entra con un poco de elasticidad cada vez que cambia. No se puede tocar.")],
  [d("Camino largo"), d("Si hay más de `maxItems` eslabones, se muestran el primero, un \"…\" y los últimos. Al tocar el \"…\" se ve el camino completo.")],
  [d("Enlaces o botones"), d("Cada eslabón puede llevar `to` (un enlace del enrutador) o `onClick` (un botón). Con las dos formas, el teclado y el foco funcionan igual.")],
  [d("Accesibilidad"), d("Es un <nav> con una lista ordenada, y la página actual lleva aria-current=\"page\".")],
]))

export default function Migas() {
  const [depth, setDepth] = useState(3)
  const items = steps().slice(0, depth).map((label, i) => ({ label, onClick: () => setDepth(i + 1) }))

  return (
    <>
      <PageHeader
        title={d("Migas de luz")}
        stamp={{ version: 'v1', name: 'migas', file: 'src/nav/breadcrumbs/ (Breadcrumbs.jsx + breadcrumbs.css)', source: breadcrumbsSource }}
      >{d("El camino donde estás, como una cadena de eslabones unidos por un hilo de luz. Solo el último está encendido.")}</PageHeader>

      <Section n="01" title={d("Recorrelo")} note={d("Bajá un nivel o tocá un eslabón para volver.")} layout="stack"
        code={`const items = [
  { label: 'Inicio', onClick: () => setDepth(1) },
  { label: 'Componentes', onClick: () => setDepth(2) },
]

<Breadcrumbs items={items} label="Ruta de ejemplo" maxItems={6} />`}
      >
        <Preview className="flex-col gap-8 py-12">
          <Breadcrumbs items={items} label={d("Ruta de ejemplo")} maxItems={6} />
          <div className="flex gap-3">
            <Button size="sm" disabled={depth >= steps().length} onClick={() => setDepth((d) => Math.min(steps().length, d + 1))}>{d("Entrar un nivel")}</Button>
            <Button size="sm" variant="off" disabled={depth <= 1} onClick={() => setDepth((d) => Math.max(1, d - 1))}>{d("Subir un nivel")}</Button>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Un camino largo")} note={d("Con un máximo de 4, se recorta en el medio.")} layout="stack"
        code={`<Breadcrumbs items={items} label="Ruta larga" maxItems={4} />   // recorta en el medio`}
      >
        <Preview className="py-12">
          <div className="max-w-full overflow-x-auto p-1">
            <Breadcrumbs items={steps().map((label) => ({ label, onClick: () => {} }))} label={d("Ruta larga de ejemplo")} maxItems={4} />
          </div>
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
