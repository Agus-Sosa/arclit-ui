import { useState } from 'react'
import { Info, SlidersHorizontal } from 'lucide-react'
import { Button, Field, Modal, Popover } from '../../ui.jsx'
import popoverCode from '../../ui/Popover.jsx?raw'
import popoverStyles from '../../ui/popover.css?raw'
import placementCode from '../../ui/placement.js?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

// El hash del sello es el de los tres archivos del paquete del popover, uno detrás del otro.
const popoverSource = popoverCode + popoverStyles + placementCode

const behaviors = localized(() => ([
  [d("El haz"), d("Mientras está abierto, una línea de luz cruza el hueco entre el botón y el panel. El panel no crece desde el centro: nace desde el punto del botón.")],
  [d("Del lado que hay lugar"), d("Pedís un lado con `placement`; si ahí no entra, se abre del lado que tenga más espacio. Y nunca se sale de la pantalla: se corre hacia adentro y el haz sigue apuntando al botón.")],
  [d("Teclado"), d("Al abrir, el foco va al primer control de adentro. Escape cierra y devuelve el foco al botón; Tab hacia afuera también lo cierra. Un clic afuera lo cierra.")],
  [d("Dentro de un modal"), d("Escape cierra solo el popover: el modal queda abierto. El panel va en la capa superior del navegador, así que ni un modal ni un contenedor con scroll lo recortan.")],
  [d("No es modal"), d("El resto de la página sigue activo. Para algo que exige una respuesta, usá un Modal.")],
  [d("Tu botón"), d("`trigger` recibe las props que tiene que llevar tu botón (`ref`, `onClick` y los `aria-*`). Podés usar un Button, un ícono o lo que quieras.")],
]))

export default function PopoverPage() {
  const [modal, setModal] = useState(false)
  const [saved, setSaved] = useState('')

  return (
    <>
      <PageHeader
        title={d("Popover")}
        stamp={{ version: 'v1', name: 'popover', file: 'src/ui/ (Popover.jsx + popover.css + placement.js)', source: popoverSource }}
      >{d("Un panel pegado a un botón. Un haz de luz los une.")}</PageHeader>

      <Section n="01" title={d("Básico")} note={d("Tocá el botón; Escape o un clic afuera lo cierran.")} layout="stack"
        code={'<Popover\n  label="Sobre el plan"\n  trigger={(p) => <Button variant="off" {...p}>Más información</Button>}\n>\n  <p>El plan se renueva solo cada mes.</p>\n</Popover>'}
      >
        <Preview className="py-14">
          <Popover label={d("Sobre el plan")} trigger={(p) => <Button variant="off" {...p}><Info size={16} aria-hidden="true" />{d("Más información")}</Button>}>
            <p className="m-0 mb-1 font-medium text-fg">{d("El plan se renueva solo")}</p>
            <p className="m-0 text-sm text-muted">{d("Cada mes, el mismo día. Podés cancelarlo cuando quieras desde Ajustes, sin cargos extra.")}</p>
          </Popover>
        </Preview>
      </Section>

      <Section n="02" title={d("Con un formulario adentro")} note={d("El foco cae en el primer campo.")} layout="stack"
        code={'<Popover label="Filtrar" placement="bottom-end" trigger={(p) => <Button {...p}>Filtrar</Button>}>\n  <Field label="Nombre" />\n</Popover>'}
      >
        <Preview className="min-h-80 flex-col justify-start pt-14">
          <div className="flex justify-center">
            <Popover
              label={d("Filtrar proyectos")}
              placement="bottom-end"
              trigger={(p) => (
                <Button variant="off" {...p}>
                  <SlidersHorizontal size={16} aria-hidden="true" />{d("Filtrar")}</Button>
              )}
            >
              <form
                className="grid w-64 gap-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSaved(new FormData(e.currentTarget).get('name') || d("sin nombre"))
                }}
              >
                <Field label={d("Nombre del proyecto")} name="name" placeholder={d("Rediseño")} />
                <Button type="submit">{d("Aplicar")}</Button>
              </form>
            </Popover>
          </div>
          <p className="m-0 mt-4 text-sm text-muted" role="status">
            {saved ? d("Filtro aplicado: {name}").replace('{name}', saved) : d("Sin filtros aplicados.")}
          </p>
        </Preview>
      </Section>

      <Section n="03" title={d("Dentro de un modal")} note={d("Escape cierra solo el popover.")} layout="stack"
        code={'<Modal open={open} onClose={close} title="Invitar">\n  <Popover label="Roles" trigger={(p) => <Button {...p}>Roles</Button>}>…</Popover>\n</Modal>'}
      >
        <Preview className="py-14">
          <Button onClick={() => setModal(true)}>{d("Abrir el modal")}</Button>
          <Modal open={modal} onClose={() => setModal(false)} title={d("Invitar al equipo")} description={d("Elegí qué puede hacer cada persona.")}>
            <div className="py-2">
              <Popover label={d("Qué significa cada rol")} trigger={(p) => <Button variant="off" {...p}>{d("¿Qué es un rol?")}</Button>}>
                <p className="m-0 mb-1 font-medium text-fg">{d("Roles")}</p>
                <p className="m-0 text-sm text-muted">{d("Quien edita cambia el contenido; quien mira solo lo ve. Los dueños además manejan el plan.")}</p>
              </Popover>
            </div>
          </Modal>
        </Preview>
      </Section>

      <Section n="04" title={d("Cómo se comporta")} layout="stack">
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
