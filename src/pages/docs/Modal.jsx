import { useState } from 'react'
import { Check, Save, Trash2, UserPlus } from 'lucide-react'
import { Button, ConfirmModal, Field, Modal } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del modal, uno detrás del otro.
import modalCode from '../../ui/Modal.jsx?raw'
import modalStyles from '../../ui/modal.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const modalSource = modalCode + modalStyles

const behaviors = localized(() => ([
  [d("Fondo"), d("La página de atrás se desenfoca y se oscurece con un fundido, igual que cuando se abre la isla. La barra de scroll conserva su lugar, así que nada se corre al abrir.")],
  [d("Entrada"), d("La ventana sube desde abajo con un poco de elasticidad y trae la luz subiendo desde su borde inferior. Al mismo tiempo, el arco de luz del borde se enciende desde abajo hacia los costados.")],
  [d("Tonos"), d("tone=\"danger\" vuelve la luz roja y tone=\"success\" la vuelve verde: cambia el borde, el ícono y el botón principal de adentro. Sin tono, la luz es la del sistema.")],
  [d("Cerrar"), d("Con la cruz, con Escape, con un clic en el fondo o con los botones de abajo. Todo llama a `onClose`: quien lo usa decide qué hacer.")],
  [d("Obligatorio"), d("Con dismissible={false} no hay cruz, y Escape o un clic en el fondo no lo cierran: solo sacuden la ventana para avisar que hay que elegir. Se cierra únicamente desde los botones de abajo.")],
  [d("Con espera"), d("ConfirmModal tiene una propiedad busy: mientras es verdadera, los botones se apagan, el principal muestra que está trabajando y el modal no se puede cerrar.")],
  [d("Foco"), d("Al abrir, el foco queda atrapado adentro y el resto de la página no responde. Al cerrar, vuelve al botón que lo abrió. Esto lo hace el <dialog> nativo del navegador. El foco cae en el primer elemento (la cruz); en una confirmación cae en \"Cancelar\", la opción más segura, y en cualquier modal podés elegirlo con `data-autofocus`.")],
  [d("Scroll"), d("Si el contenido es largo, se desplaza solo el cuerpo: la cabecera y los botones quedan a la vista, y el borde se desvanece del lado donde hay contenido escondido.")],
  [d("Pantalla angosta"), d("Por debajo de 32 rem de ancho, la ventana ocupa todo el ancho y sube desde el borde de abajo, como una hoja, con los botones repartidos a lo ancho.")],
  [d("Tamaños"), d("size=\"sm\", \"md\" (por defecto) o \"lg\".")],
  [d("Movimiento reducido"), d("Si el sistema lo pide, la ventana y el fondo aparecen sin animación, y el arco queda encendido de entrada.")],
]))

const clauses = Array.from({ length: 9 }, (_, i) => ({
  n: i + 1,
  text: d("El servicio se presta tal como está descripto en este documento. Cualquier cambio se comunica con anticipación y queda registrado junto con la fecha en que entra en vigencia."),
}))

