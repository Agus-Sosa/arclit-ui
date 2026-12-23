import { LightArc } from './LightArc.jsx'
import { cx } from './cx.js'

/**
 * Estado vacío: lo que se ve cuando todavía no hay nada (una lista sin proyectos, una búsqueda sin resultados).
 * Es una lámpara apagada: el ícono está dentro del arco de Arclit, sin luz, y lo único encendido de todo el estado
 * es la acción: lo que conviene hacer ahora. Al apuntarla (con el mouse o el teclado), el arco se enciende.
 *
 * - icon:     un ícono (componente de lucide-react), opcional
 * - title:    qué pasa ("Todavía no hay proyectos")
 * - children: una frase que explica o invita (opcional)
 * - action:   lo que se puede hacer, normalmente un <Button> (opcional)
 *
 * Es una región con nombre (el título) y los textos se parten si son largos.
 */
export function EmptyState({ icon: Icon, title, children, action, className, ...props }) {
  return (
    <section className={cx('empty', className)} {...props}>
      {Icon && (
        <LightArc value={0} className="empty-arc" aria-hidden="true">
          <Icon size={26} strokeWidth={1.6} />
        </LightArc>
      )}
      <h3 className="empty-title">{title}</h3>
      {children && <p className="empty-text">{children}</p>}
      {action && <div className="empty-action">{action}</div>}
    </section>
  )
}
