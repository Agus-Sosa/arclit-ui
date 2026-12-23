import { useId } from 'react'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

// The open ring of the logo in two halves, in a 64 box: both start at the bottom and end at the opening.
const LEFT = 'M32 58A26 26 0 0 1 11.51 15.99'
const RIGHT = 'M32 58A26 26 0 0 0 52.49 15.99'
// The light, and two thin veils that follow it a moment later.
const STRANDS = ['light', 'veil', 'veil']

/**
 * Cargando: un ícono animado para cuando algo está trabajando y no se sabe cuánto falta.
 *
 * Props:
 * - variant: 'ring' (por defecto: el aro de Arclit, donde la luz nace abajo, sube por los dos lados y sale por la
 *            abertura) | 'arc' (un arco que gira) | 'dots' | 'bars' | 'pulse'
 * - size:    'sm' | 'md' (por defecto) | 'lg' | 'xl' (para una pantalla de carga)
 * - label:   lo que anuncia el lector de pantalla (por defecto "Cargando")
 * - color:   cualquier color CSS. Sin esto usa la luz del sistema; dentro de un botón toma el color del texto.
 */
export function Spinner({ variant = 'ring', size = 'md', label, color, className, style, ...props }) {
  const t = useT()
  const gradient = useId()
  label ??= t('loading')
  const parts = variant === 'dots' ? 3 : variant === 'bars' ? 4 : 0
  return (
    <span
      role="status"
      aria-label={label}
      data-variant={variant}
      data-size={size}
      className={cx('spinner', className)}
      style={color ? { '--spin': color, '--spin-deep': color, ...style } : style}
      {...props}
    >
      {variant === 'ring' && (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="14">
            <stop offset="0.1" stopColor="var(--spin-deep)" />
            <stop offset="1" stopColor="var(--spin)" />
          </linearGradient>
          <path className="spinner-track" d={LEFT + RIGHT} />
          {STRANDS.map((kind, i) => (
            <g key={i} className={`spinner-${kind}`} style={{ '--i': i }}>
              <path d={LEFT} pathLength="1" stroke={`url(#${gradient})`} />
              <path d={RIGHT} pathLength="1" stroke={`url(#${gradient})`} />
            </g>
          ))}
        </svg>
      )}
      {Array.from({ length: parts }, (_, i) => (
        <i key={i} style={{ '--i': i }} aria-hidden="true" />
      ))}
    </span>
  )
}
