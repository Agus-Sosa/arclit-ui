import { useEffect, useId, useRef, useState } from 'react'
import './ring.css'

// El anillo del logo, en un cuadro de 64: radio 26 y el corte arriba con el mismo ángulo que el ícono.
const PATH = 'M11.51 15.99A26 26 0 1 0 52.49 15.99'

// El aro de luz del logo, en grande. Decorativo (aria-hidden). Se dibuja cuando entra en pantalla.
// - themed: toma el color de la luz elegida (--glow y --glow-light) en vez del violeta fijo.
// - className: el tamaño y la posición los pone quien lo usa.
export default function Ring({ themed = false, className = '', ...props }) {
  const id = useId().replace(/:/g, '')
  const ref = useRef(null)
  const [lit, setLit] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setLit(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const halo = `${id}-halo`
  const glow = `${id}-glow`
  const grad = `${id}-grad`
  const line = { pathLength: 1, d: PATH, strokeLinecap: 'round', className: 'light-ring-line' }
  return (
    <div ref={ref} className={`light-ring ${className}`} data-lit={lit} data-themed={themed || undefined} aria-hidden="true" {...props}>
      <svg viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1="0" y1="58" x2="0" y2="10">
            <stop offset="0" style={{ stopColor: 'var(--ring-a)' }} />
            <stop offset="0.5" style={{ stopColor: 'var(--ring-b)', stopOpacity: 0.9 }} />
            <stop offset="1" style={{ stopColor: 'var(--ring-c)', stopOpacity: 0.3 }} />
          </linearGradient>
          <filter id={halo} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
          <filter id={glow} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
        </defs>
        <path {...line} style={{ stroke: 'var(--ring-b)' }} strokeWidth="5" opacity="0.4" filter={`url(#${halo})`} />
        <path {...line} style={{ stroke: 'var(--ring-a)' }} strokeWidth="2.6" opacity="0.8" filter={`url(#${glow})`} />
        <path {...line} stroke={`url(#${grad})`} strokeWidth="1.3" />
      </svg>
    </div>
  )
}
