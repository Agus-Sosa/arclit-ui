import { useState } from 'react'
import { AppWindow, BookOpen, Download, LogOut, MousePointerClick, PanelRight, Settings, Sparkles, TextCursorInput, UserRound } from 'lucide-react'
import Navbar from '../../nav/navbar/Navbar.jsx'
import NavbarAccount, { SignInButtons } from '../../nav/navbar/Account.jsx'
import { Button } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete de la barra superior, uno detrás del otro.
import navbarCode from '../../nav/navbar/Navbar.jsx?raw'
import accountCode from '../../nav/navbar/Account.jsx?raw'
import navbarStyles from '../../nav/navbar/navbar.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const navbarSource = navbarCode + accountCode + navbarStyles

const demo = localized(() => ([
  { id: 'inicio', label: d("Inicio") },
  { id: 'componentes', label: d("Componentes") },
  { id: 'instalacion', label: d("Instalación") },
  { id: 'precios', label: d("Precios") },
]))

// Una barra con desplegables: "Componentes" y "Recursos" abren un panel con tarjetas; "Precios" es un enlace común.
const dropdownDemo = localized(() => ([
  { id: 'inicio', label: d("Inicio") },
  {
    id: 'componentes',
    label: d("Componentes"),
    children: [
      { id: 'boton', label: d("Botón"), desc: d("Circular, píldora y cuadrado"), icon: MousePointerClick },
      { id: 'campo', label: d("Campo"), desc: d("Con el foco encendido"), icon: TextCursorInput },
      { id: 'modal', label: d("Modal"), desc: d("Con el arco que se enciende"), icon: AppWindow },
      { id: 'panel', label: d("Panel lateral"), desc: d("Una tarjeta que flota"), icon: PanelRight },
    ],
  },
  {
    id: 'recursos',
    label: d("Recursos"),
    children: [
      { id: 'guia', label: d("Guía"), desc: d("Cómo está pensado todo"), icon: BookOpen },
      { id: 'instalacion', label: d("Instalación"), desc: d("El comando y el color de la luz"), icon: Download },
      { id: 'novedades', label: d("Novedades"), desc: d("Lo último que se sumó"), icon: Sparkles },
    ],
  },
  { id: 'precios', label: d("Precios") },
]))

const brand = localized(() => ((
  <>arc<span className="text-glow">lit</span>
  </>
)))

const behaviors = localized(() => ([
  [d("La luz"), d("Es una sola línea, no una por enlace: al elegir otra página se desliza hasta ponerse debajo de la nueva, con un poco de elasticidad (se pasa apenas y se asienta). Se apoya sobre el borde de abajo de la barra.")],
  [d("Medida"), d("La barra mide el enlace de la página actual (el que dice aria-current) y le pasa a la luz su posición y su ancho. Si cambia el tamaño, o el enrutador cambia de página, se reajusta sola.")],
  [d("Con enrutador"), d("Si cada elemento lleva `to`, los enlaces son NavLink y la página actual se detecta sin que hagas nada. Sin `to`, son botones y la actual se indica con `value`.")],
  [d("Desplegables"), d("Un elemento con `children` es un botón que abre un panel con tarjetas (ícono, título y una línea). Se abre al pasar el mouse, y un clic o un toque lo deja fijo hasta que lo toques de nuevo o hagas clic afuera. Si se pasaría de un costado de la barra, el panel se corre lo justo para entrar.")],
  [d("Luz con desplegables"), d("Si la página actual está adentro de un desplegable, la luz de abajo se apoya en su botón.")],
  [d("Barra angosta"), d("Cuando la barra mide menos de 44 rem, los enlaces se esconden y aparece un botón de menú a la derecha. Se decide por el ancho de la barra, no por el de la pantalla, así anda igual dentro de una tarjeta.")],
  [d("Teclado"), d("Tab recorre los enlaces; el foco enciende el borde del enlace. En un desplegable: Enter o Espacio abren el panel, la flecha hacia abajo salta a su primera tarjeta, Tab sigue por las demás y Escape lo cierra y devuelve el foco al botón. En el menú de la barra angosta, Escape también cierra.")],
  [d("Accesibilidad"), d("Es un nav con nombre, y la página actual se marca con aria-current=\"page\". Los botones de los desplegables y del menú dicen si están abiertos (aria-expanded) y apuntan a su panel (aria-controls); un panel cerrado no recibe foco. Es el patrón de \"disclosure\" (un botón que muestra un panel), no un menú ARIA.")],
  [d("Fija arriba"), d("Con la propiedad sticky, la barra se queda pegada al borde de arriba mientras scrolleás.")],
  [d("Cuenta"), d("<NavbarAccount> va en `actions`. Sin sesión muestra \"Iniciar sesión\" (con el ícono de la persona) y \"Registrarse\"; en una barra angosta esos botones pasan al final del menú (con `menuActions`). Con sesión muestra el avatar con una flecha, y el panel trae el nombre, el correo y tus opciones; \"Cerrar sesión\" va en rojo.")],
  [d("Movimiento reducido"), d("Si el sistema lo pide, la luz salta de un enlace a otro sin viajar.")],
]))

