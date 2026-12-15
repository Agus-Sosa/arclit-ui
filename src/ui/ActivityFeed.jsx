import { useEffect, useRef } from 'react'
import { Avatar } from './Avatar.jsx'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

/**
 * Feed de actividad: lo que fue pasando, lo más nuevo arriba. Es una mecha: la luz está en lo último que pasó
 * y se va apagando hacia abajo, hacia lo viejo. Cuando llega un evento nuevo, entra por arriba y recibe la luz.
 *
 * - items: [{ id, title, text?, time, icon?, avatar? }], del más nuevo al más viejo.
 *          `time` ya viene escrito ("hace 2 h"); `icon` es un componente de lucide-react; `avatar` es { name, src? }.
 *          Sin `icon` ni `avatar`, el marcador es un punto.
 * - label: el nombre de la lista, para lectores de pantalla ("Actividad del proyecto")
 * - Sin eventos muestra "Sin actividad todavía".
 * Los textos largos se parten en lugar de ensanchar la lista.
 */
export function ActivityFeed({ items, label, className, ...props }) {
  const t = useT()
  const seen = useRef(null)
  const ids = items.map((i) => i.id)

  // Lo que llegó después del primer dibujo es nuevo: se anima su entrada.
  const fresh = (id) => seen.current !== null && !seen.current.has(id)
  useEffect(() => {
    seen.current = new Set(ids)
  })

  if (!items.length) {
    return (
      <div role="group" aria-label={label} className={cx('feed feed-empty', className)} {...props}>
        <p>{t('feed.empty')}</p>
      </div>
    )
  }

  return (
    <ol aria-label={label} className={cx('feed', className)} {...props}>
      {items.map((item, i) => {
        const Icon = item.icon
        return (
          <li key={item.id} className="feed-item" data-latest={i === 0 || undefined} data-new={fresh(item.id) || undefined}>
            <span className="feed-marker" aria-hidden="true">
              {item.avatar ? <Avatar name={item.avatar.name} src={item.avatar.src} size="sm" /> : Icon ? <Icon size={15} /> : <span className="feed-dot" />}
            </span>
            <div className="feed-body">
              <p className="feed-title">{item.title}</p>
              {item.text && <p className="feed-text">{item.text}</p>}
            </div>
            <span className="feed-time">{item.time}</span>
          </li>
        )
      })}
    </ol>
  )
}
