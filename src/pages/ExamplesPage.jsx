import Examples from './Examples.jsx'
import SiteFooter from './SiteFooter.jsx'

// La página de /ejemplos: la galería de los cuatro ejemplos, con el mismo pie que la portada.
export default function ExamplesPage() {
  return (
    <>
      <Examples page />
      <SiteFooter />
    </>
  )
}
