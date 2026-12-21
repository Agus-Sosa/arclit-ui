import { useState } from 'react'
import { FileDropzone } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete, uno detrás del otro.
import dropzoneCode from '../../ui/FileDropzone.jsx?raw'
import fileRulesCode from '../../ui/fileRules.js?raw'
import dropzoneStyles from '../../ui/filedropzone.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const dropzoneSource = dropzoneCode + fileRulesCode + dropzoneStyles

const behaviors = localized(() => ([
  [d("No sube nada"), d("Te entrega los archivos (`File`) en `onChange`, y el envío lo hacés vos: con fetch, con un formulario, hacia donde quieras.")],
  [d("Soltar o elegir"), d("Se pueden arrastrar archivos sobre la zona o tocarla para abrir el selector. Al arrastrar, la luz sube y el borde se enciende.")],
  [d("Límites"), d("`accept` filtra por tipo (\".pdf\", \"image/png\", \"image/*\"), `maxSize` por peso en bytes y `maxFiles` por cantidad. Lo que no cumple se rechaza y se avisa debajo, con el nombre del archivo y el motivo.")],
  [d("Un solo archivo"), d("Con `multiple={false}` el archivo nuevo reemplaza al anterior.")],
  [d("La lista"), d("Cada archivo elegido muestra su nombre y su peso, con un botón para quitarlo. Con `value` y `onChange` la controlás vos.")],
  [d("Rechazos"), d("`onReject(rechazos)` recibe una lista de { file, reason } con reason \"type\", \"size\" o \"count\", por si querés avisar a tu manera.")],
  [d("Teclado"), d("El campo de archivos real está adentro, así que Tab llega a la zona y Enter o Espacio abren el selector. Los avisos de error los anuncia el lector de pantalla.")],
]))

export default function SubidaDeArchivos() {
  const [files, setFiles] = useState([])
  const [single, setSingle] = useState([])

  return (
    <>
      <PageHeader
        title={d("Subida de archivos")}
        stamp={{ version: 'v1', name: 'subida-de-archivos', file: 'src/ui/ (FileDropzone.jsx + fileRules.js + filedropzone.css)', source: dropzoneSource }}
      >{d("Una zona para soltar archivos o elegirlos, con la lista de lo elegido y los avisos de lo que no entra.")}</PageHeader>

      <Section n="01" title={d("Varios archivos")} note={d("Imágenes o PDF, hasta 4, de no más de 5 MB cada uno. Probá con un archivo de otro tipo.")} layout="stack"
        code={`const [files, setFiles] = useState([])

<FileDropzone
  value={files}
  onChange={setFiles}
  accept="image/*,.pdf"
  maxSize={5 * 1024 * 1024}
  maxFiles={4}
  label="Adjuntos"
/>`}
      >
        <Preview className="px-4 py-8 sm:px-8">
          <div className="w-full max-w-lg">
            <FileDropzone
              value={files}
              onChange={setFiles}
              accept="image/*,.pdf"
              maxSize={5 * 1024 * 1024}
              maxFiles={4}
              label={d("Adjuntos")}
            />
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Un solo archivo")} layout="stack"
        code={`<FileDropzone
  multiple={false}
  accept=".csv"
  title="Soltá tu archivo CSV"
  label="Archivo CSV"
/>`}
      >
        <Preview className="px-4 py-8 sm:px-8">
          <div className="w-full max-w-lg">
            <FileDropzone value={single} onChange={setSingle} multiple={false} accept=".csv" title={d("Soltá tu archivo CSV")} label={d("Archivo CSV")} />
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
