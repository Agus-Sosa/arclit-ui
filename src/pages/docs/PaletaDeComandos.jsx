import { useMemo, useState } from 'react'
import { CalendarDays, FilePlus, LayoutDashboard, Moon, Search, Settings } from 'lucide-react'
import { Button, CommandPalette } from '../../ui.jsx'
import paletteCode from '../../ui/CommandPalette.jsx?raw'
import paletteStyles from '../../ui/commandpalette.css?raw'
import searchCode from '../../ui/paletteSearch.js?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

// El hash del sello es el de los tres archivos del paquete de la paleta, uno detrás del otro.
const paletteSource = paletteCode + paletteStyles + searchCode

const behaviors = localized(() => ([
  [d("La luz sigue lo que escribís"), d("Las letras que coinciden se encienden y el resto del texto se apaga. Busca sin tildes ni mayúsculas: \"accion\" encuentra \"Acción\".")],
  [d("Una sola luz"), d("Una luz elástica recorre los resultados y se queda en el que vas a elegir, igual que en el menú desplegable.")],
  [d("Teclado"), d("Las flechas se mueven (dan la vuelta), Enter elige, Escape cierra. Al cerrar, el foco vuelve a donde estaba antes de abrirla.")],
  [d("Grupos y pistas"), d("Los resultados se agrupan con un título. `hint` es una pista a la derecha que también se busca; `shortcut` muestra un atajo con teclas de verdad.")],
  [d("Sin resultados"), d("Si nada coincide, lo dice con el texto que quieras (`emptyText`, o una función de la búsqueda). No queda una lista vacía sin explicar.")],
  [d("La abrís vos"), d("`open` y `onClose` son tuyos: abrila con Ctrl K, con un botón o con lo que prefieras. La búsqueda de esta documentación es esta misma paleta: probá Ctrl K.")],
]))

export default function PaletaDeComandos() {
  const [open, setOpen] = useState(false)
  const [last, setLast] = useState(null)

  const groups = useMemo(() => {
    const pick = (text) => () => setLast(text)
    return [
      {
        heading: d("Acciones"),
        items: [
          { id: 'new', label: d("Nuevo proyecto"), icon: FilePlus, shortcut: ['N'], onSelect: pick(d("Nuevo proyecto")) },
          { id: 'find', label: d("Buscar en los archivos"), icon: Search, shortcut: [d("Ctrl"), 'F'], onSelect: pick(d("Buscar en los archivos")) },
          { id: 'dark', label: d("Cambiar de tema"), icon: Moon, hint: d("Apariencia"), onSelect: pick(d("Cambiar de tema")) },
        ],
      },
      {
        heading: d("Ir a"),
        items: [
          { id: 'board', label: d("Tablero"), icon: LayoutDashboard, hint: d("Proyectos"), onSelect: pick(d("Tablero")) },
          { id: 'agenda', label: d("Agenda"), icon: CalendarDays, hint: d("Turnos"), onSelect: pick(d("Agenda")) },
          { id: 'settings', label: d("Ajustes"), icon: Settings, hint: d("Cuenta"), onSelect: pick(d("Ajustes")) },
        ],
      },
    ]
  }, [])

  return (
    <>
      <PageHeader
        title={d("Paleta de comandos")}
        stamp={{ version: 'v1', name: 'paleta-de-comandos', file: 'src/ui/ (CommandPalette.jsx + commandpalette.css + paletteSearch.js)', source: paletteSource }}
      >{d("Un cuadro para buscar y elegir con el teclado. Lo que escribís enciende las letras que coinciden.")}</PageHeader>

      <Section n="01" title={d("Básica")} note={d("Abrila y probá escribir «a» o «tema», y movete con las flechas.")} layout="stack"
        code={'<CommandPalette\n  open={open}\n  onClose={() => setOpen(false)}\n  groups={[{ heading: \'Acciones\', items: [{ id: \'new\', label: \'Nuevo proyecto\', shortcut: [\'N\'], onSelect: crear }] }]}\n/>'}
      >
        <Preview className="py-10">
          <div className="grid justify-items-center gap-4">
            <Button onClick={() => setOpen(true)}>{d("Abrir la paleta")}</Button>
            <p className="m-0 min-h-6 text-sm text-muted" role="status">
              {last ? `Elegiste: ${last}` : d("Todavía no elegiste nada.")}
            </p>
          </div>
          <CommandPalette open={open} onClose={() => setOpen(false)} groups={groups} label={d("Paleta de ejemplo")} />
        </Preview>
      </Section>

      <Section n="02" title={d("Cómo se comporta")} layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {behaviors().map(([term, text]) => (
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
