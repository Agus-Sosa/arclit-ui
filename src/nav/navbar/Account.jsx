import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, UserRound } from 'lucide-react'
import { Avatar } from '../../ui/Avatar.jsx'
import { Button } from '../../ui/Button.jsx'
import { useT } from '../../ui/Language.jsx'

/**
 * Los botones de quien no inició sesión. Sirven en la barra y, en una barra angosta, dentro del menú
 * (<Navbar menuActions={<SignInButtons … />}>).
 */
export function SignInButtons({ onSignIn, onSignUp, signInLabel, signUpLabel, className = '' }) {
  const t = useT()
  signInLabel ??= t('account.signIn')
  signUpLabel ??= t('account.signUp')
  return (
    <>
      <Button variant="ghost" size="sm" className={className} onClick={onSignIn}>
        <UserRound size={18} aria-hidden="true" />
        {signInLabel}
      </Button>
      <Button size="sm" className={className} onClick={onSignUp}>
        {signUpLabel}
      </Button>
    </>
  )
}

/**
 * Cuenta de la barra superior: va en `actions` de <Navbar>.
 *
 * Sin sesión (`user` vacío) muestra "Iniciar sesión" y "Registrarse". En una barra angosta esos botones se esconden
 * de la barra: pasalos también a <Navbar menuActions> (con <SignInButtons>) y aparecen dentro del menú.
 * Con sesión muestra el avatar con una flecha; al tocarlo se abre un panel con el nombre, el correo y las opciones.
 *
 * Props:
 * - user:      { name, email?, src?, status? } o nada si no hay sesión
 * - items:     [{ id, label, icon?, onSelect?, danger? }] o { separator: true }, las opciones del panel
 * - onSignIn / onSignUp: lo que pasa al tocar los botones sin sesión
 * - signInLabel / signUpLabel: los textos de esos botones
 *
 * Teclado: Enter o Espacio abren el panel; Tab recorre las opciones; Escape lo cierra y devuelve el foco al avatar.
 * Es un "disclosure" (un botón con aria-expanded que muestra un panel), no un menú ARIA.
 */
export default function NavbarAccount({
  user,
  items = [],
  onSignIn,
  onSignUp,
  signInLabel,
  signUpLabel,
}) {
  const t = useT()
  signInLabel ??= t('account.signIn')
  signUpLabel ??= t('account.signUp')
  const panelId = useId()
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const [open, setOpen] = useState(false)

  // Un clic afuera lo cierra.
  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  // Si la sesión se cierra, el panel no queda abierto.
  useEffect(() => {
    if (!user) setOpen(false)
  }, [user])

  if (!user) {
    return (
      <div className="navbar-account" data-signed-out>
        <SignInButtons onSignIn={onSignIn} onSignUp={onSignUp} signInLabel={signInLabel} signUpLabel={signUpLabel} />
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className="navbar-account"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          triggerRef.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="navbar-avatar-button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t('account.of', user.name)}
        onClick={() => setOpen((o) => !o)}
      >
        <Avatar name={user.name} src={user.src} status={user.status} size="sm" />
        <ChevronDown size={16} className="navbar-chevron" aria-hidden="true" />
      </button>

      <div id={panelId} className="navbar-account-panel" data-open={open} inert={!open}>
        <div className="navbar-account-head">
          <Avatar name={user.name} src={user.src} size="md" />
          <div className="navbar-account-who">
            <p className="navbar-account-name">{user.name}</p>
            {user.email && <p className="navbar-account-email">{user.email}</p>}
          </div>
        </div>
        <ul>
          {items.map((item, i) => {
            if (item.separator) return <li key={`s${i}`} className="navbar-account-sep" role="separator" />
            const Icon = item.icon
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className="navbar-account-item"
                  data-danger={item.danger || undefined}
                  onClick={() => {
                    setOpen(false)
                    item.onSelect?.()
                  }}
                >
                  {Icon && <Icon size={17} aria-hidden="true" />}
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
