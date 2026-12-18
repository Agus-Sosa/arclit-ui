import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button.jsx'
import { cx } from './cx.js'
import { useT } from './Language.jsx'
import { pickSide } from './placement.js'

const GAP = 14 // el hueco entre el foco y la tarjeta
const MARGIN = 10 // lo mínimo que la tarjeta respeta del borde de la pantalla
const PAD = 8 // cuánto respira el foco alrededor del elemento

// El elemento de un paso puede venir como selector ('#guardar'), como ref de React, como función o como el elemento mismo.
function resolve(target) {
  if (!target) return null
  if (typeof target === 'string') return document.querySelector(target)
  if (typeof target === 'function') return target()
  if ('current' in target) return target.current
  return target
}

/**
 * Recorrido: apaga toda la pantalla y deja encendido solo el elemento que se explica. La luz viaja de un
 * elemento al siguiente, y una tarjeta con el texto se coloca junto a él.
 *
 * - steps:        [{ target, title, description }]. `target` es un selector, un ref, una función o un elemento.
 *                 Sin `target` (o si no se encuentra), la tarjeta queda al centro con la pantalla apagada.
 * - open:         true para mostrarlo
 * - onClose:      (motivo) => void. 'finish' si se llegó al último paso y se tocó "Listo"; 'dismiss' si se cerró antes
 * - step / defaultStep / onStepChange: el paso actual (controlado o no). Siempre arranca en el paso 0 al abrir.
 * - label:        el nombre del recorrido para lectores de pantalla (por defecto sale del idioma)
 * - labels:       { next, back, done, close } para cambiar los textos de los botones
 *
 * Teclado: Flecha derecha o izquierda cambian de paso, Escape cierra, Tab queda dentro de la tarjeta. Al cerrar, el
 * foco vuelve a donde estaba. El recorrido va en la capa superior del navegador (Popover API): ningún contenedor lo
 * recorta, y mientras está abierto el resto de la página no recibe clics.
 */
export function Tour(props) {
  if (!props.open || !props.steps?.length) return null
  return <TourRun {...props} />
}

