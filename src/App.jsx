import { Suspense, useEffect } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { usePhone } from './usePhone.js'
import SiteHeader from './pages/SiteHeader.jsx'
import { SiteLanguage, useSiteLanguage } from './pages/SiteLanguage.jsx'
import PageBoundary from './pages/PageBoundary.jsx'
import { componentPages, DocsLayout, examplePages, ExamplesPage, guidePages, Home, SiteIsland } from './pages/routes.js'
import { ToastProvider } from './ui.jsx'

const toRoutes = (pages) =>
  Object.entries(pages).map(([path, Page]) => (path ? <Route key={path} path={path} element={<Page />} /> : <Route key="index" index element={<Page />} />))

export default function App() {
  return (
    <SiteLanguage>
      <AppBody />
    </SiteLanguage>
  )
}

function AppBody() {
  const { c } = useSiteLanguage()
  const { pathname } = useLocation()
  const inDocs = pathname.startsWith('/componentes') || pathname.startsWith('/documentacion')
  const inExamples = pathname.startsWith('/ejemplos/')
  const phone = usePhone()

  // Título por pantalla y vuelta arriba al cambiar.
  useEffect(() => {
    document.title = pathname.startsWith('/componentes') ? c.docsTitle : pathname.startsWith('/documentacion') ? c.guidesTitle : 'Arclit'
    window.scrollTo(0, 0)
  }, [pathname, c.docsTitle, c.guidesTitle])

  return (
    <ToastProvider>
      {/* La isla acompaña a la documentación (en un celular, la navegación es la barra inferior de DocsLayout). La portada lleva su propia barra, y los ejemplos son sitios aparte. */}
      {inDocs && (
        <>
          {/* La isla trae su capa que difumina y oscurece la página mientras está abierta. */}
          {!phone && (
            <Suspense fallback={null}>
              <SiteIsland />
            </Suspense>
          )}
        </>
      )}
      {inExamples && (
        <Link
          to="/"
          data-back-link
          className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-[10px] bg-black/70 px-3.5 py-2 text-[13px] font-medium text-white no-underline shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] backdrop-blur-md transition-colors hover:text-glow"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          {c.back}
        </Link>
      )}
      <PageBoundary key={inDocs ? 'docs' : pathname} full>
        <Routes>
          {/* La documentación usa toda la pantalla (menú lateral pegado a la izquierda). */}
          <Route path="/componentes" element={<DocsLayout />}>
            {toRoutes(componentPages)}
            <Route path="instalacion" element={<Navigate to="/documentacion/instalacion" replace />} />
            <Route path="navegacion" element={<Navigate to="/componentes/navegacion/isla" replace />} />
            {/* Una dirección que no existe dentro de la documentación vuelve al inicio de la sección (no a la portada, que trae su propia barra y chocaría con la isla). */}
            <Route path="*" element={<Navigate to="/componentes" replace />} />
          </Route>
          <Route path="/documentacion" element={<DocsLayout />}>
            {toRoutes(guidePages)}
            <Route path="*" element={<Navigate to="/documentacion" replace />} />
          </Route>
          {Object.entries(examplePages).map(([path, Page]) => (
            <Route key={path} path={`/ejemplos/${path}`} element={<Page />} />
          ))}
          <Route
            path="/ejemplos"
            element={
              <div className="mx-auto max-w-7xl px-6 pb-20">
                <SiteHeader />
                <ExamplesPage />
              </div>
            }
          />
          <Route
            path="*"
            element={
              // `isolate`: the light goes behind the content but above the page background.
              <div className="isolate mx-auto max-w-7xl px-6 pb-20">
                <SiteHeader />
                <Home />
              </div>
            }
          />
        </Routes>
      </PageBoundary>
    </ToastProvider>
  )
}
