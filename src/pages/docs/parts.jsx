// Piezas compartidas por las páginas de documentación.
import { Stamp } from '../../ui.jsx'

const slugify = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/**
 * Cabecera de una pantalla. `stamp` ({ version, name, hash }) muestra el sello de versión del componente,
 * como un commit. El hash es real: sale del SHA-256 del código del componente (`stamp.source`).
 */
export function PageHeader({ title, stamp, children }) {
  return (
    <header className="pb-6">
      <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight">{title}</h1>
      {stamp && (
        <div className="mt-4">
          <Stamp {...stamp} />
        </div>
      )}
      {children && <p className="mt-4 max-w-xl text-lg text-muted">{children}</p>}
    </header>
  )
}

/**
 * Sección de la documentación.
 * - layout="cells" (por defecto): sus hijos son <Cell> y se acomodan en una grilla pareja.
 * - layout="stack": contenido libre, uno debajo del otro (usalo con <Preview>).
 */
export function Section({ n, title, note, layout = 'cells', children }) {
  return (
    <section id={slugify(title)} className="scroll-mt-28 py-8">
      <header className="mb-6 flex items-baseline gap-4 border-b border-line pb-3">
        {n && <span className="font-mono text-xs text-glow">{n}</span>}
        <h2 className="font-display text-lg font-bold tracking-tight">{title}</h2>
        {note && <p className="ml-auto hidden text-sm text-muted sm:block">{note}</p>}
      </header>
      {layout === 'cells' ? (
        // Celdas de ancho fijo y centradas: si la última fila queda incompleta, no queda una celda suelta a la izquierda.
        <div className="flex flex-wrap justify-center gap-5">{children}</div>
      ) : (
        <div className="flex flex-col gap-5">{children}</div>
      )}
    </section>
  )
}

/** Rectángulo negro donde se muestra un componente. */
export function Preview({ className = '', children }) {
  return (
    <div
      className={`arc-ring flex min-h-36 items-center justify-center rounded-2xl border border-white/10 bg-black p-8 ${className}`}
    >
      {children}
    </div>
  )
}

/** Un estado o variante: el componente en su rectángulo negro y, debajo, su nombre. */
export function Cell({ label, children }) {
  return (
    <div className="arc-ring flex w-52 flex-col overflow-hidden rounded-2xl border border-white/10 bg-black">
      <div className="flex min-h-32 flex-1 items-center justify-center p-4">{children}</div>
      <p className="border-t border-white/10 px-3 py-2.5 text-center font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
        {label}
      </p>
    </div>
  )
}
