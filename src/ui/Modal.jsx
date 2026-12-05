import { useEffect, useId, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button.jsx'

// Lo que dura la animación de salida (tiene que ser un poco más que la transición del CSS).
const EXIT_MS = 340

/**
 * Modal: una ventana sobre la página, con el fondo desenfocado. Usa el <dialog> nativo del navegador, que ya
 * se ocupa de lo difícil: atrapa el foco adentro, deja el resto de la página inerte y cierra con Escape.
 *
 * Props:
 * - open:        si está abierto (el que lo usa guarda ese estado)
 * - onClose:     se llama al pedir cerrar: botón de la cruz, Escape o clic en el fondo
 * - title:       el título (obligatorio: es el nombre accesible de la ventana)
 * - description: una línea debajo del título (opcional)
 * - footer:      los botones de abajo (opcional)
 * - size:        'sm' | 'md' (por defecto) | 'lg'
 *
 * Mientras está abierto se bloquea el scroll de la página.
 */
export function Modal({ open, onClose, title, description, footer, size = 'md', children }) {
  const ref = useRef(null)
  const titleId = useId()
  const descId = useId()
  const [shown, setShown] = useState(false) // la animación va un cuadro después de abrir y antes de cerrar

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return undefined

    if (open) {
      if (!dialog.open) dialog.showModal()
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

  return (
    <dialog
      ref={ref}
      className="modal"
      data-size={size}
      data-shown={shown}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onCancel={(e) => {
        // Escape: no dejamos que el navegador lo cierre solo; lo pedimos para que la animación de salida se vea.
        e.preventDefault()
        onClose?.()
      }}
      onClick={(e) => {
        // Un clic en el fondo llega al <dialog> mismo; un clic adentro llega a sus hijos.
        if (e.target === e.currentTarget) onClose?.()
      }}
    >
      <div className="modal-panel arc-ring">
        <header className="modal-header">
          <h2 id={titleId} className="modal-title">
            {title}
          </h2>
          <Button variant="off" shape="circle" size="xs" aria-label="Cerrar" onClick={() => onClose?.()}>
            <X size={16} aria-hidden="true" />
          </Button>
        </header>
        {description && (
          <p id={descId} className="modal-description">
            {description}
          </p>
        )}
        {children && <div className="modal-body">{children}</div>}
        {footer && <footer className="modal-footer">{footer}</footer>}
      </div>
    </dialog>
  )
}
