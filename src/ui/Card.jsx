import { useEffect, useState } from 'react'
import { cx } from './cx.js'

/**
 * Tarjeta: el contenedor base del sistema. Lleva el arco de luz en el borde y, si es interactiva, la luz sube
 * desde abajo al pasar el mouse o llegar con el teclado.
 *
 * Props:
 * - as:          'div' (por defecto) o lo que quieras que sea: 'a', 'button', un <Link>…
 * - interactive: la tarjeta entera se puede usar (un enlace o un botón): reacciona al mouse y al foco
 * - tone:        'neutral' (por defecto) | 'lit' (con la luz encendida: algo importante)
 *
 * Se arma con piezas: <CardMedia> (una imagen arriba), <CardHeader title description action>, el contenido, y <CardFooter>.
 */
export function Card({ as: Comp = 'div', interactive = false, tone = 'neutral', className, children, ...props }) {
  return (
    <Comp
      data-tone={tone}
      data-interactive={interactive || undefined}
      className={cx('card arc-ring', className)}
      {...props}
    >
      {children}
    </Comp>
  )
}

/** Cabecera: un título, una descripción debajo y, a la derecha, una acción (un botón, una insignia…). */
export function CardHeader({ title, description, action, className, ...props }) {
  return (
    <div className={cx('card-header', className)} {...props}>
      <div className="card-heading">
        <h3 className="card-title">{title}</h3>
        {description && <p className="card-description">{description}</p>}
      </div>
      {action && <div className="card-action">{action}</div>}
    </div>
  )
}

/** Pie: una fila para los botones o los datos de abajo, separada por una línea fina. */
export function CardFooter({ children, className, ...props }) {
  return (
    <div className={cx('card-footer', className)} {...props}>
      {children}
    </div>
  )
}

/**
 * Imagen de la tarjeta: ocupa todo el ancho, arriba, pegada a los bordes. Un degradado abajo la puede fundir con el
 * color de la tarjeta. Si es interactiva, la imagen se acerca un poco al pasar el mouse.
 *
 * Props:
 * - src:      la imagen. Si falta o no carga, se muestra una luz de reemplazo (así la tarjeta nunca queda con un hueco)
 * - alt:      lo que muestra la imagen, para el lector de pantalla. Si es decorativa, dejalo vacío
 * - ratio:    la proporción ('16 / 9' por defecto), así la tarjeta no salta mientras la imagen carga
 * - fade:     cuánto se funde la imagen con el color de la tarjeta en su borde de abajo: 'soft' (por defecto, un
 *             fundido suave), 'strong' (la imagen se pierde casi del todo) o 'none' (corte limpio, por ejemplo
 *             si lo más importante de la imagen está abajo)
 * - children: lo que va encima de la imagen, arriba a la izquierda (por ejemplo, una <Badge>)
 */
export function CardMedia({ src, alt = '', ratio = '16 / 9', fade = 'soft', children, className, style, ...props }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])

  return (
    <div className={cx('card-media', className)} style={{ aspectRatio: ratio, ...style }} {...props}>
      {src && !failed ? (
        <img src={src} alt={alt} loading="lazy" draggable={false} onError={() => setFailed(true)} />
      ) : (
        <div className="card-media-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} />
      )}
      {fade !== 'none' && <span className="card-media-shade" data-fade={fade} aria-hidden="true" />}
      {children && <div className="card-media-overlay">{children}</div>}
    </div>
  )
}
