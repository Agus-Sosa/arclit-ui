import { BarChart, DonutChart, LineChart } from '../../ui.jsx'
import chartsCode from '../../ui/Charts.jsx?raw'
import chartsStyles from '../../ui/charts.css?raw'
import chartMath from '../../ui/chartMath.js?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

// El hash del sello es el de los tres archivos del paquete de gráficos, uno detrás del otro.
const chartsSource = chartsCode + chartsStyles + chartMath

const visits = localized(() => ([
  { label: d("Lun"), value: 1240 },
  { label: d("Mar|martes"), value: 1580 },
  { label: d("Mié"), value: 1410 },
  { label: d("Jue"), value: 1920 },
  { label: d("Vie"), value: 2260 },
  { label: d("Sáb"), value: 1830 },
  { label: d("Dom"), value: 2480 },
]))

const months = localized(() => ([d("Ene"), d("Feb"), d("Mar"), d("Abr"), d("May"), d("Jun"), d("Jul"), d("Ago"), d("Sep"), d("Oct"), d("Nov"), d("Dic")].map((label, i) => ({
  label,
  value: [18, 22, 19, 27, 31, 29, 36, 34, 41, 38, 45, 52][i],
}))))

const balance = localized(() => ([
  { label: d("Ene"), value: 320 },
  { label: d("Feb"), value: -140 },
  { label: d("Mar"), value: 210 },
  { label: d("Abr"), value: -60 },
  { label: d("May"), value: 480 },
  { label: d("Jun"), value: 390 },
]))

const channels = localized(() => ([
  { label: d("Orgánico"), value: 4200 },
  { label: d("Directo"), value: 2600 },
  { label: d("Referidos"), value: 1500 },
  { label: d("Redes"), value: 900 },
]))

const money = (v) => `${v < 0 ? '-' : ''}US$${Math.abs(v)}`

const behaviors = localized(() => ([
  [d("Una sola luz"), d("Un solo dato está encendido: el que apuntás con el mouse o con las flechas. Al soltar, la luz vuelve a `highlight` (por defecto, el último).")],
  [d("El rastro"), d("En la línea, el trazo se apaga hacia el pasado y se enciende hasta el dato activo, donde brilla un punto con un haz que baja hasta el eje.")],
  [d("Las barras"), d("Solo la activa se enciende; las vecinas reciben un reflejo tenue en la punta. Los valores negativos crecen hacia abajo desde la línea del cero.")],
  [d("Teclado"), d("Tab enfoca el gráfico. Flechas, Inicio y Fin mueven la luz y Escape la devuelve. La lectura de arriba se anuncia sola (\"Vie: 2.260\").")],
  [d("Accesibilidad"), d("El área de dibujo es una imagen con un resumen en palabras (\"De Lun a Dom… Máximo: 2.480 en Dom\"). `label` le pone nombre al gráfico.")],
  [d("Pocos o ningún dato"), d("Con un solo dato queda un punto en el medio; con todos en cero, una línea plana; con la lista vacía, el texto \"Sin datos\". Nunca da error ni deja un hueco sin explicar.")],
  [d("La dona"), d("El arco activo es el que apuntás con el mouse, el foco o una fila de la leyenda; por defecto, el mayor. Los demás son aros apagados. La leyenda es una lista de texto, así que los lectores de pantalla la leen completa.")],
  [d("Sin dependencias"), d("Está dibujado con SVG y cuentas propias (`chartMath.js`). No trae ninguna librería de gráficos.")],
]))

export default function Graficos() {
  return (
    <>
      <PageHeader
        title={d("Gráficos")}
        stamp={{ version: 'v1', name: 'graficos', file: 'src/ui/ (Charts.jsx + charts.css + chartMath.js)', source: chartsSource }}
      >{d("Datos dibujados con luz: lo activo brilla y el resto espera. Línea, barras y dona, sin ninguna librería de gráficos.")}</PageHeader>

      <Section n="01" title={d("Línea")} note={d("Pasá el mouse o usá las flechas: la luz sigue al dato.")} layout="stack"
        code={'<LineChart\n  label="Visitas de la semana"\n  data={[{ label: \'Lun\', value: 1240 }, { label: \'Mar\', value: 1580 } /* … */]}\n/>'}
      >
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <LineChart label={d("Visitas de la semana")} data={visits()} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Barras")} note={d("Con muchos datos, el eje muestra algunas etiquetas y siempre la del dato encendido.")} layout="stack"
        code={'<BarChart label="Altas por mes" data={months} highlight={6} format={(v) => v + " altas"} />'}
      >
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <BarChart label={d("Altas por mes")} data={months()} highlight={6} format={(v) => `${v} altas`} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Con valores negativos")} note={d("La línea del cero reparte el espacio: lo negativo baja.")} layout="stack"
        code={'<BarChart label="Balance por mes" data={balance} format={(v) => "US$" + v} />'}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-3xl gap-10 md:grid-cols-2">
            <BarChart label={d("Balance por mes (barras)")} data={balance()} highlight={1} format={money} />
            <LineChart label={d("Balance por mes (línea)")} data={balance()} highlight={1} format={money} />
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("Dona")} note={d("El arco encendido es el activo; la leyenda también lo enciende.")} layout="stack"
        code={'<DonutChart label="Visitas por canal" data={channels} />'}
      >
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <DonutChart label={d("Visitas por canal")} data={channels()} />
          </div>
        </Preview>
      </Section>

      <Section n="05" title={d("Un dato, ceros y sin datos")} layout="stack"
        code={'<LineChart label="Hoy" data={[{ label: \'Hoy\', value: 42 }]} />\n<BarChart label="Sin actividad" data={[]} />'}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-3xl gap-8 md:grid-cols-2">
            <LineChart label={d("Un solo dato")} height={110} data={[{ label: d("Hoy"), value: 42 }]} />
            <BarChart label={d("Todo en cero")} height={110} data={[{ label: 'L', value: 0 }, { label: 'M', value: 0 }, { label: 'X', value: 0 }]} />
            <BarChart label={d("Sin datos")} height={110} data={[]} />
            <DonutChart label={d("Dona sin datos")} height={110} data={[{ label: 'A', value: 0 }]} />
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