export default function ModalPage() {
  // Cuál está abierto: ninguno o la clave de uno.
  const [which, setWhich] = useState(null)
  const [busy, setBusy] = useState(false)
  const close = () => setWhich(null)

  // Simula una acción que tarda: mientras dura, el modal queda en "busy".
  const deleteSlowly = () => {
    setBusy(true)
    setTimeout(() => {
      setBusy(false)
      setWhich(null)
    }, 1800)
  }

  return (
    <>
      <PageHeader
        title={d("Modal")}
        stamp={{ version: 'v2', name: 'modal', file: 'src/ui/ (Modal.jsx + modal.css)', source: modalSource }}
      >{d("Una ventana sobre la página, con el fondo desenfocado y el arco de luz que se enciende al abrir. Se apoya en el diálogo nativo del navegador, que resuelve el foco y el teclado.")}</PageHeader>

      <Section n="01" title={d("Probalo")} note={d("Cerralo con Escape, con la cruz o con un clic afuera.")} layout="stack"
        code={`<Modal
  open={open}
  onClose={close}
  size="sm"
  icon={Save}
  title="¿Guardar los cambios?"
  description="Se aplican a todo el proyecto."
  footer={
    <>
      <Button variant="off" onClick={close}>Cancelar</Button>
      <Button onClick={close}>Guardar</Button>
    </>
  }
/>`}
      >
        <Preview className="flex-wrap gap-4 py-12">
          <Button onClick={() => setWhich('simple')}>{d("Un aviso")}</Button>
          <Button variant="off" onClick={() => setWhich('form')}>{d("Un formulario")}</Button>
          <Button variant="off" onClick={() => setWhich('long')}>{d("Contenido largo")}</Button>
        </Preview>
      </Section>

      <Section n="02" title={d("Tonos")} note={d("La luz cambia de color según de qué se trata.")} layout="stack"
        code={`<ConfirmModal
  open={open}
  onCancel={close}
  onConfirm={borrar}
  tone="danger"            // danger o success
  icon={Trash2}
  title="¿Borrar el proyecto?"
  description="Se borran sus 42 archivos. No se puede deshacer."
  confirmLabel="Borrar"
/>`}
      >
        <Preview className="flex-wrap gap-4 py-12">
          <Button variant="off" onClick={() => setWhich('danger')}>{d("Peligro")}</Button>
          <Button variant="off" onClick={() => setWhich('success')}>{d("Éxito")}</Button>
        </Preview>
      </Section>

      <Section n="03" title={d("Obligatorio y con espera")} note={d("Probá cerrarlos con Escape o con un clic afuera.")} layout="stack"
        code={`<Modal open={open} onClose={close} dismissible={false} title="Elegí cómo seguir" />
// dismissible={false}: Escape y el fondo no lo cierran

<ConfirmModal busy={busy} onConfirm={deleteSlowly} title="¿Vaciar la papelera?" />
// busy: mientras trabaja, no se puede cerrar`}
      >
        <Preview className="flex-wrap gap-4 py-12">
          <Button variant="off" onClick={() => setWhich('required')}>{d("Obligatorio")}</Button>
          <Button variant="off" onClick={() => setWhich('busy')}>{d("Con espera")}</Button>
        </Preview>
      </Section>

      <Section n="04" title={d("Tamaños")} layout="stack"
        code={`<Modal size="sm" title="Tamaño chico" />   // 24 rem
<Modal size="lg" title="Tamaño grande" />   // 40 rem`}
      >
        <Preview className="flex-wrap gap-4 py-12">
          <Button variant="off" onClick={() => setWhich('sm')}>{d("Chico")}</Button>
          <Button variant="off" onClick={() => setWhich('lg')}>{d("Grande")}</Button>
        </Preview>
      </Section>

      <Section n="05" title={d("Cómo se comporta")} layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors().map(([term, text]) => (
            <div key={term} className="contents">
              <dt className="font-medium text-fg">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ---- Los modales de los ejemplos ---- */}

      <Modal
        open={which === 'simple'}
        onClose={close}
        size="sm"
        icon={Save}
        title={d("¿Guardar los cambios?")}
        description={d("Se aplican a todo el proyecto y no se pueden deshacer desde acá.")}
        footer={
          <>
            <Button variant="off" onClick={close}>{d("Cancelar")}</Button>
            <Button onClick={close}>{d("Guardar")}</Button>
          </>
        }
      />

      <Modal
        open={which === 'form'}
        onClose={close}
        icon={UserPlus}
        title={d("Nuevo cliente")}
        description={d("Completá los datos. Después los podés cambiar.")}
        footer={
          <>
            <Button variant="off" onClick={close}>{d("Cancelar")}</Button>
            <Button onClick={close}>{d("Crear cliente")}</Button>
          </>
        }
      >
        <div className="grid gap-4 pt-1">
          <Field label={d("Nombre")} placeholder={d("Nombre del cliente")} />
          <Field label={d("Correo")} type="email" placeholder="nombre@correo.com" />
        </div>
      </Modal>

      <Modal
        open={which === 'long'}
        onClose={close}
        title={d("Condiciones del servicio")}
        description={d("Leelas hasta el final: el contenido se desplaza y los botones quedan a la vista.")}
        footer={
          <>
            <Button variant="off" onClick={close}>{d("Ahora no")}</Button>
            <Button onClick={close}>{d("Acepto")}</Button>
          </>
        }
      >
        <div className="grid gap-3 pr-2 text-[15px] leading-relaxed text-muted">
          {clauses.map((c) => (
            <p key={c.n}>
              <strong className="font-medium text-fg">{c.n}. </strong>
              {c.text}
            </p>
          ))}
        </div>
      </Modal>

      <ConfirmModal
        open={which === 'danger'}
        onCancel={close}
        onConfirm={close}
        tone="danger"
        icon={Trash2}
        title={d("¿Borrar el proyecto?")}
        description={d("Se borran sus 42 archivos. No se puede deshacer.")}
        confirmLabel={d("Borrar")}
      />

      <Modal
        open={which === 'success'}
        onClose={close}
        size="sm"
        tone="success"
        icon={Check}
        title={d("Cliente creado")}
        description={d("Ya figura en tu lista y puede recibir facturas.")}
        footer={<Button onClick={close}>{d("Listo")}</Button>}
      />

      <Modal
        open={which === 'required'}
        onClose={close}
        dismissible={false}
        size="sm"
        title={d("Elegí cómo seguir")}
        description={d("Esta ventana es obligatoria: Escape y el fondo no la cierran. Probalo.")}
        footer={
          <>
            <Button variant="off" onClick={close}>{d("Más tarde")}</Button>
            <Button onClick={close}>{d("Continuar")}</Button>
          </>
        }
      />

      <ConfirmModal
        open={which === 'busy'}
        busy={busy}
        onCancel={close}
        onConfirm={deleteSlowly}
        tone="danger"
        icon={Trash2}
        title={d("¿Vaciar la papelera?")}
        description={d("Mientras trabaja, no se puede cerrar.")}
        confirmLabel={d("Vaciar")}
      />

      <Modal
        open={which === 'sm'}
        onClose={close}
        size="sm"
        title={d("Tamaño chico")}
        description={d("24 rem de ancho: para avisos y confirmaciones.")}
        footer={<Button onClick={close}>{d("Entendido")}</Button>}
      />

      <Modal
        open={which === 'lg'}
        onClose={close}
        size="lg"
        title={d("Tamaño grande")}
        description={d("40 rem de ancho: para formularios con varias columnas o contenido más rico.")}
        footer={<Button onClick={close}>{d("Entendido")}</Button>}
      >
        <div className="grid gap-4 pt-1 sm:grid-cols-2">
          <Field label={d("Nombre")} placeholder={d("Nombre")} />
          <Field label={d("Apellido")} placeholder={d("Apellido")} />
          <Field label={d("Correo")} type="email" placeholder="nombre@correo.com" />
          <Field label={d("Teléfono")} type="tel" placeholder="341 000 0000" />
        </div>
      </Modal>
    </>
  )
}