function TourRun({ steps, onClose, step: stepProp, defaultStep = 0, onStepChange, label, labels = {}, className, ...props }) {
  const t = useT()
  const uid = useId()
  const rootRef = useRef(null)
  const spotRef = useRef(null)
  const cardRef = useRef(null)
  const [inner, setInner] = useState(defaultStep)
  const index = Math.min(steps.length - 1, Math.max(0, stepProp ?? inner))
  const step = steps[index]
  const last = index === steps.length - 1

  const go = useCallback(
    (next) => {
      const clamped = Math.min(steps.length - 1, Math.max(0, next))
      if (stepProp === undefined) setInner(clamped)
      onStepChange?.(clamped)
    },
    [steps.length, stepProp, onStepChange],
  )

  // Pone el foco y la tarjeta donde corresponde. Se llama al cambiar de paso, al mover la página y al cambiar el tamaño.
  const place = useCallback(() => {
    const spot = spotRef.current
    const card = cardRef.current
    if (!spot || !card) return
    const el = resolve(step.target)
    const vw = window.innerWidth
    const vh = window.innerHeight
    const { offsetWidth: w, offsetHeight: h } = card
    if (!el) {
      // Sin elemento: la pantalla queda apagada y la tarjeta al centro.
      Object.assign(spot.style, { left: `${vw / 2}px`, top: `${vh / 2}px`, width: '0px', height: '0px', borderRadius: '0px' })
      card.style.left = `${Math.max(MARGIN, (vw - w) / 2)}px`
      card.style.top = `${Math.max(MARGIN, (vh - h) / 2)}px`
      card.dataset.side = 'center'
      return
    }
    const r = el.getBoundingClientRect()
    const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
    Object.assign(spot.style, {
      left: `${r.left - PAD}px`,
      top: `${r.top - PAD}px`,
      width: `${r.width + PAD * 2}px`,
      height: `${r.height + PAD * 2}px`,
      borderRadius: `${Math.min(radius + PAD, 28)}px`,
    })
    const side = pickSide({ below: vh - r.bottom - PAD - GAP - MARGIN, above: r.top - PAD - GAP - MARGIN, needed: h, preferred: 'bottom' })
    const center = r.left + r.width / 2
    const left = Math.max(MARGIN, Math.min(center - w / 2, vw - w - MARGIN))
    const top = side === 'bottom' ? r.bottom + PAD + GAP : r.top - PAD - GAP - h
    card.style.left = `${left}px`
    card.style.top = `${Math.max(MARGIN, Math.min(top, vh - h - MARGIN))}px`
    card.style.setProperty('--ax', `${Math.max(18, Math.min(center - left, w - 18))}px`)
    card.dataset.side = side
  }, [step])

  // Se abre en la capa superior y, al cerrarse, el foco vuelve a donde estaba.
  useLayoutEffect(() => {
    const root = rootRef.current
    const before = document.activeElement
    root.showPopover?.()
    return () => {
      if (before instanceof HTMLElement && document.contains(before)) before.focus({ preventScroll: true })
    }
  }, [])

  // Al llegar a un paso: lleva el elemento a la vista (sin animación, para poder medirlo enseguida) y coloca todo.
  useLayoutEffect(() => {
    const el = resolve(step.target)
    el?.scrollIntoView?.({ block: 'center', inline: 'nearest' })
    place()
    rootRef.current?.setAttribute('data-ready', 'true') // desde acá el foco se desliza entre pasos
  }, [step, place])

  // El foco va a la tarjeta con cada paso: el lector de pantalla lee el título nuevo.
  useEffect(() => {
    cardRef.current?.focus({ preventScroll: true })
  }, [index])

  // Teclado y movimiento de la página.
  useEffect(() => {
    let frame = 0
    const again = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(place)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onClose?.('dismiss')
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (last) onClose?.('finish')
        else go(index + 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        go(index - 1)
      } else if (e.key === 'Tab') {
        // Tab queda dentro de la tarjeta.
        const items = [...cardRef.current.querySelectorAll('button:not(:disabled)')]
        const first = items[0]
        const end = items[items.length - 1]
        if (!cardRef.current.contains(document.activeElement)) {
          e.preventDefault()
          ;(e.shiftKey ? end : first).focus()
        } else if (e.shiftKey && (document.activeElement === first || document.activeElement === cardRef.current)) {
          e.preventDefault()
          end.focus()
        } else if (!e.shiftKey && document.activeElement === end) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey, true)
    window.addEventListener('resize', again)
    window.addEventListener('scroll', again, true)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKey, true)
      window.removeEventListener('resize', again)
      window.removeEventListener('scroll', again, true)
    }
  }, [place, go, index, last, onClose])

  const next = () => (last ? onClose?.('finish') : go(index + 1))

  return (
    <div {...props} ref={rootRef} popover="manual" className={cx('tour', className)}>
      <span ref={spotRef} className="tour-spot" aria-hidden="true" />
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label={step.title ? undefined : (label ?? t('tour.label'))}
        aria-labelledby={step.title ? `${uid}-title` : undefined}
        aria-describedby={step.description ? `${uid}-text` : undefined}
        tabIndex={-1}
        className="tour-card"
      >
        <span className="tour-beam" aria-hidden="true" />
        <div className="tour-head">
          <span className="tour-count" aria-hidden="true">
            {steps.map((_, i) => (
              <span key={i} className="tour-dot" data-state={i < index ? 'done' : i === index ? 'current' : 'todo'} />
            ))}
          </span>
          <span className="sr-only" role="status">
            {label ?? t('tour.label')}. {t('tour.step', index + 1, steps.length)}
          </span>
          <Button variant="ghost" shape="circle" size="xs" aria-label={labels.close ?? t('tour.close')} onClick={() => onClose?.('dismiss')}>
            <X size={16} aria-hidden="true" />
          </Button>
        </div>
        {step.title && (
          <h2 id={`${uid}-title`} className="tour-title">
            {step.title}
          </h2>
        )}
        {step.description && (
          <p id={`${uid}-text`} className="tour-text">
            {step.description}
          </p>
        )}
        <div className="tour-actions">
          {index > 0 && (
            <Button variant="off" size="xs" onClick={() => go(index - 1)}>
              {labels.back ?? t('tour.back')}
            </Button>
          )}
          <Button size="xs" onClick={next}>
            {last ? (labels.done ?? t('tour.done')) : (labels.next ?? t('tour.next'))}
          </Button>
        </div>
      </div>
    </div>
  )
}
