import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Info } from 'lucide-react'
import { Badge } from './Badge.jsx'
import { cx } from './cx.js'
import { useDragScroll } from './dragScroll.js'
import { useT } from './Language.jsx'

const clamp = (n, min, max) => Math.min(Math.max(n, min), max)

/**
 * Carrusel con miniaturas: una imagen grande arriba y, debajo, una tira con todas en pequeño. La actual se enciende en
 * la tira; tocar una miniatura la trae arriba. También se cambia con las flechas, arrastrando la imagen grande o con el
 * teclado.
 *
 * Props:
 * - items:      [{ src, alt, eyebrow?, caption?, text? }]  (caption es el título que va sobre la imagen)
 * - label:      el nombre del carrusel para los lectores de pantalla (obligatorio)
 * - index / defaultIndex: la imagen actual (empieza en 0). Con `index` la controlás vos
 * - onChange(i): se llama cuando otra imagen pasa a ser la actual
 * - ratio:      la proporción de la imagen grande (por defecto '16 / 9')
 * - thumbWidth: el ancho de cada miniatura (por defecto '5rem')
 *
 * Teclado: con Tab se llega a la tira; las flechas izquierda y derecha cambian de imagen, y Inicio y Fin van a los
 * extremos. Con "reducir movimiento" no hay animación.
 */
