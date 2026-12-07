// Datos de ejemplo de la barra lateral, compartidos por la página de la Barra lateral y la del Panel lateral.
import { Calendar, ChartColumn, ClipboardCheck, FileText, FolderOpen, LayoutDashboard, Link2, MessageSquare, Settings, Users } from 'lucide-react'

export const demoGroups = [
  {
    items: [
      { id: 'tablero', label: 'Tablero', icon: LayoutDashboard },
      { id: 'analisis', label: 'Análisis', icon: ChartColumn },
      { id: 'proyectos', label: 'Proyectos', icon: FolderOpen },
      { id: 'tareas', label: 'Tareas', icon: ClipboardCheck, badge: 3 },
      { id: 'mensajes', label: 'Mensajes', icon: MessageSquare, badge: 5 },
      { id: 'agenda', label: 'Agenda', icon: Calendar },
      { id: 'equipo', label: 'Equipo', icon: Users },
    ],
  },
  {
    title: 'Más',
    items: [
      { id: 'informes', label: 'Informes', icon: FileText },
      { id: 'ajustes', label: 'Ajustes', icon: Settings },
      { id: 'integraciones', label: 'Integraciones', icon: Link2 },
    ],
  },
]

// El logo corto de los ejemplos: el mismo "arc" + "lit" de la barra, en una sola letra.
export const demoMark = <span className="text-lg font-bold text-white">a<span className="text-glow">·</span></span>
export const demoBrand = (
  <>
    arc<span className="text-glow">lit</span>
  </>
)
