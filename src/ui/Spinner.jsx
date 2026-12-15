import { cx } from './cx.js'
import { useT } from './Language.jsx'

/**
 * Cargando: un ícono animado para cuando algo está trabajando y no se sabe cuánto falta.
 *
 * Props:
 * - variant: 'arc' (por defecto: un arco de luz que gira) | 'dots' | 'bars' | 'pulse'
 * - size:    'sm' | 'md' (por defecto) | 'lg'
 * - label:   lo que anuncia el lector de pantalla (por defecto "Cargando")
 * - color:   cualquier color CSS. Sin esto usa la luz del sistema; dentro de un botón toma el color del texto.
 */
export function Spinner({ variant = 'arc', size = 'md', label, color, className, style, ...props }) {
  const t = useT()
  label ??= t('loading')
  const parts = variant === 'dots' ? 3 : variant === 'bars' ? 4 : 0
  return (
    <span
      role="status"
      aria-label={label}
      data-variant={variant}
      data-size={size}
      className={cx('spinner', className)}
      style={color ? { '--spin': color, ...style } : style}
      {...props}
    >
      {Array.from({ length: parts }, (_, i) => (
        <i key={i} style={{ '--i': i }} aria-hidden="true" />
      ))}
    </span>
  )
}
