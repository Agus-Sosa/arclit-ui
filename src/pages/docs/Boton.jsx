import { useState } from 'react'
import { Bell, ChevronRight, Copy, Plus, Printer, SlidersHorizontal, Trash2 } from 'lucide-react'
import { Button } from '../../ui.jsx'
import buttonSource from '../../ui/Button.jsx?raw'
import { Cell, PageHeader, Preview, Section } from './parts.jsx'

const filters = [
  { id: 'todos', label: 'Todos' },
  { id: 'pendientes', label: 'Pendientes' },
  { id: 'cobrados', label: 'Cobrados' },
]

export default function Boton() {
  const [filter, setFilter] = useState('todos')

  return (
    <>
      <PageHeader title="Botón" stamp={{ version: 'v1', name: 'botón', file: 'src/ui/Button.jsx', source: buttonSource }}>
        Se ve apagado y se enciende al pasar el mouse. La luz significa “activo o importante”: lo secundario
        queda sin luz.
      </PageHeader>

      <Section n="01" title="Circular" note="Pasá el mouse o usá Tab. Los de solo ícono llevan aria-label.">
        <Cell label="Apagado">
          <Button variant="off" shape="circle" aria-label="Notificaciones">
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label="Reposo">
          <Button shape="circle" aria-label="Notificaciones">
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label="Hover">
          <Button shape="circle" state="hover" aria-label="Notificaciones">
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label="Presionado">
          <Button shape="circle" state="pressed" aria-label="Notificaciones">
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label="Seleccionado">
          <Button shape="circle" selected aria-label="Notificaciones">
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label="Foco (Tab)">
          <Button shape="circle" state="focus" aria-label="Notificaciones">
            <Bell size={22} />
          </Button>
        </Cell>
        <Cell label="Deshabilitado">
          <Button shape="circle" disabled aria-label="Notificaciones">
            <Bell size={22} />
          </Button>
        </Cell>
      </Section>

      <Section n="02" title="Píldora con texto">
        <Cell label="Primario">
          <Button>Cobrar</Button>
        </Cell>
        <Cell label="Seleccionado">
          <Button selected>Cobrar</Button>
        </Cell>
        <Cell label="Foco (Tab)">
          <Button state="focus">Cobrar</Button>
        </Cell>
        <Cell label="Secundario con foco">
          <Button variant="off" state="focus">
            Cancelar
          </Button>
        </Cell>
        <Cell label="Con ícono">
          <Button>
            <Plus size={18} />
            Nuevo ticket
          </Button>
        </Cell>
        <Cell label="Secundario">
          <Button variant="off">Cancelar</Button>
        </Cell>
        <Cell label="Fantasma">
          <Button variant="ghost">
            Ver detalle
            <ChevronRight size={16} />
          </Button>
        </Cell>
      </Section>

      <Section n="03" title="Cuadrado redondeado" note="Para barras de herramientas.">
        <Cell label="Seleccionado">
          <Button shape="square" selected aria-label="Imprimir">
            <Printer size={20} />
          </Button>
        </Cell>
        <Cell label="Activo">
          <Button shape="square" aria-label="Copiar">
            <Copy size={20} />
          </Button>
        </Cell>
        <Cell label="Apagado">
          <Button variant="off" shape="square" aria-label="Borrar">
            <Trash2 size={20} />
          </Button>
        </Cell>
        <Cell label="Ajustes">
          <Button shape="circle" aria-label="Ajustes">
            <SlidersHorizontal size={22} />
          </Button>
        </Cell>
      </Section>

      <Section n="04" title="Segmentado" note="Botones sueltos, con 12 px de aire. Probalo." layout="stack">
        <Preview>
        <div role="group" aria-label="Filtro de tickets" className="flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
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
