import { useMemo, useState } from 'react'
import { CalendarDays, FilePlus, LayoutDashboard, Moon, Search, Settings } from 'lucide-react'
import { Button, CommandPalette } from '../../ui.jsx'
import paletteCode from '../../ui/CommandPalette.jsx?raw'
import paletteStyles from '../../ui/commandpalette.css?raw'
import searchCode from '../../ui/paletteSearch.js?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

// El hash del sello es el de los tres archivos del paquete de la paleta, uno detrás del otro.
const paletteSource = paletteCode + paletteStyles + searchCode

const behaviors = [
  ['La luz sigue lo que escribís', 'Las letras que coinciden se encienden y el resto del texto se apaga. Busca sin tildes ni mayúsculas: "accion" encuentra "Acción".'],
  ['Una sola luz', 'Una luz elástica recorre los resultados y se queda en el que vas a elegir, igual que en el menú desplegable.'],
  ['Teclado', 'Las flechas se mueven (dan la vuelta), Enter elige, Escape cierra. Al cerrar, el foco vuelve a donde estaba antes de abrirla.'],
  ['Grupos y pistas', 'Los resultados se agrupan con un título. `hint` es una pista a la derecha que también se busca; `shortcut` muestra un atajo con teclas de verdad.'],
  ['Sin resultados', 'Si nada coincide, lo dice con el texto que quieras (`emptyText`, o una función de la búsqueda). No queda una lista vacía sin explicar.'],
  ['La abrís vos', '`open` y `onClose` son tuyos: abrila con Ctrl K, con un botón o con lo que prefieras. La búsqueda de esta documentación es esta misma paleta: probá Ctrl K.'],
]

export default function PaletaDeComandos() {
  const [open, setOpen] = useState(false)
  const [last, setLast] = useState(null)

  const groups = useMemo(() => {
    const pick = (text) => () => setLast(text)
    return [
      {
        heading: 'Acciones',
        items: [
          { id: 'new', label: 'Nuevo proyecto', icon: FilePlus, shortcut: ['N'], onSelect: pick('Nuevo proyecto') },
          { id: 'find', label: 'Buscar en los archivos', icon: Search, shortcut: ['Ctrl', 'F'], onSelect: pick('Buscar en los archivos') },
          { id: 'dark', label: 'Cambiar de tema', icon: Moon, hint: 'Apariencia', onSelect: pick('Cambiar de tema') },
        ],
      },
      {
        heading: 'Ir a',
        items: [
          { id: 'board', label: 'Tablero', icon: LayoutDashboard, hint: 'Proyectos', onSelect: pick('Tablero') },
          { id: 'agenda', label: 'Agenda', icon: CalendarDays, hint: 'Turnos', onSelect: pick('Agenda') },
          { id: 'settings', label: 'Ajustes', icon: Settings, hint: 'Cuenta', onSelect: pick('Ajustes') },
        ],
      },
    ]
  }, [])

  return (
    <>
      <PageHeader
        title="Paleta de comandos"
        stamp={{ version: 'v1', name: 'paleta-de-comandos', file: 'src/ui/ (CommandPalette.jsx + commandpalette.css + paletteSearch.js)', source: paletteSource }}
      >
        Un cuadro para buscar y elegir con el teclado. Lo que escribís enciende las letras que coinciden.
      </PageHeader>

      <Section n="01" title="Básica" note="Abrila y probá escribir «a» o «tema», y movete con las flechas." layout="stack"
        code={'<CommandPalette\n  open={open}\n  onClose={() => setOpen(false)}\n  groups={[{ heading: \'Acciones\', items: [{ id: \'new\', label: \'Nuevo proyecto\', shortcut: [\'N\'], onSelect: crear }] }]}\n/>'}
      >
        <Preview className="py-10">
          <div className="grid justify-items-center gap-4">
            <Button onClick={() => setOpen(true)}>Abrir la paleta</Button>
            <p className="m-0 min-h-6 text-sm text-muted" role="status">
              {last ? `Elegiste: ${last}` : 'Todavía no elegiste nada.'}
            </p>
          </div>
          <CommandPalette open={open} onClose={() => setOpen(false)} groups={groups} label="Paleta de ejemplo" />
        </Preview>
      </Section>

      <Section n="02" title="Cómo se comporta" layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors.map(([term, text]) => (
            <div key={term} className="contents">
              <dt className="font-medium text-fg">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}
