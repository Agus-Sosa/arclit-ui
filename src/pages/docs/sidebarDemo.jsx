// Datos de ejemplo de la barra lateral, compartidos por la página de la Barra lateral y la del Panel lateral.
import { Calendar, ChartColumn, ClipboardCheck, FileText, FolderOpen, LayoutDashboard, Link2, MessageSquare, Settings, Users } from 'lucide-react'
import { d, localized } from './i18n.js'

export const demoGroups = localized(() => [
  {
    items: [
      { id: 'tablero', label: d("Tablero"), icon: LayoutDashboard },
      { id: 'analisis', label: d("Análisis"), icon: ChartColumn },
      { id: 'proyectos', label: d("Proyectos"), icon: FolderOpen },
      { id: 'tareas', label: d("Tareas"), icon: ClipboardCheck, badge: 3 },
      { id: 'mensajes', label: d("Mensajes"), icon: MessageSquare, badge: 5 },
      { id: 'agenda', label: d("Agenda"), icon: Calendar },
      { id: 'equipo', label: d("Equipo"), icon: Users },
    ],
  },
  {
    title: d("Más"),
    items: [
      { id: 'informes', label: d("Informes"), icon: FileText },
      { id: 'ajustes', label: d("Ajustes"), icon: Settings },
      { id: 'integraciones', label: d("Integraciones"), icon: Link2 },
    ],
  },
])

// El logo corto de los ejemplos: el mismo "arc" + "lit" de la barra, en una sola letra.
export const demoMark = <span className="text-lg font-bold text-white">a<span className="text-glow">·</span></span>
export const demoBrand = (
  <>
    arc<span className="text-glow">lit</span>
  </>
)
