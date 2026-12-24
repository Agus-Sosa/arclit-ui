import { useEffect, useRef, useState } from 'react'
import { cx } from './cx.js'

const clamp = (n, max) => Math.min(Math.max(Math.trunc(n) || 0, 0), Math.max(max, 0))
const MOVES = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: -Infinity, End: Infinity }

/**
 * Image panels: a row of images where one is open and lit, and the others are narrow and dim, with their name on the
 * side. The light travels under the row to the one you open. In a narrow space the row becomes a column.
 *
 * Props:
 * - items:   [{ src, alt, caption?, eyebrow?, text?, focus? }]. `caption` is the title. `focus` (0 to 100, 50 by
 *            default) is which part of the image, from left to right, is seen while it is closed
 * - label:   the name of the group for screen readers (required)
 * - index / defaultIndex: the open one (starts at 0). With `index` you control it
 * - onChange(i): it is called when another one opens
 * - openOn:  'hover' (default: pointing at it is enough; a tap or a click also work) | 'click'
 * - height:  how tall the row is (default '26rem')
 *
 * Keyboard: each panel is a button. Enter opens it; the arrows, Home and End move and open at once.
 */
export function ImagePanels({ items, label, index, defaultIndex = 0, onChange, openOn = 'hover', height, className, style, ...props }) {
  const [inner, setInner] = useState(defaultIndex)
  const [broken, setBroken] = useState({})
  const row = useRef(null)
  const timer = useRef(null)
  const current = clamp(index ?? inner, items.length - 1)

  useEffect(() => () => clearTimeout(timer.current), [])

  const open = (i) => {
    clearTimeout(timer.current)
    if (i === current) return
    setInner(i)
    onChange?.(i)
  }

  // A short wait, so crossing the row with the mouse doesn't open every panel on the way.
  const point = (event, i) => {
    if (openOn !== 'hover' || event.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => open(i), 90)
  }

  const onKeyDown = (event, i) => {
    const move = MOVES[event.key]
    if (!move || event.altKey || event.ctrlKey || event.metaKey) return
    event.preventDefault()
    const to = Math.min(Math.max(i + move, 0), items.length - 1)
    open(to)
    row.current.querySelectorAll('.panels-button')[to].focus()
  }

  return (
    <div
      role="group"
      aria-label={label}
      className={cx('panels', className)}
      style={{ '--n': items.length, '--open': current, ...(height && { '--panels-height': height }), ...style }}
      onPointerLeave={() => clearTimeout(timer.current)}
      {...props}
    >
      <div ref={row} className="panels-row">
        {items.map((item, i) => (
          <article
            key={i}
            className="panels-item"
            data-open={i === current || undefined}
            style={{ '--focus': `${Math.min(90, Math.max(10, item.focus ?? 50))}%` }}
            onPointerEnter={(event) => point(event, i)}
          >
            {!broken[item.src] && (
              <img
                src={item.src}
                alt={item.alt}
                draggable="false"
                onError={() => setBroken((b) => ({ ...b, [item.src]: true }))}
              />
            )}
            <button
              type="button"
              className="panels-button"
              aria-expanded={i === current}
              aria-label={item.caption || item.alt}
              onClick={() => open(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
            >
              {item.caption && <span aria-hidden="true">{item.caption}</span>}
            </button>
            {(item.caption || item.eyebrow || item.text) && (
              <div className="panels-info" aria-hidden={i !== current}>
                {item.eyebrow && <p className="panels-eyebrow">{item.eyebrow}</p>}
                {item.caption && <p className="panels-caption">{item.caption}</p>}
                {item.text && <p className="panels-text">{item.text}</p>}
              </div>
            )}
          </article>
        ))}
      </div>
      {items.length > 0 && <span className="panels-light" aria-hidden="true" />}
    </div>
  )
}
