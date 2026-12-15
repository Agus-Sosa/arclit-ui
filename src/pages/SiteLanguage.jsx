import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { Language } from '../ui.jsx'
import { copy } from './copy.js'
import { setDocsLocale } from './docs/i18n.js'

const SiteLanguageContext = createContext({ locale: 'es', setLocale: () => {}, c: copy.es })
const KEY = 'arclit-lang'

// El idioma que se ve al entrar: el que se eligió la última vez o, si no hay, el del navegador.
const initial = () => {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    // sin almacenamiento (modo privado): se sigue con el idioma del navegador
  }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es'
}

/**
 * Da a la portada su idioma ('es' o 'en'): guarda la elección, ajusta el `lang` de la página y le pasa el idioma a los componentes de Arclit que haya adentro.
 */
export function SiteLanguage({ children }) {
  const [choice, setLocale] = useState(initial)
  const locale = choice
  // La documentación lee el idioma de acá al dibujarse (ver docs/i18n.js).
  setDocsLocale(locale)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, choice)
    } catch {
      // no se pudo guardar: no pasa nada, vale para esta visita
    }
    const root = document.documentElement
    const before = root.lang
    root.lang = locale
    return () => {
      root.lang = before
    }
  }, [locale, choice])

  const value = useMemo(() => ({ locale, setLocale, c: copy[locale] }), [locale])
  return (
    <SiteLanguageContext.Provider value={value}>
      <Language locale={locale}>{children}</Language>
    </SiteLanguageContext.Provider>
  )
}

/** { locale, setLocale, c }: el idioma de la portada y sus textos. */
export const useSiteLanguage = () => useContext(SiteLanguageContext)
