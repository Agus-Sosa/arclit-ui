import { cx } from './cx.js'
import { useT } from './Language.jsx'

/**
 * Línea de tiempo: una lista vertical de hechos en orden (un historial, las versiones de un producto, un
 * proceso). Un hilo de luz une los puntos.
 *
 * Props:
 * - items:   [{ title, description?, time?, dateTime? }]. `time` es el texto de la fecha ("18 dic"); `dateTime`
 *            (opcional) es la fecha en formato ISO ("2026-12-18") para que el navegador la entienda
 * - current: el índice del hecho actual. Los anteriores quedan encendidos, el actual lleva un halo y los que siguen
 *            quedan apagados. Sin `current`, todos cuentan como hechos (un historial)
 * - label:   el nombre accesible (por defecto, "Línea de tiempo")
 *
 * Accesibilidad: es una lista ordenada. Con `current`, el estado de cada hecho se dice en palabras ("hecho",
 * "actual", "pendiente") y el actual lleva aria-current="step".
 */
export function Timeline({ items, current, label, className, ...props }) {
  const t = useT()
  const staged = current !== undefined
  return (
    <ol className={cx('timeline', className)} aria-label={label ?? t('timeline.label')} {...props}>
      {items.map((item, i) => {
        const state = !staged || i < current ? 'done' : i === current ? 'current' : 'todo'
        return (
          <li
            key={`${i}-${item.title}`}
            className="timeline-item"
            data-state={state}
            style={{ '--i': i }}
            aria-current={staged && state === 'current' ? 'step' : undefined}
          >
            <span className="timeline-node" aria-hidden="true" />
            <div className="timeline-content">
              <p className="timeline-title">
                {item.title}
                {staged && <span className="sr-only"> ({t(`timeline.${state}`)})</span>}
              </p>
              {item.time && (
                <time className="timeline-time" dateTime={item.dateTime}>
                  {item.time}
                </time>
              )}
              {item.description && <p className="timeline-description">{item.description}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
