import { useState } from 'react'
import Tabs, { panelId, tabId } from '../../nav/tabs/Tabs.jsx'
// El hash del sello es el de los dos archivos del paquete de las pestañas, uno detrás del otro.
import tabsCode from '../../nav/tabs/Tabs.jsx?raw'
import tabsStyles from '../../nav/tabs/tabs.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const tabsSource = tabsCode + tabsStyles

const demo = localized(() => ([
  { id: 'resumen', label: d("Resumen") },
  { id: 'estados', label: d("Estados") },
  { id: 'teclado', label: d("Teclado") },
]))
const content = localized(() => ({
  resumen: d("Una barra siempre visible. La luz es una sola pieza que viaja hasta la pestaña activa."),
  estados: d("Cada pestaña es un botón: reposo, hover, foco con el borde encendido y seleccionada, sin fondo propio."),
  teclado: d("Tab llega a la pestaña activa. Las flechas cambian de pestaña, e Inicio y Fin saltan a los extremos."),
}))

const many = localized(() => ([d("Inicio"), d("Resumen"), d("Botón"), d("Campo"), d("Isla"), d("Dock"), d("Pestañas")].map((label) => ({
  id: label.toLowerCase(),
  label,
}))))

const behaviors = localized(() => ([
  [d("La luz"), d("Es un solo elemento, no un fondo por pestaña: al elegir otra, se desliza y cambia de ancho hasta ocupar la nueva, con un poco de elasticidad (se pasa apenas y se asienta).")],
  [d("Medida"), d("El componente mide la pestaña activa y le pasa a la luz su posición y su ancho. Si cambia el tamaño (por ejemplo al cargar la tipografía), se reajusta sola.")],
  [d("Primer dibujo"), d("La primera vez no se anima, para que la luz no aparezca volando desde la izquierda.")],
  [d("Variantes"), d("La normal es una píldora con la luz de fondo. La de línea (variant=\"line\") no lleva contorno ni fondo, ocupa todo el ancho y la luz es una línea bajo la pestaña activa: así no queda una píldora dentro de otra píldora.")],
  [d("Teclado"), d("Flechas izquierda y derecha cambian de pestaña (la última salta a la primera), Inicio y Fin van a los extremos. Solo la pestaña activa recibe el foco con Tab.")],
  [d("Accesibilidad"), d("Usa los roles tablist, tab y tabpanel. Pasándole idPrefix, cada pestaña queda conectada con su panel.")],
  [d("Movimiento reducido"), d("Si el sistema lo pide, la luz salta de una pestaña a otra sin viajar.")],
]))

export default function Pestanas() {
  const [value, setValue] = useState('resumen')
  const [place, setPlace] = useState(d("botón"))
  const [small, setSmall] = useState('b')
  const [line, setLine] = useState('b')

  return (
    <>
      <PageHeader
        title={d("Pestañas con luz")}
        stamp={{ version: 'v1', name: d("pestañas"), file: 'src/nav/tabs/ (Tabs.jsx + tabs.css)', source: tabsSource }}
      >{d("Una barra de pestañas siempre visible donde la luz se desliza hasta la pestaña activa. Es otra forma de navegar, sin plegar ni desplegar nada.")}</PageHeader>

      <Section n="01" title={d("Con su panel")} note={d("Elegí una pestaña, o usá las flechas del teclado.")} layout="stack"
        code={`const items = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'detalle', label: 'Detalle' },
]

<Tabs items={items} value={value} onChange={setValue} label="Ejemplo" idPrefix="demo" />

<div role="tabpanel" id={panelId('demo', value)} aria-labelledby={tabId('demo', value)}>
  {content[value]}
</div>`}
      >
        <Preview className="flex-col gap-6 py-12">
          <Tabs items={demo()} value={value} onChange={setValue} label={d("Ejemplo de pestañas")} idPrefix="demo" />
          <div
            role="tabpanel"
            id={panelId('demo', value)}
            aria-labelledby={tabId('demo', value)}
            tabIndex={0}
            className="min-h-14 max-w-md rounded-xl px-2 text-center text-muted outline-none focus-visible:text-fg"
          >
            {content()[value]}
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Muchas pestañas")} note={d("Con más distancia, se ve mejor el viaje de la luz.")} layout="stack"
        code={`<Tabs items={many} value={place} onChange={setPlace} label="Muchas pestañas" />`}
      >
        <Preview className="py-12">
          <div className="max-w-full overflow-x-auto p-1">
            <Tabs items={many()} value={place} onChange={setPlace} label={d("Ejemplo con muchas pestañas")} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Tamaños")} layout="stack"
        code={`<Tabs items={items} value={small} onChange={setSmall} label="Tamaño chico" size="sm" />`}
      >
        <Preview className="flex-col gap-6 py-12">
          <Tabs
            items={[{ id: 'a', label: d("Día") }, { id: 'b', label: d("Semana") }, { id: 'c', label: d("Mes") }]}
            value={small}
            onChange={setSmall}
            label={d("Tamaño chico")}
            size="sm"
          />
          <p className="font-mono text-xs text-muted">{d("size=\"sm\"")}</p>
        </Preview>
      </Section>

      <Section n="04" title={d("Con línea")} note={d("Para ir dentro de otra superficie, como la isla.")} layout="stack"
        code={`<Tabs items={items} value={line} onChange={setLine} label="Con línea" size="sm" variant="line" />`}
      >
        <Preview className="flex-col gap-6 py-12">
          <div className="w-full max-w-md">
            <Tabs
              items={[{ id: 'a', label: d("Entrada|grupo") }, { id: 'b', label: d("Contenido") }, { id: 'c', label: d("Navegación") }]}
              value={line}
              onChange={setLine}
              label={d("Ejemplo con línea")}
              size="sm"
              variant="line"
            />
          </div>
          <p className="font-mono text-xs text-muted">{d("variant=\"line\"")}</p>
        </Preview>
      </Section>

      <Section n="05" title={d("Cómo se comporta")} layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[9rem_1fr]">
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
