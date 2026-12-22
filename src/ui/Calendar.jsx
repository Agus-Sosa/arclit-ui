import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { distance } from './calendarRules.js'
import { cx } from './cx.js'
import { useLocaleTag, useT } from './Language.jsx'

// Fechas siempre a medianoche, en hora local (sin horas ni zonas horarias de por medio).
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const daysIn = (year, month) => new Date(year, month + 1, 0).getDate()
// Cambia de mes (o de año, con 12 meses) y, si el día no existe en el mes nuevo, usa el último (31 de enero + 1 mes = 28 o 29 de febrero).
const addMonths = (d, n) => {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1)
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), daysIn(target.getFullYear(), target.getMonth())))
}
const withYear = (d, year) => new Date(year, d.getMonth(), Math.min(d.getDate(), daysIn(year, d.getMonth())))
const withMonth = (d, month) => new Date(d.getFullYear(), month, Math.min(d.getDate(), daysIn(d.getFullYear(), month)))
const sameDay = (a, b) => Boolean(a && b) && a.getTime() === b.getTime()
const clamp = (d, min, max) => (min && d < min ? min : max && d > max ? max : d)
const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1)

// El aro abierto del logo, en un cuadro de 64. Marca el día de hoy (apagado) y el elegido (encendido).
const RING = 'M11.51 15.99A26 26 0 1 0 52.49 15.99'

/**
 * Calendario: elige un día. Muestra un mes entero y se maneja con el mouse o con el teclado.
 * El aro del logo rodea el día elegido, y apagado, el de hoy. Los días que ya pasaron se ven más tenues, y los lugares
 * de otros meses son puntos. Abajo dice qué día es el que estás mirando y cuánto falta.
 * A los costados del título están los meses vecinos, y la línea de abajo muestra en qué parte del año estás.
 * Tocando el título ("Diciembre de 2026") se abre, por fuera y por encima del calendario, un mini modal para elegir primero el año y después el mes:
 * sirve para llegar rápido a una fecha lejana, como una fecha de nacimiento.
 * - value / defaultValue: el día elegido (un Date, o null). Con `value` lo controlás vos.
 * - onChange(date):       se llama al elegir un día.
 * - min / max:            primer y último día que se pueden elegir.
 * - isDateDisabled(date): devuelve true para los días que no se pueden elegir (por ejemplo, los domingos).
 * - years:                [desde, hasta] años que muestra la grilla de años (por defecto, 100 años atrás y 20 adelante).
 * - locale:               idioma de los nombres ('es-AR' por defecto).
 * - weekStart:            primer día de la semana: 0 domingo, 1 lunes (lunes en español y domingo en inglés, por defecto).
 * - switchLabel, backLabel: textos del título para lectores de pantalla ('Elegir mes y año', 'Volver a los días').
 * - sheetSide:            de qué lado del calendario se abre el mini modal de año y mes: 'top' (arriba, por defecto) o 'bottom'.
 * - autoFocus:            al aparecer, lleva el foco al día (lo usa el campo de fecha al abrirse).
 * Teclado (días): flechas (día y semana), Inicio y Fin (semana), Re Pág y Av Pág (mes; con Mayús, año).
 * Teclado (años y meses): flechas, Inicio y Fin. Enter elige y Escape vuelve a los días.
 */
