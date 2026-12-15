import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from './Button.jsx'
import { useT } from './Language.jsx'

// El comando es de ejemplo: todavía no hay nada publicado con ese nombre.
const managers = [
  { id: 'pnpm', cmd: 'pnpm add arclit' },
  { id: 'npm', cmd: 'npm install arclit' },
  { id: 'yarn', cmd: 'yarn add arclit' },
  { id: 'bun', cmd: 'bun add arclit' },
]

/** Caja con el comando de instalación, con pestañas por gestor de paquetes y botón de copiar. */
export function InstallCommand() {
  const t = useT()
  const [pm, setPm] = useState('pnpm')
  const [copied, setCopied] = useState(false)
  const current = managers.find((m) => m.id === pm)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.cmd)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // Sin permiso de portapapeles: no hacemos nada.
    }
  }

  return (
    <div className="arc-ring rounded-[14px] border border-white/10 bg-[#0f1318] p-3">
      <div role="group" aria-label={t('install.manager')} className="flex flex-wrap gap-2">
        {managers.map((m) => (
          <Button
            key={m.id}
            size="xs"
            variant={pm === m.id ? 'glow' : 'off'}
            selected={pm === m.id}
            onClick={() => setPm(m.id)}
          >
            {m.id}
          </Button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-black/30 py-2 pr-2 pl-4">
        <code className="min-w-0 flex-1 overflow-x-auto font-mono text-sm whitespace-nowrap text-fg">
          <span className="text-muted select-none">$ </span>
          {current.cmd}
        </code>
        <Button variant="off" shape="square" onClick={copy} aria-label={t('install.copy')}>
          {copied ? <Check size={18} /> : <Copy size={18} />}
        </Button>
      </div>
      <p className="sr-only" role="status">
        {copied ? t('install.copied') : ''}
      </p>
      <p className="mt-3 font-mono text-[11px] text-muted">{t('install.note')}</p>
    </div>
  )
}
