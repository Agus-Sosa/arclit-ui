import { BarChart, DonutChart, LineChart } from '../../ui.jsx'
import chartsCode from '../../ui/Charts.jsx?raw'
import chartsStyles from '../../ui/charts.css?raw'
import chartMath from '../../ui/chartMath.js?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

// El hash del sello es el de los tres archivos del paquete de gráficos, uno detrás del otro.
const chartsSource = chartsCode + chartsStyles + chartMath

const visits = [
  { label: 'Lun', value: 1240 },
  { label: 'Mar', value: 1580 },
  { label: 'Mié', value: 1410 },
  { label: 'Jue', value: 1920 },
  { label: 'Vie', value: 2260 },
  { label: 'Sáb', value: 1830 },
  { label: 'Dom', value: 2480 },
]

const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'].map((label, i) => ({
  label,
  value: [18, 22, 19, 27, 31, 29, 36, 34, 41, 38, 45, 52][i],
}))

const balance = [
  { label: 'Ene', value: 320 },
  { label: 'Feb', value: -140 },
  { label: 'Mar', value: 210 },
  { label: 'Abr', value: -60 },
  { label: 'May', value: 480 },
  { label: 'Jun', value: 390 },
]

const channels = [
  { label: 'Orgánico', value: 4200 },
  { label: 'Directo', value: 2600 },
  { label: 'Referidos', value: 1500 },
  { label: 'Redes', value: 900 },
]

const money = (v) => `${v < 0 ? '-' : ''}US$${Math.abs(v)}`

const behaviors = [
  ['Una sola luz', 'Un solo dato está encendido: el que apuntás con el mouse o con las flechas. Al soltar, la luz vuelve a `highlight` (por defecto, el último).'],
  ['El rastro', 'En la línea, el trazo se apaga hacia el pasado y se enciende hasta el dato activo, donde brilla un punto con un haz que baja hasta el eje.'],
  ['Las barras', 'Solo la activa se enciende; las vecinas reciben un reflejo tenue en la punta. Los valores negativos crecen hacia abajo desde la línea del cero.'],
  ['Teclado', 'Tab enfoca el gráfico. Flechas, Inicio y Fin mueven la luz y Escape la devuelve. La lectura de arriba se anuncia sola ("Vie: 2.260").'],
  ['Accesibilidad', 'El área de dibujo es una imagen con un resumen en palabras ("De Lun a Dom… Máximo: 2.480 en Dom"). `label` le pone nombre al gráfico.'],
  ['Pocos o ningún dato', 'Con un solo dato queda un punto en el medio; con todos en cero, una línea plana; con la lista vacía, el texto "Sin datos". Nunca da error ni deja un hueco sin explicar.'],
  ['La dona', 'El arco activo es el que apuntás con el mouse, el foco o una fila de la leyenda; por defecto, el mayor. Los demás son aros apagados. La leyenda es una lista de texto, así que los lectores de pantalla la leen completa.'],
  ['Sin dependencias', 'Está dibujado con SVG y cuentas propias (`chartMath.js`). No trae ninguna librería de gráficos.'],
]

export default function Graficos() {
  return (
    <>
      <PageHeader
        title="Gráficos"
        stamp={{ version: 'v1', name: 'graficos', file: 'src/ui/ (Charts.jsx + charts.css + chartMath.js)', source: chartsSource }}
      >
        Datos dibujados con luz: lo activo brilla y el resto espera. Línea, barras y dona, sin ninguna librería de gráficos.
      </PageHeader>

      <Section n="01" title="Línea" note="Pasá el mouse o usá las flechas: la luz sigue al dato." layout="stack"
        code={'<LineChart\n  label="Visitas de la semana"\n  data={[{ label: \'Lun\', value: 1240 }, { label: \'Mar\', value: 1580 } /* … */]}\n/>'}
      >
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <LineChart label="Visitas de la semana" data={visits} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title="Barras" note="Con muchos datos, el eje muestra algunas etiquetas y siempre la del dato encendido." layout="stack"
        code={'<BarChart label="Altas por mes" data={months} highlight={6} format={(v) => v + " altas"} />'}
      >
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <BarChart label="Altas por mes" data={months} highlight={6} format={(v) => `${v} altas`} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title="Con valores negativos" note="La línea del cero reparte el espacio: lo negativo baja." layout="stack"
        code={'<BarChart label="Balance por mes" data={balance} format={(v) => "US$" + v} />'}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-3xl gap-10 md:grid-cols-2">
            <BarChart label="Balance por mes (barras)" data={balance} highlight={1} format={money} />
            <LineChart label="Balance por mes (línea)" data={balance} highlight={1} format={money} />
          </div>
        </Preview>
      </Section>

      <Section n="04" title="Dona" note="El arco encendido es el activo; la leyenda también lo enciende." layout="stack"
        code={'<DonutChart label="Visitas por canal" data={channels} />'}
      >
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <DonutChart label="Visitas por canal" data={channels} />
          </div>
        </Preview>
      </Section>

      <Section n="05" title="Un dato, ceros y sin datos" layout="stack"
        code={'<LineChart label="Hoy" data={[{ label: \'Hoy\', value: 42 }]} />\n<BarChart label="Sin actividad" data={[]} />'}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-3xl gap-8 md:grid-cols-2">
            <LineChart label="Un solo dato" height={110} data={[{ label: 'Hoy', value: 42 }]} />
            <BarChart label="Todo en cero" height={110} data={[{ label: 'L', value: 0 }, { label: 'M', value: 0 }, { label: 'X', value: 0 }]} />
            <BarChart label="Sin datos" height={110} data={[]} />
            <DonutChart label="Dona sin datos" height={110} data={[{ label: 'A', value: 0 }]} />
          </div>
        </Preview>
      </Section>

      <Section n="06" title="Cómo se comporta" layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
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
