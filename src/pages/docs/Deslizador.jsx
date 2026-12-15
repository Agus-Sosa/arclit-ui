import { useState } from 'react'
import { Slider } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del deslizador, uno detrás del otro.
import sliderCode from '../../ui/Slider.jsx?raw'
import sliderStyles from '../../ui/slider.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const sliderSource = sliderCode + sliderStyles

const behaviors = localized(() => ([
  [d("La luz"), d("El tramo de la pista hasta la perilla se enciende (del color del sistema a un celeste), y la perilla lleva el mismo relleno y arco que un botón seleccionado.")],
  [d("Nativo"), d("Está hecho sobre el <input type=\"range\"> del navegador: el teclado (flechas, Inicio, Fin, Re Pág y Av Pág), el toque y el lector de pantalla funcionan sin código extra.")],
  [d("Pasos"), d("Con `step` salta de a ese valor; con `min` y `max` se fija el rango.")],
  [d("El valor"), d("Se muestra a la derecha del nombre. Con `format` lo escribís como quieras (con \"%\", con unidades…), y con `showValue={false}` se oculta.")],
  [d("Teclado"), d("Con el foco de teclado, el borde de la perilla se ilumina entero y brilla más.")],
]))

export default function Deslizador() {
  const [temp, setTemp] = useState(21)

  return (
    <>
      <PageHeader
        title={d("Deslizador")}
        stamp={{ version: 'v1', name: 'deslizador', file: 'src/ui/ (Slider.jsx + slider.css)', source: sliderSource }}
      >{d("Elige un número arrastrando una perilla. La pista se enciende hasta donde está.")}</PageHeader>

      <Section n="01" title={d("Básico")} note={d("Arrastralo, o usá las flechas del teclado.")} layout="stack"
        code={`<Slider label="Volumen" defaultValue={60} format={(v) => \`\${v}%\`} />`}
      >
        <Preview className="py-12">
          <div className="w-full max-w-sm">
            <Slider label={d("Volumen")} defaultValue={60} format={(v) => `${v}%`} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Con pasos")} layout="stack"
        code={`<Slider label="Propina" min={0} max={30} step={5} defaultValue={15} />`}
      >
        <Preview className="py-12">
          <div className="w-full max-w-sm">
            <Slider label={d("Propina")} min={0} max={30} step={5} defaultValue={15} format={(v) => `${v}%`} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Controlado")} layout="stack"
        code={`<Slider label="Temperatura" min={16} max={30} value={temp} onChange={setTemp} />`}
      >
        <Preview className="py-12">
          <div className="grid w-full max-w-sm gap-4">
            <Slider label={d("Temperatura")} min={16} max={30} value={temp} onChange={setTemp} format={(v) => `${v} °C`} />
            <p className="font-mono text-xs text-muted" aria-live="polite">{d("value =")} {temp}
            </p>
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("Deshabilitado")} layout="stack"
        code={`<Slider label="Brillo" defaultValue={40} disabled />`}
      >
        <Preview className="py-12">
          <div className="w-full max-w-sm">
            <Slider label={d("Brillo")} defaultValue={40} disabled />
          </div>
        </Preview>
      </Section>

      <Section n="05" title={d("Cómo se comporta")} layout="stack">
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
