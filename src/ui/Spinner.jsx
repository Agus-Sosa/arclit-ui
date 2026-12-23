import { useId } from 'react'
import { ARC_PATH, VEILS } from './arcGeometry.js'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

// The light is several stretches, one inside the other: that way its two ends fade instead of being cut.
const LIGHT = [0.56, 0.48, 0.4, 0.32, 0.24, 0.16, 0.08]

/**
 * Cargando: un ícono animado para cuando algo está trabajando y no se sabe cuánto falta.
 *
 * Props:
 * - variant: 'ring' (por defecto: el aro de Arclit, con una luz que lo recorre de una punta a la otra y vuelve) | 'arc' (un arco que gira) | 'dots' | 'bars' | 'pulse'
 * - size:    'sm' | 'md' (por defecto) | 'lg' | 'xl' (para una pantalla de carga)
 * - label:   lo que anuncia el lector de pantalla (por defecto "Cargando")
 * - color:   cualquier color CSS. Sin esto usa la luz del sistema; dentro de un botón toma el color del texto.
 */
export function Spinner({ variant = 'ring', size = 'md', label, color, className, style, ...props }) {
  const t = useT()
  const id = useId()
  const line = { d: ARC_PATH, pathLength: 1 }
  const veiled = size === 'lg' || size === 'xl' // smaller than that, the veils only blur the ring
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
        <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path {...line} className="spinner-track" />
          {veiled && (
            <>
              <mask id={`${id}-near`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
                <path {...line} stroke="#fff" strokeOpacity="0.35" strokeWidth="14" />
                <path {...line} className="spinner-run" style={{ '--l': LIGHT[1] }} stroke="#fff" strokeWidth="14" />
              </mask>
              <g mask={`url(#${id}-near)`}>
                {VEILS.map((veil) => (
                  <g key={veil.edge}>
                    <path d={veil.fill} className="spinner-veil" />
                    <path d={veil.edge} className="spinner-edge" />
                  </g>
                ))}
              </g>
            </>
          )}
          <g className="spinner-light">
            {LIGHT.map((length) => (
              <path key={length} {...line} className="spinner-run" style={{ '--l': length }} />
            ))}
          </g>
        </svg>
      )}
      {Array.from({ length: parts }, (_, i) => (
        <i key={i} style={{ '--i': i }} aria-hidden="true" />
      ))}
    </span>
  )
}
