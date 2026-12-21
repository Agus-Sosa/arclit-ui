import { useId, useRef, useState } from 'react'
import { cx } from './cx.js'
import { useT } from './Language.jsx'
import { cleanCode as clean, eraseCode, writeCode } from './otpRules.js'

/**
 * Código de verificación: una casilla por carácter (el código de un SMS, de un correo o de una app).
 *
 * Props:
 * - length:   cuántas casillas (6 por defecto)
 * - value / defaultValue / onChange: el código como texto ("123456"). Con `value` lo controlás vos
 * - onComplete: (código) => void. Se llama cuando se llenan todas las casillas
 * - numeric:  solo números (por defecto, true). Con false acepta letras y números
 * - invalid:  marca el código como incorrecto (aria-invalid y borde de aviso)
 * - label:    el nombre del grupo para el lector de pantalla (por defecto, "Código de verificación")
 * - autoFocus, disabled
 *
 * Teclado: al escribir pasa a la casilla siguiente; Retroceso en una vacía vuelve a la anterior; las flechas y
 * Inicio / Fin se mueven. Se puede pegar el código entero en cualquier casilla, y el autocompletado de SMS del
 * teléfono también funciona (la primera casilla lleva autocomplete="one-time-code").
 */
export function OtpInput({
  length = 6,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  numeric = true,
  invalid = false,
  label,
  autoFocus = false,
  disabled = false,
  className,
  ...props
}) {
  const t = useT()
  const uid = useId()
  const refs = useRef([])
  const controlled = value !== undefined
  const [inner, setInner] = useState(clean(defaultValue, numeric).slice(0, length))
  const code = (controlled ? clean(value, numeric) : inner).slice(0, length)
  // Lo último escrito, ya mismo: si se teclea muy rápido, el render todavía no llegó y `code` quedaría viejo.
  const latest = useRef(code)
  latest.current = code

  const focusCell = (i) => {
    const el = refs.current[Math.min(Math.max(i, 0), length - 1)]
    el?.focus()
    el?.select()
  }

  const commit = (next) => {
    latest.current = next
    if (!controlled) setInner(next)
    onChange?.(next)
    if (next.length === length) onComplete?.(next)
  }

  const write = (start, text) => {
    const result = writeCode(latest.current, start, text, { length, numeric })
    if (!result) return
    commit(result.next)
    focusCell(result.cursor)
  }

  const erase = (i, back) => {
    const result = eraseCode(latest.current, i, back)
    if (!result) return
    commit(result.next)
    if (result.cursor !== i) focusCell(result.cursor)
  }

  const onKeyDown = (i) => (e) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault()
      erase(i, e.key === 'Backspace')
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      focusCell(i - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      focusCell(i + 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      focusCell(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      focusCell(length - 1)
    }
  }

  return (
    <div
      role="group"
      aria-label={label ?? t('otp.label')}
      className={cx('otp', className)}
      data-invalid={invalid || undefined}
      {...props}
    >
      {Array.from({ length }, (_, i) => (
        <span key={i} className="otp-cell field arc-ring" data-filled={code[i] ? '' : undefined}>
          <input
            ref={(el) => {
              refs.current[i] = el
            }}
            id={`${uid}-${i}`}
            className="otp-input"
            type="text"
            inputMode={numeric ? 'numeric' : 'text'}
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            maxLength={length}
            value={code[i] ?? ''}
            disabled={disabled}
            autoFocus={autoFocus && i === 0}
            aria-label={t('otp.digit', i + 1, length)}
            aria-invalid={invalid || undefined}
            onFocus={(e) => {
              // Un código es continuo: el foco no pasa de la primera casilla vacía.
              if (i > latest.current.length) focusCell(latest.current.length)
              else e.target.select()
            }}
            onChange={(e) => write(i, e.target.value)}
            onKeyDown={onKeyDown(i)}
            onPaste={(e) => {
              e.preventDefault()
              write(i, e.clipboardData.getData('text'))
            }}
          />
        </span>
      ))}
    </div>
  )
}
