// Piezas compartidas por las páginas de documentación.
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button, Stamp } from '../../ui.jsx'
import { d, dc } from './i18n.js'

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

// Colores del código: la familia del violeta de Arclit (etiquetas en el lila de la marca, el resto en tonos
// cercanos) y el texto en el color normal. Todos superan 6:1 de contraste sobre el fondo del bloque.
const TOKEN_COLORS = {
  comment: 'text-muted',
  string: 'text-[#DDD6FE]',
  tag: 'text-glow',
  keyword: 'text-[#9D8DF1]',
  number: 'text-[#D8B4FE]',
  prop: 'text-[#A78BFA]',
}
const TOKEN_TYPES = ['comment', 'string', 'tag', 'keyword', 'number', 'prop']

// Un solo patrón con un grupo por tipo, en este orden: comentario, texto entre comillas, etiqueta, palabra clave,
// número, nombre de propiedad (lo que va antes de "=" o de ":").
const TOKEN = new RegExp(
  [
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/, // comentario
    /("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)/, // texto entre comillas
    /(<\/?[A-Za-z][\w.]*|<>|<\/>|\/>)/, // etiqueta
    /\b(const|let|import|from|export|default|return|function|new|true|false|null|undefined)\b/, // palabra clave
    /(\b\d+(?:\.\d+)?\b)/, // número
    /([A-Za-z_][\w-]*)(?==|:(?!\/))/, // propiedad
  ]
    .map((re) => re.source)
    .join('|'),
  'g',
)

/** Parte el código en pedazos de texto y pedazos coloreados. No cambia el texto, solo lo envuelve. */
export function highlight(code) {
  const out = []
  let last = 0
  for (const m of code.matchAll(TOKEN)) {
    if (m.index > last) out.push(code.slice(last, m.index))
    const type = TOKEN_TYPES[m.findIndex((g, i) => i > 0 && g !== undefined) - 1]
    out.push(
      <span key={m.index} className={TOKEN_COLORS[type]}>
        {m[0]}
      </span>,
    )
    last = m.index + m[0].length
  }
  if (last < code.length) out.push(code.slice(last))
  return out
}

/**
 * Fragmento de código con botón de copiar. `attached` lo pega debajo de una demostración (sin borde propio).
 * `code` es el texto tal cual: los colores los pone `highlight`.
 */
export function CodeBlock({ code, attached = false, className = '' }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(dc(code))
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // Sin permiso de portapapeles: no hacemos nada.
    }
  }
  return (
    <div className={`relative ${className}`}>
      <pre
        className={`overflow-x-auto p-5 pr-16 font-mono text-[13px] leading-7 text-fg ${
          attached ? 'border-t border-white/10 bg-[var(--float)]' : 'rounded-2xl border border-white/10 bg-black/40'
        }`}
      >
        <code>{highlight(dc(code))}</code>
      </pre>
      <div className="absolute top-3 right-3">
        <Button variant="off" shape="square" size="xs" onClick={copy} aria-label={d('Copiar código')}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </Button>
      </div>
      <p className="sr-only" role="status">
        {copied ? d('Código copiado') : ''}
      </p>
    </div>
  )
}

/**
 * Sección de la documentación.
 * - layout="cells" (por defecto): sus hijos son <Cell> y se acomodan en una grilla pareja.
 * - layout="stack": contenido libre, uno debajo del otro (usalo con <Preview>).
 * - code: fragmento de código que se muestra debajo, con botón de copiar.
 */
export function Section({ n, title, note, layout = 'cells', code, children }) {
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
      {code && <CodeBlock code={code} className="mt-5" />}
    </section>
  )
}

/** Rectángulo negro donde se muestra un componente. */
export function Preview({ className = '', children }) {
  return (
    <div
      // El borde del recuadro no se enciende con el foco: la luz es del componente que se muestra.
      className={`arc-ring flex min-h-36 items-center justify-center rounded-2xl border border-white/10 bg-black p-8 [&::after]:!opacity-0 ${className}`}
    >
      {children}
    </div>
  )
}

/**
 * Demostración con su código, como en la documentación de MUI: el resultado arriba y, pegado debajo, el
 * código que lo produce. `code` es el texto tal cual (sin colores).
 */
export function Demo({ code, className = '', children }) {
  return (
    <div className="arc-ring w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
      <div className={`flex min-h-36 items-center justify-center p-8 ${className}`}>{children}</div>
      <CodeBlock code={code} attached />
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
