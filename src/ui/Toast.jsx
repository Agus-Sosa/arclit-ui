import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button.jsx'
import { useT } from './Language.jsx'

// Cuántos avisos se ven a la vez: al llegar uno nuevo, se va el más viejo.
const MAX_VISIBLE = 4
// Lo que dura la animación de salida (un poco más que la transición del CSS).
const EXIT_MS = 320

const ToastContext = createContext(null)
let nextId = 0

/**
 * Avisos: mensajes que aparecen un momento y se van solos. Se usa así:
 *
 *   // una vez, arriba de todo (en App.jsx):
 *   <ToastProvider> ... </ToastProvider>
 *
 *   // en cualquier componente:
 *   const { toast } = useToast()
 *   toast({ title: 'Guardado', description: 'Los cambios están en el proyecto.', tone: 'lit' })
 *
 * Opciones de `toast`:
 * - title:       el mensaje principal (obligatorio)
 * - description: una línea más, que aparece cuando la píldora se expande
 * - action:      { label, onClick }: un botón dentro del aviso (por ejemplo "Deshacer")
 * - tone:        'neutral' (por defecto) | 'lit' (encendido: algo importante)
 * - duration:    cuánto dura, en milisegundos (5000 por defecto); `0` lo deja hasta que se cierre a mano
 *
 * La línea de luz de abajo marca cuánto falta y se detiene mientras el mouse o el foco están sobre el aviso.
 * Devuelve el id del aviso, que se puede pasar a `dismiss(id)` para cerrarlo.
 */
export function ToastProvider({ children }) {
  const t = useT()
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t)))
  }, [])
  const remove = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id))
  }, [])
  const toast = useCallback((options) => {
    const id = ++nextId
    setToasts((list) => [...list, { duration: 5000, tone: 'neutral', ...options, id }].slice(-MAX_VISIBLE))
    return id
  }, [])

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <section className="toast-viewport" aria-label={t('toast.region')} aria-live="polite">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={dismiss} onRemove={remove} />
        ))}
      </section>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast tiene que usarse dentro de <ToastProvider>')
  return context
}

function ToastItem({ toast, onDismiss, onRemove }) {
  const t = useT()
  const { id, title, description, action, tone, duration, leaving } = toast
  const [expanded, setExpanded] = useState(false)

  // Aparece como una píldora y, un instante después, se expande para mostrar el resto.
  useEffect(() => {
    const timer = setTimeout(() => setExpanded(true), 320)
    return () => clearTimeout(timer)
  }, [])

  // Con "movimiento reducido" la línea de luz no se anima, así que el aviso se cierra con un temporizador.
  useEffect(() => {
    if (!duration || leaving) return undefined
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setTimeout(() => onDismiss(id), duration)
    return () => clearTimeout(timer)
  }, [duration, leaving, id, onDismiss])

  // Terminada la animación de salida, se saca de la lista.
  useEffect(() => {
    if (!leaving) return undefined
    const timer = setTimeout(() => onRemove(id), EXIT_MS)
    return () => clearTimeout(timer)
  }, [leaving, id, onRemove])

  return (
    <div
      role="status"
      className="toast"
      data-tone={tone}
      data-expanded={expanded}
      data-leaving={leaving ? 'true' : undefined}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onDismiss(id)
      }}
    >
      <div className="toast-main">
        <p className="toast-title">{title}</p>
        <Button variant="off" shape="circle" size="xs" aria-label={t('toast.close')} onClick={() => onDismiss(id)}>
          <X size={16} aria-hidden="true" />
        </Button>
      </div>

      {(description || action) && (
        <div className="toast-more">
          <div className="toast-more-inner">
            {description && <p className="toast-description">{description}</p>}
            {action && (
              <div className="toast-actions">
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => {
                    action.onClick?.()
                    onDismiss(id)
                  }}
                >
                  {action.label}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* La línea de luz: se consume sola y, al terminar, cierra el aviso. */}
      {duration > 0 && !leaving && (
        <span
          className="toast-timer"
          aria-hidden="true"
          style={{ '--duration': `${duration}ms` }}
          onAnimationEnd={() => onDismiss(id)}
        />
      )}
    </div>
  )
}
