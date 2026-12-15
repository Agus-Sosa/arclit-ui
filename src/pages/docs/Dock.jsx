import { useRef } from 'react'
import DockNav from '../../nav/dock/Dock.jsx'
// El hash del sello es el de los dos archivos del paquete del dock, uno detrás del otro.
import dockCode from '../../nav/dock/Dock.jsx?raw'
import dockStyles from '../../nav/dock/dock.css?raw'
import { PageHeader, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const dockSource = dockCode + dockStyles

const behaviors = localized(() => ([
  [d("Posición"), d("Abajo al centro. En el celular queda donde llega el pulgar, que es lo que la isla de arriba no logra.")],
  [d("Apertura"), d("El menú crece hacia arriba desde la cabecera, con la misma entrada escalonada de la isla pero cayendo desde arriba.")],
  [d("Secciones"), d("Tocar “Componentes” desliza el menú y el dock se agranda con una tarjeta por página. La flecha de la izquierda vuelve.")],
  [d("Scroll"), d("Al bajar se esconde hacia abajo; al subir (o al volver al inicio) vuelve. Abierto, no se esconde.")],
  [d("Teclado"), d("Tab lo abre (solo el foco de teclado). Escape lo cierra. Elegir una página lo cierra solo.")],
  [d("Usarlo"), d("Para que sea la navegación de toda la página, poné <Dock /> en lugar de <Island /> en App.jsx.")],
]))

export default function Dock() {
  const scrollRef = useRef(null)

  return (
    <>
      <PageHeader
        title={d("Dock inferior")}
        stamp={{ version: 'v1', name: 'dock', file: 'src/nav/dock/ (Dock.jsx + dock.css)', source: dockSource }}
      >{d("La isla de navegación, anclada abajo al centro. Es la misma pieza con la dirección invertida: abre hacia arriba y se esconde hacia abajo.")}</PageHeader>

      <Section n="01" title={d("Probalo")} note={d("Scrolleá adentro del recuadro y pasá el mouse por el dock.")} layout="stack"
        code={`<Dock placement="inline" scrollRef={scrollRef} label="Dock de ejemplo" />
// placement: "fixed" (por defecto) o "inline"
// Es parte de este sitio: todavía no está en el paquete.`}
      >
        {/* Un recuadro con su propio scroll: el dock va "inline", anclado abajo del recuadro y no de la pantalla. */}
        <div className="arc-ring relative h-[26rem] overflow-hidden rounded-2xl border border-white/10 bg-black">
          <div ref={scrollRef} className="h-full overflow-y-auto px-6 py-6">
            <div className="grid gap-4" aria-hidden="true">
              {Array.from({ length: 16 }, (_, i) => (
                <div key={i} className="grid gap-2">
                  <div className="h-3 w-1/3 rounded bg-white/10" />
                  <div className="h-2.5 w-full rounded bg-white/5" />
                  <div className="h-2.5 w-5/6 rounded bg-white/5" />
                </div>
              ))}
            </div>
            <p className="pt-6 pb-24 text-center font-mono text-xs text-muted">{d("Contenido de ejemplo")}</p>
          </div>
          <DockNav placement="inline" scrollRef={scrollRef} label={d("Dock de ejemplo")} />
        </div>
      </Section>

      <Section n="02" title={d("Cómo se comporta")} layout="stack">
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
