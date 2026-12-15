import { Button, useToast } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del aviso, uno detrás del otro.
import toastCode from '../../ui/Toast.jsx?raw'
import toastStyles from '../../ui/toast.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const toastSource = toastCode + toastStyles

const behaviors = localized(() => ([
  [d("Aparece"), d("Entra desde abajo como una píldora y, un instante después, se expande para mostrar la descripción y el botón si los hay.")],
  [d("La línea de luz"), d("Marca cuánto falta para que se vaya. Se detiene mientras el mouse o el foco están sobre el aviso; cuando se consume, se cierra solo.")],
  [d("Cerrar"), d("Con la cruz, con Escape (si el foco está en el aviso) o esperando. Un aviso con duration: 0 se queda hasta que lo cierres.")],
  [d("Pila"), d("Se apilan abajo a la derecha (abajo al centro en pantallas angostas), hasta cuatro a la vez: al llegar uno nuevo, se va el más viejo.")],
  [d("Tonos"), d("\"neutral\" (por defecto) es apagado y \"lit\" está encendido, para algo importante. Elegí lit solo cuando de verdad lo sea.")],
  [d("Accesibilidad"), d("Los avisos se anuncian por voz de forma amable (aria-live=\"polite\") sin interrumpir lo que se lee. Con \"movimiento reducido\", la línea no se anima y el aviso se cierra con un temporizador.")],
  [d("Cómo se usa"), d("Una vez, <ToastProvider> arriba de todo (en App.jsx); en cualquier componente, const { toast } = useToast() y toast({ title, … }).")],
]))

export default function Aviso() {
  const { toast } = useToast()

  return (
    <>
      <PageHeader
        title={d("Aviso")}
        stamp={{ version: 'v1', name: 'aviso', file: 'src/ui/ (Toast.jsx + toast.css)', source: toastSource }}
      >{d("Un mensaje que aparece un momento y se va solo. Entra como una píldora y se expande; una línea de luz marca el tiempo que le queda.")}</PageHeader>

      <Section n="01" title={d("Probalo")} note={d("Los avisos aparecen abajo a la derecha.")} layout="stack"
        code={`const { toast } = useToast()   // dentro de <ToastProvider>

toast({ title: 'Copiado al portapapeles' })

toast({
  title: 'Cambios guardados',
  description: 'Se aplicaron a todo el proyecto.',
})

toast({
  title: 'Se borró el componente',
  action: { label: 'Deshacer', onClick: deshacer },
  duration: 8000,
})

toast({ title: 'Listo, todo salió bien', tone: 'lit' })
toast({ title: 'Se queda hasta que lo cierres', duration: 0 })`}
      >
        <Preview className="flex-wrap gap-4 py-12">
          <Button onClick={() => toast({ title: d("Copiado al portapapeles") })}>{d("Aviso simple")}</Button>
          <Button
            variant="off"
            onClick={() =>
              toast({
                title: d("Cambios guardados"),
                description: d("Se aplicaron a todo el proyecto. Podés seguir trabajando."),
              })
            }
          >{d("Con descripción")}</Button>
          <Button
            variant="off"
            onClick={() =>
              toast({
                title: d("Se borró el componente"),
                description: d("Si fue sin querer, lo recuperás ahora."),
                action: { label: d("Deshacer"), onClick: () => toast({ title: d("Componente recuperado"), tone: 'lit' }) },
                duration: 8000,
              })
            }
          >{d("Con acción")}</Button>
          <Button onClick={() => toast({ title: d("Listo, todo salió bien"), description: d("Un aviso importante, encendido."), tone: 'lit' })}>{d("Encendido")}</Button>
          <Button
            variant="ghost"
            onClick={() => toast({ title: d("Este aviso se queda hasta que lo cierres"), duration: 0 })}
          >{d("Que no se vaya solo")}</Button>
        </Preview>
      </Section>

      <Section n="02" title={d("Cómo se comporta")} layout="stack">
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
