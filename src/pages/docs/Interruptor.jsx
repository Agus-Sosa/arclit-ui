import { useState } from 'react'
import { Switch } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del interruptor, uno detrás del otro.
import switchCode from '../../ui/Switch.jsx?raw'
import switchStyles from '../../ui/switch.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const switchSource = switchCode + switchStyles

const behaviors = localized(() => ([
  [d("La luz"), d("Apagado es una pista oscura con una perilla gris. Encendido, la luz sube por la pista, el borde se enciende y la perilla se ilumina y se desliza con un poco de elasticidad.")],
  [d("Con o sin texto"), d("Con texto, hacer clic en el texto también lo cambia. Sin texto, hay que pasarle un `aria-label` para que el lector de pantalla sepa qué es.")],
  [d("Controlado o no"), d("Como un <input>: con `checked` y `onChange` lo controlás vos; con `defaultChecked` se maneja solo.")],
  [d("Teclado"), d("Espacio y Enter lo cambian. Con el foco de teclado, el borde se ilumina entero.")],
  [d("Accesibilidad"), d("Es un botón con role=\"switch\" y aria-checked. El presionado estira apenas la perilla, como el de un interruptor físico.")],
]))

export default function Interruptor() {
  const [wifi, setWifi] = useState(true)

  return (
    <>
      <PageHeader
        title={d("Interruptor")}
        stamp={{ version: 'v1', name: 'interruptor', file: 'src/ui/ (Switch.jsx + switch.css)', source: switchSource }}
      >{d("Enciende o apaga una opción. Cuando está encendido, la luz sube por la pista.")}</PageHeader>

      <Section n="01" title={d("Estados")} layout="stack"
        code={`<Switch>Apagado al empezar</Switch>
<Switch defaultChecked>Encendido al empezar</Switch>
<Switch disabled>Deshabilitado</Switch>`}
      >
        <Preview className="py-10">
          <div className="flex flex-col gap-5">
            <Switch>{d("Apagado al empezar")}</Switch>
            <Switch defaultChecked>{d("Encendido al empezar")}</Switch>
            <Switch disabled>{d("Deshabilitado")}</Switch>
            <Switch defaultChecked disabled>{d("Deshabilitado y encendido")}</Switch>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Tamaños")} layout="stack"
        code={`<Switch defaultChecked aria-label="Tamaño mediano" />
<Switch defaultChecked size="sm" aria-label="Tamaño chico" />`}
      >
        <Preview className="py-10">
          <div className="flex items-center gap-8">
            <Switch defaultChecked aria-label={d("Tamaño mediano")} />
            <Switch defaultChecked size="sm" aria-label={d("Tamaño chico")} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Controlado")} note={d("Quien lo usa guarda el estado.")} layout="stack"
        code={`<Switch checked={wifi} onChange={setWifi}>Conexión Wi-Fi</Switch>`}
      >
        <Preview className="py-10">
          <div className="flex flex-col items-center gap-4">
            <Switch checked={wifi} onChange={setWifi}>{d("Conexión Wi-Fi")}</Switch>
            <p className="font-mono text-xs text-muted" aria-live="polite">{d("checked =")} {String(wifi)}
            </p>
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("Cómo se comporta")} layout="stack">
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