// La cuenta de las demos: recibe la sesión de afuera para que cada demo pueda tener la suya.
function DemoAccount({ user, setUser }) {
  const signIn = () => setUser({ name: d("Ana Pérez"), email: 'ana@ejemplo.com', status: 'online' })
  return (
    <NavbarAccount
      user={user}
      onSignIn={signIn}
      onSignUp={signIn}
      items={[
        { id: 'perfil', label: d("Mi perfil"), icon: UserRound },
        { id: 'ajustes', label: d("Ajustes"), icon: Settings },
        { separator: true },
        { id: 'salir', label: d("Cerrar sesión"), icon: LogOut, danger: true, onSelect: () => setUser(null) },
      ]}
    />
  )
}

// La barra angosta con su propia sesión (independiente de la demo de arriba). Sin sesión, los botones de entrar y
// registrarse viven dentro del menú; con sesión, el avatar queda en la barra.
function NarrowDemo({ value, onChange }) {
  const [user, setUser] = useState(null)
  const signIn = () => setUser({ name: d("Ana Pérez"), email: 'ana@ejemplo.com', status: 'online' })
  return (
    <Navbar
      label={d("Ejemplo de barra angosta")}
      brand={brand()}
      items={demo()}
      value={value}
      onChange={onChange}
      actions={<DemoAccount user={user} setUser={setUser} />}
      menuActions={!user && <SignInButtons onSignIn={signIn} onSignUp={signIn} />}
    />
  )
}

