import { useState } from 'react'
import { Avatar, Button, Card, CardHeader, Skeleton, SkeletonAvatar, SkeletonText } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del esqueleto, uno detrás del otro.
import skeletonCode from '../../ui/Skeleton.jsx?raw'
import skeletonStyles from '../../ui/skeleton.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const skeletonSource = skeletonCode + skeletonStyles

const behaviors = [
  ['Para qué', 'Ocupa el lugar de algo que todavía carga, para que la página no salte cuando llega el contenido de verdad.'],
  ['La luz', 'Una luz suave cruza cada bloque de izquierda a derecha, una y otra vez. Con "movimiento reducido" queda quieta.'],
  ['Piezas', '<Skeleton> es un bloque de cualquier medida y forma; <SkeletonText> son varios renglones (el último, más corto); <SkeletonAvatar> es un círculo del tamaño de un avatar.'],
  ['Accesibilidad', 'Los bloques son decorativos (aria-hidden). Quien los contiene tiene que declarar `aria-busy="true"` mientras carga y sacarlo cuando llega el contenido, para que el lector de pantalla lo sepa.'],
]

export default function Esqueleto() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <PageHeader
        title="Esqueleto"
        stamp={{ version: 'v1', name: 'esqueleto', file: 'src/ui/ (Skeleton.jsx + skeleton.css)', source: skeletonSource }}
      >
        Un bloque que ocupa el lugar de lo que todavía carga, con una luz suave que lo recorre.
      </PageHeader>

      <Section n="01" title="Cargando y cargado" note="Alterná entre los dos estados." layout="stack"
        code={`<Card aria-busy={loading}>
  {loading ? (
    <>
      <SkeletonAvatar />
      <Skeleton width="55%" height="0.95rem" />
      <SkeletonText lines={3} />
    </>
  ) : (
    <Contenido />
  )}
</Card>`}
      >
        <Preview className="flex-col gap-6 py-10">
          <Card className="w-full max-w-sm" aria-busy={loading}>
            {loading ? (
              <>
                <div className="flex items-center gap-3">
                  <SkeletonAvatar />
                  <div className="grid flex-1 gap-2">
                    <Skeleton width="55%" height="0.95rem" />
                    <Skeleton width="35%" height="0.75rem" />
                  </div>
                </div>
                <SkeletonText lines={3} />
              </>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <Avatar name="Ana Pérez" status="online" />
                  <CardHeader title="Ana Pérez" description="Diseñadora · en línea" />
                </div>
                <p className="m-0 text-[15px] text-muted">
                  Trabaja en el sistema de componentes y cuida que la luz marque solo lo importante.
                </p>
              </>
            )}
          </Card>
          <Button variant="off" size="sm" onClick={() => setLoading((v) => !v)}>
            {loading ? 'Mostrar el contenido' : 'Volver a cargar'}
          </Button>
        </Preview>
      </Section>

      <Section n="02" title="Formas" layout="stack"
        code={`<Skeleton height="8rem" />
<Skeleton width="3rem" height="3rem" rounded="full" />
<Skeleton width="40%" height="0.9rem" />`}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-sm gap-4">
            <Skeleton height="8rem" />
            <div className="flex items-center gap-3">
              <Skeleton width="3rem" height="3rem" rounded="full" />
              <Skeleton width="7rem" height="2.25rem" rounded="full" />
            </div>
            <Skeleton width="40%" height="0.9rem" />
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
