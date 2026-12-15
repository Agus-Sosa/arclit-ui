import { useState } from 'react'
import Pagination from '../../nav/pagination/Pagination.jsx'
// El hash del sello es el de los dos archivos del paquete de la paginación, uno detrás del otro.
import paginationCode from '../../nav/pagination/Pagination.jsx?raw'
import paginationStyles from '../../nav/pagination/pagination.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const paginationSource = paginationCode + paginationStyles

const behaviors = localized(() => ([
  [d("La actual"), d("Es la única encendida: lleva el relleno y el arco de un botón seleccionado y declara aria-current=\"page\". Las demás son botones apagados.")],
  [d("Qué muestra"), d("Siempre la primera, la última, la actual y las de cada lado (con `siblings`). Los huecos se resumen con \"…\", salvo que falte una sola página: entonces se muestra ella.")],
  [d("Los extremos"), d("Las flechas llevan a la página anterior y a la siguiente, y se apagan en la primera y en la última.")],
  [d("Accesibilidad"), d("Es un <nav> con una lista; cada botón dice a qué página lleva (\"Ir a la página 4\").")],
  [d("Qué hace"), d("Solo avisa a qué página querés ir con `onChange`: quien la usa carga los datos de esa página.")],
]))

export default function Paginacion() {
  const [page, setPage] = useState(5)
  const [short, setShort] = useState(2)

  return (
    <>
      <PageHeader
        title={d("Paginación")}
        stamp={{ version: 'v1', name: d("paginación"), file: 'src/nav/pagination/ (Pagination.jsx + pagination.css)', source: paginationSource }}
      >{d("Para moverse entre las páginas de una lista larga. La página donde estás es la encendida.")}</PageHeader>

      <Section n="01" title={d("Muchas páginas")} note={d("Con 20 páginas, los huecos se resumen.")} layout="stack"
        code={`<Pagination page={page} pageCount={20} onChange={setPage} />`}
      >
        <Preview className="flex-col gap-5 py-12">
          <Pagination page={page} pageCount={20} onChange={setPage} />
          <p className="font-mono text-xs text-muted" aria-live="polite">{d("página")} {page} {d("de 20")}</p>
        </Preview>
      </Section>

      <Section n="02" title={d("Pocas páginas")} layout="stack"
        code={`<Pagination page={short} pageCount={4} onChange={setShort} label="Paginación corta" />`}
      >
        <Preview className="py-12">
          <Pagination page={short} pageCount={4} onChange={setShort} label={d("Paginación corta")} />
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
