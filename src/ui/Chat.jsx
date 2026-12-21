import { useEffect, useLayoutEffect, useRef } from 'react'
import { Check, CheckCheck, CircleAlert, Clock } from 'lucide-react'
import { Avatar } from './Avatar.jsx'
import { cx } from './cx.js'
import { groupMessages, isNearBottom } from './chatRules.js'
import { useT } from './Language.jsx'

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const STATUS_ICON = { sending: Clock, sent: Check, read: CheckCheck, failed: CircleAlert }

/**
 * Burbuja de chat: un mensaje. Los tuyos (`from="me"`) llevan la luz encendida y quedan a la derecha; los de los
 * demás son oscuros y quedan a la izquierda, con el avatar de quien escribe.
 *
 * Props:
 * - from:     'them' (por defecto) | 'me'
 * - position: el lugar dentro de varios mensajes seguidos de la misma persona: 'single' (por defecto), 'first',
 *             'middle' o 'last'. Ajusta las esquinas, y el avatar y la hora salen solo en el último
 * - name:     quién escribe (para el avatar y para el lector de pantalla). En los tuyos, se dice "Vos"
 * - avatar:   la imagen de quien escribe (opcional; sin ella salen las iniciales)
 * - time:     la hora, como texto ("12:41")
 * - status:   solo en los tuyos: 'sending' | 'sent' | 'read' | 'failed'. Se ve como un ícono; el lector de pantalla y el
 *             tooltip dicen la palabra ("Leído"). Si es 'failed', el mensaje no llega: la burbuja pierde la luz y no muestra la hora
 * - showMeta: fuerza mostrar u ocultar la hora y el estado (por defecto, solo en el último del grupo)
 * - children: el texto del mensaje
 */
export function ChatBubble({ from = 'them', position = 'single', name, avatar, time, status, showMeta, className, children, ...props }) {
  const t = useT()
  const mine = from === 'me'
  const closing = position === 'last' || position === 'single'
  const failed = status === 'failed'
  const meta = (showMeta ?? closing) && (time || status)
  const author = mine ? t('chat.you') : name
  const StatusIcon = status ? STATUS_ICON[status] : null

  return (
    <div className={cx('chat-row', className)} data-from={from} data-position={position} {...props}>
      {!mine && (
        <span className="chat-avatar" aria-hidden="true">
          {closing && name && <Avatar name={name} src={avatar} size="sm" role="presentation" />}
        </span>
      )}
      <div className="chat-stack">
        <div className={cx('chat-bubble', mine && !failed && 'arc-ring')} data-failed={failed || undefined}>
          {author && <span className="sr-only">{author}: </span>}
          {children}
        </div>
        {meta && (
          <p className="chat-meta">
            {time && !failed && <time className="chat-time">{time}</time>}
            {status && (
              <span className="chat-status" data-status={status} title={t(`chat.${status}`)}>
                <StatusIcon size={14} aria-hidden="true" />
                <span className="sr-only">{t(`chat.${status}`)}</span>
              </span>
            )}
          </p>
        )}
      </div>
    </div>
  )
}

/** Tres puntos de luz que laten: alguien está escribiendo. `name` es quién (para el lector de pantalla). */
export function TypingIndicator({ name, avatar, className, ...props }) {
  const t = useT()
  return (
    <div className={cx('chat-row', className)} data-from="them" data-position="single" {...props}>
      <span className="chat-avatar" aria-hidden="true">
        {name && <Avatar name={name} src={avatar} size="sm" role="presentation" />}
      </span>
      <div className="chat-stack">
        <div className="chat-bubble chat-typing" role="status">
          <span className="chat-dot" aria-hidden="true" />
          <span className="chat-dot" aria-hidden="true" />
          <span className="chat-dot" aria-hidden="true" />
          <span className="sr-only">{name ? t('chat.typingName', name) : t('chat.typing')}</span>
        </div>
      </div>
    </div>
  )
}

/**
 * Conversación: la lista de mensajes, con el agrupado, los separadores y el desplazamiento resueltos.
 * Es una región `log`: el lector de pantalla anuncia los mensajes nuevos sin interrumpir lo que estaba leyendo.
 *
 * Props:
 * - messages: una lista de ítems, de tres tipos:
 *     { id, from: 'me' | 'them', name?, avatar?, text, time?, status? }   un mensaje
 *     { type: 'divider', id?, label }                                    un separador ("Hoy")
 *     { type: 'notice', id?, text }                                      un aviso del sistema, centrado
 * - typing:   un nombre (o true) para mostrar "está escribiendo" al final
 * - label:    el nombre accesible (por defecto, "Conversación")
 *
 * Ponele una altura (con `className` o `style`): la lista se desplaza adentro. Cuando llega un mensaje y estabas
 * al final, baja sola; si estabas leyendo más arriba, no te mueve.
 */
export function ChatThread({ messages, typing, label, className, ...props }) {
  const t = useT()
  const ref = useRef(null)
  const stick = useRef(true)
  const first = useRef(true)
  const items = groupMessages(messages)

  const onScroll = () => {
    if (ref.current) stick.current = isNearBottom(ref.current)
  }

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el || !stick.current) return
    el.scrollTo({ top: el.scrollHeight, behavior: first.current || reducedMotion() ? 'auto' : 'smooth' })
    first.current = false
  }, [messages.length, typing])

  return (
    <ol
      ref={ref}
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      aria-label={label ?? t('chat.label')}
      tabIndex={0}
      className={cx('chat-thread', className)}
      onScroll={onScroll}
      {...props}
    >
      {items.map((item, i) => {
        if (item.type === 'divider') {
          return (
            <li key={item.id ?? `d-${i}`} className="chat-divider">
              <span>{item.label}</span>
            </li>
          )
        }
        if (item.type === 'notice') {
          return (
            <li key={item.id ?? `n-${i}`} className="chat-notice">
              {item.text}
            </li>
          )
        }
        const { id, text, position, ...rest } = item
        return (
          <li key={id ?? i} className="chat-item" data-position={position}>
            <ChatBubble position={position} {...rest}>
              {text}
            </ChatBubble>
          </li>
        )
      })}
      {typing && (
        <li className="chat-item" data-position="single">
          <TypingIndicator name={typeof typing === 'string' ? typing : undefined} />
        </li>
      )}
    </ol>
  )
}
