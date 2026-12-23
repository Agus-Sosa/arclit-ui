// Idioma de la documentación. Lo fija SiteLanguage antes de dibujar las páginas, y cada cambio de idioma vuelve a
// montar la página, así que los textos se leen de acá al dibujarla.
let locale = 'es'
export const setDocsLocale = (value) => {
  locale = value
}

// The English dictionary is big, so only who reads in English downloads it (Spanish is written in the pages).
let en = {}
let loading = null
export const loadDictionary = (to = locale) => {
  if (to !== 'en') return Promise.resolve()
  loading ??= import('./en.js').then(
    (module) => {
      en = module.default
    },
    (error) => {
      loading = null // the next attempt asks for it again
      throw error
    },
  )
  return loading
}

/** Traduce un texto de la documentación. El texto original (en español) es la clave; sin traducción, queda como está. */
const bare = (text) => (text.includes('|') ? text.slice(0, text.indexOf('|')) : text)
export const d = (text) => (locale === 'en' && en[text]) || bare(text)

/** Datos con texto definidos fuera de un componente: se arman una vez por idioma y se reusan. */
export const localized = (make) => {
  const memo = {}
  return () => (memo[locale] ??= make())
}

const QUOTED = /(["'`])((?:\\.|(?!\1)[^\\\n])*)\1/g
const BETWEEN_TAGS = />([^<>{}\n]+)</g
const COMMENT = /(?<![:\w])\/\/ ?([^\n]*)/g
const BLOCK_COMMENT = /\/\*\s*([^*]*?)\s*\*\//g
const TEXT_LINE = /^([ \t]*)([^\s<>{}=;()[\]`'"/][^<>{}\n]*)$/gm

/** Traduce los textos que aparecen dentro de un fragmento de código de ejemplo: comillas, texto entre etiquetas, líneas de texto y comentarios. */
export const dc = (code) => {
  if (locale !== 'en') return code
  return code
    .replace(BLOCK_COMMENT, (all, text) => (en[text] ? `/* ${en[text]} */` : all))
    .replace(COMMENT, (all, text) => (en[text.trim()] ? `// ${en[text.trim()]}` : all))
    .replace(QUOTED, (all, quote, inner) => {
      const key = inner.trim()
      return en[key] ? `${quote}${inner.replace(key, en[key])}${quote}` : all
    })
    .replace(BETWEEN_TAGS, (all, text) => {
      const key = text.trim()
      return en[key] ? `>${text.replace(key, en[key])}<` : all
    })
    .replace(TEXT_LINE, (all, space, text) => (en[text.trim()] ? `${space}${en[text.trim()]}` : all))
}
