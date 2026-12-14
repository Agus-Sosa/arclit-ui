// Genera el "registro" de Arclit: una copia de los fuentes de cada componente y un manifiesto por componente.
// Un manifiesto es una ficha (JSON) con los archivos del componente, el hash SHA-256 de cada uno y
// de qué otros componentes depende. Sigil (o cualquier herramienta) lo puede leer sin saber nada de Arclit.
//
// Uso: node scripts/build-registry.mjs   (o: pnpm build:registry)
import { createHash } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const ui = join(root, 'src/ui')
const out = join(root, 'registry')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))

// Archivos de src/ui que no son componentes para copiar (solo sirven a la documentación).
const SKIP = new Set(['InstallCommand', 'Stamp'])

const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex')

const names = readdirSync(ui)
  .filter((f) => f.endsWith('.jsx') && !SKIP.has(basename(f, '.jsx')))
  .map((f) => basename(f, '.jsx'))
  .sort()

// El nombre de un componente es su archivo en minúsculas: Button.jsx -> "button".
const idOf = (file) => basename(file).replace(/\.(jsx|js)$/, '').toLowerCase()

const entry = (path) => ({ path, hash: sha256(readFileSync(join(ui, path))) })

// ¿El JSX usa clases de Tailwind (utilidades como "inline-flex", "px-6", "text-fg", "sr-only")?
// Es una heurística: busca esas utilidades dentro de los className. Las clases propias de Arclit
// ("card-header", "alert-body"...) no coinciden, porque su estilo vive en el .css del componente.
const TAILWIND =
  /(?:^|[\s"'`{])(?:sr-only|(?:inline-)?(?:flex|grid|block)|(?:items|justify|self)-[a-z]+|(?:p|px|py|m|mx|my|mt|mb|gap|size|h|w|min-w|max-w)-[\w.[\]/]+|rounded(?:-[\w[\]]+)?|text-(?:fg|muted|glow|\[[^\]]+\]|xs|sm|base|lg)|font-(?:sans|mono|display|medium|bold)|bg-[\w[\]#/]+|border(?:-[\w[\]/]+)?|shrink-0|overflow-\w+)(?=[\s"'`}]|$)/

const usesTailwind = (source) =>
  [...source.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\}|\{'([^']*)'\})/g)].some((m) =>
    TAILWIND.test(m[1] ?? m[2] ?? m[3] ?? ''),
  ) || /cx\(\s*'[^']*'/.test(source) && [...source.matchAll(/cx\(([^)]*)\)/g)].some((m) => TAILWIND.test(m[1]))

const manifestOf = (name) => {
  const jsx = `${name}.jsx`
  const css = `${name.toLowerCase()}.css`
  const source = readFileSync(join(ui, jsx), 'utf8')
  const files = [jsx, ...(existsSync(join(ui, css)) ? [css] : [])]

  const imports = [...source.matchAll(/^import .* from '([^']+)'/gm)].map((m) => m[1])
  const requires = [...new Set(imports.filter((i) => i.startsWith('./')).map(idOf))].sort()
  const dependencies = [...new Set(imports.filter((i) => !i.startsWith('.')))].sort()

  return {
    name: name.toLowerCase(),
    version: pkg.version,
    files: files.map(entry).map((f) => ({ ...f, source: `../components/${f.path}` })),
    dependencies,
    requires,
    styles: 'arclit/styles.css',
    needsTailwind: usesTailwind(source),
  }
}

rmSync(out, { recursive: true, force: true })
mkdirSync(join(out, 'components'), { recursive: true })
mkdirSync(join(out, 'manifests'), { recursive: true })

// Ayudas compartidas: cada src/ui/*.js (cx.js, plain.js, chartMath.js...) tiene su propio manifiesto, y los
// componentes que las importan las listan en `requires`.
const helpers = readdirSync(ui)
  .filter((f) => f.endsWith('.js'))
  .sort()
  .map((f) => ({
    name: idOf(f),
    version: pkg.version,
    files: [{ ...entry(f), source: `../components/${f}` }],
    dependencies: [],
    requires: [],
  }))

const manifests = [...helpers, ...names.map(manifestOf)]

// Si un componente necesita a otro que usa Tailwind, también lo necesita él (Alert usa Button).
const byName = Object.fromEntries(manifests.map((m) => [m.name, m]))
const needs = (m, seen = new Set()) => {
  if (seen.has(m.name)) return false
  seen.add(m.name)
  return m.needsTailwind === true || m.requires.some((r) => byName[r] && needs(byName[r], seen))
}
for (const m of manifests) if ('needsTailwind' in m) m.needsTailwind = needs(m)

for (const m of manifests) {
  for (const f of m.files) copyFileSync(join(ui, f.path), join(out, 'components', f.path))
  writeFileSync(join(out, 'manifests', `${m.name}.json`), `${JSON.stringify(m, null, 2)}\n`)
}
writeFileSync(
  join(out, 'manifests', 'index.json'),
  `${JSON.stringify({ name: pkg.name, version: pkg.version, components: manifests.map((m) => m.name) }, null, 2)}\n`,
)

console.log(`registro: ${manifests.length} manifiestos en registry/manifests`)
