import { useEffect, useRef, useState } from 'react'
import { SendHorizontal } from 'lucide-react'
import { Button, ChatBubble, ChatThread, Field } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete, uno detrás del otro.
import chatCode from '../../ui/Chat.jsx?raw'
import chatRulesCode from '../../ui/chatRules.js?raw'
import chatStyles from '../../ui/chat.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const chatSource = chatCode + chatRulesCode + chatStyles

const conversation = localized(() => ([
  { type: 'divider', label: d("Hoy") },
  { id: 1, from: 'them', name: 'Lucía', text: d("¡Hola! ¿Pudiste probar la nueva versión?"), time: '10:02' },
  { id: 2, from: 'them', name: 'Lucía', text: d("Me dijeron que ahora trae los carruseles."), time: '10:02' },
  { id: 3, from: 'me', text: d("Sí, la estoy mirando ahora."), time: '10:04', status: 'read' },
  { id: 4, from: 'me', text: d("Quedaron muy bien en el celular."), time: '10:05', status: 'read' },
  { type: 'notice', text: d("Tomás se unió a la conversación") },
  { id: 5, from: 'them', name: 'Tomás', text: d("¿Me pasan el enlace?"), time: '10:07' },
]))

const behaviors = localized(() => ([
  [d("La luz marca lo tuyo"), d("Tus mensajes (`from=\"me\"`) llevan la luz encendida y el arco en el borde, y quedan a la derecha. Los de los demás son oscuros y quedan a la izquierda, con el avatar de quien escribe.")],
  [d("Mensajes seguidos"), d("Varios mensajes seguidos de la misma persona forman un grupo: comparten avatar y hora (salen en el último) y las esquinas del lado de quien escribe se achican. Otra persona, un separador o un aviso cortan el grupo.")],
  [d("Tres tipos de ítem"), d("`messages` mezcla mensajes `{ id, from, name, text, time, status }`, separadores `{ type: 'divider', label }` y avisos del sistema `{ type: 'notice', text }`.")],
  [d("Estados"), d("En tus mensajes, `status` puede ser sending, sent, read o failed. Se ve como un ícono (el leído se enciende); la palabra (\"Leído\", \"No se pudo enviar\") la dicen el lector de pantalla y el tooltip. Si falló, el mensaje pierde la luz y no muestra la hora: no se ve como si hubiera llegado.")],
  [d("Escribiendo"), d("Con `typing` (un nombre, o true) aparece al final una burbuja con tres puntos de luz que laten. El lector de pantalla lee \"Lucía está escribiendo\".")],
  [d("Desplazamiento"), d("La lista se desplaza adentro: dale una altura. Cuando llega un mensaje y estabas al final, baja sola; si estabas leyendo más arriba, no te mueve.")],
  [d("Accesibilidad"), d("Es una región `log` con nombre: el lector de pantalla anuncia los mensajes nuevos sin interrumpir. Cada mensaje dice quién lo escribió (\"Vos\" en los tuyos). Con Tab se llega a la lista para desplazarla con las flechas.")],
  [d("Solo la interfaz"), d("No envía ni recibe nada: tu aplicación trae los mensajes y los agrega a la lista. El campo para escribir de abajo es un Campo y un Botón de esta documentación.")],
  [d("Movimiento"), d("Con \"reducir movimiento\" los puntos no laten y la lista baja sin deslizar.")],
]))

export default function BurbujasDeChat() {
  const [messages, setMessages] = useState(() => conversation())
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const timers = useRef([])
  const nextId = useRef(100)

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const send = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    const id = nextId.current++
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setDraft('')
    setMessages((m) => [...m, { id, from: 'me', text, time, status: 'sending' }])
    const setStatus = (status) => setMessages((m) => m.map((x) => (x.id === id ? { ...x, status } : x)))
    later(() => setStatus('sent'), 600)
    later(() => {
      setStatus('read')
      setTyping('Lucía')
    }, 1400)
    later(() => {
      setTyping(false)
      setMessages((m) => [...m, { id: nextId.current++, from: 'them', name: 'Lucía', text: d("¡Genial, gracias!"), time }])
    }, 3200)
  }

  return (
    <>
      <PageHeader
        title={d("Burbujas de chat")}
        stamp={{ version: 'v1', name: 'burbujas-de-chat', file: 'src/ui/ (Chat.jsx + chatRules.js + chat.css)', source: chatSource }}
      >{d("Una conversación: la luz marca lo que escribís vos. Agrupa mensajes seguidos y avisa cuando alguien está escribiendo.")}</PageHeader>

      <Section n="01" title={d("Una conversación")} note={d("Escribí un mensaje: pasa por enviando, enviado y leído, y Lucía responde.")} layout="stack"
        code={`<ChatThread
  className="h-96"
  label="Conversación con Lucía"
  typing={typing}
  messages={[
    { type: 'divider', label: 'Hoy' },
    { id: 1, from: 'them', name: 'Lucía', text: '¡Hola!', time: '10:02' },
    { id: 2, from: 'me', text: 'Hola, ¿cómo va?', time: '10:04', status: 'read' },
  ]}
/>`}
      >
        <Preview className="px-3 py-6 sm:px-4">
          <div className="arc-ring flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d11]">
            <ChatThread className="h-[26rem]" label={d("Conversación con Lucía")} messages={messages} typing={typing} />
            <form onSubmit={send} className="flex items-center gap-2 border-t border-white/10 p-3">
              <Field className="min-w-0 flex-1" aria-label={d("Mensaje")} placeholder={d("Escribí un mensaje…")} value={draft} onChange={(e) => setDraft(e.target.value)} />
              <Button type="submit" aria-label={d("Enviar")} disabled={!draft.trim()}>
                <SendHorizontal size={18} aria-hidden="true" />
              </Button>
            </form>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Una sola burbuja")} layout="stack"
        code={`<ChatBubble name="Lucía">¿Hablamos mañana?</ChatBubble>
<ChatBubble from="me" time="10:04" status="sent">Dale, mañana.</ChatBubble>
<ChatBubble from="me" time="10:05" status="failed">¿A qué hora?</ChatBubble>`}
      >
        <Preview className="px-3 py-8 sm:px-8">
          <div className="flex w-full max-w-md flex-col gap-3">
            <ChatBubble name="Lucía">{d("¿Hablamos mañana?")}</ChatBubble>
            <ChatBubble from="me" time="10:04" status="sent">{d("Dale, mañana.")}</ChatBubble>
            <ChatBubble from="me" time="10:05" status="failed">{d("¿A qué hora?")}</ChatBubble>
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Cómo se comporta")} layout="stack">
        <dl className="grid w-full max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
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
