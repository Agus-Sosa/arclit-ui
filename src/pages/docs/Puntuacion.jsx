import { useState } from 'react'
import { Rating } from '../../ui.jsx'
// El hash del sello es el de los tres archivos del paquete, uno detrás del otro.
import ratingCode from '../../ui/Rating.jsx?raw'
import ratingRulesCode from '../../ui/ratingRules.js?raw'
import ratingStyles from '../../ui/rating.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const ratingSource = ratingCode + ratingRulesCode + ratingStyles

const behaviors = localized(() => ([
  [d("Elegir|puntuación"), d("Con `value` y `onChange` lo controlás vos; con `defaultValue` arranca con algo elegido. `onChange` recibe el número de estrellas (de 1 a `max`).")],
  [d("La luz"), d("Las estrellas llenas se encienden con el resplandor del sistema. Al pasar el mouse se previsualiza hasta dónde llegaría la puntuación.")],
  [d("Solo lectura"), d("Con `readOnly` muestra una nota que no se cambia, y acepta decimales: 4.5 llena media estrella. Se anuncia como una imagen con la nota dicha en palabras.")],
  [d("Medias estrellas"), d("Con `allowHalf` también se eligen medias: tocar la mitad izquierda de una estrella da x,5 y la derecha da la entera. Pasa a ser un deslizador: una sola parada con Tab y las flechas avanzan de a media estrella.")],
  [d("Cantidad"), d("`max` define cuántas estrellas hay (5 por defecto).")],
  [d("Teclado"), d("Con Tab se llega al grupo. Las flechas suben y bajan de a una estrella y Inicio y Fin van a los extremos.")],
  [d("Accesibilidad"), d("Es un grupo de opciones con nombre (`label`, por defecto \"Puntuación\"). Cada estrella se anuncia como \"3 de 5 estrellas\"; con `allowHalf`, el grupo anuncia la nota completa (\"3,5 de 5\").")],
  [d("Deshabilitada"), d("Con `disabled` las estrellas se apagan y no se pueden cambiar ni alcanzar con el teclado.")],
  [d("Movimiento"), d("Con \"reducir movimiento\" las estrellas no crecen al pasar el mouse.")],
]))

export default function Puntuacion() {
  const [stars, setStars] = useState(0)

  return (
    <>
      <PageHeader
        title={d("Puntuación")}
        stamp={{ version: 'v1', name: 'puntuacion', file: 'src/ui/ (Rating.jsx + ratingRules.js + rating.css)', source: ratingSource }}
      >{d("Estrellas para puntuar algo. Las llenas se encienden con la luz, y también sirve para mostrar una nota ya hecha.")}</PageHeader>

      <Section n="01" title={d("Elegir una puntuación")} note={d("Tocá una estrella (la mitad izquierda da media), o usá las flechas.")} layout="stack"
        code={`const [stars, setStars] = useState(0)

<Rating value={stars} onChange={setStars} allowHalf label="Puntuá el servicio" />`}
      >
        <Preview className="flex-col gap-4 py-12">
          <Rating value={stars} onChange={setStars} allowHalf size="lg" label={d("Puntuá el servicio")} />
          <p className="m-0 text-sm text-muted" aria-live="polite">
            {stars === 0 ? d("Todavía no puntuaste") : `${stars} / 5`}
          </p>
        </Preview>
      </Section>

      <Section n="02" title={d("Solo lectura")} note={d("Una nota ya hecha, con decimales.")} layout="stack"
        code={`<Rating readOnly value={4.5} />
<Rating readOnly value={3} size="sm" />`}
      >
        <Preview className="flex-col gap-5 py-10">
          <div className="flex items-center gap-3">
            <Rating readOnly value={4.5} label={d("Nota del producto")} />
            <span className="text-sm text-muted">4.5</span>
          </div>
          <div className="flex items-center gap-3">
            <Rating readOnly value={3} size="sm" label={d("Nota del producto")} />
            <span className="text-sm text-muted">3.0</span>
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Tamaños y estados")} layout="stack"
        code={`<Rating defaultValue={2} allowHalf size="sm" />
<Rating defaultValue={4} allowHalf />
<Rating defaultValue={7} max={10} allowHalf size="sm" />
<Rating defaultValue={3} allowHalf disabled />`}
      >
        <Preview className="flex-col gap-5 py-10">
          <Rating defaultValue={2} allowHalf size="sm" label={d("Pequeña")} />
          <Rating defaultValue={4} allowHalf label={d("Mediana")} />
          <Rating defaultValue={7} max={10} allowHalf size="sm" label={d("Con diez estrellas")} />
          <Rating defaultValue={3} allowHalf disabled label={d("Deshabilitada")} />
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
