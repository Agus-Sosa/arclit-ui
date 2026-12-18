/**
 * Barra inferior: la navegación de un celular. Una píldora flotante abajo, con un ícono y un nombre por cada
 * destino. El destino actual se enciende con luz, y uno de los botones puede ser el principal: un círculo con
 * luz que sobresale por arriba (por ejemplo, "Buscar" o "Nuevo").
 *
 * No depende de ningún router: cada ítem avisa con `onChange` y quien la usa decide a dónde ir.
 *
 * Props:
 * - items:     [{ id, label, icon, featured? }]. `icon` es un componente (como los de lucide-react). Con
 *              `featured: true` el ítem es el botón principal; su nombre queda solo para el lector de pantalla.
 * - value:     el id del destino actual (el principal no se marca como actual)
 * - onChange:  (id) => void, al tocar un ítem
 * - label:     el nombre accesible de la barra
 * - placement: 'fixed' (por defecto) la fija abajo de la pantalla; 'inline' la ancla abajo del contenedor más
 *              cercano que tenga `position: relative` (sirve para mostrarla dentro de un recuadro)
 *
 * Accesibilidad: es un <nav> con botones; el destino actual lleva aria-current="page". Con el teclado, Tab
 * recorre los botones y el foco enciende el borde. Respeta el área segura de los celulares con muesca.
 */
export default function BottomBar({ items, value, onChange, label, placement = 'fixed', className = '' }) {
  return (
    <nav aria-label={label} className={`bottombar ${className}`.trim()} data-placement={placement}>
      {items.map(({ id, label: name, icon: Icon, featured }) => {
        const current = !featured && id === value
        return (
          <button
            key={id}
            type="button"
            className="bottombar-item"
            data-featured={featured ? 'true' : undefined}
            data-current={current ? 'true' : undefined}
            aria-current={current ? 'page' : undefined}
            onClick={() => onChange?.(id)}
          >
            <Icon size={featured ? 24 : 22} strokeWidth={featured ? 2 : 1.75} aria-hidden="true" />
            <span className={featured ? 'sr-only' : 'bottombar-label'}>{name}</span>
          </button>
        )
      })}
    </nav>
  )
}
