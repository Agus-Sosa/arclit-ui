import { useEffect, useMemo, useState } from 'react'
import { History } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { CommandPalette } from '../../ui.jsx'
import { d } from './i18n.js'
import { useSiteLanguage } from '../SiteLanguage.jsx'

const RECENT_KEY = 'arclit-recent'
const readRecent = () => {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY)) ?? []
  } catch {
    return []
  }
}

/** Lista plana de lo que se puede buscar, a partir de los grupos del menú: { to, label, category }. */
function flatten(groups) {
  const out = []
  for (const g of groups) {
    let category = g.title
    for (const item of g.items) {
      if (item.subtitle) category = item.subtitle
      else out.push({ to: item.to, label: item.label, category })
    }
  }
  return out
}

/**
 * Buscador de la documentación: la <CommandPalette> de la librería con los componentes del menú adentro.
 * Se abre con Ctrl K (o Cmd K) o con "/", y desde el botón de la barra. Guarda los últimos que elegiste.
 */
export default function SearchPalette({ groups, heading, open, onClose }) {
  const navigate = useNavigate()
  const { locale } = useSiteLanguage()
  const [recent, setRecent] = useState([])

  useEffect(() => {
    if (open) setRecent(readRecent())
  }, [open])

  const all = useMemo(
    () =>
      flatten(groups).map((item) => ({
        id: item.to,
        label: d(item.label),
        hint: d(item.category),
        onSelect: () => {
          localStorage.setItem(RECENT_KEY, JSON.stringify([item.to, ...readRecent().filter((t) => t !== item.to)].slice(0, 5)))
          navigate(item.to)
        },
      })),
    // `d` lee el idioma de un módulo, así que hay que recalcular cuando cambia.
    [groups, navigate, locale],
  )

  // Sin texto: lo último que elegiste y después todo. Con texto: una sola lista de resultados.
  const idle = useMemo(() => {
    const recents = recent.map((to) => all.find((i) => i.id === to)).filter(Boolean)
    return [...(recents.length ? [{ heading: d("Búsquedas recientes"), icon: History, items: recents }] : []), { heading: heading ?? d("Todos los componentes"), items: all }]
  }, [all, recent, heading, locale])

  return (
    <CommandPalette
      open={open}
      onClose={onClose}
      label={d("Buscar en la documentación")}
      groups={[{ heading: heading ?? d("Componentes"), items: all }]}
      idleGroups={idle}
      resultsHeading={(n) => `${n} ${n === 1 ? d('resultado') : d('resultados')}`}
      emptyText={(q) => d('No hay componentes que coincidan con «{q}».').replace('{q}', q)}
    />
  )
}
