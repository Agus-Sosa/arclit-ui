import { useState } from 'react'
import { Copy, Download, Pencil, Share2, Trash2 } from 'lucide-react'
import { Menu } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del menú, uno detrás del otro.
import menuCode from '../../ui/Menu.jsx?raw'
import menuStyles from '../../ui/menu.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const menuSource = menuCode + menuStyles

const behaviors = localized(() => ([
  [d("Una sola luz"), d("Una pieza de luz se desliza de opción en opción, con un poco de elasticidad, y se queda donde tenés el mouse o el teclado. Es el mismo recurso que las pestañas.")],
  [d("Teclado"), d("Enter, Espacio o flecha abajo abren y llevan a la primera opción. Las flechas recorren (saltando las desactivadas y dando la vuelta), Inicio y Fin van a los extremos, Enter y Espacio eligen, Escape cierra y devuelve el foco al botón, y Tab cierra.")],
  [d("Elegir"), d("Llama al `onSelect` de la opción y cierra el menú. Un clic afuera también lo cierra.")],
  [d("Lado"), d("align=\"start\" (por defecto) lo abre desde el borde izquierdo del botón y align=\"end\", desde el derecho. No mide la pantalla: cerca del borde derecho, usá \"end\".")],
  [d("Accesibilidad"), d("El botón declara aria-haspopup y aria-expanded; la lista usa role=\"menu\" y role=\"menuitem\". Cerrado, es inerte: no recibe foco.")],
]))

export default function Desplegable() {
  const [chosen, setChosen] = useState(d("nada todavía"))

  const pick = (item) => setChosen(item.label)
  const items = [
    { id: 'edit', label: d("Editar"), icon: Pencil, onSelect: pick },
    { id: 'copy', label: d("Duplicar"), icon: Copy, onSelect: pick },
    { id: 'share', label: d("Compartir"), icon: Share2, onSelect: pick },
    { id: 'export', label: d("Exportar"), icon: Download, disabled: true },
    { separator: true },
    { id: 'delete', label: d("Eliminar"), icon: Trash2, onSelect: pick },
  ]

  return (
    <>
      <PageHeader
        title={d("Menú desplegable")}
        stamp={{ version: 'v1', name: d("menú"), file: 'src/ui/ (Menu.jsx + menu.css)', source: menuSource }}
      >{d("Un botón que abre una lista de opciones. Una sola luz recorre la lista y se queda donde estás.")}</PageHeader>

      <Section n="01" title={d("Probalo")} note={d("Con el mouse o con las flechas del teclado.")} layout="stack"
        code={`const items = [
  { id: 'edit', label: 'Editar', icon: Pencil, onSelect: pick },
  { id: 'export', label: 'Exportar', icon: Download, disabled: true },
  { separator: true },
  { id: 'delete', label: 'Eliminar', icon: Trash2, onSelect: pick },
]

<Menu label="Acciones" items={items} />`}
      >
        <Preview className="min-h-80 items-start pt-12">
          <div className="flex flex-col items-center gap-24">
            <Menu label={d("Acciones")} items={items} />
            <p className="font-mono text-xs text-muted" aria-live="polite">{d("Elegiste:")} {chosen}
            </p>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Alineado al borde derecho")} layout="stack"
        code={`<Menu label="Más" items={items} align="end" />`}
      >
        <Preview className="min-h-72 items-start justify-end pt-12">
          <Menu label={d("Más")} items={items} align="end" />
        </Preview>
      </Section>

      <Section n="03" title={d("Cómo se comporta")} layout="stack">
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
