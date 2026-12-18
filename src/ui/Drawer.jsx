import { useEffect, useId, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button.jsx'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

// Lo que dura la animación de salida (tiene que ser un poco más que la transición del CSS).
const EXIT_MS = 360

/**
 * Panel lateral: una ventana que entra desde un costado de la pantalla y ocupa todo el alto. Sirve para detalles,
 * filtros o formularios que no justifican una pantalla nueva. Como el Modal, usa el <dialog> nativo del
 * navegador: atrapa el foco adentro, deja inerte el resto de la página y cierra con Escape.
 *
 * Props:
 * - open:        si está abierto (el que lo usa guarda ese estado)
 * - onClose:     se llama al pedir cerrar: la cruz, Escape o un clic en el fondo
 * - title:       el título (obligatorio: es el nombre accesible del panel)
 * - description: una línea debajo del título (opcional)
 * - icon:        un ícono (componente de lucide) que va en un círculo con luz, a la izquierda del título (opcional)
 * - footer:     los botones de abajo, siempre a la vista (opcional)
 * - side:        'right' (por defecto) | 'left' | 'bottom' (una hoja que sube desde abajo, para celulares)
 * - size:        'md' (por defecto) | 'lg' | 'nav' (angosto, del ancho de una barra lateral)
 * - bare:        sin cabecera, cuerpo ni pie: lo que se pasa como contenido ocupa todo el panel. Sirve para meter
 *                un menú (una <Sidebar embedded onClose={...} />), que trae su propio botón de cerrar. El `title`
 *                sigue siendo obligatorio: pasa a ser el nombre accesible del panel, aunque no se vea.
 *
 * El panel flota: tiene aire alrededor y todas las esquinas redondeadas. El cuerpo se desplaza solo si el
 * contenido es largo; el título y los botones quedan fijos.
 */
export function Drawer({ open, onClose, title, description, icon: Icon, footer, side = 'right', size = 'md', bare = false, children, className, ...props }) {
  const t = useT()
  const ref = useRef(null)
  const titleId = useId()
  const descId = useId()
  const [shown, setShown] = useState(false)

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

    setShown(false)
    const timer = setTimeout(() => {
      if (dialog.open) dialog.close()
    }, EXIT_MS)
    return () => clearTimeout(timer)
  }, [open])

  return (
    <dialog
      {...props}
      ref={ref}
      className={cx('drawer', className)}
      data-side={side}
      data-size={size}
      data-shown={shown}
      aria-labelledby={bare ? undefined : titleId}
      aria-label={bare ? title : undefined}
      aria-describedby={description && !bare ? descId : undefined}
      onCancel={(e) => {
        e.preventDefault()
        onClose?.()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
    >
      <div className="drawer-panel" data-bare={bare || undefined}>
        {bare ? (
          children
        ) : (
          <>
            <header className="drawer-header">
              {Icon && (
                <span className="drawer-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
              )}
              <div className="drawer-heading">
                <h2 id={titleId} className="drawer-title">
                  {title}
                </h2>
                {description && (
                  <p id={descId} className="drawer-description">
                    {description}
                  </p>
                )}
              </div>
              <Button variant="off" shape="circle" size="xs" aria-label={t('modal.close')} onClick={() => onClose?.()}>
                <X size={16} aria-hidden="true" />
              </Button>
            </header>
            {children && <div className="drawer-body">{children}</div>}
            {footer && <footer className="drawer-footer">{footer}</footer>}
          </>
        )}
      </div>
    </dialog>
  )
}
