import { useState } from 'react'
import { Badge, Table } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete de la tabla, uno detrás del otro.
import tableCode from '../../ui/Table.jsx?raw'
import tableStyles from '../../ui/table.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

const tableSource = tableCode + tableStyles

const money = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })

const products = [
  { id: 1, name: 'Café con leche', category: 'Bebidas', stock: 48, price: 3200 },
  { id: 2, name: 'Medialuna', category: 'Panadería', stock: 120, price: 1100 },
  { id: 3, name: 'Tostado de jamón y queso', category: 'Comidas', stock: 0, price: 5400 },
  { id: 4, name: 'Jugo de naranja', category: 'Bebidas', stock: 22, price: 3800 },
  { id: 5, name: 'Alfajor de maicena', category: 'Panadería', stock: 9, price: 1500 },
  { id: 6, name: 'Agua mineral', category: 'Bebidas', stock: 64, price: 1900 },
]

const columns = [
  { key: 'name', label: 'Producto', sortable: true },
  { key: 'category', label: 'Categoría', sortable: true },
  { key: 'stock', label: 'Stock', sortable: true, align: 'right', render: (row) => (row.stock === 0 ? <Badge>Agotado</Badge> : row.stock) },
  { key: 'price', label: 'Precio', sortable: true, align: 'right', render: (row) => money.format(row.price) },
]

const behaviors = [
  ['Ordenar', 'Tocá el título de una columna: un clic ordena de menor a mayor, otro de mayor a menor y un tercero la deja como estaba. Las flechitas se encienden según el sentido, y la columna declara aria-sort.'],
  ['Elegir filas', 'Con `selectable` aparece una columna de casillas, con una "elegir todas" arriba que queda indeterminada si hay algunas. Las filas elegidas se encienden y llevan el riel de luz.'],
  ['La luz de cada fila', 'Al pasar el mouse por una fila, se enciende un riel de 2 px a la izquierda y un velo claro; en la elegida, el riel y el relleno quedan encendidos.'],
  ['Muchas columnas', 'La tabla se desplaza hacia los costados sin romper la página, y se puede recorrer con el teclado (la región recibe el foco con Tab).'],
  ['Datos', 'Cada fila necesita un `id` (o pasá `getId`). Una columna puede traer `render` para mostrar algo propio (una insignia, un botón…) y `sortValue` si lo que se muestra no es lo que se ordena.'],
  ['Vacía', 'Sin filas, muestra un mensaje (se cambia con `empty`).'],
]

export default function Tabla() {
  const [selected, setSelected] = useState(() => new Set([2]))

  return (
    <>
      <PageHeader
        title="Tabla"
        stamp={{ version: 'v1', name: 'tabla', file: 'src/ui/ (Table.jsx + table.css)', source: tableSource }}
      >
        Filas y columnas de datos. Se ordena tocando un título, se eligen filas con casillas, y la luz marca la
        elegida.
      </PageHeader>

      <Section n="01" title="Ordenable" note="Tocá los títulos de las columnas." layout="stack"
        code={`const columns = [
  { key: 'name', label: 'Producto', sortable: true },
  { key: 'price', label: 'Precio', sortable: true, align: 'right' },
]

<Table
  label="Productos"
  caption="Productos del local, con su stock y su precio"
  columns={columns}
  rows={products}
  defaultSort={{ key: 'name', dir: 'asc' }}
/>`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-2xl">
            <Table label="Productos" caption="Productos del local, con su stock y su precio" columns={columns} rows={products} defaultSort={{ key: 'name', dir: 'asc' }} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title="Con selección" note={`${selected.size} elegida${selected.size === 1 ? '' : 's'}`} layout="stack"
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
            <Table label="Productos para elegir" columns={columns} rows={products} selectable selected={selected} onSelectedChange={setSelected} />
          </div>
        </Preview>
      </Section>

      <Section n="03" title="Vacía" layout="stack"
        code={`<Table
  label="Sin productos"
  columns={columns}
  rows={[]}
  empty="Todavía no cargaste ningún producto."
/>`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-2xl">
            <Table label="Sin productos" columns={columns} rows={[]} empty="Todavía no cargaste ningún producto." />
          </div>
        </Preview>
      </Section>

      <Section n="04" title="Cómo se comporta" layout="stack">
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
