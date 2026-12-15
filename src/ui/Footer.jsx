import { cx } from './cx.js'

/**
 * Pie de página: la marca, un par de columnas de enlaces y una franja de abajo con el aviso legal y un estado.
 * Arriba lleva una línea de luz fina que lo separa del resto de la página.
 *
 * - brand:       la marca (texto o elemento), opcional
 * - description: una frase corta debajo de la marca, opcional
 * - columns:     [{ title, links: [{ label, to?, href?, onClick? }] }]
 * - linkAs:      el componente para los enlaces internos que usan `to` (por ejemplo el Link del enrutador)
 * - legal:       el texto de abajo a la izquierda (© y derechos), opcional
 * - status:      una frase de estado de abajo a la derecha, con un punto de luz, opcional
 *
 * Un enlace con `to` usa `linkAs`; con `href`, un <a>; con solo `onClick`, un <button>.
 * Cada columna es una navegación con nombre (su título). Los enlaces miden al menos 44 px de alto en pantallas
 * táctiles y 36 px en escritorio, y muestran el anillo de foco de Arclit.
 */
export function Footer({ brand, description, columns = [], linkAs, legal, status, className, ...props }) {
  return (
    <footer className={cx('footer', className)} {...props}>
      <div className="footer-grid">
        {(brand || description) && (
          <div className="footer-brand">
            {brand && <p className="footer-brand-name">{brand}</p>}
            {description && <p className="footer-description">{description}</p>}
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
