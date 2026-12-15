import { useId, useRef, useState } from 'react'
import { barRects, donutArcs, linePoints, smoothPath } from './chartMath.js'
import { cx } from './cx.js'
import { useLocaleTag, useT } from './Language.jsx'

const clamp = (n, lo, hi) => Math.min(Math.max(n, lo), hi)

// Lo que dice el gráfico en palabras, para quien no lo ve.
function summarize(data, fmt, t) {
  const first = data[0]
  const last = data[data.length - 1]
  if (data.length === 1) return `${first.label}: ${fmt(first.value)}.`
  const top = data.reduce((a, b) => (b.value > a.value ? b : a))
  return t('chart.summary', first.label, fmt(first.value), last.label, fmt(last.value), fmt(top.value), top.label)
}

/**
 * Marco común de los gráficos: la lectura del dato encendido, el área de dibujo y el eje.
 * La luz está en un solo dato a la vez: el que apuntás con el mouse o con las flechas; cuando soltás, vuelve al
 * que pediste con `highlight` (por defecto, el último).
 */
function Frame({ kind, data, label, format, height, highlight, className, style, children, ...props }) {
  const t = useT()
  const tag = useLocaleTag()
  const plotRef = useRef(null)
  const [picked, setPicked] = useState(null)
  const fmt = format ?? ((v) => new Intl.NumberFormat(tag).format(v))
  const n = data.length
  const vars = { '--chart-h': `${height}px`, ...style }

  if (!n) {
    return (
      <div role="group" aria-label={label} className={cx('chart chart-empty', className)} style={vars} {...props}>
        <p>{t('chart.noData')}</p>
      </div>
    )
  }

  const active = clamp(picked ?? highlight ?? n - 1, 0, n - 1)

  const indexAt = (clientX) => {
    const box = plotRef.current.getBoundingClientRect()
    const t = (clientX - box.left) / (box.width || 1)
    return clamp(kind === 'line' ? Math.round(t * (n - 1)) : Math.floor(t * n), 0, n - 1)
  }

  const onKeyDown = (e) => {
    const target = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: n - 1 }[e.key]
    if (target !== undefined) {
      e.preventDefault()
      setPicked(clamp(target, 0, n - 1))
    } else if (e.key === 'Escape') setPicked(null)
  }

  // Con muchos datos no entran todas las etiquetas del eje: se muestran algunas, y siempre la del dato encendido.
  const every = Math.ceil(n / 7)
  const xOf = (i) => (kind === 'line' ? (n === 1 ? 50 : (i / (n - 1)) * 100) : ((i + 0.5) / n) * 100)

  return (
    <div
      role="group"
      aria-label={label}
      aria-roledescription={t('chart.role')}
      tabIndex={0}
      data-kind={kind}
      className={cx('chart', className)}
      style={vars}
      onKeyDown={onKeyDown}
      onPointerMove={(e) => setPicked(indexAt(e.clientX))}
      onPointerLeave={() => setPicked(null)}
      onBlur={() => setPicked(null)}
      {...props}
    >
      <div className="chart-head">
        <p className="chart-readout" aria-live="polite" aria-atomic="true">
          <span className="chart-readout-label">{data[active].label}</span>
          <strong className="chart-readout-value">{fmt(data[active].value)}</strong>
        </p>
      </div>

      <div ref={plotRef} className="chart-plot" role="img" aria-label={summarize(data, fmt, t)}>
        {children(active)}
      </div>

      <ol className="chart-axis" aria-hidden="true">
        {data.map((d, i) => (
          <li
            key={`${d.label}-${i}`}
            data-active={i === active || undefined}
            data-edge={kind === 'line' && n > 1 ? (i === 0 ? 'start' : i === n - 1 ? 'end' : undefined) : undefined}
            hidden={i % every !== 0 && i !== active}
            style={{ left: `${xOf(i)}%` }}
          >
            {d.label}
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * Gráfico de línea: un rastro de luz. El trazo se apaga hacia el pasado y se enciende hasta el dato activo; ahí
 * brilla un punto con un haz que baja hasta el eje.
 * - data:      [{ label, value }]. Con la lista vacía muestra "Sin datos".
 * - label:     el nombre del gráfico, para lectores de pantalla ("Visitas por semana")
 * - format:    (valor) => texto, para la lectura y el resumen. Por defecto, el número en es-AR.
 * - height:    alto del área de dibujo en px (160 por defecto)
 * - highlight: índice del dato encendido cuando nadie lo apunta (por defecto, el último)
 * Teclado: Tab enfoca el gráfico; las flechas, Inicio y Fin mueven la luz; Escape la devuelve a `highlight`.
 */
export function LineChart({ data, label, format, height = 160, highlight, className, ...props }) {
  const uid = useId()
  return (
    <Frame kind="line" data={data} label={label} format={format} height={height} highlight={highlight} className={className} {...props}>
      {(active) => {
        const { points, zero } = linePoints(data.map((d) => d.value))
        const d = smoothPath(points.map((p) => [p.x, p.y]))
        const at = points[active]
        const lit = points.length > 1 ? at.x / 100 : 1
        return (
          <>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false" aria-hidden="true">
              <defs>
                <linearGradient id={`${uid}-stroke`} x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" className="chart-stop-dim" />
                  <stop offset={lit} className="chart-stop-lit" />
                  <stop offset={Math.min(lit + 0.0001, 1)} className="chart-stop-after" />
                </linearGradient>
                <linearGradient id={`${uid}-area`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" className="chart-area-top" />
                  <stop offset="1" className="chart-area-bottom" />
                </linearGradient>
              </defs>
              {[25, 50, 75].map((y) => (
                <line key={y} x1="0" x2="100" y1={y} y2={y} className="chart-grid" vectorEffect="non-scaling-stroke" />
              ))}
              {zero !== null && <line x1="0" x2="100" y1={zero} y2={zero} className="chart-zero-line" vectorEffect="non-scaling-stroke" />}
              {points.length > 1 && (
                <>
                  <path d={`${d} L 100 100 L 0 100 Z`} fill={`url(#${uid}-area)`} />
                  <path d={d} fill="none" stroke={`url(#${uid}-stroke)`} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </>
              )}
            </svg>
            <span className="chart-beam" style={{ left: `${at.x}%`, top: `${at.y}%` }} />
            <span className="chart-dot" style={{ left: `${at.x}%`, top: `${at.y}%` }} />
          </>
        )
      }}
    </Frame>
  )
}

/**
 * Gráfico de barras: solo la barra activa está encendida. Las vecinas reciben un reflejo tenue en la punta,
 * como si la luz se derramara. Los valores negativos crecen hacia abajo desde la línea del cero.
 * Mismas props que `LineChart`.
 */
export function BarChart({ data, label, format, height = 160, highlight, className, ...props }) {
  return (
    <Frame kind="bar" data={data} label={label} format={format} height={height} highlight={highlight} className={className} {...props}>
      {(active) => {
        const { rects, zero } = barRects(data.map((d) => d.value))
        return (
          <div className="chart-bars" style={{ '--n': data.length }}>
            <span className="chart-zero" style={{ top: `${zero}%` }} />
            {rects.map((r, i) => (
              <div
                key={`${data[i].label}-${i}`}
                className="chart-bar"
                data-active={i === active || undefined}
                data-near={Math.abs(i - active) === 1 || undefined}
                data-negative={r.negative || undefined}
              >
                <span className="chart-bar-fill" style={{ top: `${r.top}%`, height: `${r.height}%` }} />
              </div>
            ))}
          </div>
        )
      }}
    </Frame>
  )
}

const RADIUS = 38
const CIRCLE = 2 * Math.PI * RADIUS

/**
 * Gráfico de dona: un arco de luz. El segmento activo es un arco encendido, un poco más grueso y con resplandor;
 * los demás son aros apagados. En el centro, la cifra del segmento activo como una lámpara.
 * - data:      [{ label, value }]. Los valores negativos cuentan como 0. Sin datos o con total 0 muestra "Sin datos".
 * - label:     el nombre del gráfico, para lectores de pantalla
 * - format:    (valor) => texto. Por defecto, el número en es-AR.
 * - highlight: índice del segmento encendido cuando nadie lo apunta (por defecto, el mayor)
 * - centerValue, centerLabel: lo que dice el centro mientras nadie apunta nada (por defecto, el segmento encendido)
 * La leyenda es una lista con color, nombre y valor; con el mouse o el foco sobre una fila (o sobre el arco) se
 * enciende ese segmento.
 */
export function DonutChart({ data, label, format, height = 160, highlight, centerValue, centerLabel, className, style, ...props }) {
  const t = useT()
  const tag = useLocaleTag()
  const [picked, setPicked] = useState(null)
  const fmt = format ?? ((v) => new Intl.NumberFormat(tag).format(v))
  const arcs = donutArcs(data.map((d) => d.value))
  const vars = { '--chart-h': `${height}px`, ...style }

  if (!arcs.length) {
    return (
      <div role="group" aria-label={label} className={cx('chart chart-empty', className)} style={vars} {...props}>
        <p>{t('chart.noData')}</p>
      </div>
    )
  }

  const biggest = arcs.reduce((best, a, i) => (a.fraction > arcs[best].fraction ? i : best), 0)
  const active = clamp(picked ?? highlight ?? biggest, 0, data.length - 1)
  const total = data.reduce((sum, d) => sum + (Number.isFinite(d.value) && d.value > 0 ? d.value : 0), 0)
  const percent = (a) => `${Math.round(a.fraction * 100)} %`
  const drawn = arcs.filter((a) => a.fraction > 0).length
  const gap = drawn > 1 ? 1.2 : 0
  const showOwn = picked !== null || (centerValue === undefined && centerLabel === undefined)
  const summary = `${t('chart.total', fmt(total))} ${data.map((d, i) => `${d.label}: ${fmt(d.value)} (${percent(arcs[i])})`).join('; ')}.`

  return (
    <div role="group" aria-label={label} className={cx('chart chart-donut', className)} style={vars} {...props}>
      <div className="chart-donut-plot" role="img" aria-label={summary}>
        <svg viewBox="0 0 100 100" focusable="false" aria-hidden="true">
          {arcs.map((a, i) => {
            if (a.fraction <= 0) return null
            const len = Math.max(a.fraction * CIRCLE - gap, 0.01)
            return (
              <circle
                key={`${data[i].label}-${i}`}
                className="chart-arc"
                data-active={i === active || undefined}
                style={{ '--tint': 0.22 + 0.1 * (i % 4) }}
                cx="50"
                cy="50"
                r={RADIUS}
                fill="none"
                strokeDasharray={`${len} ${CIRCLE - len}`}
                strokeDashoffset={-(a.start * CIRCLE + gap / 2)}
                transform="rotate(-90 50 50)"
                onPointerEnter={() => setPicked(i)}
                onPointerLeave={() => setPicked(null)}
              />
            )
          })}
        </svg>
        <p className="chart-donut-center" aria-live="polite" aria-atomic="true">
          <strong>{showOwn ? fmt(data[active].value) : centerValue}</strong>
          <span>{showOwn ? data[active].label : centerLabel}</span>
        </p>
      </div>

      <ul className="chart-legend">
        {data.map((d, i) => (
          <li
            key={`${d.label}-${i}`}
            tabIndex={0}
            data-active={i === active || undefined}
            style={{ '--tint': 0.22 + 0.1 * (i % 4) }}
            onPointerEnter={() => setPicked(i)}
            onPointerLeave={() => setPicked(null)}
            onFocus={() => setPicked(i)}
            onBlur={() => setPicked(null)}
          >
            <span className="chart-swatch" aria-hidden="true" />
            <span className="chart-legend-label">{d.label}</span>
            <span className="chart-legend-value">{fmt(d.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
