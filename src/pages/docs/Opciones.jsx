import { useState } from 'react'
import { RadioGroup } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete de las opciones, uno detrás del otro.
import radioCode from '../../ui/Radio.jsx?raw'
import radioStyles from '../../ui/radio.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const radioSource = radioCode + radioStyles

const plans = localized(() => ([
  { value: 'libre', label: d("Libre"), description: d("Para probar. Un proyecto.") },
  { value: 'equipo', label: d("Equipo"), description: d("Hasta diez personas, con todos los componentes.") },
  { value: 'empresa', label: d("Empresa"), description: d("Sin límite, con ayuda cuando la necesites.") },
]))

const behaviors = localized(() => ([
  [d("Nativas"), d("Están hechas sobre los <input type=\"radio\"> del navegador, dentro de un <fieldset>: las flechas cambian de opción, Tab entra y sale del grupo, y el lector de pantalla anuncia la pregunta y la posición.")],
  [d("La luz"), d("La opción elegida se enciende por dentro y un punto de luz crece en el centro, con un poco de elasticidad.")],
  [d("Una sola"), d("Se elige una sola opción por grupo. Para elegir varias, usá casillas.")],
  [d("Descripción"), d("Cada opción puede llevar una línea debajo, apagada, para explicarla mejor.")],
  [d("Disposición"), d("orientation=\"vertical\" (por defecto) o \"horizontal\". Se puede desactivar el grupo entero (`disabled`) o una sola opción.")],
]))

export default function Opciones() {
  const [plan, setPlan] = useState('equipo')

  return (
    <>
      <PageHeader
        title={d("Opciones")}
        stamp={{ version: 'v1', name: 'opciones', file: 'src/ui/ (Radio.jsx + radio.css)', source: radioSource }}
      >{d("Un grupo donde se elige una sola. La elegida se enciende y un punto de luz crece adentro.")}</PageHeader>

      <Section n="01" title={d("Con descripción")} note={d("Usá las flechas del teclado.")} layout="stack"
        code={`const plans = [
  { value: 'libre', label: 'Libre', description: 'Para probar. Un proyecto.' },
  // …
]

<RadioGroup label="¿Qué plan querés?" options={plans} value={plan} onChange={setPlan} />`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-sm">
            <RadioGroup label={d("¿Qué plan querés?")} options={plans()} value={plan} onChange={setPlan} />
            <p className="mt-5 font-mono text-xs text-muted" aria-live="polite">{d("value =")} {plan}
            </p>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("En horizontal")} layout="stack"
        code={`<RadioGroup
  label="Orden"
  orientation="horizontal"
  defaultValue="fecha"
  options={[
    { value: 'fecha', label: 'Fecha' },
    { value: 'nombre', label: 'Nombre' },
  ]}
/>`}
      >
        <Preview className="py-10">
          <RadioGroup
            label={d("Orden")}
            orientation="horizontal"
            defaultValue="fecha"
            options={[
              { value: 'fecha', label: d("Fecha") },
              { value: 'nombre', label: d("Nombre") },
              { value: 'tamano', label: d("Tamaño") },
            ]}
          />
        </Preview>
      </Section>

      <Section n="03" title={d("Con una opción deshabilitada")} layout="stack"
        code={`<RadioGroup
  label="Entrega"
  defaultValue="retiro"
  options={[
    { value: 'retiro', label: 'Retiro en el local' },
    { value: 'envio', label: 'Envío a domicilio', disabled: true },
  ]}
/>`}
      >
        <Preview className="py-10">
          <RadioGroup
            label={d("Entrega")}
            defaultValue="retiro"
            options={[
              { value: 'retiro', label: d("Retiro en el local") },
              { value: 'envio', label: d("Envío a domicilio"), description: d("No disponible en tu zona."), disabled: true },
            ]}
          />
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
