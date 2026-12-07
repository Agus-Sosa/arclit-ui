import { ChevronDown } from 'lucide-react'

// Versión quieta y cerrada del dock, solo para mostrarla en tarjetas (el dock de verdad se anima).
export default function DockPreview() {
  return (
    <div className="island dock" data-open="false" data-view="menu" aria-hidden="true" style={{ width: 'min(15rem, 100%)' }}>
      <div className="island-head">
        <span className="font-display text-base font-bold tracking-tight text-white">
          arc<span className="text-glow">lit</span>
        </span>
        <span className="island-trigger">
          <span className="island-dot mr-2.5 ml-3 size-1.5 shrink-0 rounded-full bg-glow" />
          <span className="text-sm text-muted">Componentes</span>
          <ChevronDown size={18} className="island-chevron ml-2" />
        </span>
      </div>
    </div>
  )
}
