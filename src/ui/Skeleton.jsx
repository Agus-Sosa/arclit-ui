import { cx } from './cx.js'

/**
 * Esqueleto: un bloque que ocupa el lugar de algo que todavía está cargando, con una luz suave que lo recorre.
 * Sirve para que la página no salte cuando llega el contenido de verdad.
 *
 * Props de <Skeleton>:
 * - width, height: cualquier medida de CSS ('100%', '3rem'…). Por defecto, un renglón (alto 1rem)
 * - rounded:       'md' (por defecto) | 'full' (un círculo o una píldora) | 'none'
 *
 * Accesibilidad: los bloques son decorativos (aria-hidden). El que los contiene tiene que decir que está
 * cargando con `aria-busy="true"`, y sacarlo cuando llega el contenido.
 */
export function Skeleton({ width = '100%', height = '1rem', rounded = 'md', className, style, ...props }) {
  return <span aria-hidden="true" data-rounded={rounded} className={cx('skeleton', className)} style={{ width, height, ...style }} {...props} />
}

/** Varios renglones de texto; el último, más corto, como un párrafo de verdad. */
export function SkeletonText({ lines = 3, className, style, ...props }) {
  return (
    <span aria-hidden="true" className={cx('skeleton-text', className)} style={style} {...props}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} width={i === lines - 1 && lines > 1 ? '60%' : '100%'} height="0.85rem" />
      ))}
    </span>
  )
}

/** Un círculo del tamaño de un avatar (los mismos tamaños: 'xs' | 'sm' | 'md' | 'lg' | 'xl'). */
export function SkeletonAvatar({ size = 'md', className, style, ...props }) {
  const rem = { xs: 1.75, sm: 2.25, md: 2.75, lg: 3.75, xl: 5 }[size]
  return <Skeleton width={`${rem}rem`} height={`${rem}rem`} rounded="full" className={className} style={style} {...props} />
}
