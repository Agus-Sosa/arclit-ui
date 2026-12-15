import { Check } from 'lucide-react'
import { useT } from '../../ui/Language.jsx'

/**
 * Pasos: el avance de un proceso largo (un registro, una compra…). Los pasos ya hechos están encendidos y unidos
 * por un hilo de luz que se enciende uno detrás del otro; el actual lleva un halo; los que faltan, apagados.
 *
 * Props:
 * - steps:       [{ label, description? }]
 * - current:     el índice del paso actual (empieza en 0). Todos los anteriores cuentan como hechos
 * - onStepClick: (índice) => void. Si se pasa, los pasos ya hechos son botones para volver atrás
 * - label:       el nombre accesible (por defecto, "Pasos")
 *
 * Accesibilidad: es una lista ordenada; el paso actual lleva aria-current="step" y el estado de cada uno se
 * dice en palabras ("hecho", "actual", "pendiente").
 */
export default function Stepper({ steps, current, onStepClick, label }) {
  const t = useT()
  label ??= t('stepper.label')
  return (
    <ol className="stepper" aria-label={label}>
      {steps.map((step, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'
        const stateText = { done: 'hecho', current: 'actual', todo: 'pendiente' }[state]
        const clickable = state === 'done' && onStepClick
        const Tag = clickable ? 'button' : 'div'
        return (
          <li key={step.label} className="step" data-state={state} style={{ '--i': i }} aria-current={state === 'current' ? 'step' : undefined}>
            <Tag
              className="step-body"
              {...(clickable ? { type: 'button', onClick: () => onStepClick(i) } : {})}
            >
              <span className="step-node" aria-hidden="true">
                {state === 'done' ? <Check size={16} /> : i + 1}
              </span>
              <span className="step-text">
                <span className="step-label">{step.label}</span>
                {step.description && <span className="step-description">{step.description}</span>}
                <span className="sr-only"> ({stateText})</span>
              </span>
            </Tag>
          </li>
        )
      })}
    </ol>
  )
}
