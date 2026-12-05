// Une clases ignorando los valores vacíos.
export const cx = (...parts) => parts.filter(Boolean).join(' ')
