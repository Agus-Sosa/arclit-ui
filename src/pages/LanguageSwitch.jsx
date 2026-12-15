import { Check, Languages } from 'lucide-react'
import { Menu } from '../ui.jsx'
import { useSiteLanguage } from './SiteLanguage.jsx'

// Un hueco del ancho de un ícono, para que los idiomas no elegidos queden alineados con el que tiene la tilde.
const Blank = ({ size }) => <span aria-hidden="true" style={{ width: size }} />

// El selector de idioma de la barra: un botón redondo con un ícono que abre la lista de idiomas.
export default function LanguageSwitch({ align = "end" }) {
  const { locale, setLocale, c } = useSiteLanguage()
  const options = [
    { id: 'es', label: c.lang.es },
    { id: 'en', label: c.lang.en },
  ]
  const current = options.find((o) => o.id === locale)
  return (
    <Menu
      align={align}
      shape="circle"
      size="sm"
      chevron={false}
      triggerLabel={`${c.lang.label}: ${current.label}`}
      label={<Languages size={18} aria-hidden="true" />}
      items={options.map((o) => ({
        ...o,
        icon: o.id === locale ? Check : Blank,
        onSelect: () => setLocale(o.id),
      }))}
    />
  )
}
