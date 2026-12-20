import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Info, X } from 'lucide-react'
import { Badge } from './Badge.jsx'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

const clamp = (n, min, max) => Math.min(Math.max(n, min), max)
const pad = (n) => String(n).padStart(2, '0')

/**
 * Carrusel curvo: las imágenes forman un arco. La actual está al centro, grande y encendida; las demás se inclinan hacia
 * ella, se achican y se apagan. Debajo, el título y el texto de la actual, un contador y una barra de avance.
 *
 * Se arrastra con el mouse o el dedo, o se usa con las flechas; tocar una imagen vecina la trae al centro. Tocar la
 * imagen del centro (o el botón de información) abre un panel que dice qué es: eyebrow, título y texto. Escape lo cierra.
 *
 * Props:
 * - items:      [{ src, alt, eyebrow?, title, text? }]
 * - label:      el nombre del carrusel para los lectores de pantalla (obligatorio)
 * - index / defaultIndex: la imagen actual (empieza en 0). Con `index` la controlás vos
 * - onChange(i): se llama cuando otra imagen pasa a ser la actual
 * - El panel de detalles se abre pegado a la imagen del centro y corre a las demás; en un ancho angosto se abre debajo.
 * - cardWidth:  el ancho de cada imagen (por defecto '9.5rem'); el alto es 4/3 del ancho
 *
 * Teclado: con Tab se llega al carrusel; las flechas izquierda y derecha cambian de imagen, y Inicio y Fin van a los
 * extremos. Con "reducir movimiento" no hay animación.
 */
export function CarouselCurved({ items, label, index, defaultIndex = 0, onChange, cardWidth = '9.5rem', className, style, ...props }) {
  const t = useT()
  const total = items.length
  const controlled = index !== undefined
  const [pos, setPos] = useState(clamp(controlled ? index : defaultIndex, 0, Math.max(total - 1, 0)))
  const [dragging, setDragging] = useState(false)
  const [open, setOpen] = useState(false)
  const panel = useRef(null)
  const stage = useRef(null)
  const drag = useRef(null)
  const current = clamp(Math.round(pos), 0, Math.max(total - 1, 0))
  const last = useRef(current)

  // Avisa solo cuando la actual cambia de verdad (no en cada pixel del arrastre).
  useEffect(() => {
    if (current === last.current) return
    last.current = current
    onChange?.(current)
  }, [current, onChange])

  // Si quien lo usa cambia `index`, el arco se mueve hasta ahí.
  useEffect(() => {
    if (controlled && index !== last.current) setPos(clamp(index, 0, total - 1))
  }, [index, controlled, total])

  const goTo = (i) => setPos(clamp(i, 0, total - 1))

  // Lo que mide un paso (de una imagen a la siguiente), en píxeles.
  const stepPx = () => (stage.current?.querySelector('.curved-card')?.offsetWidth ?? 150) * 1.05

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    drag.current = { x: e.clientX, from: pos, time: e.timeStamp, last: e.clientX, speed: 0, moved: false, id: e.pointerId }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) < 6) return
    if (!d.moved) {
      d.moved = true
      stage.current.setPointerCapture(e.pointerId)
      setDragging(true)
    }
    const dt = Math.max(e.timeStamp - d.time, 1)
    d.speed = (e.clientX - d.last) / dt
    d.last = e.clientX
    d.time = e.timeStamp
    setPos(clamp(d.from - dx / stepPx(), 0, total - 1))
  }
  const onPointerUp = (e) => {
    const d = drag.current
    drag.current = null
    if (!d || d.id !== e.pointerId) return
    if (!d.moved) return
    setDragging(false)
    // Al soltar, sigue un poco con el impulso (como mucho una imagen más) y se queda en la más cercana.
    goTo(Math.round(pos - clamp((d.speed * 140) / stepPx(), -1, 1)))
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault()
      setOpen(false)
      return
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) {
      e.preventDefault()
      setOpen((v) => !v)
      return
    }
    const moves = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: total - 1 }
    if (moves[e.key] == null) return
    e.preventDefault()
    goTo(moves[e.key])
  }

  const item = items[current] ?? {}

  return (
    <section
      role="region"
      aria-roledescription={t('carousel.role')}
      aria-label={label}
      className={cx('curved', className)}
      style={{ '--curved-card': cardWidth, ...style }}
      {...props}
    >
      <div className="curved-main">
      <div
        ref={stage}
        className="curved-stage"
        data-dragging={dragging || undefined}
        tabIndex={0}
        aria-label={label}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {items.map((it, i) => {
          const o = i - pos
          const far = Math.abs(o)
          return (
            <div
              key={`${i}-${it.src}`}
              role="group"
              aria-roledescription={t('carousel.slideRole')}
              aria-label={t('carousel.slide', i + 1, total)}
              aria-hidden={i === current ? undefined : true}
              data-active={i === current || undefined}
              className="curved-card"
              onClick={() => {
                if (i !== current) goTo(i)
                else setOpen(true)
              }}
              style={{
                transform: `translateX(calc(${o * 108}% + var(--curved-side, 0) * ${open ? 178 * clamp(o, 0, 1) - 89 : 0}%)) translateZ(${-far * 70}px) rotateY(${clamp(o * -26, -52, 52)}deg) scale(${1.1 - Math.min(far, 3) * 0.08})`,
                opacity: far > 3.2 ? 0 : 1 - Math.min(far, 3) * 0.27,
                zIndex: 100 - Math.round(far * 10),
                pointerEvents: far > 3.2 ? 'none' : undefined,
              }}
            >
              {i === current && <span className="curved-hint" aria-hidden="true"><Info size={14} /></span>}
              <img src={it.src} alt={i === current ? it.alt ?? '' : ''} loading="lazy" draggable={false} />
            </div>
          )
        })}
      </div>

      <div
        ref={panel}
        className="curved-panel"
        role="region"
        aria-label={item.title}
        data-open={open || undefined}
        inert={!open || undefined}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.stopPropagation()
            setOpen(false)
            stage.current?.focus()
          }
        }}
      >
        <div className="curved-panel-box arc-ring">
        <div key={current} className="curved-panel-body">
          {item.eyebrow && <Badge tone="outline">{item.eyebrow}</Badge>}
          <h3 className="curved-title">{item.title}</h3>
          {item.text && <p className="curved-description">{item.text}</p>}
        </div>
        <button
          type="button"
          className="curved-close"
          aria-label={t('carousel.closeDetails')}
          onClick={() => {
            setOpen(false)
            stage.current?.focus()
          }}
        >
          <X size={16} className="curved-x" aria-hidden="true" />
          <kbd className="curved-esc" aria-hidden="true">esc</kbd>
        </button>
        </div>
      </div>
      </div>

      <div className="curved-bar" aria-live="polite">
        <button
          type="button"
          className="curved-arrow"
          aria-label={t('carousel.prev')}
          aria-disabled={current === 0 || undefined}
          onClick={() => goTo(current - 1)}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="curved-dots" aria-hidden="true">
          {items.map((_, i) => (
            <button key={i} type="button" tabIndex={-1} className="curved-dot" data-active={i === current || undefined} onClick={() => goTo(i)} />
          ))}
        </div>
        <p className="curved-count" aria-hidden="true">
          <span>{pad(current + 1)}</span>/{pad(total)}
        </p>
        <button
          type="button"
          className="curved-arrow"
          aria-label={t('carousel.next')}
          aria-disabled={current === total - 1 || undefined}
          onClick={() => goTo(current + 1)}
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="curved-arrow curved-info-btn"
          aria-label={t('carousel.details')}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Info size={17} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
