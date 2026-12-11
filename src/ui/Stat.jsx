import { useId } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { cx } from './cx.js'

// Convierte una lista de números en un trazo suave (curva de Catmull-Rom pasada a Bézier) dentro de 100 x 32.
function trace(values) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const pts = values.map((v, i) => [(i / (values.length - 1)) * 100, 4 + (1 - (v - min) / span) * 24])
  let d = `M ${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`
  }
  return { d, last: pts[pts.length - 1] }
}

/**
 * Cifra: un número importante con su contexto. Si le pasás `trend`, dibuja debajo la evolución como un rastro de luz:
 * el pasado queda apagado y el presente, que es el último punto, es lo que brilla.
 * - label:   qué mide ("Entregas esta semana")
 * - value:   la cifra, ya escrita ("12", "68 %")
 * - delta:   el cambio ("+2", "-5 %"). Si empieza con "-" se muestra apagado; si no, encendido (`deltaTone` lo fuerza).
 * - hint:    una línea chica debajo de la cifra
 * - icon:    un ícono (componente de lucide-react) para la esquina
 * - trend:   lista de números (mínimo 2) para el rastro
 * - trendLabel: lo que dice el rastro para un lector de pantalla ("Subió de 6 a 12 en siete días"). Sin él, queda oculto.
 * - featured: true -> la tarjeta se enciende. Conviene una sola por pantalla.
 */
export function Stat({ label, value, delta, deltaTone, hint, icon: Icon, trend, trendLabel, featured = false, className, ...props }) {
  const uid = useId()
  const line = trend && trend.length > 1 ? trace(trend) : null
  const tone = deltaTone ?? (String(delta).trim().startsWith('-') ? 'down' : 'up')

  return (
    <article data-featured={featured || undefined} className={cx('stat', className)} {...props}>
      <header className="stat-head">
        <span className="stat-label">{label}</span>
        {Icon && (
          <span className="stat-icon" aria-hidden="true">
            <Icon size={16} />
          </span>
        )}
      </header>

      <p className="stat-value">
        <span>{value}</span>
        {delta && (
          <span className="stat-delta" data-tone={tone}>
            {tone === 'down' ? <ArrowDownRight size={14} aria-hidden="true" /> : <ArrowUpRight size={14} aria-hidden="true" />}
            {delta}
          </span>
        )}
      </p>
      {hint && <p className="stat-hint">{hint}</p>}

      {line && (
        <div className="stat-trend" role={trendLabel ? 'img' : undefined} aria-label={trendLabel} aria-hidden={trendLabel ? undefined : true}>
          <svg viewBox="0 0 100 32" preserveAspectRatio="none" focusable="false">
            <defs>
              <linearGradient id={`${uid}-stroke`} x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" className="stat-stop-a" />
                <stop offset="1" className="stat-stop-b" />
              </linearGradient>
              <linearGradient id={`${uid}-area`} x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" className="stat-area-a" />
                <stop offset="1" className="stat-area-b" />
              </linearGradient>
            </defs>
            <path d={`${line.d} L 100 32 L 0 32 Z`} fill={`url(#${uid}-area)`} />
            <path d={line.d} fill="none" stroke={`url(#${uid}-stroke)`} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="stat-dot" style={{ top: `${(line.last[1] / 32) * 100}%` }} />
        </div>
      )}
    </article>
  )
}
