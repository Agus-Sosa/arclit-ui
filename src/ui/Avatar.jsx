import { useEffect, useState } from 'react'
import { cx } from './cx.js'
import { useT } from './Language.jsx'

// Las iniciales: la primera letra de las dos primeras palabras ("Ana Pérez" -> "AP").
const initials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')


/**
 * Avatar: un círculo con el arco de luz. Muestra la imagen y, si no hay o no carga, las iniciales.
 *
 * - name:   el nombre de la persona (para las iniciales y para el lector de pantalla)
 * - src:    la imagen (opcional)
 * - size:   'xs' | 'sm' | 'md' (por defecto) | 'lg' | 'xl'
 * - status: 'online' (un punto de luz encendido) | 'away' (un anillo, medio apagado) | 'offline' o nada
 */
export function Avatar({ name, src, size = 'md', status, className, ...props }) {
  const t = useT()
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])

  const statusText = status === 'online' || status === 'away' ? t(`avatar.${status}`) : null
  const label = statusText ? `${name}, ${statusText}` : name
  return (
    <span role="img" aria-label={label} data-size={size} className={cx('avatar', className)} {...props}>
      {src && !failed ? (
        <img src={src} alt="" draggable={false} onError={() => setFailed(true)} />
      ) : (
        <span aria-hidden="true">{initials(name) || '?'}</span>
      )}
      {statusText && <span className="avatar-status" data-status={status} aria-hidden="true" />}
    </span>
  )
}

/**
 * Grupo de avatares apilados. Si hay más que `max`, el último círculo cuenta los que faltan ("+3").
 * `people` es una lista de { name, src?, status? }.
 */
export function AvatarGroup({ people, max = 4, size = 'md', label, className, ...props }) {
  const t = useT()
  const shown = people.slice(0, max)
  const rest = people.length - shown.length
  return (
    <div role="group" aria-label={label} className={cx('avatar-group', className)} {...props}>
      {shown.map((person) => (
        <Avatar key={person.name} size={size} {...person} />
      ))}
      {rest > 0 && (
        <span role="img" aria-label={t('avatar.more', rest)} data-size={size} className="avatar avatar-more">
          <span aria-hidden="true">+{rest}</span>
        </span>
      )}
    </div>
  )
}
