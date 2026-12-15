import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '../../ui/Button.jsx'
import { useT } from '../../ui/Language.jsx'

/**
 * Qué páginas mostrar: siempre la primera, la última, la actual y las `siblings` de cada lado. Los huecos
 * se resumen con "…", salvo que falte una sola página (entonces se muestra ella, que ocupa lo mismo).
 */
export function pageRange(current, count, siblings = 1) {
  const wanted = new Set([1, count, current])
  for (let i = 1; i <= siblings; i++) {
    wanted.add(current - i)
    wanted.add(current + i)
  }
  const pages = [...wanted].filter((p) => p >= 1 && p <= count).sort((a, b) => a - b)
  const out = []
  pages.forEach((page, i) => {
    if (i > 0) {
      const gap = page - pages[i - 1]
      if (gap === 2) out.push(pages[i - 1] + 1)
      else if (gap > 2) out.push('…')
    }
    out.push(page)
  })
  return out
}

/**
 * Paginación: para moverse entre páginas de una lista larga. La página actual es la encendida; las flechas de
 * los costados llevan a la anterior y a la siguiente, y se apagan en los extremos.
 *
 * Props:
 * - page:      la página actual (empieza en 1)
 * - pageCount: cuántas hay
 * - onChange:  (página: number) => void
 * - siblings:  cuántas páginas mostrar a cada lado de la actual (1 por defecto)
 * - label:     el nombre accesible (por defecto, "Paginación")
 *
 * Accesibilidad: es un <nav> con una lista; la página actual lleva aria-current="page" y cada botón dice a
 * qué página lleva ("Ir a la página 4").
 */
export default function Pagination({ page, pageCount, onChange, siblings = 1, label }) {
  const t = useT()
  label ??= t('pagination.label')
  const go = (target) => onChange?.(Math.min(pageCount, Math.max(1, target)))

  return (
    <nav aria-label={label}>
      <ul className="pagination">
        <li>
          <Button variant="off" shape="circle" size="sm" aria-label={t('pagination.prev')} disabled={page <= 1} onClick={() => go(page - 1)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </Button>
        </li>
        {pageRange(page, pageCount, siblings).map((item, i) => (
          <li key={item === '…' ? `gap-${i}` : item}>
            {item === '…' ? (
              <span className="pagination-gap" aria-hidden="true">
                …
              </span>
            ) : (
              <Button
                variant={item === page ? 'glow' : 'off'}
                shape="square"
                size="sm"
                aria-label={t('pagination.goTo', item)}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => go(item)}
              >
                {item}
              </Button>
            )}
          </li>
        ))}
        <li>
          <Button variant="off" shape="circle" size="sm" aria-label={t('pagination.next')} disabled={page >= pageCount} onClick={() => go(page + 1)}>
            <ChevronRight size={18} aria-hidden="true" />
          </Button>
        </li>
      </ul>
    </nav>
  )
}
