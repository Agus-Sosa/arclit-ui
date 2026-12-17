import { useEffect, useState } from 'react'
import { Badge, Button, Segmented, Switch } from '../../ui.jsx'
import { CodeBlock, Demo, PageHeader, Section } from './parts.jsx'
import { d } from './i18n.js'

const mono = 'font-mono text-sm text-fg'
const text = 'w-full max-w-2xl text-muted'

// Las mismas cuatro luces de la portada: cada una es el par de variables que define el color del sistema.
const lights = [
  { value: 'violeta', glow: '78 49 170', light: '196 181 253', hex: '#4E31AA', hexLight: '#C4B5FD' },
  { value: 'azul', glow: '37 84 200', light: '147 197 253', hex: '#2554C8', hexLight: '#93C5FD' },
  { value: 'verde', glow: '20 128 92', light: '134 239 172', hex: '#14805C', hexLight: '#86EFAC' },
  { value: 'ambar', glow: '176 100 16', light: '252 211 77', hex: '#B06410', hexLight: '#FCD34D' },
]

export default function Luz() {
  const [id, setId] = useState('violeta')
  const current = lights.find((l) => l.value === id)

  // Cambia las variables en <html>, donde se calculan --fill y el resto, y las devuelve al salir de la página.
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--glow', current.glow)
    root.style.setProperty('--glow-light', current.light)
    return () => {
      root.style.removeProperty('--glow')
      root.style.removeProperty('--glow-light')
    }
  }, [current])

  return (
    <>
      <PageHeader title={d("Personalizar la luz")}>{d("Todo el color de Arclit sale de dos variables. Cambialas en un lugar y se tiñen los botones, los campos, los bordes y los resplandores.")}</PageHeader>

      <Section n="01" title={d("Dos variables")} layout="stack">
        <CodeBlock
          code={`:root {
  --glow: 78 49 170;          /* #4E31AA: rellenos y resplandores */
  --glow-light: 196 181 253;  /* #C4B5FD: textos y detalles */
}`}
        />
        <p className={text}>
          <code className={mono}>--glow</code> {d("pinta los rellenos y los resplandores.")} <code className={mono}>--glow-light</code> {d("se usa para textos y bordes, que necesitan un tono más claro para leerse sobre fondo oscuro.")}
        </p>
        <p className={text}>
          {d("Van como tres canales separados por espacios, sin comas ni")} <code className={mono}>rgb()</code>{d(", para que cada componente pueda usarlos con transparencia, como")} <code className={mono}>rgb(var(--glow) / 0.4)</code>.
        </p>
      </Section>

      <Section n="02" title={d("Probala acá")} note={d("Está cambiando esta misma página.")} layout="stack">
        <Demo
          code={`:root {
  --glow: ${current.glow};          /* ${current.hex} */
  --glow-light: ${current.light};  /* ${current.hexLight} */
}`}
        >
          <div className="flex w-full flex-col items-center gap-6">
            <Segmented
              label={d("Color de la luz")}
              value={id}
              onChange={setId}
              options={[
                { value: 'violeta', label: d("Violeta") },
                { value: 'azul', label: d("Azul") },
                { value: 'verde', label: d("Verde") },
                { value: 'ambar', label: d("Ámbar") },
              ]}
            />
            <div className="flex flex-wrap items-center justify-center gap-5">
              <Button>{d("Guardar")}</Button>
              <Switch defaultChecked>{d("Avisos")}</Switch>
              <Badge tone="lit" dot pulse>{d("Activo")}</Badge>
            </div>
          </div>
        </Demo>
      </Section>

      <Section n="03" title={d("Cómo elegir los colores")} layout="stack">
        <p className={text}>
          {d("Elegí primero")} <code className={mono}>--glow</code>{d(": un tono medio u oscuro, sobre el que el texto blanco se lea bien. Después, para")} <code className={mono}>--glow-light</code>{d(", tomá un tono más claro del mismo color. Las cuatro luces de arriba siguen esa regla.")}
        </p>
        <p className={text}>{d("Pasá el color de hexadecimal a canales y listo. Por ejemplo, #4E31AA es 78 49 170.")}</p>
      </Section>

      <Section n="04" title={d("Una parte con otra luz")} note={d("Dos tonos listos.")} layout="stack">
        <p className={text}>
          {d("Para cambiar la luz de una sola parte, usá un tono en el contenedor:")} <code className={mono}>danger</code> {d("(rojo) o")} <code className={mono}>success</code> {d("(verde). Lo de afuera no se toca.")}
        </p>
        <Demo
          code={`<div data-tone="danger">
  <Button>Eliminar</Button>
</div>

<div data-tone="success">
  <Button>Listo</Button>
</div>`}
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div data-tone="danger">
              <Button>{d("Eliminar")}</Button>
            </div>
            <div data-tone="success">
              <Button>{d("Listo")}</Button>
            </div>
          </div>
        </Demo>
      </Section>
    </>
  )
}
