import { NavLink } from 'react-router-dom'
import Island from '../../nav/island/Island.jsx'
import { home, sections } from '../../nav/island/islandData.js'
import { useT } from '../../ui/Language.jsx'
import { d } from './i18n.js'

// La isla de este sitio: el logo de Arclit y las secciones de islandData, con sus textos traducidos.
export default function SiteIsland() {
  const t = useT()
  const items = [
    { to: home.to, label: d(home.label), desc: d(home.desc), end: true },
    ...sections.map((s) => ({
      ...s,
      label: d(s.label),
      desc: d(s.desc),
      groups: s.groups?.map((g) => ({ ...g, label: d(g.label) })),
      items: s.items.map((item) => ({ ...item, label: d(item.label), desc: d(item.desc) })),
    })),
  ]
  return (
    <Island
      items={items}
      brand={
        <NavLink to="/" aria-label={t('nav.home')} className="font-display text-base font-bold tracking-tight text-white">
          arc<span className="text-glow">lit</span>
        </NavLink>
      }
    />
  )
}
