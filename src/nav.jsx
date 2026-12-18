// Punto de entrada de los componentes de navegación (`import { Navbar } from 'arclit/nav'`).
// Van aparte porque Navbar, Sidebar y Breadcrumbs usan react-router-dom: quien solo quiere los componentes de
// `arclit` no tiene que instalarlo. El Dock es de la documentación (trae sus propias secciones) y no forma parte
// del paquete.
export { default as BottomBar } from './nav/bottombar/BottomBar.jsx'
export { default as Breadcrumbs } from './nav/breadcrumbs/Breadcrumbs.jsx'
export { default as Island } from './nav/island/Island.jsx'
export { default as Navbar } from './nav/navbar/Navbar.jsx'
export { default as NavbarAccount, SignInButtons } from './nav/navbar/Account.jsx'
export { default as Pagination, pageRange } from './nav/pagination/Pagination.jsx'
export { Sidebar, SidebarUser } from './nav/sidebar/Sidebar.jsx'
export { default as Stepper } from './nav/stepper/Stepper.jsx'
export { default as Tabs, panelId, tabId } from './nav/tabs/Tabs.jsx'
