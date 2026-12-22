import { useEffect, useRef, useState } from 'react'
import Ring from './Ring.jsx'
import { lerp, ringHold, ringPoint, smoothstep, strength, threadPoint, veilEdges, VEILS } from './lightThread.js'
import './lightThread.css'

const REDUCED = '(prefers-reduced-motion: reduce)'
const POINTS = 120
const MAX_SPARKS = 160
const DRAW_MS = 1500

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED).matches)
  useEffect(() => {
    const query = window.matchMedia(REDUCED)
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

/**
 * A place where the light closes into a ring. It draws nothing itself: LightThread reads its box.
 * With "reduce motion" there is no thread, so it shows the still ring instead.
 */
export function RingAnchor({ hero = false, on = true, className = '' }) {
  const reduced = useReducedMotion()
  if (reduced) return <Ring themed className={`light-anchor-still ${className}`} data-off={!on || undefined} />
  return <div aria-hidden="true" data-light-anchor={hero ? 'hero' : 'section'} className={`pointer-events-none aspect-square ${className}`} />
}

// The violet of the logo is more vivid than the mix of its two variables; the other lights use the mix.
function readColor() {
  const css = getComputedStyle(document.documentElement)
  const channels = (name) => css.getPropertyValue(name).trim().split(/[\s,]+/).map(Number)
  const glow = channels('--glow')
  if (glow.join() === '78,49,170') return [139, 92, 246]
  return channels('--glow-light').map((n, i) => lerp(glow[i], n, 0.45))
}

// A soft round dot, painted once per color and then stamped along the line. Much cheaper than blurring every frame.
function paintDot(dot, color) {
  const c = dot.getContext('2d')
  const half = dot.width / 2
  const rgb = color.map(Math.round).join(' ')
  c.clearRect(0, 0, dot.width, dot.height)
  const g = c.createRadialGradient(half, half, 0, half, half, half)
  g.addColorStop(0, `rgb(${rgb} / 1)`)
  g.addColorStop(0.25, `rgb(${rgb} / 0.5)`)
  g.addColorStop(0.55, `rgb(${rgb} / 0.13)`)
  g.addColorStop(1, `rgb(${rgb} / 0)`)
  c.fillStyle = g
  c.fillRect(0, 0, dot.width, dot.height)
}

/**
 * The landing's light. One line of light behind the whole page: a still ring in the hero that loosens, follows the
 * scroll and leaves bright dots behind, and closes again at every RingAnchor. `on` turns it on and off.
 * It only runs while something moves: at rest it uses no CPU.
 */
export default function LightThread({ on = true }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const power = useRef(on)
  const wakeRef = useRef(() => {})

  useEffect(() => {
    power.current = on
    wakeRef.current()
  }, [on])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!ctx) return undefined

    const dot = document.createElement('canvas')
    dot.width = dot.height = 128
    let color = readColor()
    let goal = color
    paintDot(dot, color)

    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let started = 0
    let lastScroll = window.scrollY
    let level = power.current ? 1 : 0
    let owed = 0
    const line = Array.from({ length: POINTS }, () => ({ x: 0, y: 0, placed: false }))
    let sparks = []

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      for (const p of line) p.placed = false
      wake()
    }

    // The ring that holds the light the most right now.
    const nearest = (scrollY) => {
      let best = { hold: 0, ring: null }
      for (const el of document.querySelectorAll('[data-light-anchor]')) {
        const box = el.getBoundingClientRect()
        if (!box.width) continue
        const ring = { cx: box.left + box.width / 2, cy: box.top + box.height / 2, r: box.width * 0.406 }
        const hold = ringHold({ hero: el.dataset.lightAnchor === 'hero', cy: ring.cy, height, scrollY })
        if (hold > best.hold) best = { hold, ring }
      }
      return best
    }

    const spawn = (shown) => {
      const p = line[Math.floor(Math.random() * shown)]
      const angle = Math.random() * Math.PI * 2
      const speed = 4 + Math.random() * 28
      sparks.push({
        x: p.x + (Math.random() - 0.5) * 150, y: p.y + (Math.random() - 0.5) * 150,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        size: 0.5 + Math.random() ** 3 * 1.9,
        age: 0, life: 1.2 + Math.random() * 2.2,
        beat: 5 + Math.random() * 8,
      })
    }

    const tick = (now) => {
      frame = 0
      if (!started) started = now
      const dt = Math.min((now - (last || now - 16)) / 1000, 0.05)
      last = now
      const scrollY = window.scrollY
      const moved = scrollY - lastScroll
      lastScroll = scrollY
      const { hold, ring } = nearest(scrollY)
      const drawn = 1 - (1 - Math.min((now - started) / DRAW_MS, 1)) ** 3
      const wantLevel = power.current ? 1 : 0
      level += (wantLevel - level) * (1 - Math.exp(-dt * 7))

      if (goal.some((n, i) => Math.abs(n - color[i]) > 0.5)) {
        color = color.map((n, i) => lerp(n, goal[i], 1 - Math.exp(-dt * 6)))
        paintDot(dot, color)
      }

      // 1. Move the line. As a ring it is rigid; loose, every point chases its place and the tail arrives later.
      const phase = scrollY * 0.0024
      let rest = 0
      line.forEach((p, i) => {
        const u = i / (POINTS - 1)
        const free = threadPoint(u, { width, height, phase, loose: 1 - hold })
        const held = ring ? ringPoint(u, ring) : free
        const x = lerp(free.x, held.x, hold)
        const y = lerp(free.y, held.y, hold)
        if (!p.placed || hold > 0.999) {
          p.x = x
          p.y = y
          p.placed = true
          return
        }
        const pull = 1 - Math.exp(-dt * lerp(3.5 + 7 * (1 - u), 45, hold ** 3))
        p.y -= moved * 0.22 * (1 - hold) * Math.sin(Math.PI * u)
        p.x += (x - p.x) * pull
        p.y += (y - p.y) * pull
        rest = Math.max(rest, Math.abs(x - p.x) + Math.abs(y - p.y))
      })

      // 2. Loose and moving, it lets go of bright dots.
      const shown = Math.max(2, Math.ceil(POINTS * drawn))
      const loose = 1 - hold
      if (loose > 0.15 && level > 0.5) {
        owed += Math.min(Math.abs(moved), 90) * 0.14 * loose
        while (owed >= 1) {
          owed -= 1
          if (sparks.length < MAX_SPARKS) spawn(shown)
        }
      }

      // 3. Paint.
      ctx.clearRect(0, 0, width, height)
      const small = width < 640
      const bright = lerp(small ? 0.42 : 0.6, 1, smoothstep(0.2, 0.95, hold)) * lerp(0.1, 1, level)
      const thick = ring ? lerp(1, Math.min(ring.r / 210, 1.5), hold) : 1
      ctx.globalCompositeOperation = 'lighter'

      if (ring && hold > 0.02) {
        const size = ring.r * 2.3
        ctx.globalAlpha = 0.16 * hold * level * drawn
        ctx.drawImage(dot, ring.cx - size / 2, ring.cy - size / 2, size, size)
      }

      // The veils: translucent layers around the line. Wound tight they are the ring; as it lets go they open into a
      // ribbon. Each one is brighter by its first edge, so it is filled in steps.
      // The ribbon opens only once the line has really dropped: as a U it has no top-to-bottom to fade along.
      const drop = (line[0].y - line[POINTS - 1].y) / height
      const free = smoothstep(0.35, 1, loose) * smoothstep(0.35, 0.95, drop)
      const wound = ring ? smoothstep(0.25, 1, hold) : 0
      const veiled = Math.max(free, wound)
      if (veiled > 0.01 && level > 0.02) {
        const span = Math.min(width * 0.11, 100) * free
        const coil = ring ? ring.r * 0.075 * wound : 0
        const pale = color.map((n) => Math.round(lerp(n, 255, lerp(0.12, 0.35, free)))).join(' ')
        const ys = line.map((p) => p.y)
        const top = Math.min(...ys)
        const bottom = Math.max(...ys, top + 1)
        // The ribbon fades at the top and the bottom; the ring only towards its tips, which are both at the top.
        const fade = (alpha) => {
          const g = ctx.createLinearGradient(0, top, 0, bottom)
          for (const [stop, asRing, asRibbon] of [[0, 0.12, 0], [0.22, 0.4, 0.8], [0.5, 0.7, 1], [0.78, 0.95, 0.8], [1, 1, 0]]) {
            g.addColorStop(stop, `rgb(${pale} / ${alpha * lerp(asRing, asRibbon, free)})`)
          }
          return g
        }
        const soft = fade(lerp(small ? 0.034 : 0.042, 0.045, free))
        const edge = fade(lerp(small ? 0.32 : 0.4, small ? 0.3 : 0.42, free))
        const faint = fade(lerp(0.24, 0.16, free))
        // The ribbon opens in one direction for every point. Following the curve instead would fold it into spikes at
        // each bend; this way it narrows there, like a ribbon seen from the side. The ring opens from its center.
        const diagonal = Math.hypot(width, height)
        const across = { x: (height / diagonal) * span, y: (width / diagonal) * span }
        ctx.globalAlpha = veiled * level
        ctx.lineJoin = 'round'
        for (let v = 0; v < VEILS; v += 1) {
          const sides = line.slice(0, shown).map((p, i) => {
            const [a, b] = veilEdges(i / (POINTS - 1), v, { phase, loose: free })
            const out = coil ? { x: ((p.x - ring.cx) / ring.r) * coil, y: ((p.y - ring.cy) / ring.r) * coil } : { x: 0, y: 0 }
            const at = (d) => [p.x + (across.x + out.x) * d, p.y + (across.y + out.y) * d]
            return { a: at(a), b: at(b) }
          })
          const trace = (pick, back) => {
            if (back) for (let i = sides.length - 1; i >= 0; i -= 1) ctx.lineTo(...pick(sides[i]))
            else sides.forEach((s, i) => (i ? ctx.lineTo(...pick(s)) : ctx.moveTo(...pick(s))))
          }
          ctx.fillStyle = soft
          for (const reach of [0.12, 0.3, 0.52, 0.76, 1]) {
            ctx.beginPath()
            trace((s) => s.a)
            trace((s) => [lerp(s.a[0], s.b[0], reach), lerp(s.a[1], s.b[1], reach)], true)
            ctx.fill()
          }
          ctx.lineWidth = 1.4
          ctx.strokeStyle = edge
          ctx.beginPath()
          trace((s) => s.a)
          ctx.stroke()
          ctx.lineWidth = 0.8
          ctx.strokeStyle = faint
          ctx.beginPath()
          trace((s) => s.b)
          ctx.stroke()
        }
      }

      // The glow of the line itself. The veils carry the light, so where they are the line steps back.
      const lineBright = bright * lerp(1, 0.45, free)
      for (let i = 0; i < shown - 1; i += 1) {
        const a = line[i]
        const b = line[i + 1]
        const s = strength(i / (POINTS - 1))
        const steps = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 7))
        for (let k = 0; k < steps; k += 1) {
          const x = lerp(a.x, b.x, k / steps)
          const y = lerp(a.y, b.y, k / steps)
          const wide = 120 * thick
          const near = 34 * thick
          ctx.globalAlpha = 0.055 * s * lineBright
          ctx.drawImage(dot, x - wide / 2, y - wide / 2, wide, wide)
          ctx.globalAlpha = 0.3 * s * lineBright * (1 - free * 0.7 - wound * 0.6)
          ctx.drawImage(dot, x - near / 2, y - near / 2, near, near)
        }
      }

      // The solid line on top, in one color so it does not burn to white.
      // Opaque and darkened instead of transparent: the round ends overlap, and with alpha every joint would show.
      ctx.globalCompositeOperation = 'lighten'
      ctx.globalAlpha = 1
      ctx.lineCap = 'round'
      const core = color.map((n) => lerp(n, 255, 0.12))
      for (let i = 0; i < shown - 1; i += 1) {
        const s = strength(i / (POINTS - 1))
        ctx.strokeStyle = `rgb(${core.map((n) => Math.round(n * s * lineBright * (1 - free * 0.35))).join(' ')})`
        ctx.lineWidth = lerp(2.5, 8.5, s) * thick * lerp(1, 0.22, veiled)
        ctx.beginPath()
        ctx.moveTo(line[i].x, line[i].y)
        ctx.lineTo(line[i + 1].x, line[i + 1].y)
        ctx.stroke()
      }

      ctx.globalCompositeOperation = 'lighter'
      sparks = sparks.filter((p) => (p.age += dt) < p.life)
      for (const p of sparks) {
        const slow = Math.exp(-dt * 1.1)
        p.vx *= slow
        p.vy *= slow
        p.x += p.vx * dt
        p.y += p.vy * dt - moved * 0.35
        const t = p.age / p.life
        const twinkle = 0.65 + 0.35 * Math.sin(p.age * p.beat)
        const alpha = Math.min(t * 8, 1) * (1 - t) * twinkle * level
        const halo = p.size * 11
        ctx.globalAlpha = alpha * 0.8
        ctx.drawImage(dot, p.x - halo / 2, p.y - halo / 2, halo, halo)
        ctx.globalAlpha = alpha
        ctx.fillStyle = '#fff'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      const busy = drawn < 1 || rest > 0.4 || sparks.length > 0 || moved !== 0 || Math.abs(wantLevel - level) > 0.004
        || goal.some((n, i) => Math.abs(n - color[i]) > 0.5)
      if (busy) frame = requestAnimationFrame(tick)
      else last = 0
    }

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    wakeRef.current = wake

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', wake, { passive: true })
    // The page can change height by itself (fonts, language, images): the rings move with it.
    const layout = new ResizeObserver(wake)
    layout.observe(document.body)
    const theme = new MutationObserver(() => {
      goal = readColor()
      wake()
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] })

    return () => {
      cancelAnimationFrame(frame)
      wakeRef.current = () => {}
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', wake)
      layout.disconnect()
      theme.disconnect()
    }
  }, [reduced])

  if (reduced) return null
  return <canvas ref={ref} className="light-thread" aria-hidden="true" />
}
