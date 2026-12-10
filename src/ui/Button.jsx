// Botón. Los colores y las luces salen de las variables de src/index.css.
import { cx } from './cx.js'
import { Spinner } from './Spinner.jsx'

const variants = {
  glow: 'btn-glow', // acción principal: se enciende
  off: 'btn-off', // acción secundaria: apagada
  ghost: 'btn-ghost', // solo texto
}

// Tamaños de la píldora. El circular y el cuadrado tienen tamaño fijo.
const pillSizes = {
  xs: 'h-8 gap-1.5 px-3.5 text-[13px]',
  sm: 'h-10 gap-2 px-5 text-[15px]',
  md: 'h-11 gap-2.5 px-6 text-[15px]',
}

const circleSizes = { xs: 'size-9', sm: 'size-10', md: 'size-12' }
const squareSizes = { xs: 'size-9', sm: 'size-10', md: 'size-11' }

/**
 * Botón.
 * - as:      'button' (por defecto) o un componente, por ejemplo un Link del enrutador
 * - variant: 'glow' | 'off' | 'ghost'
 * - shape:   'circle' | 'pill' | 'rect' | 'square'  (rect: el tamaño de la píldora con esquinas poco redondeadas)
 * - size:    'xs' | 'sm' | 'md'
 * - selected: true/false -> la luz rellena el botón por dentro (agrega aria-pressed)
 * - loading: true -> muestra un ícono de carga, queda inactivo (disabled) y avisa aria-busy.
 *            El ícono entra delante del texto, así que el botón se ensancha un poco.
 * - state:   'hover' | 'pressed' | 'selected' | 'focus' -> fuerza un estado (solo para la documentación)
 * Los botones solo de ícono necesitan aria-label.
 */
export function Button({
  as: Comp = 'button',
  variant = 'glow',
  shape = 'pill',
  size = 'md',
  selected,
  loading = false,
  disabled,
  state,
  className,
  children,
  ...props
}) {
  const shapeClass =
    shape === 'pill'
      ? cx('rounded-full', pillSizes[size])
      : shape === 'rect'
        ? cx('rounded-[10px]', pillSizes[size])
        : shape === 'circle'
          ? cx('rounded-full text-[15px]', circleSizes[size])
          : cx('rounded-[14px] text-[15px]', squareSizes[size])
  return (
    <Comp
      type={Comp === 'button' ? 'button' : undefined}
      aria-pressed={selected}
      aria-busy={loading || undefined}
      disabled={loading || disabled}
      data-state={state}
      className={cx(
        'inline-flex shrink-0 items-center justify-center font-sans font-medium',
        variants[variant],
        shapeClass,
        className,
      )}
      {...props}
    >
      {loading && <Spinner size="sm" label="Cargando" color="currentColor" />}
      {children}
    </Comp>
  )
}
