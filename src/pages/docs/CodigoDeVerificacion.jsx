import { useState } from 'react'
import { OtpInput } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete, uno detrás del otro.
import otpCode from '../../ui/OtpInput.jsx?raw'
import otpRulesCode from '../../ui/otpRules.js?raw'
import otpStyles from '../../ui/otpinput.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const otpSource = otpCode + otpRulesCode + otpStyles

const behaviors = localized(() => ([
  [d("Una casilla por carácter"), d("`length` define cuántas (6 por defecto). El valor es un texto: \"123456\". Con `value` y `onChange` lo controlás vos; con `defaultValue` arranca con algo escrito.")],
  [d("Avanza solo"), d("Al escribir pasa a la casilla siguiente. Retroceso en una vacía vuelve a la anterior y la borra. El código es continuo: el foco no pasa de la primera casilla vacía.")],
  [d("Pegar el código"), d("Se puede pegar el código entero en cualquier casilla: se reparte solo. Lo que no es un dígito se descarta, y lo que sobra también.")],
  [d("Autocompletado del teléfono"), d("La primera casilla lleva autocomplete=\"one-time-code\": el teléfono puede proponer el código del SMS y completarlo de una vez.")],
  [d("Al completarse"), d("`onComplete(código)` se llama cuando se llenan todas las casillas: ahí verificás el código.")],
  [d("Letras y números"), d("Con `numeric={false}` acepta letras y números. Por defecto solo dígitos, y en el celular abre el teclado numérico.")],
  [d("Código incorrecto"), d("Con `invalid` el borde de las casillas se vuelve de aviso y cada una lleva aria-invalid. Quien lo usa decide cuándo.")],
  [d("Teclado"), d("Las flechas izquierda y derecha pasan de casilla; Inicio y Fin van a los extremos. Suprimir borra el carácter de la casilla.")],
  [d("Accesibilidad"), d("Es un grupo con nombre (`label`) y cada casilla se anuncia como \"Dígito 3 de 6\".")],
]))

const RIGHT = '123456'

export default function CodigoDeVerificacion() {
  const [code, setCode] = useState('')
  const [done, setDone] = useState('')
  const wrong = done !== '' && done !== RIGHT

  return (
    <>
      <PageHeader
        title={d("Código de verificación")}
        stamp={{ version: 'v1', name: 'codigo-de-verificacion', file: 'src/ui/ (OtpInput.jsx + otpRules.js + otpinput.css)', source: otpSource }}
      >{d("Una casilla por carácter, para el código de un SMS, un correo o una app. Avanza solo y se puede pegar entero.")}</PageHeader>

      <Section n="01" title={d("Seis dígitos")} note={d("Probá con 123456, o con otro número para ver el aviso.")} layout="stack"
        code={`const [code, setCode] = useState('')

<OtpInput
  value={code}
  onChange={(v) => { setCode(v); setInvalid(false) }}
  onComplete={(v) => setInvalid(v !== '123456')}
  invalid={invalid}
/>`}
      >
        <Preview className="flex-col gap-4 py-10">
          <OtpInput
            value={code}
            onChange={(v) => {
              setCode(v)
              setDone('')
            }}
            onComplete={setDone}
            invalid={wrong}
            label={d("Código de verificación")}
          />
          <p className="m-0 min-h-6 text-sm text-muted" role="status">
            {wrong ? d("Ese código no es correcto.") : done === RIGHT ? d("Código correcto.") : ''}
          </p>
        </Preview>
      </Section>

      <Section n="02" title={d("Cuatro, con letras y números")} layout="stack"
        code={`<OtpInput length={4} numeric={false} label="Código de invitación" />`}
      >
        <Preview className="py-10">
          <OtpInput length={4} numeric={false} label={d("Código de invitación")} />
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
