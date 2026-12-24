import { Children, useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Info } from 'lucide-react'
import { Badge } from './Badge.jsx'
import { cx } from './cx.js'
import { dragTarget, useDragScroll } from './dragScroll.js'
import { useT } from './Language.jsx'

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Carrusel de imágenes (o de lo que quieras): una fila de diapositivas que se desliza de a una, con los dedos,
 * arrastrando con el mouse o con las flechas. Todo está apagado salvo la diapositiva actual, y una luz marca cuál es en los puntos de abajo.
 *
 * Cada hijo es una diapositiva. Para fotos usá <CarouselImage src alt caption />. Se desliza con el desplazamiento nativo
 * del navegador (con imán a cada una), así que el trackpad, el mouse y los toques funcionan sin código extra.
 *
 * Props:
 * - label:          el nombre del carrusel para los lectores de pantalla (obligatorio)
 * - ratio:          la proporción de las diapositivas (por defecto '16 / 9'); 'auto' deja que mida su contenido
 * - index / defaultIndex: la diapositiva actual (empieza en 0). Con `index` la controlás vos
 * - onChange(i):    se llama cuando otra diapositiva pasa a ser la actual
 * - controls:       false -> sin flechas
 * - dots:           false -> sin puntos
 *
 * Teclado: con Tab se llega a la fila; las flechas izquierda y derecha pasan de una a otra, y Inicio y Fin van a los
 * extremos. Las flechas y los puntos son botones. Con "reducir movimiento" el salto es directo.
 */
export function Carousel({
  children,
  label,
  index,
  defaultIndex = 0,
  onChange,
  ratio = '16 / 9',
  controls = true,
  dots = true,
  className,
  style,
  ...props
}) {
  const t = useT()
  const slides = Children.toArray(children)
  const total = slides.length
  const controlled = index !== undefined
  const [inner, setInner] = useState(defaultIndex)
  const current = Math.min(Math.max(controlled ? index : inner, 0), Math.max(total - 1, 0))
  const track = useRef(null)
  const detected = useRef(current)
  const frame = useRef(0)

  // Mueve la fila hasta que la diapositiva `i` quede en su lugar.
  const scrollTo = useCallback(
    (i, instant = false) => {
      const el = track.current
      const slide = el?.children[i]
      if (!slide) return
      // offsetLeft se mide desde la fila (es `position: relative`).
      el.scrollTo({ left: slide.offsetLeft, behavior: instant || reducedMotion() ? 'auto' : 'smooth' })
    },
    [],
  )

  const goTo = (i) => {
    const next = Math.min(Math.max(i, 0), total - 1)
    scrollTo(next)
    if (next !== current && !controlled) setInner(next)
    if (next !== current) onChange?.(next)
  }

  // Al deslizar con los dedos o el mouse, la actual es la diapositiva más cerca del centro de la fila.
  const onScroll = () => {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const el = track.current
      if (!el) return
      const middle = el.scrollLeft + el.clientWidth / 2
      let best = 0
      let bestDistance = Infinity
      for (let i = 0; i < el.children.length; i += 1) {
        const slide = el.children[i]
        const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - middle)
        if (distance < bestDistance) {
          best = i
          bestDistance = distance
        }
      }
      if (best === detected.current) return
      detected.current = best
      if (!controlled) setInner(best)
      onChange?.(best)
    })
  }

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  // Si quien lo usa cambia `index`, la fila se mueve hasta ahí (salvo que ya venga de deslizar hasta esa diapositiva).
  useEffect(() => {
    if (!controlled) return
    if (index !== detected.current) {
      detected.current = index
      scrollTo(index)
    }
  }, [index, controlled, scrollTo])

  // Al armarse, la fila arranca en la diapositiva pedida, sin animación.
  useEffect(() => {
    if (defaultIndex || controlled) scrollTo(current, true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Con el mouse se arrastra manteniendo el clic. Al soltar, la fila va a la diapositiva que toca y `onScroll` la marca.
  const drag = useDragScroll(track, {
    enabled: total > 1,
    onEnd: (moved) => scrollTo(dragTarget(track.current.scrollLeft / track.current.clientWidth, moved, total)),
  })

  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget) return
    const moves = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: total - 1 }
    if (moves[e.key] == null) return
    e.preventDefault()
    goTo(moves[e.key])
  }

  return (
    <section
      role="region"
      aria-roledescription={t('carousel.role')}
      aria-label={label}
      className={cx('carousel arc-ring', className)}
      style={{ '--carousel-ratio': ratio, ...style }}
      {...props}
    >
      <div
        ref={track}
        className="carousel-track"
        tabIndex={0}
        aria-label={label}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        {...drag}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.key ?? i}
            role="group"
            aria-roledescription={t('carousel.slideRole')}
            aria-label={t('carousel.slide', i + 1, total)}
            data-active={i === current || undefined}
            inert={i !== current || undefined}
            className="carousel-slide"
          >
            {slide}
          </div>
        ))}
      </div>

      {(controls || dots) && total > 1 && (
        <div className="carousel-bar">
          {controls && (
            <button
              type="button"
              className="carousel-arrow"
              aria-label={t('carousel.prev')}
              aria-disabled={current === 0 || undefined}
              onClick={() => goTo(current - 1)}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
          )}
          {dots &&
            slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className="carousel-dot"
                data-active={i === current || undefined}
                aria-label={t('carousel.goTo', i + 1)}
                aria-current={i === current ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          {controls && (
            <button
              type="button"
              className="carousel-arrow"
              aria-label={t('carousel.next')}
              aria-disabled={current === total - 1 || undefined}
              onClick={() => goTo(current + 1)}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </section>
  )
}

/**
 * Una foto para una diapositiva: llena el espacio y, si pasás `caption`, lo muestra abajo sobre un degradado.
 * - src / alt:  la imagen y lo que muestra (si es decorativa, `alt` va vacío)
 * - caption:    el título que va sobre la imagen (opcional)
 * - eyebrow:    una etiqueta corta en mayúsculas, arriba del título (opcional)
 * - text:       la descripción: queda escondida y se despliega con un botón "i" de la tarjeta (opcional)
 * - fit:        'cover' (por defecto: llena y recorta) | 'contain' (se ve entera, con bandas)
 * Si la imagen no carga, muestra una luz de reemplazo: la diapositiva nunca queda con un hueco.
 */
export function CarouselImage({ src, alt = '', caption, eyebrow, text, fit = 'cover', className, ...props }) {
  const t = useT()
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => setFailed(false), [src])

  return (
    <figure className={cx('carousel-image', className)} data-fit={fit} {...props}>
      {src && !failed ? (
        <img src={src} alt={alt} loading="lazy" draggable={false} onError={() => setFailed(true)} />
      ) : (
        <div className="carousel-image-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} />
      )}
      {(caption || eyebrow || text) && (
        <figcaption className="carousel-caption arc-ring" data-open={open || undefined}>
          <div className="carousel-caption-head">
            <div className="carousel-caption-titles">
              {eyebrow && <Badge tone="outline">{eyebrow}</Badge>}
              {caption && <strong className="carousel-title">{caption}</strong>}
            </div>
            {text && (
              <button
                type="button"
                className="carousel-info"
                aria-expanded={open}
                aria-label={open ? t('carousel.closeDetails') : t('carousel.details')}
                onClick={() => setOpen((v) => !v)}
              >
                <Info size={15} aria-hidden="true" />
              </button>
            )}
          </div>
          {text && (
            <div className="carousel-more" inert={!open || undefined}>
              <span className="carousel-text">{text}</span>
            </div>
          )}
        </figcaption>
      )}
    </figure>
  )
}
