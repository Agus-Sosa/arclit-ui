import { useId } from 'react'
import { ARC_PATH, SWEEP, VEILS, arcPoint, arcRays, toFraction } from './arcGeometry.js'
import { cx } from './cx.js'

const [tipX, tipY] = arcPoint(0)

/**
 * Light arc: the ring of Arclit, open at the top, with whatever you want inside.
 * - value:     0 to 100. The light fills the arc up to there, from left to right. Without it, the arc is whole.
 * - label:     what it measures. With `value` and `label` it is announced as a meter; otherwise the arc is decorative.
 * - valueText: how the value is read out ("7 of 10 tasks"); by default, the percentage
 * - rays:      a list of numbers from 0 to 1. Each one is a ray around the arc, longer the higher it is.
 * - size:      'sm' | 'md' (default) | 'lg'. Any other size: give it a width with className or style.
 * - children:  what goes in the middle
 */
export function LightArc({ value, label, valueText, rays, size = 'md', className, style, children, ...props }) {
  const id = useId()
  const measured = value != null
  const v = measured ? toFraction(value) : 1
  const meter = measured && label
    ? { role: 'meter', 'aria-label': label, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(v * 100), 'aria-valuetext': valueText }
    : null
  const line = { d: ARC_PATH, pathLength: 1 }

  return (
    <div
      {...meter}
      data-size={size}
      data-measured={measured || undefined}
      className={cx('lightarc', className)}
      style={{ '--v': v, ...style }}
      {...props}
    >
      <svg viewBox={rays ? '-13 -13 126 126' : '0 0 100 100'} fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${id}-light`} gradientUnits="userSpaceOnUse" x1="0" y1="94" x2="0" y2="14">
            <stop offset="0" className="lightarc-stop-a" />
            <stop offset="1" className="lightarc-stop-b" />
          </linearGradient>
          <filter id={`${id}-halo`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
          <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
          <mask id={`${id}-lit`} maskUnits="userSpaceOnUse" x="-13" y="-13" width="126" height="126">
            <path {...line} className="lightarc-light" style={{ strokeLinecap: 'butt' }} stroke="#fff" strokeWidth="12" />
          </mask>
        </defs>
        <path {...line} className="lightarc-track" />
        <path {...line} className="lightarc-light lightarc-halo" filter={`url(#${id}-halo)`} />
        <path {...line} className="lightarc-light lightarc-glow" filter={`url(#${id}-glow)`} />
        <g className="lightarc-veils" mask={`url(#${id}-lit)`}>
          {VEILS.map((veil) => (
            <g key={veil.edge}>
              <path d={veil.fill} className="lightarc-veil" />
              <path d={veil.edge} className="lightarc-edge" stroke={`url(#${id}-light)`} />
            </g>
          ))}
        </g>
        <path {...line} className="lightarc-light lightarc-line" stroke={`url(#${id}-light)`} />
        {measured && (
          <g className="lightarc-head" style={{ '--sweep': `${-SWEEP}deg` }}>
            <circle cx={tipX} cy={tipY} r="2.6" />
          </g>
        )}
        {rays && (
          <g className="lightarc-rays">
            {arcRays(rays).map(({ u, ...ray }) => (
              <line key={u} {...ray} data-lit={u <= v || undefined} />
            ))}
          </g>
        )}
      </svg>
      {children != null && <div className="lightarc-inside">{children}</div>}
    </div>
  )
}
