import { useState } from 'react'
import Tabs, { panelId, tabId } from '../../nav/tabs/Tabs.jsx'
// El hash del sello es el de los dos archivos del paquete de las pestañas, uno detrás del otro.
import tabsCode from '../../nav/tabs/Tabs.jsx?raw'
import tabsStyles from '../../nav/tabs/tabs.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const tabsSource = tabsCode + tabsStyles

const demo = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'estados', label: 'Estados' },
  { id: 'teclado', label: 'Teclado' },
]
const content = {
  resumen: 'Una barra siempre visible. La luz es una sola pieza que viaja hasta la pestaña activa.',
  estados: 'Cada pestaña es un botón: reposo, hover, foco con el borde encendido y seleccionada, sin fondo propio.',
  teclado: 'Tab llega a la pestaña activa. Las flechas cambian de pestaña, e Inicio y Fin saltan a los extremos.',
}

const many = ['Inicio', 'Resumen', 'Botón', 'Campo', 'Isla', 'Dock', 'Pestañas'].map((label) => ({
  id: label.toLowerCase(),
  label,
}))

const behaviors = [
  ['La luz', 'Es un solo elemento, no un fondo por pestaña: al elegir otra, se desliza y cambia de ancho hasta ocupar la nueva, con un poco de elasticidad (se pasa apenas y se asienta).'],
  ['Medida', 'El componente mide la pestaña activa y le pasa a la luz su posición y su ancho. Si cambia el tamaño (por ejemplo al cargar la tipografía), se reajusta sola.'],
  ['Primer dibujo', 'La primera vez no se anima, para que la luz no aparezca volando desde la izquierda.'],
  ['Variantes', 'La normal es una píldora con la luz de fondo. La de línea (variant="line") no lleva contorno ni fondo, ocupa todo el ancho y la luz es una línea bajo la pestaña activa: así no queda una píldora dentro de otra píldora.'],
  ['Teclado', 'Flechas izquierda y derecha cambian de pestaña (la última salta a la primera), Inicio y Fin van a los extremos. Solo la pestaña activa recibe el foco con Tab.'],
  ['Accesibilidad', 'Usa los roles tablist, tab y tabpanel. Pasándole idPrefix, cada pestaña queda conectada con su panel.'],
  ['Movimiento reducido', 'Si el sistema lo pide, la luz salta de una pestaña a otra sin viajar.'],
]

export default function Pestanas() {
  const [value, setValue] = useState('resumen')
  const [place, setPlace] = useState('botón')
  const [small, setSmall] = useState('b')
  const [line, setLine] = useState('b')

  return (
    <>
      <PageHeader
        title="Pestañas con luz"
        stamp={{ version: 'v1', name: 'pestañas', file: 'src/nav/tabs/ (Tabs.jsx + tabs.css)', source: tabsSource }}
      >
        Una barra de pestañas siempre visible donde la luz se desliza hasta la pestaña activa. Es otra forma de
        navegar, sin plegar ni desplegar nada.
      </PageHeader>

      <Section n="01" title="Con su panel" note="Elegí una pestaña, o usá las flechas del teclado." layout="stack"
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
          <Tabs items={demo} value={value} onChange={setValue} label="Ejemplo de pestañas" idPrefix="demo" />
          <div
            role="tabpanel"
            id={panelId('demo', value)}
            aria-labelledby={tabId('demo', value)}
            tabIndex={0}
            className="min-h-14 max-w-md rounded-xl px-2 text-center text-muted outline-none focus-visible:text-fg"
          >
            {content[value]}
          </div>
        </Preview>
      </Section>

      <Section n="02" title="Muchas pestañas" note="Con más distancia, se ve mejor el viaje de la luz." layout="stack"
        code={`<Tabs items={many} value={place} onChange={setPlace} label="Muchas pestañas" />`}
      >
        <Preview className="py-12">
          <div className="max-w-full overflow-x-auto p-1">
            <Tabs items={many} value={place} onChange={setPlace} label="Ejemplo con muchas pestañas" />
          </div>
        </Preview>
      </Section>

      <Section n="03" title="Tamaños" layout="stack"
        code={`<Tabs items={items} value={small} onChange={setSmall} label="Tamaño chico" size="sm" />`}
      >
        <Preview className="flex-col gap-6 py-12">
          <Tabs
            items={[{ id: 'a', label: 'Día' }, { id: 'b', label: 'Semana' }, { id: 'c', label: 'Mes' }]}
            value={small}
            onChange={setSmall}
            label="Tamaño chico"
            size="sm"
          />
          <p className="font-mono text-xs text-muted">size="sm"</p>
        </Preview>
      </Section>

      <Section n="04" title="Con línea" note="Para ir dentro de otra superficie, como la isla." layout="stack"
        code={`<Tabs items={items} value={line} onChange={setLine} label="Con línea" size="sm" variant="line" />`}
      >
        <Preview className="flex-col gap-6 py-12">
          <div className="w-full max-w-md">
            <Tabs
              items={[{ id: 'a', label: 'Entrada' }, { id: 'b', label: 'Contenido' }, { id: 'c', label: 'Navegación' }]}
              value={line}
              onChange={setLine}
              label="Ejemplo con línea"
              size="sm"
              variant="line"
            />
          </div>
          <p className="font-mono text-xs text-muted">variant="line"</p>
        </Preview>
      </Section>

      <Section n="05" title="Cómo se comporta" layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[9rem_1fr]">
          {behaviors.map(([term, text]) => (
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
