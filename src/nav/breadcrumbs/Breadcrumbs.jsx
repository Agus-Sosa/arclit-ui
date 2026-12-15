import { useState } from 'react'
import { Ellipsis } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useT } from '../../ui/Language.jsx'

/**
 * Migas de luz: el camino donde estás, como una cadena de eslabones unidos por un hilo de luz. Solo el último
 * (donde estás) está encendido; cada vez que cambia, entra con un poco de elasticidad.
 *
 * Props:
 * - items:    [{ label, to?, onClick? }]. Todos menos el último son enlaces (con `to`, del enrutador) o botones
 *             (con `onClick`). El último es la página actual y no se puede tocar
 * - label:    el nombre accesible de la barra (por defecto, "Ruta")
 * - maxItems: si el camino es más largo, se muestran el primero, un "…" y los últimos (mínimo 3). Al tocar el
 *             "…" se ve el camino completo
 *
 * Accesibilidad: es un <nav> con una lista ordenada, y la página actual lleva aria-current="page".
 */
export default function Breadcrumbs({ items, label, maxItems = 4 }) {
  const t = useT()
  label ??= t('breadcrumbs.label')
  const [expanded, setExpanded] = useState(false)
  const keep = Math.max(3, maxItems)
  const collapsed = !expanded && items.length > keep
  // Colapsado: el primero, el "…" y los últimos que entren.
  const shown = collapsed ? [items[0], { ellipsis: true }, ...items.slice(-(keep - 2))] : items

  return (
    <nav aria-label={label}>
      <ol className="crumbs">
        {shown.map((item, i) => {
          const last = i === shown.length - 1
          return (
            <li key={item.ellipsis ? 'ellipsis' : `${item.label}-${last}`} className="crumb-item">
              {last ? (
                <span className="crumb crumb-current" aria-current="page">
                  {item.label}
                </span>
              ) : item.ellipsis ? (
                <button type="button" className="crumb" aria-label={t('breadcrumbs.expand')} onClick={() => setExpanded(true)}>
                  <Ellipsis size={16} aria-hidden="true" />
                </button>
              ) : item.to ? (
                <NavLink to={item.to} end className="crumb">
                  {item.label}
                </NavLink>
              ) : (
                <button type="button" className="crumb" onClick={item.onClick}>
                  {item.label}
                </button>
              )}
              {!last && <span className="crumb-thread" style={{ '--k': i }} aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
