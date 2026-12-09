import { useId, useLayoutEffect, useRef, useState } from 'react'
import { cx } from './cx.js'

/**
 * Área de texto: un campo de varias líneas. Usa la misma caja que el Campo (`field`), así que al enfocar el
 * borde se enciende y la luz de abajo sube.
 *
 * Props:
 * - label:     el nombre (obligatorio)
 * - value / defaultValue: controlado o no controlado
 * - onChange:  (texto: string) => void
 * - rows:      las líneas visibles al empezar (4 por defecto)
 * - maxLength: el largo máximo; muestra un contador abajo a la derecha
 * - autoGrow:  la caja crece con el texto en lugar de mostrar una barra de desplazamiento
 */
export function Textarea({ label, value, defaultValue = '', onChange, rows = 4, maxLength, autoGrow = false, className, style, ...props }) {
  const id = useId()
  const ref = useRef(null)
  const [inner, setInner] = useState(defaultValue)
  const controlled = value !== undefined
  const text = controlled ? value : inner

  // Con autoGrow: se achica a su mínimo y luego se estira hasta el alto del texto.
  useLayoutEffect(() => {
    const el = ref.current
    if (!autoGrow || !el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [text, autoGrow])

  return (
    <div className={cx('textarea-field', className)} style={style}>
      <label htmlFor={id} className="textarea-label">
        {label}
      </label>
      <div className="field arc-ring textarea-box">
        <textarea
          ref={ref}
          id={id}
          rows={rows}
          maxLength={maxLength}
          value={text}
          className="textarea"
          data-autogrow={autoGrow}
          onChange={(e) => {
            if (!controlled) setInner(e.target.value)
            onChange?.(e.target.value)
          }}
          {...props}
        />
      </div>
      {maxLength != null && (
        <p className="textarea-count" data-near={text.length >= maxLength * 0.9}>
          {text.length}/{maxLength}
        </p>
      )}
    </div>
  )
}
