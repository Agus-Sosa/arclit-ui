import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { Button, Spinner } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete, uno detrás del otro.
import spinnerCode from '../../ui/Spinner.jsx?raw'
import spinnerStyles from '../../ui/spinner.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const spinnerSource = spinnerCode + spinnerStyles

const variants = localized(() => ([
  ['ring', d("Aro de Arclit"), d("Una luz lo recorre de punta a punta y vuelve")],
  ['arc', d("Arco"), d("Un arco de luz que gira")],
  ['dots', d("Puntos"), d("Suben y se encienden en cadena")],
  ['bars', d("Barras"), d("Se estiran como un ecualizador")],
  ['pulse', d("Pulso"), d("Un punto de luz con un anillo que sale")],
]))

const behaviors = localized(() => ([
  [d("Para qué"), d("Para cuando algo trabaja y no se sabe cuánto falta. Si sabés el porcentaje, usá Progreso; si es contenido que llega, Esqueleto.")],
  [d("Estilos"), d("El aro de Arclit, arco, puntos, barras y pulso. Todos usan la luz del sistema, así que cambian con el color del tema.")],
  [d("Color"), d("Con `color` ponés cualquier color CSS. Dentro de un botón toma el color del texto, para que se vea sobre cualquier fondo.")],
  [d("En un botón"), d("Con `loading` el botón muestra el ícono delante del texto, queda inactivo (no se puede apretar dos veces) y avisa aria-busy. Se ve entero, no apagado.")],
  [d("Movimiento reducido"), d("No se detiene, porque quien lo ve tiene que saber que algo está pasando: gira o parpadea mucho más lento y sin desplazarse. En el aro, la luz se queda abajo y solo respira.")],
  [d("Accesibilidad"), d("Es un role=\"status\" con un nombre (`label`, por defecto \"Cargando\") que el lector de pantalla anuncia. El dibujo en sí es decorativo.")],
]))

export default function Cargando() {
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  // Simula guardar: dos segundos cargando y después un "listo".
  const save = () => {
    setSaved(false)
    setSaving(true)
    timer.current = setTimeout(() => {
      setSaving(false)
      setSaved(true)
    }, 2000)
  }

  return (
    <>
      <PageHeader
        title={d("Cargando")}
        stamp={{ version: 'v3', name: 'cargando', file: 'src/ui/ (Spinner.jsx + spinner.css)', source: spinnerSource }}
      >{d("Un ícono animado para cuando algo trabaja. Cinco estilos, cuatro tamaños y un botón que lo trae incluido.")}</PageHeader>

      <Section n="01" title={d("Estilos")} note={d("Los cinco, en el mismo tamaño.")} layout="stack"
        code={`<Spinner label="Cargando" />   // el aro
<Spinner variant="arc" label="Cargando" />   // arc, dots, bars o pulse`}
      >
        <Preview className="py-12">
          <div className="grid w-full max-w-3xl grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {variants().map(([variant, name, desc]) => (
              <div key={variant} className="grid content-start justify-items-center gap-3 text-center">
                <div className="grid h-14 place-items-center">
                  <Spinner variant={variant} label={name} />
                </div>
                <div>
                  <p className="font-medium text-fg">{name}</p>
                  <p className="text-[13px] text-muted">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Tamaños")} layout="stack"
        code={`<Spinner size="lg" label="Cargando" />   // sm, md, lg o xl`}
      >
        <Preview className="py-12">
          <div className="flex flex-wrap items-end justify-center gap-x-14 gap-y-8">
            {['sm', 'md', 'lg', 'xl'].map((size) => (
              <div key={size} className="grid justify-items-center gap-3">
                <Spinner size={size} label={`${d("Cargando")}, ${size}`} />
                <span className="font-mono text-[12px] text-muted">{size}</span>
              </div>
            ))}
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Pantalla de carga")} note={d("Para cuando se abre tu aplicación.")} layout="stack"
        code={`<div className="grid min-h-dvh place-items-center">
  <div className="grid justify-items-center gap-5">
    <Spinner size="xl" label="Cargando" />
    <p aria-hidden="true">Preparando tu espacio…</p>
  </div>
</div>`}
      >
        <Preview className="min-h-80">
          <div className="grid justify-items-center gap-5">
            <Spinner size="xl" label={d("Cargando")} />
            <p className="text-[15px] text-muted" aria-hidden="true">{d("Preparando tu espacio…")}</p>
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("En un botón")} note={d("Apretá y mirá: queda inactivo mientras carga.")} layout="stack"
        code={`<Button loading={saving} onClick={save}>
  {saving ? 'Guardando…' : 'Guardar cambios'}
</Button>
<Button variant="ghost" shape="circle" loading aria-label="Cargando" />`}
      >
        <Preview className="flex-col gap-6 py-12">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button loading={saving} onClick={save}>
              {saving ? d("Guardando…") : d("Guardar cambios")}
            </Button>
            <Button variant="off" loading={saving} onClick={save}>
              {saving ? d("Guardando…") : d("Guardar")}
            </Button>
            <Button variant="ghost" shape="circle" loading aria-label={d("Cargando")}>
              {null}
            </Button>
          </div>
          <p className="flex h-5 items-center gap-2 text-[14px] text-muted" aria-live="polite">
            {saved && (
              <>
                <Check size={16} className="text-glow" aria-hidden="true" /> {d("Listo, se guardó.")}</>
            )}
          </p>
        </Preview>
      </Section>

      <Section n="05" title={d("Con color")} layout="stack"
        code={`<Spinner color="rgb(190 228 255)" label="Cargando" />
<Spinner variant="dots" color="rgb(86 212 160)" label="Cargando" />`}
      >
        <Preview className="py-12">
          <div className="flex flex-wrap items-center justify-center gap-10">
            <Spinner label={d("Cargando")} />
            <Spinner color="rgb(190 228 255)" label={d("Cargando")} />
            <Spinner variant="dots" color="rgb(86 212 160)" label={d("Cargando")} />
            <Spinner variant="pulse" color="rgb(236 98 108)" label={d("Cargando")} />
            <Spinner variant="bars" color="#fff" label={d("Cargando")} />
          </div>
        </Preview>
      </Section>

      <Section n="06" title={d("Cómo se comporta")} layout="stack">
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
