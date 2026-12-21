import { useId, useRef, useState } from 'react'
import { File as FileIcon, Upload, X } from 'lucide-react'
import { cx } from './cx.js'
import { formatBytes, validateFiles } from './fileRules.js'
import { useLocale, useT } from './Language.jsx'

/**
 * Subida de archivos: una zona donde soltar archivos o tocar para elegirlos, con la lista de lo elegido.
 * No sube nada: te entrega los archivos (`File`) y vos hacés el envío.
 *
 * Props:
 * - value / defaultValue / onChange: la lista de archivos elegidos (File[]). Con `value` la controlás vos
 * - accept:   qué se acepta, como en <input accept>: ".pdf", "image/png", "image/*", separados por coma
 * - maxSize:  el peso máximo de cada archivo, en bytes
 * - maxFiles: cuántos archivos como máximo (con `multiple`)
 * - multiple: false para elegir un solo archivo; el nuevo reemplaza al anterior (por defecto, true)
 * - onReject: (rechazos) => void. Cada rechazo es { file, reason: 'type' | 'size' | 'count' }
 * - label:    el nombre accesible de la zona. Si lo omitís, se usa el título
 * - title / hint: los textos de la zona. Si no los pasás, se usan los de por defecto en el idioma actual
 * - disabled
 *
 * Teclado: el campo de archivos real está adentro, así que Tab llega a la zona y Enter o Espacio abren el selector.
 * Los archivos rechazados se avisan en un texto que el lector de pantalla anuncia.
 */
export function FileDropzone({
  value,
  defaultValue = [],
  onChange,
  accept,
  maxSize,
  maxFiles,
  multiple = true,
  onReject,
  label,
  title,
  hint,
  disabled = false,
  className,
  ...props
}) {
  const t = useT()
  const locale = useLocale()
  const id = useId()
  const input = useRef(null)
  const depth = useRef(0)
  const controlled = value !== undefined
  const [inner, setInner] = useState(defaultValue)
  const [dragging, setDragging] = useState(false)
  const [errors, setErrors] = useState([])
  const files = controlled ? value : inner

  const addFiles = (incoming) => {
    if (disabled || !incoming.length) return
    const { rejected, next } = validateFiles(incoming, { accept, maxSize, maxFiles, current: files, multiple })
    setErrors(
      rejected.map(({ file, reason }) =>
        reason === 'type'
          ? t('dropzone.rejectType', file.name)
          : reason === 'size'
            ? t('dropzone.rejectSize', file.name, formatBytes(maxSize, locale))
            : t('dropzone.rejectCount', multiple ? maxFiles : 1),
      ),
    )
    if (rejected.length) onReject?.(rejected)
    if (next !== files) {
      if (!controlled) setInner(next)
      onChange?.(next)
    }
  }

  const remove = (index) => {
    const next = files.filter((_, i) => i !== index)
    setErrors([])
    if (!controlled) setInner(next)
    onChange?.(next)
  }

  const onDrop = (e) => {
    e.preventDefault()
    depth.current = 0
    setDragging(false)
    addFiles([...e.dataTransfer.files])
  }

  const hintText = hint ?? [
    accept && accept,
    maxSize != null && t('dropzone.upTo', formatBytes(maxSize, locale)),
  ].filter(Boolean).join(' · ')

  return (
    <div className={cx('dropzone', className)} {...props}>
      <label
        htmlFor={id}
        className="dropzone-zone arc-ring"
        data-dragging={dragging || undefined}
        data-disabled={disabled || undefined}
        onDragEnter={(e) => {
          e.preventDefault()
          depth.current += 1
          if (!disabled) setDragging(true)
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={() => {
          depth.current = Math.max(0, depth.current - 1)
          if (depth.current === 0) setDragging(false)
        }}
        onDrop={onDrop}
      >
        <input
          ref={input}
          id={id}
          type="file"
          className="dropzone-input"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-label={label}
          onChange={(e) => {
            addFiles([...e.target.files])
            e.target.value = ''
          }}
        />
        <span className="dropzone-icon" aria-hidden="true">
          <Upload size={22} />
        </span>
        <span className="dropzone-title">{title ?? t('dropzone.title')}</span>
        {hintText && <span className="dropzone-hint">{hintText}</span>}
      </label>

      <p className="dropzone-errors" role="status">
        {errors.map((text) => (
          <span key={text} className="dropzone-error">{text}</span>
        ))}
      </p>

      {files.length > 0 && (
        <ul className="dropzone-list" aria-label={t('dropzone.list')}>
          {files.map((file, i) => (
            <li key={`${i}-${file.name}-${file.size}`} className="dropzone-file">
              <FileIcon size={18} aria-hidden="true" className="dropzone-file-icon" />
              <span className="dropzone-file-name">{file.name}</span>
              <span className="dropzone-file-size">{formatBytes(file.size, locale)}</span>
              <button type="button" className="dropzone-remove" aria-label={t('dropzone.remove', file.name)} disabled={disabled} onClick={() => remove(i)}>
                <X size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
