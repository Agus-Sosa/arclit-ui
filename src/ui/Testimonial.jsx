import { useEffect, useState } from 'react'
import { Quote } from 'lucide-react'
import { Avatar } from './Avatar.jsx'
import { Card } from './Card.jsx'
import { cx } from './cx.js'

/**
 * Testimonio: la opinión de una persona sobre algo, en una tarjeta. Usa un <figure> con su <blockquote>, así el
 * lector de pantalla lo anuncia como una cita con autor.
 *
 * Props:
 * - name:    quién lo dice (obligatorio)
 * - role:    su cargo o dónde trabaja (opcional)
 * - avatar:  la imagen de la persona (opcional; sin ella salen las iniciales)
 * - variant: 'default' (por defecto) | 'photo' (la foto ocupa toda la tarjeta y la cita va encima, abajo).
 *            Con 'photo' hace falta `avatar`; si falta o no carga, se ve la tarjeta de siempre
 * - tone:    'neutral' (por defecto) | 'lit' (con la luz encendida: el testimonio que querés destacar)
 * - children: el texto de la cita, sin comillas: las pone la tarjeta
 *
 * Usá solo opiniones reales, con permiso de quien las dijo, y fotos de esas mismas personas.
 */
export function Testimonial({ name, role, avatar, variant = 'default', tone = 'neutral', className, children, ...props }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [avatar])
  const photo = variant === 'photo' && avatar && !failed

  const author = (
    <figcaption className="testimonial-author">
      {!photo && <Avatar name={name} src={avatar} size="md" aria-hidden="true" role="presentation" />}
      <span className="testimonial-who">
        <cite className="testimonial-name">{name}</cite>
        {role && <span className="testimonial-role">{role}</span>}
      </span>
    </figcaption>
  )

  return (
    <Card as="figure" tone={tone} className={cx('testimonial', className)} data-variant={photo ? 'photo' : undefined} {...props}>
      {photo && (
        <>
          <img className="testimonial-photo" src={avatar} alt="" loading="lazy" draggable={false} onError={() => setFailed(true)} />
          <span className="testimonial-shade" aria-hidden="true" />
        </>
      )}
      <div className="testimonial-body">
        <Quote size={18} className="testimonial-mark" aria-hidden="true" />
        <blockquote className="testimonial-quote">{children}</blockquote>
        {author}
      </div>
    </Card>
  )
}

/** Varias tarjetas en columnas que se acomodan solas según el ancho (de 1 a 3). */
export function TestimonialGrid({ className, children, ...props }) {
  return (
    <div className={cx('testimonial-grid', className)} {...props}>
      {children}
    </div>
  )
}
