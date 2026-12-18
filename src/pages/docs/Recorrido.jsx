import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Avatar, Button, Field, Tour } from '../../ui.jsx'
import tourCode from '../../ui/Tour.jsx?raw'
import tourStyles from '../../ui/tour.css?raw'
import placementCode from '../../ui/placement.js?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

// El hash del sello es el de los tres archivos del paquete del recorrido, uno detrás del otro.
const tourSource = tourCode + tourStyles + placementCode

const steps = localized(() => ([
  { title: d("Tu panel, en tres pasos"), description: d("Te mostramos lo que vas a usar todos los días. Con las flechas del teclado avanzás y volvés.") },
  { target: '#tour-demo-buscar', title: d("Buscá lo que necesites"), description: d("Escribí un nombre y la lista se filtra al instante.") },
  { target: '#tour-demo-nuevo', title: d("Creá un proyecto"), description: d("Desde acá empezás uno nuevo, sin salir de la pantalla.") },
  { target: '#tour-demo-perfil', title: d("Tu cuenta"), description: d("Tu perfil, tus avisos y el plan están acá.") },
]))

const behaviors = localized(() => ([
  [d("La luz viaja"), d("El foco no salta de un elemento al siguiente: se desliza, y la tarjeta lo acompaña. El resto de la pantalla queda apagado.")],
  [d("Los pasos"), d("Cada paso apunta a un elemento con `target`: un selector, un ref, una función o el elemento mismo. Un paso sin `target` (o cuyo elemento no se encuentra) queda al centro, con la pantalla apagada: sirve de bienvenida.")],
  [d("Del lado que hay lugar"), d("La tarjeta se coloca debajo del elemento o, si no entra, arriba. Nunca se sale de la pantalla, y el haz de luz sigue apuntando al elemento.")],
  [d("Teclado"), d("Flecha derecha y flecha izquierda cambian de paso. Escape cierra. Tab queda dentro de la tarjeta, y al cerrar el foco vuelve a donde estaba.")],
  [d("Al terminar"), d("`onClose` recibe 'finish' si llegaron al último paso y tocaron el botón final, o 'dismiss' si lo cerraron antes. Así podés guardar que ya lo vio.")],
  [d("Accesibilidad"), d("Es un diálogo: cada paso anuncia su título y \"Paso 2 de 4\". Mientras está abierto, el resto de la página no recibe clics.")],
  [d("Qué hace"), d("Solo guía: no cambia tu página ni la mueve más que para mostrar el elemento. El texto de los botones sale del idioma, o de `labels`.")],
]))

export default function Recorrido() {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState('')

  return (
    <>
      <PageHeader
        title={d("Recorrido")}
        stamp={{ version: 'v1', name: 'recorrido', file: 'src/ui/ (Tour.jsx + tour.css + placement.js)', source: tourSource }}
      >{d("Apaga la pantalla y deja encendido solo lo que estás explicando.")}</PageHeader>

      <Section n="01" title={d("Probalo")} note={d("Flechas para avanzar, Escape para salir.")} layout="stack"
        code={`const steps = [
  { title: 'Bienvenida', description: 'Te mostramos tu panel.' },
  { target: '#buscar', title: 'Buscá', description: 'Escribí y se filtra.' },
  { target: '#nuevo', title: 'Creá un proyecto', description: 'Desde acá.' },
]

<Tour
  open={open}
  steps={steps}
  onClose={(why) => { setOpen(false); if (why === 'finish') guardarQueYaLoVio() }}
/>`}
      >
        <Preview className="min-h-64 flex-col gap-6">
          <div className="flex w-full max-w-xl flex-wrap items-end justify-center gap-4">
            <div id="tour-demo-buscar" className="w-56">
              <Field label={d("Buscar")} placeholder={d("Nombre del proyecto")} />
            </div>
            <div id="tour-demo-nuevo" className="inline-flex">
              <Button><Plus size={16} aria-hidden="true" />{d("Nuevo proyecto")}</Button>
            </div>
            <div id="tour-demo-perfil" className="inline-flex rounded-full">
              <Avatar name="Agustín Sosa" />
            </div>
          </div>
          <Button variant="off" onClick={() => { setReason(''); setOpen(true) }}>{d("Empezar el recorrido")}</Button>
          <p className="m-0 text-sm text-muted" role="status">
            {reason === 'finish' ? d("Lo terminaste.") : reason === 'dismiss' ? d("Lo cerraste antes del final.") : d("Todavía no lo hiciste.")}
          </p>
          <Tour open={open} steps={steps()} onClose={(why) => { setOpen(false); setReason(why) }} />
        </Preview>
      </Section>

      <Section n="02" title={d("Cómo se comporta")} layout="stack">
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
