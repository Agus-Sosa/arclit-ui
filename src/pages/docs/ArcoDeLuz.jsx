import { useState } from 'react'
import { Moon } from 'lucide-react'
import { LightArc, Slider } from '../../ui.jsx'
import arcCode from '../../ui/LightArc.jsx?raw'
import arcStyles from '../../ui/lightarc.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const arcSource = arcCode + arcStyles

// Visits per hour, made up: 24 numbers from 0 to 1.
const hours = [0.12, 0.08, 0.05, 0.04, 0.06, 0.14, 0.3, 0.52, 0.74, 0.88, 0.8, 0.66, 0.58, 0.7, 0.92, 1, 0.86, 0.72, 0.6, 0.64, 0.78, 0.55, 0.34, 0.2]

const behaviors = localized(() => ([
  [d("La luz"), d("Es el aro del logo, abierto arriba. Con `value` se llena de izquierda a derecha y un punto blanco marca hasta dónde llegó. Sin `value`, está entero.")],
  [d("Cuándo usarlo"), d("Para un solo número importante. Varios arcos encendidos en la misma pantalla compiten entre sí: si hay que comparar, van mejor las barras.")],
  [d("Rayos"), d("`rays` es una lista de números de 0 a 1. Los que quedan dentro del valor se encienden y el resto queda apagado.")],
  [d("Color"), d("Sigue el color de tu luz: cambia solo si cambiás las variables de Arclit.")],
  [d("Accesibilidad"), d("Con `value` y `label` se anuncia como un medidor. `valueText` cambia cómo se lee (\"7 de 10 tareas\"). Sin ellos es un dibujo y el lector de pantalla solo lee lo que pusiste adentro.")],
  [d("Movimiento reducido"), d("El arco aparece en su valor, sin dibujarse.")],
]))

export default function ArcoDeLuz() {
  const [value, setValue] = useState(72)
  return (
    <>
      <PageHeader
        title={d("Arco de luz")}
        stamp={{ version: 'v1', name: d("arco-de-luz"), file: 'src/ui/ (LightArc.jsx + lightarc.css)', source: arcSource }}
      >{d("El arco de Arclit, para rodear lo que importa o mostrar cuánto va.")}</PageHeader>

      <Section n="01" title={d("Con un valor")} note={d("Mové el deslizador.")} layout="stack"
        code={`<LightArc value={72} label="Avance del proyecto" size="lg">
  <strong>72%</strong>
</LightArc>`}
      >
        <Preview className="flex-col gap-8 py-12">
          <LightArc value={value} label={d("Avance del proyecto")} size="lg">
            <span className="text-5xl font-semibold tracking-tight tabular-nums">{value}%</span>
            <span className="mt-2 text-sm text-muted">{d("Avance del proyecto")}</span>
          </LightArc>
          <div className="w-full max-w-xs">
            <Slider label={d("Valor")} value={value} onChange={setValue} min={0} max={100} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Con rayos")} note={d("Un rayo por cada hora del día.")} layout="stack"
        code={`<LightArc rays={hours} value={65} label="El día hasta ahora" valueText="Son las 15" size="lg">
  15:00
</LightArc>   // hours: 24 números de 0 a 1`}
      >
        <Preview className="py-12">
          <LightArc rays={hours} value={65} label={d("El día hasta ahora")} valueText={d("Son las 15")} size="lg">
            <span className="text-4xl font-semibold tracking-tight tabular-nums">15:00</span>
            <span className="mt-2 text-sm text-muted">{d("Hora pico")}</span>
          </LightArc>
        </Preview>
      </Section>

      <Section n="03" title={d("Entero y tamaños")} note={d("Sin valor, rodea lo que pongas adentro.")} layout="stack"
        code={`<LightArc size="sm"><Moon size={18} /></LightArc>   // sm, md o lg`}
      >
        <Preview className="flex-wrap gap-7 py-12">
          <LightArc size="sm"><Moon size={18} aria-hidden="true" /></LightArc>
          <LightArc><Moon size={30} aria-hidden="true" /></LightArc>
          <LightArc value={35} size="sm"><span className="text-xs font-medium">35</span></LightArc>
          <LightArc value={35}><span className="text-3xl font-semibold">35</span></LightArc>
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
