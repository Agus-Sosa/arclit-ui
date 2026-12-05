import { useState } from 'react'
import { Button, Field, Modal } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del modal, uno detrás del otro.
import modalCode from '../../ui/Modal.jsx?raw'
import modalStyles from '../../ui/modal.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const modalSource = modalCode + modalStyles

const behaviors = [
  ['Fondo', 'La página de atrás se desenfoca y se oscurece con un fundido, igual que cuando se abre la isla.'],
  ['Entrada', 'La ventana sube desde abajo con un poco de elasticidad y trae la luz subiendo desde su borde inferior. Al cerrar, la salida también se anima.'],
  ['Cerrar', 'Con la cruz, con Escape, con un clic en el fondo o con los botones de abajo. Todo llama a `onClose`: quien lo usa decide qué hacer.'],
  ['Foco', 'Al abrir, el foco queda atrapado adentro y el resto de la página no responde. Al cerrar, vuelve al botón que lo abrió. Esto lo hace el <dialog> nativo del navegador.'],
  ['Scroll', 'Mientras está abierto, la página de atrás no se desplaza. Si el contenido es largo, se desplaza solo el cuerpo y la cabecera y los botones quedan a la vista.'],
  ['Tamaños', 'size="sm", "md" (por defecto) o "lg".'],
]

export default function ModalPage() {
  // Cuál está abierto: ninguno, el simple o el del formulario.
  const [which, setWhich] = useState(null)
  const close = () => setWhich(null)

  return (
    <>
      <PageHeader
        title="Modal"
        stamp={{ version: 'v1', name: 'modal', file: 'src/ui/ (Modal.jsx + modal.css)', source: modalSource }}
      >
        Una ventana sobre la página, con el fondo desenfocado. Se apoya en el diálogo nativo del navegador, que
        resuelve el foco y el teclado.
      </PageHeader>

      <Section n="01" title="Probalo" note="Cerralo con Escape, con la cruz o con un clic afuera." layout="stack">
        <Preview className="gap-4 py-12">
          <Button onClick={() => setWhich('simple')}>Abrir un aviso</Button>
          <Button variant="off" onClick={() => setWhich('form')}>
            Abrir un formulario
          </Button>
        </Preview>
      </Section>

      <Section n="02" title="Cómo se comporta" layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors.map(([term, text]) => (
            <div key={term} className="contents">
              <dt className="font-medium text-fg">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Modal
        open={which === 'simple'}
        onClose={close}
        size="sm"
        title="¿Guardar los cambios?"
        description="Se aplican a todo el proyecto y no se pueden deshacer desde acá."
        footer={
          <>
            <Button variant="off" onClick={close}>
              Cancelar
            </Button>
            <Button onClick={close}>Guardar</Button>
          </>
        }
      />

      <Modal
        open={which === 'form'}
        onClose={close}
        title="Nuevo cliente"
        description="Completá los datos. Después los podés cambiar."
        footer={
          <>
            <Button variant="off" onClick={close}>
              Cancelar
            </Button>
            <Button onClick={close}>Crear cliente</Button>
          </>
        }
      >
        <div className="grid gap-4 pt-1">
          <Field label="Nombre" placeholder="Nombre del cliente" />
          <Field label="Correo" type="email" placeholder="nombre@correo.com" />
        </div>
      </Modal>
    </>
  )
}