export function Calendar({
  value,
  defaultValue = null,
  onChange,
  min,
  max,
  isDateDisabled,
  years,
  locale,
  weekStart,
  prevLabel,
  nextLabel,
  prevYearLabel,
  nextYearLabel,
  switchLabel,
  backLabel,
  sheetSide = 'top',
  autoFocus = false,
  className,
  ...props
}) {
  const t = useT()
  const tag = useLocaleTag()
  locale ??= tag
  weekStart ??= tag === 'en-US' ? 0 : 1
  prevLabel ??= t('calendar.prev')
  nextLabel ??= t('calendar.next')
  prevYearLabel ??= t('calendar.prevYear')
  nextYearLabel ??= t('calendar.nextYear')
  switchLabel ??= t('calendar.switch')
  backLabel ??= t('calendar.back')
  const uid = useId()
  const today = useMemo(() => startOfDay(new Date()), [])
  const minDay = min ? startOfDay(min) : null
  const maxDay = max ? startOfDay(max) : null

  const controlled = value !== undefined
  const [inner, setInner] = useState(defaultValue ? startOfDay(defaultValue) : null)
  const selected = controlled ? (value ? startOfDay(value) : null) : inner

  // El día con el foco (el único que se alcanza con Tab). El mes que se ve es el de ese día.
  const [focused, setFocused] = useState(() => clamp(selected ?? today, minDay, maxDay))
  const [mode, setMode] = useState('days') // 'days' | 'months' | 'years'
  const [leaving, setLeaving] = useState(null) // el panel que se está cerrando (para animar la salida)
  const [peek, setPeek] = useState(null) // el día debajo del mouse o con el foco
  const [dir, setDir] = useState(0) // hacia dónde se movió el mes: 1 adelante, -1 atrás
  const prevMode = useRef('days')
  const cells = useRef({})
  const yearRefs = useRef({})
  const monthRefs = useRef({})
  const yearsBox = useRef(null)
  const rootRef = useRef(null)
  const keyboard = useRef(false)

  useEffect(() => {
    if (autoFocus) cells.current[focused.getTime()]?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo al aparecer
  }, [])

  // Al volver a los días, el panel de años o de meses se queda un momento para poder irse con una animación.
  useEffect(() => {
    const was = prevMode.current
    prevMode.current = mode
    if (mode !== 'days' || was === 'days') {
      setLeaving(null)
      return undefined
    }
    setLeaving(was)
    const timer = setTimeout(() => setLeaving(null), 220)
    return () => clearTimeout(timer)
  }, [mode])

  // Un clic afuera del mini modal (y del título que lo abre) lo cierra.
  useEffect(() => {
    if (mode === 'days') return undefined
    const onDown = (e) => {
      const inside = rootRef.current?.contains(e.target) && e.target.closest('.calendar-sheet, .calendar-title-button')
      if (!inside) show('days')
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- show solo usa refs y setState
  }, [mode])

  // Después de un cambio hecho con el teclado (o de cambiar de vista), el foco acompaña al elemento activo.
  useEffect(() => {
    if (!keyboard.current) return
    keyboard.current = false
    if (mode === 'days') cells.current[focused.getTime()]?.focus()
    else if (mode === 'months') monthRefs.current[focused.getMonth()]?.focus()
    else {
      const el = yearRefs.current[focused.getFullYear()]
      const box = yearsBox.current
      el?.focus({ preventScroll: true })
      if (el && box) box.scrollTop = el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2
    }
  }, [focused, mode])

  const isDisabled = (d) => Boolean((minDay && d < minDay) || (maxDay && d > maxDay) || isDateDisabled?.(d))

  const first = new Date(focused.getFullYear(), focused.getMonth(), 1)
  const offset = (first.getDay() - weekStart + 7) % 7
  const start = addDays(first, -offset)
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i)) // 6 filas: el alto no salta entre meses
  const weeks = Array.from({ length: 6 }, (_, w) => days.slice(w * 7, w * 7 + 7))

  const monthTitle = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' })
  const dayName = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const weekdayShort = new Intl.DateTimeFormat(locale, { weekday: 'short' })
  const weekdayLong = new Intl.DateTimeFormat(locale, { weekday: 'long' })
  const monthShort = new Intl.DateTimeFormat(locale, { month: 'short' })
  const monthLong = new Intl.DateTimeFormat(locale, { month: 'long' })

  const footDay = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'short' })
  const relative = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  // El botón «Hoy» aparece solo si estás mirando otro mes, y si hoy está dentro de min y max.
  const away = today.getMonth() !== focused.getMonth() || today.getFullYear() !== focused.getFullYear()
  const canReturn = away && !(minDay && today < minDay) && !(maxDay && today > maxDay)

  const goTo = (date, byKeyboard = false) => {
    keyboard.current = byKeyboard
    const next = clamp(date, minDay, maxDay)
    const moved = (next.getFullYear() - focused.getFullYear()) * 12 + next.getMonth() - focused.getMonth()
    if (moved) setDir(Math.sign(moved))
    setFocused(next)
  }
  const show = (next) => {
    keyboard.current = true
    setMode(next)
  }
  const choose = (d) => {
    if (isDisabled(d)) return
    setFocused(d)
    if (!controlled) setInner(d)
    onChange?.(d)
  }

  // Los años que se pueden mirar: el rango de `years`, recortado por min y max.
  const thisYear = today.getFullYear()
  const yearFrom = Math.max(years?.[0] ?? thisYear - 100, minDay ? minDay.getFullYear() : -Infinity)
  const yearTo = Math.min(years?.[1] ?? thisYear + 20, maxDay ? maxDay.getFullYear() : Infinity)
  const yearList = Array.from({ length: Math.max(0, yearTo - yearFrom + 1) }, (_, i) => yearFrom + i)

  const onDaysKeyDown = (e) => {
    const weekday = (focused.getDay() - weekStart + 7) % 7
    const moves = {
      ArrowLeft: addDays(focused, -1),
      ArrowRight: addDays(focused, 1),
      ArrowUp: addDays(focused, -7),
      ArrowDown: addDays(focused, 7),
      Home: addDays(focused, -weekday),
      End: addDays(focused, 6 - weekday),
      PageUp: addMonths(focused, e.shiftKey ? -12 : -1),
      PageDown: addMonths(focused, e.shiftKey ? 12 : 1),
    }
    if (!moves[e.key]) return
    e.preventDefault()
    goTo(moves[e.key], true)
  }

  const onYearsKeyDown = (e) => {
    const y = focused.getFullYear()
    const moves = { ArrowLeft: y - 1, ArrowRight: y + 1, ArrowUp: y - 4, ArrowDown: y + 4, Home: yearFrom, End: yearTo, PageUp: y - 12, PageDown: y + 12 }
    if (moves[e.key] == null) return
    e.preventDefault()
    goTo(withYear(focused, Math.min(yearTo, Math.max(yearFrom, moves[e.key]))), true)
  }

  const onMonthsKeyDown = (e) => {
    const m = focused.getMonth()
    const moves = { ArrowLeft: m - 1, ArrowRight: m + 1, ArrowUp: m - 3, ArrowDown: m + 3, Home: 0, End: 11 }
    if (moves[e.key] == null) return
    e.preventDefault()
    goTo(withMonth(focused, Math.min(11, Math.max(0, moves[e.key]))), true)
  }

  // Escape en la grilla de años o de meses vuelve a los días (y no cierra un campo de fecha que lo contenga).
  const onKeyDown = (e) => {
    if (e.key !== 'Escape' || mode === 'days') return
    e.preventDefault()
    e.stopPropagation()
    show('days')
  }

  const prevMonthEnd = new Date(focused.getFullYear(), focused.getMonth(), 0)
  const nextMonthStart = new Date(focused.getFullYear(), focused.getMonth() + 1, 1)
  const titleId = `${uid}-title`
  const year = focused.getFullYear()
  const canStep = (dir) =>
    mode === 'days'
      ? dir < 0
        ? !(minDay && prevMonthEnd < minDay)
        : !(maxDay && nextMonthStart > maxDay)
      : dir < 0
        ? year - 1 >= yearFrom
        : year + 1 <= yearTo
  const step = (dir) => goTo(addMonths(focused, (mode === 'days' ? 1 : 12) * dir))

  // Qué panel se ve (años o meses) y si está yéndose.
  const sheet = mode !== 'days' ? mode : leaving
  const closing = mode === 'days' && Boolean(leaving)

  // Lo que se lee en los botones de los costados: el mes vecino, o el año vecino cuando se elige el mes.
  const near = (dir) => (mode === 'days' ? monthLong.format(dir < 0 ? prevMonthEnd : nextMonthStart) : String(year + dir))
  const nearShort = (dir) =>
    mode === 'days' ? capitalize(monthShort.format(dir < 0 ? prevMonthEnd : nextMonthStart).replace('.', '')) : String(year + dir)
  const looking = peek && peek.getMonth() === focused.getMonth() && peek.getFullYear() === year ? peek : (selected ?? today)

  const titleText = mode === 'days' ? capitalize(monthTitle.format(focused)) : mode === 'months' ? String(year) : `${yearFrom} – ${yearTo}`

  return (
    <div ref={rootRef} className={cx('calendar arc-ring', className)} onKeyDown={onKeyDown} {...props}>
      <div className="calendar-head">
        {mode === 'years' ? (
          <span className="calendar-nav-gap" />
        ) : (
          <button
            type="button"
            className="calendar-nav"
            aria-label={`${mode === 'days' ? prevLabel : prevYearLabel}: ${near(-1)}`}
            disabled={!canStep(-1)}
            onClick={() => step(-1)}
          >
            <ChevronLeft size={14} aria-hidden="true" />
            {nearShort(-1)}
          </button>
        )}
        <p id={titleId} className="calendar-title" aria-live="polite">
          <button
            type="button"
            className="calendar-title-button"
            aria-expanded={mode !== 'days'}
            aria-label={`${titleText}. ${mode === 'years' ? backLabel : switchLabel}`}
            onClick={() => show(mode === 'years' ? 'days' : 'years')}
          >
            {mode === 'days' ? (
              <>
                {capitalize(monthLong.format(focused))}
                <span className="calendar-title-year">{year}</span>
              </>
            ) : (
              titleText
            )}
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </p>
        {mode === 'years' ? (
          <span className="calendar-nav-gap" />
        ) : (
          <button
            type="button"
            className="calendar-nav"
            data-next=""
            aria-label={`${mode === 'days' ? nextLabel : nextYearLabel}: ${near(1)}`}
            disabled={!canStep(1)}
            onClick={() => step(1)}
          >
            {nearShort(1)}
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="calendar-year-line" aria-hidden="true">
        {Array.from({ length: 12 }, (_, m) => (
          <span key={m} data-on={m === focused.getMonth() || undefined} />
        ))}
      </div>

      <table
        key={`${year}-${focused.getMonth()}`}
        role="grid"
        aria-labelledby={titleId}
        className="calendar-grid"
        data-dir={dir || undefined}
        inert={mode !== 'days'}
        onKeyDown={onDaysKeyDown}
        onPointerLeave={() => setPeek(null)}
      >
        <thead>
          <tr>
            {weeks[0].map((d) => (
              <th key={d.getDay()} scope="col" data-on={d.getDay() === looking.getDay() || undefined}>
                <abbr title={capitalize(weekdayLong.format(d))}>{weekdayShort.format(d).replace('.', '')}</abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0].getTime()}>
              {week.map((d) => {
                if (d.getMonth() !== focused.getMonth()) {
                  return (
                    <td key={d.getTime()} role="gridcell">
                      <span className="calendar-off" aria-hidden="true" />
                    </td>
                  )
                }
                const isSelected = sameDay(d, selected)
                const disabled = isDisabled(d)
                return (
                  <td key={d.getTime()} role="gridcell" aria-selected={isSelected}>
                    <button
                      type="button"
                      ref={(el) => (cells.current[d.getTime()] = el)}
                      tabIndex={sameDay(d, focused) ? 0 : -1}
                      aria-label={dayName.format(d)}
                      aria-current={sameDay(d, today) ? 'date' : undefined}
                      aria-disabled={disabled || undefined}
                      data-selected={isSelected || undefined}
                      data-today={sameDay(d, today) || undefined}
                      data-past={d < today || undefined}
                      className="calendar-day"
                      onClick={() => choose(d)}
                      onFocus={() => setPeek(d)}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setPeek(d)}
                    >
                      <svg className="calendar-ring" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                        <path d={RING} pathLength="1" />
                      </svg>
                      {d.getDate()}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="calendar-foot" inert={mode !== 'days'}>
        {/* Decorativo para el lector de pantalla: cada día ya dice su fecha entera. */}
        <p aria-hidden="true">
          <span>{capitalize(footDay.format(looking))}</span>
          <span className="calendar-distance">{relative.format(...distance(today, looking))}</span>
        </p>
        {canReturn && (
          <button type="button" className="calendar-today" onClick={() => goTo(today, true)}>
            {t('calendar.today')}
          </button>
        )}
      </div>

      {sheet === 'years' && (
        <div
          ref={yearsBox}
          role="group"
          aria-label={t('calendar.years')}
          className="calendar-sheet calendar-years"
          data-side={sheetSide}
          data-leaving={closing || undefined}
          inert={closing}
          onKeyDown={onYearsKeyDown}
        >
          {yearList.map((y) => (
            <button
              key={y}
              type="button"
              ref={(el) => (yearRefs.current[y] = el)}
              tabIndex={y === year ? 0 : -1}
              className="calendar-pick"
              aria-pressed={y === selected?.getFullYear()}
              data-selected={y === selected?.getFullYear() || undefined}
              data-today={y === thisYear || undefined}
              onClick={() => {
                goTo(withYear(focused, y))
                show('months')
              }}
            >
              {y}
            </button>
          ))}
        </div>
      )}

      {sheet === 'months' && (
        <div
          role="group"
          aria-label={t('calendar.months')}
          className="calendar-sheet calendar-months"
          data-side={sheetSide}
          data-leaving={closing || undefined}
          inert={closing}
          onKeyDown={onMonthsKeyDown}
        >
          {Array.from({ length: 12 }, (_, m) => {
            const monthStart = new Date(year, m, 1)
            const monthEnd = new Date(year, m + 1, 0)
            const disabled = Boolean((minDay && monthEnd < minDay) || (maxDay && monthStart > maxDay))
            const isSelected = selected && selected.getFullYear() === year && selected.getMonth() === m
            return (
              <button
                key={m}
                type="button"
                ref={(el) => (monthRefs.current[m] = el)}
                tabIndex={m === focused.getMonth() ? 0 : -1}
                className="calendar-pick"
                aria-label={t('calendar.monthOfYear', capitalize(monthLong.format(monthStart)), year)}
                aria-pressed={Boolean(isSelected)}
                aria-disabled={disabled || undefined}
                data-selected={isSelected || undefined}
                data-today={(today.getFullYear() === year && today.getMonth() === m) || undefined}
                onClick={() => {
                  if (disabled) return
                  goTo(withMonth(focused, m))
                  show('days')
                }}
              >
                {capitalize(monthShort.format(monthStart).replace('.', ''))}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
