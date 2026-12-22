import { useState } from 'react'
import { Archive, Ellipsis, SlidersHorizontal } from 'lucide-react'
import { Badge, Button, Table } from '../../ui.jsx'
// El hash del sello es el de los archivos del paquete de la tabla, uno detrás del otro.
import tableCode from '../../ui/Table.jsx?raw'
import tableStyles from '../../ui/table.css?raw'
import tableRules from '../../ui/tableRules.js?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const tableSource = tableCode + tableStyles + tableRules

const money = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })

const products = localized(() => ([
  { id: 1, name: d("Café con leche"), category: d("Bebidas"), stock: 48, price: 3200 },
  { id: 2, name: d("Medialuna"), category: d("Panadería"), stock: 120, price: 1100 },
  { id: 3, name: d("Tostado de jamón y queso"), category: d("Comidas"), stock: 0, price: 5400 },
  { id: 4, name: d("Jugo de naranja"), category: d("Bebidas"), stock: 22, price: 3800 },
  { id: 5, name: d("Alfajor de maicena"), category: d("Panadería"), stock: 9, price: 1500 },
  { id: 6, name: d("Agua mineral"), category: d("Bebidas"), stock: 64, price: 1900 },
]))

const moreProducts = localized(() => ([
  ...products(),
  { id: 7, name: d("Submarino"), category: d("Bebidas"), stock: 31, price: 4100 },
  { id: 8, name: d("Brownie"), category: d("Panadería"), stock: 14, price: 2300 },
  { id: 9, name: d("Ensalada de la casa"), category: d("Comidas"), stock: 6, price: 6200 },
  { id: 10, name: d("Té en hebras"), category: d("Bebidas"), stock: 40, price: 2600 },
  { id: 11, name: d("Pan de campo"), category: d("Panadería"), stock: 18, price: 2900 },
  { id: 12, name: d("Sándwich de milanesa"), category: d("Comidas"), stock: 11, price: 7300 },
]))

const columns = localized(() => ([
  { key: 'name', label: d("Producto"), sortable: true },
  { key: 'category', label: d("Categoría"), sortable: true },
  { key: 'stock', label: d("Stock"), sortable: true, align: 'right', meter: true, render: (row) => (row.stock === 0 ? <Badge>{d("Agotado")}</Badge> : row.stock) },
  { key: 'price', label: d("Precio"), sortable: true, align: 'right', render: (row) => money.format(row.price) },
]))

const behaviors = localized(() => ([
  [d("Ordenar"), d("Tocá el título de una columna: un clic ordena de menor a mayor, otro de mayor a menor y un tercero la deja como estaba. La columna se enciende y las filas viajan a su lugar nuevo. Las tres líneas del título crecen o se achican según el sentido, y la columna declara aria-sort.")],
  [d("Elegir filas"), d("Con `selectable` aparece una columna de casillas, con una \"elegir todas\" arriba que queda indeterminada si hay algunas. Las filas elegidas se encienden.")],
  [d("La luz de cada fila"), d("Al pasar el mouse se enciende la línea de abajo de la fila. Las elegidas se encienden enteras, y si están seguidas se unen en un solo bloque.")],
  [d("Cantidades"), d("Con `meter` en una columna, cada número lleva debajo una línea de luz tan larga como su valor, comparado con el más grande de la columna. Con `meter: 100` se compara con ese número. Es un adorno: el lector de pantalla lee solo el número.")],
  [d("Muchas columnas"), d("La tabla se desplaza hacia los costados sin romper la página, y se puede recorrer con el teclado (la región recibe el foco con Tab).")],
  [d("Datos"), d("Cada fila necesita un `id` (o pasá `getId`). Una columna puede traer `render` para mostrar algo propio (una insignia, un botón…) y `sortValue` si lo que se muestra no es lo que se ordena.")],
  [d("Barra y pie"), d("Con `title` (y `description`) la tabla lleva una barra arriba; `toolbar` pone botones a su derecha y `footer` agrega un pie, por ejemplo con el total.")],
  [d("Buscar"), d("Con `search` la barra lleva un buscador que filtra mirando todas las columnas, sin importar mayúsculas ni tildes. Si una columna muestra algo distinto de lo que contiene, `searchValue` dice qué buscar. Sin resultados, lo avisa.")],
  [d("Paginar"), d("Con `pageSize` la tabla muestra esa cantidad de filas, y el pie dice \"1–5 de 12\" y suma los botones para pasar de página. Al buscar u ordenar vuelve a la primera. Con `footer` el texto de la izquierda lo ponés vos.")],
  [d("Acciones sobre lo elegido"), d("Con `bulkActions` (botones, o una función que recibe los ids), al elegir filas la barra se enciende y pasa a decir cuántas hay elegidas, con esos botones y una cruz para soltarlas. La elección se mantiene al cambiar de página.")],
  [d("Qué se destaca"), d("La columna principal (la primera, o la que lleve `primary`) va en blanco; el resto de las celdas se atenúa. `density=\"compact\"` achica el alto de las filas.")],
  [d("Acciones por fila"), d("Con `rowActions` aparece una última columna cuyos botones se ven al pasar el mouse por la fila o al enfocarla con el teclado.")],
  [d("Vacía"), d("Sin filas, muestra un mensaje (se cambia con `empty`).")],
]))

