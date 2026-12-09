import { useId } from 'react'

/**
 * Campo de texto (primer borrador).
 * Al enfocar, el borde se enciende y la luz de abajo sube; no se agrega ningún recuadro.
 */
export function Field({ label, className, style, ...props }) {
  const id = useId()
  return (
    <div className={className} style={style}>
      <label htmlFor={id} className="mb-1.5 block font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
        {label}
      </label>
      <div className="field arc-ring flex h-12 items-center px-4">
        <input
          id={id}
          className="w-full bg-transparent font-sans text-[15px] text-fg outline-none placeholder:text-muted/60"
          {...props}
        />
      </div>
    </div>
  )
}
