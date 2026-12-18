import { useEffect, useState } from 'react'

const QUERY = '(max-width: 767px)'

/** ¿La pantalla es de celular (menos de 768 px)? Se actualiza sola si cambia el ancho. */
export function usePhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const update = () => setPhone(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return phone
}
