// SHA-256 de un texto, en hexadecimal. Es el mismo cálculo que hace Ledger con el contenido de un archivo.
// Usa la API estándar del navegador (crypto.subtle), que solo existe en páginas seguras (https o localhost).
export async function sha256(text) {
  const bytes = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** Los primeros caracteres del SHA-256, como el hash corto de un commit. */
export async function sha256Short(text, length = 7) {
  return (await sha256(text)).slice(0, length)
}
