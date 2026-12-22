import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SiteIsland from './pages/docs/SiteIsland.jsx'
import { usePhone } from './usePhone.js'
import SiteHeader from './pages/SiteHeader.jsx'
import { SiteLanguage, useSiteLanguage } from './pages/SiteLanguage.jsx'
import Home from './pages/Home.jsx'
import ExamplesPage from './pages/ExamplesPage.jsx'
import Tablero from './pages/examples/Tablero.jsx'
import Landing from './pages/examples/Landing.jsx'
import Ajustes from './pages/examples/Ajustes.jsx'
import Agenda from './pages/examples/Agenda.jsx'
import DocsLayout from './pages/docs/DocsLayout.jsx'
import Resumen from './pages/docs/Resumen.jsx'
import Instalacion from './pages/docs/Instalacion.jsx'
import Boton from './pages/docs/Boton.jsx'
import Campo from './pages/docs/Campo.jsx'
import Acordeon from './pages/docs/Acordeon.jsx'
import AvatarPage from './pages/docs/Avatar.jsx'
import ModalPage from './pages/docs/Modal.jsx'
import Insignia from './pages/docs/Insignia.jsx'
import TooltipPage from './pages/docs/Tooltip.jsx'
import Aviso from './pages/docs/Aviso.jsx'
import Interruptor from './pages/docs/Interruptor.jsx'
import Deslizador from './pages/docs/Deslizador.jsx'
import Calendario from './pages/docs/Calendario.jsx'
import CampoDeFecha from './pages/docs/CampoDeFecha.jsx'
import Selector from './pages/docs/Selector.jsx'
import ControlSegmentado from './pages/docs/ControlSegmentado.jsx'
import Carrusel from './pages/docs/Carrusel.jsx'
import Testimonio from './pages/docs/Testimonio.jsx'
import LineaDeTiempo from './pages/docs/LineaDeTiempo.jsx'
import CodigoDeVerificacion from './pages/docs/CodigoDeVerificacion.jsx'
import SubidaDeArchivos from './pages/docs/SubidaDeArchivos.jsx'
import BurbujasDeChat from './pages/docs/BurbujasDeChat.jsx'
import Puntuacion from './pages/docs/Puntuacion.jsx'
import CampoNumerico from './pages/docs/CampoNumerico.jsx'
import TarjetaDePlan from './pages/docs/TarjetaDePlan.jsx'
import Cifra from './pages/docs/Cifra.jsx'
import Actividad from './pages/docs/Actividad.jsx'
import Graficos from './pages/docs/Graficos.jsx'
import PaletaDeComandos from './pages/docs/PaletaDeComandos.jsx'
import CampoConBusqueda from './pages/docs/CampoConBusqueda.jsx'
import EstadoVacio from './pages/docs/EstadoVacio.jsx'
import PieDePagina from './pages/docs/PieDePagina.jsx'
import PopoverPage from './pages/docs/PopoverPage.jsx'
import Recorrido from './pages/docs/Recorrido.jsx'
import Etiqueta from './pages/docs/Etiqueta.jsx'
import DeslizadorDeRango from './pages/docs/DeslizadorDeRango.jsx'
import Progreso from './pages/docs/Progreso.jsx'
import Cargando from './pages/docs/Cargando.jsx'
import Tarjeta from './pages/docs/Tarjeta.jsx'
import Desplegable from './pages/docs/Desplegable.jsx'
import Casilla from './pages/docs/Casilla.jsx'
import Opciones from './pages/docs/Opciones.jsx'
import AreaDeTexto from './pages/docs/AreaDeTexto.jsx'
import Alerta from './pages/docs/Alerta.jsx'
import Esqueleto from './pages/docs/Esqueleto.jsx'
import Migas from './pages/docs/Migas.jsx'
import Tabla from './pages/docs/Tabla.jsx'
import Panel from './pages/docs/Panel.jsx'
import Paginacion from './pages/docs/Paginacion.jsx'
import Pasos from './pages/docs/Pasos.jsx'
import Separador from './pages/docs/Separador.jsx'
import Tecla from './pages/docs/Tecla.jsx'
import { ToastProvider } from './ui.jsx'
import Isla from './pages/docs/Isla.jsx'
import Documentacion from './pages/docs/Documentacion.jsx'
import Luz from './pages/docs/Luz.jsx'
import Accesibilidad from './pages/docs/Accesibilidad.jsx'
import Copiar from './pages/docs/Copiar.jsx'
import Novedades from './pages/docs/Novedades.jsx'
import Dock from './pages/docs/Dock.jsx'
import Pestanas from './pages/docs/Pestanas.jsx'
import BarraInferior from './pages/docs/BarraInferior.jsx'
import BarraSuperior from './pages/docs/BarraSuperior.jsx'
import BarraLateral from './pages/docs/BarraLateral.jsx'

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
          {!phone && <SiteIsland />}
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
      <Routes>
        {/* La documentación usa toda la pantalla (menú lateral pegado a la izquierda). */}
        <Route path="/componentes" element={<DocsLayout />}>
          <Route index element={<Resumen />} />
          <Route path="todos" element={<Resumen />} />
          <Route path="instalacion" element={<Navigate to="/documentacion/instalacion" replace />} />
          <Route path="boton" element={<Boton />} />
          <Route path="campo" element={<Campo />} />
          <Route path="acordeon" element={<Acordeon />} />
          <Route path="avatar" element={<AvatarPage />} />
          <Route path="modal" element={<ModalPage />} />
          <Route path="insignia" element={<Insignia />} />
          <Route path="tooltip" element={<TooltipPage />} />
          <Route path="aviso" element={<Aviso />} />
          <Route path="interruptor" element={<Interruptor />} />
          <Route path="deslizador" element={<Deslizador />} />
          <Route path="calendario" element={<Calendario />} />
          <Route path="campo-de-fecha" element={<CampoDeFecha />} />
          <Route path="selector" element={<Selector />} />
          <Route path="control-segmentado" element={<ControlSegmentado />} />
          <Route path="carrusel" element={<Carrusel />} />
          <Route path="testimonio" element={<Testimonio />} />
          <Route path="linea-de-tiempo" element={<LineaDeTiempo />} />
          <Route path="codigo-de-verificacion" element={<CodigoDeVerificacion />} />
          <Route path="subida-de-archivos" element={<SubidaDeArchivos />} />
          <Route path="puntuacion" element={<Puntuacion />} />
          <Route path="burbujas-de-chat" element={<BurbujasDeChat />} />
          <Route path="campo-numerico" element={<CampoNumerico />} />
          <Route path="tarjeta-de-plan" element={<TarjetaDePlan />} />
          <Route path="cifra" element={<Cifra />} />
          <Route path="graficos" element={<Graficos />} />
          <Route path="actividad" element={<Actividad />} />
          <Route path="paleta-de-comandos" element={<PaletaDeComandos />} />
          <Route path="popover" element={<PopoverPage />} />
          <Route path="recorrido" element={<Recorrido />} />
          <Route path="estado-vacio" element={<EstadoVacio />} />
          <Route path="pie-de-pagina" element={<PieDePagina />} />
          <Route path="campo-con-busqueda" element={<CampoConBusqueda />} />
          <Route path="etiqueta" element={<Etiqueta />} />
          <Route path="deslizador-de-rango" element={<DeslizadorDeRango />} />
          <Route path="progreso" element={<Progreso />} />
          <Route path="cargando" element={<Cargando />} />
          <Route path="tarjeta" element={<Tarjeta />} />
          <Route path="menu" element={<Desplegable />} />
          <Route path="casilla" element={<Casilla />} />
          <Route path="opciones" element={<Opciones />} />
          <Route path="area-de-texto" element={<AreaDeTexto />} />
          <Route path="alerta" element={<Alerta />} />
          <Route path="esqueleto" element={<Esqueleto />} />
          <Route path="tabla" element={<Tabla />} />
          <Route path="panel" element={<Panel />} />
          <Route path="separador" element={<Separador />} />
          <Route path="tecla" element={<Tecla />} />
          {/* Navegación: una categoría de componentes con varias formas de navegar (hoy, la isla dinámica). */}
          <Route path="navegacion">
            <Route index element={<Navigate to="isla" replace />} />
            <Route path="isla" element={<Isla />} />
            <Route path="dock" element={<Dock />} />
            <Route path="barra-superior" element={<BarraSuperior />} />
            <Route path="barra-lateral" element={<BarraLateral />} />
            <Route path="barra-inferior" element={<BarraInferior />} />
            <Route path="pestanas" element={<Pestanas />} />
            <Route path="migas" element={<Migas />} />
            <Route path="paginacion" element={<Paginacion />} />
            <Route path="pasos" element={<Pasos />} />
          </Route>
          {/* Una dirección que no existe dentro de la documentación vuelve al inicio de la sección (no a la portada, que trae su propia barra y chocaría con la isla). */}
          <Route path="*" element={<Navigate to="/componentes" replace />} />
        </Route>
        <Route path="/documentacion" element={<DocsLayout />}>
          <Route index element={<Documentacion />} />
          <Route path="instalacion" element={<Instalacion />} />
          <Route path="luz" element={<Luz />} />
          <Route path="accesibilidad" element={<Accesibilidad />} />
          <Route path="copiar" element={<Copiar />} />
          <Route path="novedades" element={<Novedades />} />
          <Route path="*" element={<Navigate to="/documentacion" replace />} />
        </Route>
        <Route path="/ejemplos/tablero" element={<Tablero />} />
        <Route path="/ejemplos/landing" element={<Landing />} />
        <Route
          path="/ejemplos"
          element={
            <div className="mx-auto max-w-7xl px-6 pb-20">
              <SiteHeader />
              <ExamplesPage />
            </div>
          }
        />
        <Route path="/ejemplos/ajustes" element={<Ajustes />} />
        <Route path="/ejemplos/agenda" element={<Agenda />} />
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
    </ToastProvider>
  )
}
