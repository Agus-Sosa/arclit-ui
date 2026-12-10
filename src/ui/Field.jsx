import { useId } from 'react'

const labelClass = 'mb-1.5 block font-mono text-[11px] tracking-[0.12em] text-muted uppercase'
const inputClass = 'w-full bg-transparent font-sans text-[15px] text-fg outline-none placeholder:text-muted/60'

/**
 * Campo de texto.
 * - icon:    un ícono (componente de lucide-react) que se ve a la izquierda, por ejemplo `Search`
 * - variant: 'box' (por defecto) | 'line'
 *   box:  una caja; al enfocar, el borde se enciende y la luz de abajo sube.
 *   line: sin caja, solo una línea; al enfocar, la luz la recorre de izquierda a derecha.
 * Lo demás (placeholder, type, value, onChange...) va directo al <input>.
 */
export function Field({ label, icon: Icon, variant = 'box', className, style, ...props }) {
  const id = useId()
  return (
    <div className={className} style={style}>
      {label && (
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
      )}
      {variant === 'line' ? (
        <div className="field-line" data-icon={Icon ? '' : undefined}>
          {Icon && <Icon size={18} aria-hidden="true" />}
          <input id={id} className={`${inputClass} h-11`} {...props} />
        </div>
      ) : (
        <div className="field arc-ring flex h-12 items-center gap-3 px-4" data-icon={Icon ? '' : undefined}>
          {Icon && <Icon size={18} aria-hidden="true" className="shrink-0 text-muted" />}
          <input id={id} className={inputClass} {...props} />
        </div>
      )}
    </div>
  )
}