export default function Tabla() {
  const [selected, setSelected] = useState(() => new Set([2, 3]))
  const [chosen, setChosen] = useState(() => new Set())

  return (
    <>
      <PageHeader
        title={d("Tabla")}
        stamp={{ version: 'v2', name: 'tabla', file: 'src/ui/ (Table.jsx + table.css + tableRules.js)', source: tableSource }}
      >{d("Filas y columnas de datos. Se ordena tocando un título, se eligen filas con casillas, y la luz marca la elegida.")}</PageHeader>

      <Section n="01" title={d("Ordenable")} note={d("Tocá los títulos de las columnas.")} layout="stack"
        code={`const columns = [
  { key: 'name', label: 'Producto', sortable: true },
  { key: 'stock', label: 'Stock', sortable: true, align: 'right', meter: true },
  { key: 'price', label: 'Precio', sortable: true, align: 'right' },
]

<Table
  label="Productos"
  caption="Productos del local, con su stock y su precio"
  columns={columns}
  rows={products}
  defaultSort={{ key: 'stock', dir: 'desc' }}
/>`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-2xl">
            <Table label={d("Productos")} caption={d("Productos del local, con su stock y su precio")} columns={columns()} rows={products()} defaultSort={{ key: 'stock', dir: 'desc' }} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Con selección")} note={`${selected.size} elegida${selected.size === 1 ? '' : 's'}`} layout="stack"
        code={`<Table
  label="Productos para elegir"
  columns={columns}
  rows={products}
  selectable
  selected={selected}
  onSelectedChange={setSelected}
/>`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-2xl">
            <Table label={d("Productos para elegir")} columns={columns()} rows={products()} selectable selected={selected} onSelectedChange={setSelected} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Vacía")} layout="stack"
        code={`<Table
  label="Sin productos"
  columns={columns}
  rows={[]}
  empty="Todavía no cargaste ningún producto."
/>`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-2xl">
            <Table label={d("Sin productos")} columns={columns()} rows={[]} empty={d("Todavía no cargaste ningún producto.")} />
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("Con barra y acciones")} note={d("Pasá el mouse por una fila.")} layout="stack"
        code={`<Table
  label="Productos"
  title="Productos"
  description="Ordenados por nombre"
  toolbar={<Button variant="off" shape="rect" size="sm">Filtros</Button>}
  columns={columns}
  rows={products}
  rowActions={(row) => <Button variant="ghost" shape="circle" size="xs" aria-label={'Más acciones de ' + row.name}>…</Button>}
  footer="Mostrando 6 de 6 productos"
/>`}
      >
        <Preview className="py-10">
          <div className="w-full">
            <Table
              label={d("Productos con barra")}
              title={d("Productos")}
              description={d("Ordenados por nombre")}
              toolbar={
                <Button variant="off" shape="rect" size="sm">
                  <SlidersHorizontal size={15} />{d("Filtros")}</Button>
              }
              columns={columns()}
              rows={products()}
              rowActions={(row) => (
                <Button variant="ghost" shape="circle" size="xs" aria-label={`Más acciones de ${row.name}`}>
                  <Ellipsis size={16} />
                </Button>
              )}
              footer={d("Mostrando 6 de 6 productos")}
            />
          </div>
        </Preview>
      </Section>

      <Section n="05" title={d("Buscar, elegir y paginar")} note={d("Probá escribir, elegir filas o pasar de página.")} layout="stack"
        code={`<Table
  label="Carta"
  title="Carta"
  search="Buscar producto…"
  selectable
  selected={chosen}
  onSelectedChange={setChosen}
  bulkActions={<Button variant="off" shape="rect" size="sm">Archivar</Button>}
  pageSize={5}
  columns={columns}
  rows={products}
/>`}
      >
        <Preview className="py-10">
          <div className="w-full">
            <Table
              label={d("Carta")}
              title={d("Carta")}
              description={d("Doce productos")}
              search={d("Buscar producto…")}
              selectable
              selected={chosen}
              onSelectedChange={setChosen}
              bulkActions={
                <Button variant="off" shape="rect" size="sm">
                  <Archive size={15} />{d("Archivar")}</Button>
              }
              pageSize={5}
              columns={columns()}
              rows={moreProducts()}
            />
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