export default function BarraSuperior() {
  const [wide, setWide] = useState('componentes')
  const [narrow, setNarrow] = useState('inicio')
  const [dropped, setDropped] = useState('inicio')
  const [user, setUser] = useState(null) // null = sin sesión
  const [account, setAccount] = useState('inicio')
  const signIn = () => setUser({ name: d("Ana Pérez"), email: 'ana@ejemplo.com', status: 'online' })
  const accountView = <DemoAccount user={user} setUser={setUser} />

  return (
    <>
      <PageHeader
        title={d("Barra superior")}
        stamp={{ version: 'v1', name: 'barra', file: 'src/nav/navbar/ (Navbar.jsx + Account.jsx + navbar.css)', source: navbarSource }}
      >{d("La barra clásica de un sitio: logo, enlaces y acciones. Debajo de la página actual hay una luz que se desliza cuando cambiás de una a otra.")}</PageHeader>

      <Section n="01" title={d("Con enlaces y acciones")} note={d("Elegí una página: la luz viaja hasta ella.")} layout="stack"
        code={`<Navbar
  label="Barra superior"
  brand={brand}
  items={[
    { id: 'inicio', label: 'Inicio' },
    { id: 'precios', label: 'Precios' },
  ]}
  value={value}
  onChange={setValue}
  actions={<Button size="sm">Empezar</Button>}
/>`}
      >
        <Preview className="py-12">
          <div className="w-full max-w-3xl">
            <Navbar
              label={d("Ejemplo de barra superior")}
              brand={brand()}
              items={demo()}
              value={wide}
              onChange={setWide}
              actions={
                <Button size="sm" variant="glow">{d("Empezar")}</Button>
              }
            />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Con menús desplegables")} note={d("Pasá el mouse por Componentes o Recursos, o usá el teclado.")} layout="stack"
        code={`const items = [
  { id: 'inicio', label: 'Inicio' },
  {
    id: 'componentes',
    label: 'Componentes',
    children: [
      { id: 'boton', label: 'Botón', desc: 'Circular, píldora y cuadrado', icon: MousePointerClick },
    ],
  },
]

<Navbar label="Barra con desplegables" brand={brand} items={items} value={value} onChange={setValue} />`}
      >
        {/* Alta a propósito: el panel abierto cuelga debajo de la barra y tiene que entrar en la caja. */}
        <Preview className="min-h-[26rem] items-start py-10 max-lg:min-h-[38rem]">
          <div className="w-full max-w-3xl">
            <Navbar
              label={d("Ejemplo de barra con desplegables")}
              brand={brand()}
              items={dropdownDemo()}
              value={dropped}
              onChange={setDropped}
              actions={
                <Button size="sm" variant="glow">{d("Empezar")}</Button>
              }
            />
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Con cuenta")} note={d("Elegí el estado arriba, o probalo vos: Registrarse entra y el avatar permite salir.")} layout="stack"
        code={`<Navbar
  label="Barra con cuenta"
  brand={brand}
  items={items}
  value={value}
  onChange={setValue}
  actions={<NavbarAccount user={user} onSignIn={signIn} onSignUp={signIn} items={menu} />}
  menuActions={!user && <SignInButtons onSignIn={signIn} onSignUp={signIn} />}
/>`}
      >
        <div className="flex justify-center gap-3 sm:justify-start">
          <Button variant="off" size="xs" selected={!user} onClick={() => setUser(null)}>{d("Sin sesión")}</Button>
          <Button variant="off" size="xs" selected={Boolean(user)} onClick={signIn}>{d("Con sesión")}</Button>
        </div>
        {/* Alta a propósito: el panel de la cuenta cuelga debajo de la barra y tiene que entrar en la caja. */}
        <Preview className="min-h-[22rem] items-start py-10">
          <div className="w-full max-w-3xl">
            <Navbar
              label={d("Ejemplo de barra con cuenta")}
              brand={brand()}
              items={demo()}
              value={account}
              onChange={setAccount}
              actions={accountView}
              menuActions={!user && <SignInButtons onSignIn={signIn} onSignUp={signIn} />}
            />
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("Angosta")} note={d("Mismo componente, en un ancho chico: los enlaces pasan a un menú.")} layout="stack"
        code={`// el mismo Navbar: en un ancho menor a 44 rem, los enlaces pasan a un menú
<Navbar label="Barra angosta" brand={brand} items={items} value={value} onChange={setValue} />`}
      >
        {/* Alta a propósito: el menú abierto cuelga debajo de la barra y tiene que entrar en la caja. */}
        <Preview className="min-h-[26rem] items-start py-10">
          <div className="w-full max-w-sm">
            <NarrowDemo value={narrow} onChange={setNarrow} />
          </div>
        </Preview>
      </Section>

      <Section n="05" title={d("Cómo se comporta")} layout="stack">
        <dl className="grid w-full max-w-3xl gap-x-8 gap-y-4 sm:grid-cols-[9rem_1fr]">
          {behaviors().map(([term, text]) => (
            <div key={term} className="contents">
              <dt className="font-medium text-fg">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}
