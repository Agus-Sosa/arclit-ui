import { createContext, useCallback, useContext } from 'react'
import { localeTag, translate } from './messages.js'

const LanguageContext = createContext('es')

/**
 * Elige el idioma de los textos fijos de todos los componentes que estén adentro ('es' o 'en').
 * Sin <Language>, los componentes usan español. Un texto que se pasa por una propiedad (`label`,
 * `placeholder`, `emptyText`…) siempre gana sobre el idioma.
 */
export function Language({ locale = 'es', children }) {
  return <LanguageContext.Provider value={locale}>{children}</LanguageContext.Provider>
}

/** El idioma actual ('es' o 'en'). */
export const useLocale = () => useContext(LanguageContext)

/** La etiqueta de idioma para Intl: 'es-AR' o 'en-US'. */
export const useLocaleTag = () => localeTag(useContext(LanguageContext))

/** Devuelve t(clave, ...datos): el texto fijo en el idioma actual. */
export function useT() {
  const locale = useContext(LanguageContext)
  return useCallback((key, ...args) => translate(locale, key, ...args), [locale])
}
