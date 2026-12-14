import { Check } from 'lucide-react'
import { cx } from './cx.js'

/**
 * Tarjeta de plan (suscripción o pago).
 * - name:        nombre del plan
 * - price:       el precio ya escrito ("$12", "Gratis"). Quien la usa decide la moneda y el formato.
 * - period:      lo que va después del precio ("/mes")
 * - description: una línea que explica para quién es
 * - features:    lista de textos con lo que incluye
 * - action:      el botón (u otro nodo) de abajo, por ejemplo un <Button>
 * - badge:       un texto chico arriba a la derecha ("Más elegido")
 * - featured:    true -> la luz marca este plan como el recomendado
 * - note:        texto chico bajo el precio ("Facturado una vez al año")
 */
export function PricingCard({
  name,
  price,
  period,
  description,
  features = [],
  action,
  badge,
  featured = false,
  note,
  className,
  ...props
}) {
  return (
    <article data-featured={featured || undefined} className={cx('pricing', className)} {...props}>
      <header className="pricing-head">
        <h3 className="pricing-name">{name}</h3>
        {badge && <span className="pricing-badge">{badge}</span>}
      </header>
      {description && <p className="pricing-desc">{description}</p>}
      <p className="pricing-price">
        <span className="pricing-amount">{price}</span>
        {period && <span className="pricing-period">{period}</span>}
      </p>
      {note && <p className="pricing-note">{note}</p>}
      {action && <div className="pricing-action">{action}</div>}
      <ul className="pricing-features">
        {features.map((f) => (
          <li key={f}>
            <Check size={16} aria-hidden="true" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}
