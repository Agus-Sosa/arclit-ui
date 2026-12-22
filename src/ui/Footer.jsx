import { cx } from './cx.js'
import { useT } from './Language.jsx'
import { Newsletter } from './Newsletter.jsx'

/**
 * Pie de página: la marca, enlaces y una franja de abajo con el aviso legal y un estado.
 * Arriba lleva una línea de luz fina que lo separa del resto de la página.
 *
 * - layout:      'columns' (por defecto: la marca y columnas) | 'centered' (todo al centro, los enlaces en una fila) |
 *                'compact' (una sola fila, para aplicaciones). Los dos últimos juntan los enlaces de todas las columnas
 * - brand:       la marca (texto o elemento), opcional
 * - description: una frase corta debajo de la marca, opcional ('compact' no la muestra)
 * - columns:     [{ title, links: [{ label, to?, href?, onClick? }] }]
 * - linkAs:      el componente para los enlaces internos que usan `to` (por ejemplo el Link del enrutador)
 * - newsletter:  las propiedades de <Newsletter> para pedir el correo arriba de todo, opcional
 * - cta:         { title, description?, action } — una llamada final arriba de todo, con tu botón en `action`, opcional
 * - social:      [{ label, icon, href }] — botones de ícono; `label` es el nombre para el lector de pantalla, opcional
 * - legal:       el texto de abajo a la izquierda (© y derechos), opcional
 * - status:      una frase de estado de abajo a la derecha, con un punto de luz, opcional
 *
 * Un enlace con `to` usa `linkAs`; con `href`, un <a>; con solo `onClick`, un <button>.
 * Cada columna es una navegación con nombre (su título). Los enlaces miden al menos 44 px de alto en pantallas
 * táctiles y 36 px en escritorio, y muestran el anillo de foco de Arclit.
 */
export function Footer({
  layout = 'columns',
  brand,
  description,
  columns = [],
  linkAs,
  newsletter,
  cta,
  social = [],
  legal,
  status,
  className,
  ...props
}) {
  const t = useT()
  const inRow = layout !== 'columns'
  const links = inRow ? columns.flatMap((col) => col.links) : []
  const icons = social.length > 0 && <Social items={social} label={t('footer.social')} />
  const row = links.length > 0 && (
    <nav aria-label={t('footer.links')}>
      <ul className="footer-row">
        {links.map((link) => (
          <li key={link.label}>
            <FooterLink link={link} linkAs={linkAs} />
          </li>
        ))}
      </ul>
    </nav>
  )

  return (
    <footer className={cx('footer', className)} data-layout={layout} {...props}>
      {cta && (
        <div className="footer-cta">
          <div>
            <p className="footer-cta-title">{cta.title}</p>
            {cta.description && <p className="footer-cta-description">{cta.description}</p>}
          </div>
          {cta.action}
        </div>
      )}
      {newsletter && (
        <div className="footer-newsletter">
          <Newsletter align={layout === 'centered' ? 'center' : 'split'} {...newsletter} />
        </div>
      )}

      {layout === 'columns' && (
        <div className="footer-grid">
          {(brand || description || icons) && (
            <div className="footer-brand">
              {brand && <p className="footer-brand-name">{brand}</p>}
              {description && <p className="footer-description">{description}</p>}
              {icons}
            </div>
          )}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="footer-title">{col.title}</p>
              <ul className="footer-links">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} linkAs={linkAs} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      )}
      {layout === 'centered' && (
        <div className="footer-center">
          {brand && <p className="footer-brand-name">{brand}</p>}
          {description && <p className="footer-description">{description}</p>}
          {row}
          {icons}
        </div>
      )}
      {layout === 'compact' && (
        <div className="footer-compact">
          {brand && <p className="footer-brand-name">{brand}</p>}
          {row}
          {icons}
        </div>
      )}

      {(legal || status) && (
        <div className="footer-bottom">
          {legal && <span>{legal}</span>}
          {status && (
            <span className="footer-status">
              <span className="footer-dot" aria-hidden="true" />
              {status}
            </span>
          )}
        </div>
      )}
    </footer>
  )
}

function Social({ items, label }) {
  return (
    <ul className="footer-social" aria-label={label}>
      {items.map(({ label: name, icon: Icon, href }) => (
        <li key={name}>
          <a href={href} aria-label={name} className="footer-social-link">
            <Icon size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

function FooterLink({ link, linkAs: LinkAs }) {
  const { label, to, href, onClick } = link
  if (to && LinkAs) return <LinkAs to={to} className="footer-link" onClick={onClick}>{label}</LinkAs>
  if (href || to) return <a href={href ?? to} className="footer-link" onClick={onClick}>{label}</a>
  return (
    <button type="button" className="footer-link" onClick={onClick}>
      {label}
    </button>
  )
}
