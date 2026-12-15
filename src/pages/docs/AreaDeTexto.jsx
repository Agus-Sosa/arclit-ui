import { Textarea } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del área de texto, uno detrás del otro.
import textareaCode from '../../ui/Textarea.jsx?raw'
import textareaStyles from '../../ui/textarea.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const textareaSource = textareaCode + textareaStyles

const behaviors = localized(() => ([
  [d("La caja"), d("Es la misma del Campo: al enfocar, el borde se enciende y la luz de abajo sube. Sin recuadro nuevo.")],
  [d("Contador"), d("Con `maxLength` muestra cuántos caracteres van, abajo a la derecha. Apagado, y se enciende cuando falta poco (desde el 90 %).")],
  [d("Crece sola"), d("Con `autoGrow` la caja se estira con el texto, en lugar de mostrar una barra de desplazamiento. Sin eso, se puede estirar a mano desde la esquina.")],
  [d("Nativa"), d("Es un <textarea> de verdad: el corrector, el teclado del celular y el lector de pantalla funcionan como siempre.")],
]))

export default function AreaDeTexto() {
  return (
    <>
      <PageHeader
        title={d("Área de texto")}
        stamp={{ version: 'v1', name: d("área de texto"), file: 'src/ui/ (Textarea.jsx + textarea.css)', source: textareaSource }}
      >{d("Un campo de varias líneas, con la misma caja del Campo.")}</PageHeader>

      <Section n="01" title={d("Con contador")} note={d("Escribí hasta acercarte al máximo.")} layout="stack"
        code={`<Textarea label="Comentario" placeholder="Contanos qué te pareció…" maxLength={120} />`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-md">
            <Textarea label={d("Comentario")} placeholder={d("Contanos qué te pareció…")} maxLength={120} />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Que crece sola")} layout="stack"
        code={`<Textarea label="Notas" rows={2} autoGrow placeholder="Escribí varias líneas…" />`}
      >
        <Preview className="py-10">
          <div className="w-full max-w-md">
            <Textarea label={d("Notas")} rows={2} autoGrow placeholder={d("Escribí varias líneas y mirá cómo se estira…")} />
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
