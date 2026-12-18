import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import Tabs from '../tabs/Tabs.jsx'
import { home, sections } from './islandData.js'
import { useT } from '../../ui/Language.jsx'
import { d } from '../../pages/docs/i18n.js'

// Versión quieta de la isla, solo para mostrarla (la real flota arriba de la página y se anima).
// Usa las mismas clases y los mismos datos que la isla de verdad.
// - open={false}: cerrada, una píldora.
// - view="menu": abierta, con el menú principal.
// - view="<clave de una sección>" (por ejemplo "components"): abierta, con las tarjetas de esa sección.
// - group: la pestaña que se muestra (la clave de un grupo); si no se indica, la primera.
export default function IslandPreview({ open = true, view = 'menu', label = 'Componentes', group }) {
  const t = useT()
  const section = sections.find((s) => s.key === view)
  const wide = open && Boolean(section)
  const activeGroup = group ?? section?.groups?.[0]?.key
  const shown = section?.groups ? section.items.filter((item) => item.group === activeGroup) : section?.items
  const loose = section?.groups ? section.items.filter((item) => !item.group) : []
  return (
    <div
      className="island"
      data-open={open}
      data-view={view}
      aria-hidden="true"
      style={{ width: wide ? 'min(34rem, 100%)' : open ? 'min(26rem, 100%)' : 'min(15rem, 100%)' }}
    >
      <div className="island-head">
        <span className="font-display text-base font-bold tracking-tight text-white">
          arc<span className="text-glow">lit</span>
        </span>
        <span className="island-trigger">
          <span className="island-dot mr-2.5 ml-3 size-1.5 shrink-0 rounded-full bg-glow" />
          <span className="text-sm text-muted">{label}</span>
          <ChevronDown size={18} className="island-chevron ml-2" />
        </span>
      </div>

      {open && !section && (
        <div className="grid gap-1 px-2.5 pt-1 pb-3">
          <div className="island-link flex flex-col rounded-2xl px-3.5 py-2.5">
            <span className="text-[15px] font-medium">{d(home.label)}</span>
            <span className="text-[13px] opacity-70">{d(home.desc)}</span>
          </div>
          {sections.map((s) => (
            <div
              key={s.key}
              className="island-link flex items-center justify-between rounded-2xl px-3.5 py-2.5"
              aria-current={s.label === label ? 'page' : undefined}
            >
              <span className="flex flex-col">
                <span className="text-[15px] font-medium">{d(s.label)}</span>
                <span className="text-[13px] opacity-70">{d(s.desc)}</span>
              </span>
              <ChevronRight size={18} />
            </div>
          ))}
        </div>
      )}

      {open && section && (
        <div className="px-2.5 pt-1 pb-3">
          <div className="flex items-center justify-between pb-2">
            <span className="btn-ghost inline-flex h-9 items-center gap-1 rounded-full pr-3 pl-2 text-sm font-medium">
              <ChevronLeft size={18} />
              {d(section.label)}
            </span>
            <div className="flex items-center">
              {loose.map((item) => (
                <span key={item.to} className="btn-ghost inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium">
                  <item.icon size={15} />
                  {d(item.label)}
                </span>
              ))}
              {section.overview && (
                <span className="btn-ghost inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium">
                  {d("Ver todo")}
                  <ArrowRight size={15} />
                </span>
              )}
            </div>
          </div>
          {section.groups && (
            <div className="flex justify-center pb-3">
              <Tabs
                preview
                size="sm"
                variant="line"
                label={t('nav.groups', d(section.label).toLowerCase())}
                items={section.groups.map((g) => ({ id: g.key, label: d(g.label) }))}
                value={activeGroup}
              />
            </div>
          )}
          <div className="grid grid-cols-[repeat(auto-fill,minmax(11.5rem,1fr))] gap-2">
            {shown.map((item) => (
              <div key={item.to} className="island-link island-card flex items-start gap-3 rounded-2xl px-3 py-3">
                <span className="island-card-icon">
                  <item.icon size={18} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[15px] font-medium">{d(item.label)}</span>
                  <span className="text-[13px] opacity-70">{d(item.desc)}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
