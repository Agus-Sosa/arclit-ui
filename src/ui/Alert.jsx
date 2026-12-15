import { useEffect, useState } from 'react'
import { Info, X } from 'lucide-react'
import { Button } from './Button.jsx'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

// Lo que dura la animación de salida (un poco más que la transición del CSS).
const EXIT_MS = 320

/**
 * Alerta en línea: un mensaje que vive dentro de la página, junto a lo que explica (a diferencia del Aviso, que
 * flota y se va solo). Sirve para avisar algo del contexto: un límite, una novedad, un estado.
 *
 * Props:
 * - title:       el mensaje principal (obligatorio)
 * - children:    el detalle, debajo del título (opcional)
 * - tone:        'neutral' (por defecto: apagada) | 'lit' (encendida: lo importante)
 * - urgent:      para algo que el usuario necesita saber ya: el lector de pantalla lo anuncia de inmediato
 *                (role="alert"). Si no, se anuncia sin interrumpir (role="status")
 * - icon:        el ícono (por defecto, una "i")
 * - action:      { label, onClick }: un botón dentro de la alerta
 * - onDismiss:   si se pasa, aparece una cruz; al cerrarla, la alerta sale con una animación y se llama a esta función
 */
export function Alert({ title, children, tone = 'neutral', urgent = false, icon: Icon = Info, action, onDismiss, className, ...props }) {
  const t = useT()
  const [leaving, setLeaving] = useState(false)

  // Cuando termina la animación de salida, avisamos a quien la usa para que la saque de la pantalla.
  useEffect(() => {
    if (!leaving) return undefined
    const timer = setTimeout(() => onDismiss?.(), EXIT_MS)
    return () => clearTimeout(timer)
  }, [leaving, onDismiss])

  return (
    <div
      role={urgent ? 'alert' : 'status'}
      data-tone={tone}
      data-leaving={leaving || undefined}
      className={cx('alert arc-ring', className)}
      {...props}
    >
      <span className="alert-icon" aria-hidden="true">
        <Icon size={18} />
      </span>
      <div className="alert-body">
        <p className="alert-title">{title}</p>
        {children && <div className="alert-text">{children}</div>}
        {action && (
          <div className="alert-action">
            <Button variant="ghost" size="xs" onClick={action.onClick}>
              {action.label}
            </Button>
          </div>
        )}
      </div>
      {onDismiss && (
        <Button variant="off" shape="circle" size="xs" aria-label={t('alert.close')} onClick={() => setLeaving(true)}>
          <X size={16} aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
