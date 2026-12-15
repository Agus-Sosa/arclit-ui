import { useEffect, useId, useRef, useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { Calendar } from './Calendar.jsx'
import { cx } from './cx.js'
import { useLocaleTag, useT } from './Language.jsx'

/**
 * Campo de fecha: un campo que, al abrirlo, muestra el calendario debajo para elegir el día.
 * - value / defaultValue: el día elegido (un Date, o null). Con `value` lo controlás vos.
 * - onChange(date):       se llama al elegir un día.
 * - label:                el nombre del campo (se ve arriba).
 * - placeholder:          lo que se lee mientras no hay fecha.
 * - min, max, isDateDisabled, years, locale, weekStart: pasan al calendario (mirá Calendar).
 * Se cierra al elegir un día, con Escape o al hacer clic afuera; al cerrarse con Escape el foco vuelve al campo.
 * Lo demás (id, name, disabled…) va al botón.
 */
export function DatePicker({
  label,
  value,
  defaultValue = null,
  onChange,
  placeholder,
  min,
  max,
  isDateDisabled,
  years,
  locale,
  weekStart,
  className,
  style,
  ...props
}) {
  const t = useT()
  const tag = useLocaleTag()
  placeholder ??= t('datepicker.placeholder')
  locale ??= tag
  const uid = useId()
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false) // sigue montado un momento después de cerrar, para animar la salida
  const hideTimer = useRef(null)
  const controlled = value !== undefined
  const [inner, setInner] = useState(defaultValue)
  const selected = controlled ? value : inner

  const toggle = (next) => {
    clearTimeout(hideTimer.current)
    setOpen(next)
    if (next) setVisible(true)
    else hideTimer.current = setTimeout(() => setVisible(false), 180)
  }
  useEffect(() => () => clearTimeout(hideTimer.current), [])

  const close = (focusTrigger = false) => {
    toggle(false)
    if (focusTrigger) triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) close()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  const text = selected
    ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(selected)
    : null

  return (
    <div ref={rootRef} className={cx('datepicker', className)} style={style}>
      <label htmlFor={`${uid}-trigger`} className="datepicker-label">
        {label}
      </label>
      <button
        ref={triggerRef}
        type="button"
        id={`${uid}-trigger`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={`${uid}-popover`}
        className="field arc-ring datepicker-trigger"
        data-empty={!text || undefined}
        onClick={() => toggle(!open)}
        {...props}
      >
        <span>{text ?? placeholder}</span>
        <CalendarDays size={18} aria-hidden="true" />
      </button>

      {visible && (
        <div
          id={`${uid}-popover`}
          role="dialog"
          aria-label={label}
          className="datepicker-popover"
          data-leaving={!open || undefined}
          inert={!open}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault()
              e.stopPropagation()
              close(true)
            }
          }}
        >
          <Calendar
            autoFocus
            value={selected}
            min={min}
            max={max}
            isDateDisabled={isDateDisabled}
            years={years}
            locale={locale}
            weekStart={weekStart}
            onChange={(date) => {
              if (!controlled) setInner(date)
              onChange?.(date)
              close(true)
            }}
          />
        </div>
      )}
    </div>
  )
}
