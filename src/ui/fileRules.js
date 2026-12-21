// Reglas de la subida de archivos, sin nada de React para poder probarlas solas.

/** "1,5 MB", "820 KB"… El tamaño en bytes, con la unidad que corresponde. */
export function formatBytes(bytes, locale = 'es') {
  if (!Number.isFinite(bytes) || bytes < 0) return ''
  const units = ['B', 'KB', 'MB', 'GB']
  let value = bytes
  let i = 0
  while (value >= 1024 && i < units.length - 1) {
    value /= 1024
    i += 1
  }
  const digits = i === 0 || value >= 10 ? 0 : 1
  const text = new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'es-AR', { maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(value)
  return `${text} ${units[i]}`
}

/** ¿El archivo cumple con `accept`? Acepta extensiones (".pdf"), tipos ("image/png") y comodines ("image/*"). */
export function matchesAccept(file, accept) {
  if (!accept) return true
  const tokens = accept.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
  if (!tokens.length) return true
  const name = (file.name || '').toLowerCase()
  const type = (file.type || '').toLowerCase()
  return tokens.some((token) => {
    if (token.startsWith('.')) return name.endsWith(token)
    if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1))
    return type === token
  })
}

/**
 * Separa los archivos nuevos en aceptados y rechazados.
 * - current:  los archivos que ya estaban elegidos (cuentan para `maxFiles`)
 * - multiple: con false, el archivo nuevo reemplaza al anterior
 * Cada rechazo es { file, reason } con reason: 'type' | 'size' | 'count'.
 */
export function validateFiles(incoming, { accept, maxSize, maxFiles, current = [], multiple = true } = {}) {
  const base = multiple ? current : []
  const accepted = []
  const rejected = []
  for (const file of incoming) {
    if (!matchesAccept(file, accept)) rejected.push({ file, reason: 'type' })
    else if (maxSize != null && file.size > maxSize) rejected.push({ file, reason: 'size' })
    else if (!multiple && accepted.length >= 1) rejected.push({ file, reason: 'count' })
    else if (maxFiles != null && base.length + accepted.length >= maxFiles) rejected.push({ file, reason: 'count' })
    else accepted.push(file)
  }
  return { accepted, rejected, next: multiple ? [...base, ...accepted] : accepted.length ? accepted : current }
}