export function CarouselThumbs({ items, label, index, defaultIndex = 0, onChange, ratio = '16 / 9', thumbWidth = '5rem', className, style, ...props }) {
  const t = useT()
  const total = items.length
  const controlled = index !== undefined
  const [info, setInfo] = useState(false)
  const [current, setCurrent] = useState(clamp(controlled ? index : defaultIndex, 0, Math.max(total - 1, 0)))
  const strip = useRef(null)
  const main = useRef(null)
  const drag = useRef(null)
  const ignoreClick = useRef(false)
  const last = useRef(current)

  const goTo = (i) => setCurrent(clamp(i, 0, total - 1))

  useEffect(() => {
    if (current === last.current) return
    last.current = current
    onChange?.(current)
  }, [current, onChange])

  useEffect(() => {
    if (controlled && index !== last.current) setCurrent(clamp(index, 0, total - 1))
  }, [index, controlled, total])

  // Mantiene la miniatura actual a la vista dentro de la tira (solo mueve la tira, nunca la página).
  useEffect(() => {
    const el = strip.current
    const thumb = el?.children[current]
    if (!el || !thumb) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const left = thumb.offsetLeft - (el.clientWidth - thumb.offsetWidth) / 2
    el.scrollTo({ left: Math.max(left, 0), behavior: reduce ? 'auto' : 'smooth' })
  }, [current])

  const onKeyDown = (e) => {
    const moves = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: total - 1 }
    if (moves[e.key] == null) return
    e.preventDefault()
    const next = clamp(moves[e.key], 0, total - 1)
    goTo(next)
    // El foco acompaña a la selección: si no, quedaría en la miniatura vieja.
    strip.current?.children[next]?.focus({ preventScroll: true })
  }

  // Al arrastrar la imagen grande, la vecina va apareciendo con la mano; pasa si se suelta después de los 40 px.
  const paint = (to, amount) => {
    const images = main.current.querySelectorAll('.thumbs-image')
    images.forEach((img, i) => {
      img.style.transition = amount ? 'none' : ''
      img.style.opacity = !amount ? '' : i === to ? amount : i === current ? 1 - amount * 0.6 : 0
    })
  }
  const onPointerDown = (e) => {
    ignoreClick.current = false
    if (e.button !== undefined && e.button !== 0) return
    drag.current = { x: e.clientX, id: e.pointerId, moved: false }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    if (!d.moved) {
      if (Math.abs(dx) < 6) return
      d.moved = true
      ignoreClick.current = true
      main.current.setPointerCapture(e.pointerId)
      main.current.dataset.dragging = 'true'
    }
    const to = current + (dx < 0 ? 1 : -1)
    paint(to, to < 0 || to >= total ? 0 : Math.min(1, Math.abs(dx) / (main.current.clientWidth * 0.6)))
  }
  const endDrag = (e, cancelled) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (!d.moved) return
    paint(-1, 0)
    delete main.current.dataset.dragging
    const dx = e.clientX - d.x
    if (!cancelled && Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1))
  }

  // Se puede empezar a arrastrar sobre un botón: con el dedo, en una foto baja, casi siempre hay uno cerca. Soltar ahí
  // no lo aprieta.
  const onClickCapture = (e) => {
    if (!ignoreClick.current) return
    ignoreClick.current = false
    e.stopPropagation()
  }

  const stripDrag = useDragScroll(strip)

  const item = items[current] ?? {}

  return (
    <section
      role="region"
      aria-roledescription={t('carousel.role')}
      aria-label={label}
      className={cx('thumbs', className)}
      style={{ '--thumbs-ratio': ratio, '--thumb-w': thumbWidth, ...style }}
      {...props}
    >
      <div
        ref={main}
        className="thumbs-main arc-ring"
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endDrag(e)}
        onPointerCancel={(e) => endDrag(e, true)}
        // Con el dedo, la foto tocada también avisa cuando le pasa la captura a este elemento: ese aviso no cuenta.
        onLostPointerCapture={(e) => e.target === e.currentTarget && endDrag(e, true)}
      >
        {items.map((it, i) => (
          <img
            key={`${i}-${it.src}`}
            src={it.src}
            alt={i === current ? it.alt ?? '' : ''}
            aria-hidden={i === current ? undefined : true}
            data-active={i === current || undefined}
            className="thumbs-image"
            loading={i === current ? 'eager' : 'lazy'}
            draggable={false}
          />
        ))}
        <div className="thumbs-bar">
          <button
            type="button"
            className="thumbs-arrow"
            aria-label={t('carousel.prev')}
            aria-disabled={current === 0 || undefined}
            onClick={() => goTo(current - 1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <p className="thumbs-count" aria-hidden="true">
            <span>{String(current + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
          </p>
          <button
            type="button"
            className="thumbs-arrow"
            aria-label={t('carousel.next')}
            aria-disabled={current === total - 1 || undefined}
            onClick={() => goTo(current + 1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
        {(item.caption || item.eyebrow || item.text) && (
          <div key={current} className="thumbs-caption arc-ring" data-open={info || undefined}>
            <div className="thumbs-caption-head">
              <div className="thumbs-caption-titles">
                {item.eyebrow && <Badge tone="outline">{item.eyebrow}</Badge>}
                {item.caption && <strong className="thumbs-title">{item.caption}</strong>}
              </div>
              {item.text && (
                <button
                  type="button"
                  className="thumbs-info"
                  aria-expanded={info}
                  aria-label={info ? t('carousel.closeDetails') : t('carousel.details')}
                  onClick={() => setInfo((v) => !v)}
                >
                  <Info size={15} aria-hidden="true" />
                </button>
              )}
            </div>
            {item.text && (
              <div className="thumbs-more" inert={!info || undefined}>
                <span className="thumbs-text">{item.text}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <div ref={strip} className="thumbs-strip" role="group" aria-label={label} onKeyDown={onKeyDown} {...stripDrag}>
        {items.map((it, i) => (
          <button
            key={`${i}-${it.src}`}
            type="button"
            className="thumbs-thumb"
            data-active={i === current || undefined}
            aria-label={t('carousel.goTo', i + 1)}
            aria-current={i === current ? 'true' : undefined}
            tabIndex={i === current ? 0 : -1}
            onClick={() => goTo(i)}
          >
            <img src={it.src} alt="" loading="lazy" draggable={false} />
          </button>
        ))}
      </div>
    </section>
  )
}
