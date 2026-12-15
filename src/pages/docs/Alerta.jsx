import { useState } from 'react'
import { Alert, Button } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete de la alerta, uno detrás del otro.
import alertCode from '../../ui/Alert.jsx?raw'
import alertStyles from '../../ui/alert.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const alertSource = alertCode + alertStyles

const behaviors = localized(() => ([
  [d("En línea"), d("Vive dentro de la página, junto a lo que explica. A diferencia del Aviso (que flota y se va solo), se queda hasta que alguien la cierra o deja de hacer falta.")],
  [d("La luz"), d("La apagada es discreta. La encendida sube una luz desde abajo y lleva un ícono luminoso: es para lo importante, no para decorar.")],
  [d("Urgente"), d("Con `urgent`, el lector de pantalla la anuncia de inmediato (role=\"alert\"). Sin eso, se anuncia sin interrumpir (role=\"status\"). Reservá lo urgente para lo que de verdad lo es.")],
  [d("Cerrar"), d("Con `onDismiss` aparece una cruz; al tocarla, la alerta sale con una animación y recién después se llama a la función, para que quien la usa la saque.")],
  [d("Una acción"), d("Con `action` suma un botón adentro, por ejemplo para reintentar o ver más.")],
  [d("Los colores"), d("Este sistema no tiene un rojo o un amarillo: la jerarquía la marca la cantidad de luz. Si más adelante hacen falta colores de estado, se agregan como variables.")],
]))

export default function Alerta() {
  const [visible, setVisible] = useState(true)

  return (
    <>
      <PageHeader
        title={d("Alerta")}
        stamp={{ version: 'v1', name: 'alerta', file: 'src/ui/ (Alert.jsx + alert.css)', source: alertSource }}
      >{d("Un mensaje que vive dentro de la página, junto a lo que explica. La encendida lleva la luz.")}</PageHeader>

      <Section n="01" title={d("Tonos")} layout="stack"
        code={`<Alert title="Tu plan se renueva el 1 de enero">
  Podés cambiarlo o cancelarlo desde los ajustes.
</Alert>

<Alert tone="lit" title="Listo, tu proyecto está publicado">
  Ya se puede ver desde la dirección que elegiste.
</Alert>`}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-xl gap-4">
            <Alert title={d("Tu plan se renueva el 1 de enero")}>{d("Podés cambiarlo o cancelarlo cuando quieras desde los ajustes.")}</Alert>
            <Alert tone="lit" title={d("Listo, tu proyecto está publicado")}>{d("Ya se puede ver desde la dirección que elegiste.")}</Alert>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Con una acción")} layout="stack"
        code={`<Alert
  tone="lit"
  urgent
  title="No se pudo guardar el borrador"
  action={{ label: 'Reintentar', onClick: reintentar }}
>
  Revisá tu conexión y probá de nuevo.
</Alert>`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-xl">
            <Alert title={d("No se pudo guardar el borrador")} tone="lit" urgent action={{ label: d("Reintentar"), onClick: () => {} }}>{d("Revisá tu conexión y probá de nuevo.")}</Alert>
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Que se cierra")} note={d("Cerrala y volvela a traer.")} layout="stack"
        code={`<Alert title="Hay una versión nueva" onDismiss={() => setVisible(false)}>
  Recargá la página para usarla.
</Alert>`}
      >
        <Preview className="min-h-48 flex-col gap-5 py-10">
          <div className="w-full max-w-xl">
            {visible ? (
              <Alert title={d("Hay una versión nueva")} onDismiss={() => setVisible(false)}>{d("Recargá la página para usarla.")}</Alert>
            ) : (
              <div className="flex justify-center">
                <Button variant="off" onClick={() => setVisible(true)}>{d("Volver a mostrarla")}</Button>
              </div>
            )}
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("Cómo se comporta")} layout="stack">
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
