import { useEffect, useRef } from 'react'

const START = 6 // how far the mouse goes, in px, before a click becomes a drag
const KEEP = 'input, textarea, select, [contenteditable], [role="slider"]' // here dragging already means something

/** The slide where a drag ends. A small pull in one direction is enough to pass to the next one. */
export function dragTarget(position, moved, total) {
  const near = moved > 0 ? Math.ceil(position - 0.12) : moved < 0 ? Math.floor(position + 0.12) : Math.round(position)
  return Math.min(Math.max(near, 0), Math.max(total - 1, 0))
}

/**
 * Lets the mouse drag a row that scrolls, holding the button. Touch and trackpads are left to the browser, which already
 * does it better. The click at the end of a drag is ignored, so letting go over a button or a link doesn't press it.
 * - row: the ref of the element that scrolls
 * - onEnd(moved): called on release, with how far the row moved in px (optional)
 * Returns the props to spread on the row. While it is dragged it carries `data-dragging`.
 */
export function useDragScroll(row, { onEnd, enabled = true } = {}) {
  const drag = useRef(null)
  const ignoreClick = useRef(false)
  const settle = useRef(null)

  const release = () => {
    clearTimeout(settle.current)
    delete row.current?.dataset.dragging
  }
  useEffect(() => () => clearTimeout(settle.current), [])

  const end = (event) => {
    const d = drag.current
    if (!d || d.id !== event.pointerId) return
    drag.current = null
    if (!d.moved) return
    const el = row.current
    if (!onEnd) return release()
    // The snapping stays off until the row arrives; otherwise the browser would jump there at once.
    el.dataset.dragging = 'settling'
    settle.current = setTimeout(release, 900)
    onEnd(el.scrollLeft - d.left)
  }

  if (!enabled) return {}
  return {
    'data-draggable': true,
    onPointerDown: (event) => {
      ignoreClick.current = false
      if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest(KEEP)) return
      drag.current = { id: event.pointerId, x: event.clientX, left: row.current.scrollLeft, moved: false }
    },
    onPointerMove: (event) => {
      const d = drag.current
      if (!d || d.id !== event.pointerId) return
      const dx = event.clientX - d.x
      const el = row.current
      if (!d.moved) {
        if (Math.abs(dx) < START) return
        d.moved = true
        ignoreClick.current = true
        clearTimeout(settle.current)
        el.setPointerCapture(event.pointerId)
        el.dataset.dragging = 'true'
        d.left = el.scrollLeft
        d.x = event.clientX
        return
      }
      el.scrollLeft = d.left - dx
    },
    onPointerUp: end,
    onPointerCancel: end,
    // Whatever takes the mouse away, the row never stays halfway.
    onLostPointerCapture: (event) => event.target === event.currentTarget && end(event),
    onScrollEnd: () => row.current?.dataset.dragging === 'settling' && release(),
    onDragStart: (event) => drag.current && event.preventDefault(),
    onClickCapture: (event) => {
      if (!ignoreClick.current) return
      ignoreClick.current = false
      event.preventDefault()
      event.stopPropagation()
    },
  }
}
