import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Copy } from 'lucide-react'
import { Button, Tooltip } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del tooltip, uno detrás del otro.
import tooltipCode from '../../ui/Tooltip.jsx?raw'
import tooltipStyles from '../../ui/tooltip.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const tooltipSource = tooltipCode + tooltipStyles

const behaviors = localized(() => ([
  [d("Mouse"), d("Aparece después de un cuarto de segundo con el mouse encima (para que no salte al pasar de largo) y se puede llevar el mouse hasta el texto sin que desaparezca.")],
  [d("Teclado"), d("Aparece al instante al llegar con Tab. Escape lo cierra, y si está dentro de un modal, ese Escape cierra solo el tooltip.")],
  [d("Lugar"), d("side=\"top\" (por defecto), \"bottom\", \"left\" o \"right\". No mide la pantalla: si el elemento está pegado al borde, elegí otro lado.")],
  [d("Accesibilidad"), d("El texto tiene role=\"tooltip\" y el elemento queda conectado con aria-describedby. Los botones de solo ícono necesitan además su aria-label.")],
  [d("Qué poner"), d("Un texto corto que complete al elemento. Lo importante no puede estar solo en un tooltip: en pantallas táctiles no se ve.")],
]))

export default function TooltipPage() {
  return (
    <>
      <PageHeader
        title={d("Tooltip")}
        stamp={{ version: 'v1', name: 'tooltip', file: 'src/ui/ (Tooltip.jsx + tooltip.css)', source: tooltipSource }}
      >{d("Un texto corto junto a un elemento, con el mismo arco de luz que el resto. Aparece con el mouse o con el teclado.")}</PageHeader>

      <Section n="01" title={d("Los cuatro lados")} note={d("Pasá el mouse o llegá con Tab.")} layout="stack"
        code={`<Tooltip label="Arriba" side="top">   // top, bottom, left o right
  <Button variant="off" shape="circle" aria-label="Arriba">
    <ArrowUp size={20} aria-hidden="true" />
  </Button>
</Tooltip>`}
      >
        <Preview className="py-20">
          <div className="flex flex-wrap items-center justify-center gap-10">
            <Tooltip label={d("Arriba")} side="top">
              <Button variant="off" shape="circle" aria-label={d("Arriba")}>
                <ArrowUp size={20} aria-hidden="true" />
              </Button>
            </Tooltip>
            <Tooltip label={d("Abajo")} side="bottom">
              <Button variant="off" shape="circle" aria-label={d("Abajo")}>
                <ArrowDown size={20} aria-hidden="true" />
              </Button>
            </Tooltip>
            <Tooltip label={d("A la izquierda")} side="left">
              <Button variant="off" shape="circle" aria-label={d("Izquierda")}>
                <ArrowLeft size={20} aria-hidden="true" />
              </Button>
            </Tooltip>
            <Tooltip label={d("A la derecha")} side="right">
              <Button variant="off" shape="circle" aria-label={d("Derecha")}>
                <ArrowRight size={20} aria-hidden="true" />
              </Button>
            </Tooltip>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Sobre un botón con texto")} layout="stack"
        code={`<Tooltip label="Copia el comando al portapapeles">
  <Button>Copiar</Button>
</Tooltip>`}
      >
        <Preview className="py-20">
          <Tooltip label={d("Copia el comando al portapapeles")}>
            <Button>
              <Copy size={18} aria-hidden="true" />{d("Copiar")}</Button>
          </Tooltip>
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
