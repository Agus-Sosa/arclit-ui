import { useState } from 'react'
import { Checkbox } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete de la casilla, uno detrás del otro.
import checkboxCode from '../../ui/Checkbox.jsx?raw'
import checkboxStyles from '../../ui/checkbox.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const checkboxSource = checkboxCode + checkboxStyles

const behaviors = localized(() => ([
  [d("Nativa"), d("Está hecha sobre el <input type=\"checkbox\"> del navegador (que queda invisible pero enfocable): el teclado, el toque y el lector de pantalla funcionan solos.")],
  [d("La luz"), d("Al marcarla, se enciende por dentro y la tilde se traza con una línea de luz, como si la dibujara. Al apretarla, la caja se achica un poco.")],
  [d("Indeterminada"), d("Es el estado \"algunas, no todas\": una casilla que resume a otras muestra una raya. No es un atributo HTML: el componente lo pone desde el código.")],
  [d("Con o sin texto"), d("Con texto, hacer clic en el texto también la cambia. Sin texto, pasale un `aria-label`.")],
  [d("Teclado"), d("Espacio la marca y la desmarca. Con el foco de teclado, el borde se ilumina entero.")],
]))

export default function Casilla() {
  const [items, setItems] = useState({ a: true, b: false, c: false })
  const values = Object.values(items)
  const all = values.every(Boolean)
  const some = values.some(Boolean)
  const set = (key) => (value) => setItems((prev) => ({ ...prev, [key]: value }))

  return (
    <>
      <PageHeader
        title={d("Casilla")}
        stamp={{ version: 'v1', name: 'casilla', file: 'src/ui/ (Checkbox.jsx + checkbox.css)', source: checkboxSource }}
      >{d("Marca una opción. Al marcarla se enciende por dentro y la tilde se traza con luz.")}</PageHeader>

      <Section n="01" title={d("Estados")} layout="stack"
        code={`<Checkbox>Sin marcar</Checkbox>
<Checkbox defaultChecked>Marcada</Checkbox>
<Checkbox indeterminate>Indeterminada</Checkbox>
<Checkbox disabled>Deshabilitada</Checkbox>`}
      >
        <Preview className="py-10">
          <div className="flex flex-col gap-5">
            <Checkbox>{d("Sin marcar")}</Checkbox>
            <Checkbox defaultChecked>{d("Marcada")}</Checkbox>
            <Checkbox indeterminate>{d("Indeterminada")}</Checkbox>
            <Checkbox disabled>{d("Deshabilitada")}</Checkbox>
            <Checkbox defaultChecked disabled>{d("Deshabilitada y marcada")}</Checkbox>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Una casilla que resume a otras")} note={d("La de arriba queda indeterminada si hay algunas.")} layout="stack"
        code={`<Checkbox
  checked={all}
  indeterminate={some && !all}
  onChange={(value) => setItems({ a: value, b: value, c: value })}
>
  Todas las notificaciones
</Checkbox>
<Checkbox checked={items.a} onChange={set('a')}>Por correo</Checkbox>`}
      >
        <Preview className="py-10">
          <div className="flex flex-col gap-4">
            <Checkbox checked={all} indeterminate={some && !all} onChange={(value) => setItems({ a: value, b: value, c: value })}>{d("Todas las notificaciones")}</Checkbox>
            <div className="flex flex-col gap-3 pl-8">
              <Checkbox checked={items.a} onChange={set('a')}>{d("Por correo")}</Checkbox>
              <Checkbox checked={items.b} onChange={set('b')}>{d("En el celular")}</Checkbox>
              <Checkbox checked={items.c} onChange={set('c')}>{d("En el navegador")}</Checkbox>
            </div>
          </div>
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
