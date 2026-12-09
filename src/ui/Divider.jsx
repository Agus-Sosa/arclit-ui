import { cx } from './cx.js'

/**
 * Separador: una línea fina que divide dos partes de una pantalla. Se desvanece en las puntas, y con `lit`
 * lleva un tramo de luz en el centro (para una división importante).
 *
 * Props:
 * - orientation: 'horizontal' (por defecto) | 'vertical' (necesita que el contenedor tenga alto)
 * - lit:         un tramo de luz en el centro
 * - children:    un texto en el medio ("o", "Más opciones")
 * - decorative:  si es solo un adorno y no una división real, el lector de pantalla lo ignora
 */
export function Divider({ orientation = 'horizontal', lit = false, decorative = false, children, className, ...props }) {
  return (
    <div
      role={decorative ? 'none' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
      data-orientation={orientation}
      data-lit={lit || undefined}
      className={cx('divider', className)}
      {...props}
    >
      {children && <span className="divider-label">{children}</span>}
    </div>
  )
}
