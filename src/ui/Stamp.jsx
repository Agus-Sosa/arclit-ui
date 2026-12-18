import { useEffect, useState } from 'react'
import { sha256Short } from '../hash.js'
import { cx } from './cx.js'

/**
 * Sello de versión: versión, nombre y hash del componente, como un commit.
 *
 * El hash es REAL: son los primeros 7 caracteres del SHA-256 del código fuente del componente (`source`,
 * que se importa con `?raw`). Si el archivo cambia, aunque sea una coma, el hash cambia. Se puede comprobar
 * desde la terminal con:  sha256sum <archivo> | cut -c1-7
 */
export function Stamp({ version, name, source, file, className, ...props }) {
  const [hash, setHash] = useState(null)

  useEffect(() => {
    let alive = true
    if (!source) {
      setHash('—')
      return undefined
    }
    sha256Short(source)
      .then((h) => alive && setHash(h))
      .catch(() => alive && setHash('—')) // sin crypto.subtle (página no segura): no inventamos un hash
    return () => {
      alive = false
    }
  }, [source])

  return (
    <span
      title={file ? `SHA-256 de ${file} (primeros 7 caracteres)` : undefined}
      className={cx('inline-flex overflow-hidden rounded-full border border-white/15 bg-[var(--float)] font-mono text-[11px]', className)}
      {...props}
    >
      <span className="px-2.5 py-1 text-glow">{version}</span>
      <span className="border-l border-white/10 px-2.5 py-1 text-fg">{name}</span>
      <span className="min-w-[4.4rem] border-l border-white/10 px-2.5 py-1 text-muted">{hash ?? '·······'}</span>
    </span>
  )
}
