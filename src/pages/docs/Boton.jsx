import { useState } from 'react'
import { Bell, ChevronRight, Copy, Plus, Printer, SlidersHorizontal, Trash2 } from 'lucide-react'
import { Button } from '../../ui.jsx'
import buttonSource from '../../ui/Button.jsx?raw'
import { Cell, PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const filters = localized(() => ([
  { id: 'todos', label: d("Todos") },
  { id: 'pendientes', label: d("Pendientes") },
  { id: 'cobrados', label: d("Cobrados") },
]))

export default function Boton() {
  const [filter, setFilter] = useState('todos')

  return (
    <>
      <PageHeader title={d("Botón")} stamp={{ version: 'v1', name: d("botón"), file: 'src/ui/Button.jsx', source: buttonSource }}>{d("Se ve apagado y se enciende al pasar el mouse. La luz significa “activo o importante”: lo secundario queda sin luz.")}</PageHeader>

      <Section n="01" title={d("Circular")} note={d("Pasá el mouse o usá Tab. Los de solo ícono llevan aria-label.")}
        code={`// el ícono va adentro (<Bell size={22} />) y lleva aria-label
<Button shape="circle">                  // reposo
<Button shape="circle" variant="off">    // apagado
<Button shape="circle" selected>         // seleccionado
<Button shape="circle" disabled>         // deshabilitado`}
      >
        <Cell label={d("Apagado")}>
          <Button variant="off" shape="circle" aria-label={d("Notificaciones")}>
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label={d("Reposo")}>
          <Button shape="circle" aria-label={d("Notificaciones")}>
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label={d("Hover")}>
          <Button shape="circle" state="hover" aria-label={d("Notificaciones")}>
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label={d("Presionado")}>
          <Button shape="circle" state="pressed" aria-label={d("Notificaciones")}>
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label={d("Seleccionado")}>
          <Button shape="circle" selected aria-label={d("Notificaciones")}>
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label={d("Foco (Tab)")}>
          <Button shape="circle" state="focus" aria-label={d("Notificaciones")}>
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label={d("Deshabilitado")}>
          <Button shape="circle" disabled aria-label={d("Notificaciones")}>
            <Bell size={22} />
          </Button>
        </Cell>
      </Section>

      <Section n="02" title={d("Píldora con texto")}
        code={`<Button>Cobrar</Button>
<Button selected>Cobrar</Button>
<Button variant="off">Cancelar</Button>
<Button variant="ghost">Ver detalle</Button>
<Button><Plus size={18} /> Nuevo ticket</Button>`}
      >
        <Cell label={d("Primario")}>
          <Button>{d("Cobrar")}</Button>
        </Cell>
        <Cell label={d("Seleccionado")}>
          <Button selected>{d("Cobrar")}</Button>
        </Cell>
        <Cell label={d("Foco (Tab)")}>
          <Button state="focus">{d("Cobrar")}</Button>
        </Cell>
        <Cell label={d("Secundario con foco")}>
          <Button variant="off" state="focus">{d("Cancelar")}</Button>
        </Cell>
        <Cell label={d("Con ícono")}>
          <Button>
            <Plus size={18} />{d("Nuevo ticket")}</Button>
        </Cell>
        <Cell label={d("Secundario")}>
          <Button variant="off">{d("Cancelar")}</Button>
        </Cell>
        <Cell label={d("Fantasma")}>
          <Button variant="ghost">{d("Ver detalle")}<ChevronRight size={16} />
          </Button>
        </Cell>
      </Section>

      <Section n="03" title={d("Cuadrado redondeado")} note={d("Para barras de herramientas.")}
        code={`// el ícono va adentro (<Printer size={20} />) y lleva aria-label
<Button shape="square" selected>         // seleccionado
<Button shape="square">                  // activo
<Button shape="square" variant="off">    // apagado`}
      >
        <Cell label={d("Seleccionado")}>
          <Button shape="square" selected aria-label={d("Imprimir")}>
            <Printer size={20} />
          </Button>
        </Cell>
        <Cell label={d("Activo")}>
          <Button shape="square" aria-label={d("Copiar")}>
            <Copy size={20} />
          </Button>
        </Cell>
        <Cell label={d("Apagado")}>
          <Button variant="off" shape="square" aria-label={d("Borrar")}>
            <Trash2 size={20} />
          </Button>
        </Cell>
        <Cell label={d("Ajustes")}>
          <Button shape="circle" aria-label={d("Ajustes")}>
            <SlidersHorizontal size={22} />
          </Button>
        </Cell>
      </Section>

      <Section n="04" title={d("Segmentado")} note={d("Botones sueltos, con 12 px de aire. Probalo.")} layout="stack"
        code={`<div role="group" aria-label="Filtro de tickets" className="flex gap-3">
  {filters.map((f) => (
    <Button
      key={f.id}
      size="sm"
      variant={filter === f.id ? 'glow' : 'off'}
      selected={filter === f.id}
      onClick={() => setFilter(f.id)}
    >
      {f.label}
    </Button>
  ))}
</div>`}
      >
        <Preview>
        <div role="group" aria-label={d("Filtro de tickets")} className="flex flex-wrap justify-center gap-3">
          {filters().map((f) => (
            <Button
              key={f.id}
              variant={filter === f.id ? 'glow' : 'off'}
              selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              size="sm"
            >
              {f.label}
            </Button>
          ))}
        </div>
        </Preview>
      </Section>
    </>
  )
}
