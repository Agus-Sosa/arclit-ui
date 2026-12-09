import { cx } from './cx.js'

/**
 * Insignia: una etiqueta chica para un estado, una categoría o un contador.
 *
 * - tone: 'neutral' (por defecto: apagada) | 'lit' (encendida: lo activo o importante) | 'outline' (solo contorno)
 * - size: 'sm' (por defecto) | 'md'
 * - dot:  agrega un punto a la izquierda; con `pulse` el punto late despacio, como una luz de espera
 *
 * La regla del sistema vale acá también: si todas las insignias estuvieran encendidas, ninguna destacaría.
 */
export function Badge({ tone = 'neutral', size = 'sm', dot = false, pulse = false, className, children, ...props }) {
  return (
    <span data-tone={tone} data-size={size} className={cx('badge', className)} {...props}>
      {dot && <span className="badge-dot" data-pulse={pulse} aria-hidden="true" />}
      {children}
    </span>
  )
}

/**
 * Pone una marca en la esquina de otro elemento (un botón, un avatar…). Típico: un contador de avisos.
 * `badge` es lo que va en la esquina (una <Badge> o cualquier cosa).
 */
export function BadgeAnchor({ badge, children, className, ...props }) {
  return (
    <span className={cx('badge-anchor', className)} {...props}>
      {children}
      <span className="badge-anchor-mark">{badge}</span>
    </span>
  )
}
