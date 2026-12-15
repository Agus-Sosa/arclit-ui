import { useState } from 'react'
import { Button, Combobox } from '../../ui.jsx'
import comboboxCode from '../../ui/Combobox.jsx?raw'
import comboboxStyles from '../../ui/combobox.css?raw'
import plainCode from '../../ui/plain.js?raw'
import placementCode from '../../ui/placement.js?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

// El hash del sello es el de los cuatro archivos del paquete, uno detrás del otro.
const comboboxSource = comboboxCode + comboboxStyles + plainCode + placementCode

const genres = localized(() => ([
  { value: 'accion', label: d("Acción") },
  { value: 'animacion', label: d("Animación") },
  { value: 'aventura', label: d("Aventura") },
  { value: 'ciencia', label: d("Ciencia ficción") },
  { value: 'comedia', label: d("Comedia") },
  { value: 'documental', label: d("Documental") },
  { value: 'drama', label: d("Drama") },
  { value: 'musical', label: d("Musical"), disabled: true },
  { value: 'terror', label: d("Terror") },
]))

const behaviors = localized(() => ([
  [d("Las letras que coinciden"), d("Al escribir, las letras que coinciden con la búsqueda se encienden y el resto del nombre se apaga. Busca sin tildes ni mayúsculas: \"accion\" encuentra \"Acción\".")],
  [d("La mejor coincidencia"), d("La luz se queda en la primera opción que se puede elegir, así que escribir y apretar Enter alcanza. Las que empiezan igual que la búsqueda van primero.")],
  [d("La elegida"), d("La opción elegida deja un punto encendido en la lista, y el campo muestra su nombre.")],
  [d("Teclado"), d("Las flechas mueven la luz (dan la vuelta); Ctrl + Inicio y Ctrl + Fin van a los extremos; Enter elige; Escape cierra y deja el valor como estaba; Tab también cierra. Al cerrar sin elegir, el campo vuelve a mostrar lo elegido.")],
  [d("Sin coincidencias"), d("Si nada coincide, la lista lo dice (`emptyText`, por defecto \"Sin coincidencias\") en vez de quedar vacía.")],
  [d("Dónde se abre"), d("Debajo del campo. Si abajo no hay lugar y arriba sí, se abre hacia arriba.")],
  [d("En un formulario"), d("Con `name`, el valor elegido viaja también en el formulario.")],
  [d("Controlado"), d("Con `value` lo manejás vos desde afuera: el campo siempre refleja ese valor.")],
]))

export default function CampoConBusqueda() {
  const [value, setValue] = useState('drama')
  const [sent, setSent] = useState('')

  return (
    <>
      <PageHeader
        title={d("Campo con búsqueda")}
        stamp={{ version: 'v1', name: 'campo-con-busqueda', file: 'src/ui/ (Combobox.jsx + combobox.css + plain.js + placement.js)', source: comboboxSource }}
      >{d("Un campo que filtra sus opciones mientras escribís. Las letras que coinciden se encienden.")}</PageHeader>

      <Section n="01" title={d("Básico")} note={d("Probá escribir «accion», «ci» o «zzz».")} layout="stack"
        code={'<Combobox label="Género" options={genres} placeholder="Escribí para buscar" />'}
      >
        <Preview className="py-12">
          <div className="w-full max-w-sm">
            <Combobox label={d("Género")} options={genres()} placeholder={d("Escribí para buscar")} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Controlado")} note={d("El campo refleja lo que vos le decís.")} layout="stack"
        code={'const [value, setValue] = useState(\'drama\')\n<Combobox label="Género" options={genres} value={value} onChange={setValue} />'}
      >
        <Preview className="py-12">
          <div className="grid w-full max-w-sm gap-4">
            <Combobox label={d("Género")} options={genres()} value={value} onChange={setValue} />
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="off" size="xs" onClick={() => setValue('terror')}>{d("Poner «Terror» desde afuera")}</Button>
              <span className="text-sm text-muted" role="status">{d("Valor:")} {value ?? 'ninguno'}
              </span>
            </div>
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("En un formulario")} note={d("Con `name`, el valor viaja con el formulario.")} layout="stack"
        code={'<form onSubmit={…}>\n  <Combobox label="Género" name="genre" options={genres} />\n  <Button type="submit">Enviar</Button>\n</form>'}
      >
        <Preview className="py-12">
          <form
            className="grid w-full max-w-sm gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(new FormData(e.currentTarget).get('genre') || d("(vacío)"))
            }}
          >
            <Combobox label={d("Género")} name="genre" options={genres()} />
            <div className="flex items-center gap-3">
              <Button type="submit">{d("Enviar")}</Button>
              <span className="text-sm text-muted" role="status">
                {sent ? `Se envió: ${sent}` : d("Todavía no se envió.")}
              </span>
            </div>
          </form>
        </Preview>
      </Section>

      <Section n="04" title={d("Cómo se comporta")} layout="stack">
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
