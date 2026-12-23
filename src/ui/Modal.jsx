import { useEffect, useId, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button.jsx'
import { Spinner } from './Spinner.jsx'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

// Lo que dura la animación de salida (tiene que ser un poco más que la transición del CSS).
const EXIT_MS = 340
// Lo que dura el sacudón cuando se intenta cerrar un modal obligatorio.
const NUDGE_MS = 450

/**
 * Modal: una ventana sobre la página, con el fondo desenfocado. Usa el <dialog> nativo del navegador, que ya
 * se ocupa de lo difícil: atrapa el foco adentro, deja el resto de la página inerte y cierra con Escape.
 *
 * Props:
 * - open:        si está abierto (el que lo usa guarda ese estado)
 * - onClose:     se llama al pedir cerrar: la cruz, Escape o un clic en el fondo
 * - title:       el título (obligatorio: es el nombre accesible de la ventana)
 * - description: una línea debajo del título (opcional)
 * - icon:        un ícono (componente de lucide) que va en un círculo con luz, a la izquierda del título
 * - tone:        'default' | 'danger' | 'success': cambia el color de la luz (el de peligro la vuelve roja)
 * - footer:      los botones de abajo (opcional)
 * - size:        'sm' | 'md' (por defecto) | 'lg'
 * - dismissible: si es false, el modal es obligatorio: no hay cruz y Escape o el fondo no lo cierran, solo
 *                sacuden la ventana. Se cierra únicamente desde los botones de abajo.
 *
 * Al abrir, el arco de luz del borde se enciende desde abajo. En pantallas angostas la ventana pasa a ser una
 * hoja que sube desde el borde inferior. Si el contenido es largo, se desplaza solo el cuerpo (con un
 * desvanecido arriba y abajo) y la cabecera y los botones quedan a la vista.
 *
 * Foco al abrir: cae en el primer elemento (la cruz de cerrar). Para llevarlo a otro, ponele `data-autofocus` al
 * elemento que lo debe recibir; ConfirmModal lo hace con "Cancelar", la opción más segura.
 *
 * Mientras está abierto, la barra de scroll de la página conserva su lugar para que nada se corra.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  icon: Icon,
  tone = 'default',
  footer,
  size = 'md',
  dismissible = true,
  children,
  className,
  ...props
}) {
  const t = useT()
  const ref = useRef(null)
  const bodyRef = useRef(null)
  const innerRef = useRef(null)
  const nudgeTimer = useRef(null)
  const titleId = useId()
  const descId = useId()
  const [shown, setShown] = useState(false) // la animación va un cuadro después de abrir y antes de cerrar
  const [nudge, setNudge] = useState(false)
  const [fade, setFade] = useState({ top: false, bottom: false }) // si hay contenido escondido arriba o abajo

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return undefined

    if (open) {
      if (!dialog.open) {
        dialog.showModal()
        // El navegador enfoca el primer elemento (la cruz). Si algo adentro lleva data-autofocus, el foco va ahí.
        dialog.querySelector('[data-autofocus]')?.focus()
      }
      const frame = requestAnimationFrame(() => setShown(true))
      const previous = document.documentElement.style.overflow
      document.documentElement.style.overflow = 'hidden'
      return () => {
        cancelAnimationFrame(frame)
        document.documentElement.style.overflow = previous
      }
    }

    // Cerrar: primero se anima la salida y recién después se cierra el <dialog>.
    setShown(false)
    const timer = setTimeout(() => {
      if (dialog.open) dialog.close()
    }, EXIT_MS)
    return () => clearTimeout(timer)
  }, [open])

  useEffect(() => () => clearTimeout(nudgeTimer.current), [])

  // Mide el cuerpo: dónde hay contenido escondido, para mostrar el desvanecido solo de ese lado.
  const measure = () => {
    const el = bodyRef.current
    if (!el) return
    const top = el.scrollTop > 2
    const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 2
    setFade((prev) => (prev.top === top && prev.bottom === bottom ? prev : { top, bottom }))
  }
  useEffect(() => {
    if (!open) return undefined
    measure()
    const ro = new ResizeObserver(measure)
    if (bodyRef.current) ro.observe(bodyRef.current)
    if (innerRef.current) ro.observe(innerRef.current)
    return () => ro.disconnect()
  }, [open])

  // Pedir cerrar: si es obligatorio, en vez de cerrar sacude la ventana.
  const request = () => {
    if (dismissible) {
      onClose?.()
      return
    }
    setNudge(true)
    clearTimeout(nudgeTimer.current)
    nudgeTimer.current = setTimeout(() => setNudge(false), NUDGE_MS)
  }

  return (
    <dialog
      {...props}
      ref={ref}
      className={cx('modal', className)}
      data-size={size}
      data-tone={tone === 'default' ? undefined : tone}
      data-shown={shown}
      data-nudge={nudge}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onCancel={(e) => {
        // Escape: no dejamos que el navegador lo cierre solo; lo pedimos para que la animación de salida se vea.
        e.preventDefault()
        request()
      }}
      onClick={(e) => {
        // Un clic en el fondo llega al <dialog> mismo; un clic adentro llega a sus hijos.
        if (e.target === e.currentTarget) request()
      }}
    >
      <div className="modal-panel">
        <header className="modal-header">
          {Icon && (
            <span className="modal-icon" aria-hidden="true">
              <Icon size={20} />
            </span>
          )}
          <div className="modal-heading">
            <h2 id={titleId} className="modal-title">
              {title}
            </h2>
            {description && (
              <p id={descId} className="modal-description">
                {description}
              </p>
            )}
          </div>
          {dismissible && (
            <Button variant="off" shape="circle" size="xs" aria-label={t('modal.close')} onClick={() => onClose?.()}>
              <X size={16} aria-hidden="true" />
            </Button>
          )}
        </header>
        {children && (
          <div
            ref={bodyRef}
            className="modal-body"
            data-fade-top={fade.top}
            data-fade-bottom={fade.bottom}
            onScroll={measure}
          >
            <div ref={innerRef}>{children}</div>
          </div>
        )}
        {footer && <footer className="modal-footer">{footer}</footer>}
      </div>
    </dialog>
  )
}

/**
 * Modal de confirmación, ya armado: un título, una explicación y dos botones.
 *
 * Props: open, title, description, icon y tone (como Modal), más:
 * - onConfirm / onCancel: qué pasa con cada botón
 * - confirmLabel / cancelLabel: los textos de los botones
 * - busy: mientras es true, los botones se apagan, el de confirmar muestra que está trabajando y el modal no
 *         se puede cerrar (sirve para una acción que tarda, como guardar o borrar)
 */
export function ConfirmModal({
  open,
  onConfirm,
  onCancel,
  title,
  description,
  icon,
  tone = 'default',
  confirmLabel,
  cancelLabel,
  busy = false,
  children,
  ...props
}) {
  const t = useT()
  confirmLabel ??= t('modal.confirm')
  cancelLabel ??= t('modal.cancel')
  return (
    <Modal
      {...props}
      open={open}
      onClose={onCancel}
      dismissible={!busy}
      size="sm"
      tone={tone}
      icon={icon}
      title={title}
      description={description}
      footer={
        <>
          <Button variant="off" onClick={onCancel} disabled={busy} data-autofocus>
            {cancelLabel}
          </Button>
          <Button onClick={onConfirm} disabled={busy} aria-busy={busy || undefined}>
            {busy && <Spinner size="sm" color="currentColor" aria-hidden="true" />}
            {busy ? 'Un momento…' : confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </Modal>
  )
}
