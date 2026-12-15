import { X } from 'lucide-react'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

/**
 * Chip: una etiqueta chica. Con `onRemove` lleva una cruz para quitarla (por ejemplo, un filtro elegido).
 * - onRemove:    si lo ponés, se ve la cruz y se llama al tocarla.
 * - removeLabel: el nombre de la cruz para los lectores de pantalla ("Quitar" por defecto; se le suma el texto del chip).
 * - tone:        'neutral' (por defecto) | 'glow'
 */
export function Chip({ children, onRemove, removeLabel, tone = 'neutral', className, ...props }) {
  const t = useT()
  removeLabel ??= t('chip.remove')
  return (
    <span data-tone={tone} className={cx('chip', className)} {...props}>
      <span className="chip-text">{children}</span>
      {onRemove && (
        <button
          type="button"
          className="chip-remove"
          aria-label={typeof children === 'string' ? `${removeLabel} ${children}` : removeLabel}
          onClick={onRemove}
        >
          <X size={13} aria-hidden="true" />
        </button>
      )}
    </span>
  )
}
