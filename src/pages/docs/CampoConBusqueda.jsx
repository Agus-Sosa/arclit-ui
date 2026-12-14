import { useState } from 'react'
import { Button, Combobox } from '../../ui.jsx'
import comboboxCode from '../../ui/Combobox.jsx?raw'
import comboboxStyles from '../../ui/combobox.css?raw'
import plainCode from '../../ui/plain.js?raw'
import placementCode from '../../ui/placement.js?raw'
import { PageHeader, Preview, Section } from './parts.jsx'

// El hash del sello es el de los cuatro archivos del paquete, uno detrás del otro.
const comboboxSource = comboboxCode + comboboxStyles + plainCode + placementCode

const genres = [
  { value: 'accion', label: 'Acción' },
  { value: 'animacion', label: 'Animación' },
  { value: 'aventura', label: 'Aventura' },
  { value: 'ciencia', label: 'Ciencia ficción' },
  { value: 'comedia', label: 'Comedia' },
  { value: 'documental', label: 'Documental' },
  { value: 'drama', label: 'Drama' },
  { value: 'musical', label: 'Musical', disabled: true },
  { value: 'terror', label: 'Terror' },
]

const behaviors = [
  ['Las letras que coinciden', 'Al escribir, las letras que coinciden con la búsqueda se encienden y el resto del nombre se apaga. Busca sin tildes ni mayúsculas: "accion" encuentra "Acción".'],
  ['La mejor coincidencia', 'La luz se queda en la primera opción que se puede elegir, así que escribir y apretar Enter alcanza. Las que empiezan igual que la búsqueda van primero.'],
  ['La elegida', 'La opción elegida deja un punto encendido en la lista, y el campo muestra su nombre.'],
  ['Teclado', 'Las flechas mueven la luz (dan la vuelta); Ctrl + Inicio y Ctrl + Fin van a los extremos; Enter elige; Escape cierra y deja el valor como estaba; Tab también cierra. Al cerrar sin elegir, el campo vuelve a mostrar lo elegido.'],
  ['Sin coincidencias', 'Si nada coincide, la lista lo dice (`emptyText`, por defecto "Sin coincidencias") en vez de quedar vacía.'],
  ['Dónde se abre', 'Debajo del campo. Si abajo no hay lugar y arriba sí, se abre hacia arriba.'],
  ['En un formulario', 'Con `name`, el valor elegido viaja también en el formulario.'],
  ['Controlado', 'Con `value` lo manejás vos desde afuera: el campo siempre refleja ese valor.'],
]

export default function CampoConBusqueda() {
  const [value, setValue] = useState('drama')
  const [sent, setSent] = useState('')

  return (
    <>
      <PageHeader
        title="Campo con búsqueda"
        stamp={{ version: 'v1', name: 'campo-con-busqueda', file: 'src/ui/ (Combobox.jsx + combobox.css + plain.js + placement.js)', source: comboboxSource }}
      >
        Un campo que filtra sus opciones mientras escribís. Las letras que coinciden se encienden.
      </PageHeader>

      <Section n="01" title="Básico" note="Probá escribir «accion», «ci» o «zzz»." layout="stack"
        code={'<Combobox label="Género" options={genres} placeholder="Escribí para buscar" />'}
      >
        <Preview className="py-12">
          <div className="w-full max-w-sm">
            <Combobox label="Género" options={genres} placeholder="Escribí para buscar" />
          </div>
        </Preview>
      </Section>

      <Section n="02" title="Controlado" note="El campo refleja lo que vos le decís." layout="stack"
        code={'const [value, setValue] = useState(\'drama\')\n<Combobox label="Género" options={genres} value={value} onChange={setValue} />'}
      >
        <Preview className="py-12">
          <div className="grid w-full max-w-sm gap-4">
            <Combobox label="Género" options={genres} value={value} onChange={setValue} />
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="off" size="xs" onClick={() => setValue('terror')}>
                Poner «Terror» desde afuera
              </Button>
              <span className="text-sm text-muted" role="status">
                Valor: {value ?? 'ninguno'}
              </span>
            </div>
          </div>
        </Preview>
      </Section>

      <Section n="03" title="En un formulario" note="Con `name`, el valor viaja con el formulario." layout="stack"
        code={'<form onSubmit={…}>\n  <Combobox label="Género" name="genre" options={genres} />\n  <Button type="submit">Enviar</Button>\n</form>'}
      >
        <Preview className="py-12">
          <form
            className="grid w-full max-w-sm gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(new FormData(e.currentTarget).get('genre') || '(vacío)')
            }}
          >
            <Combobox label="Género" name="genre" options={genres} />
            <div className="flex items-center gap-3">
              <Button type="submit">Enviar</Button>
              <span className="text-sm text-muted" role="status">
                {sent ? `Se envió: ${sent}` : 'Todavía no se envió.'}
              </span>
            </div>
          </form>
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
