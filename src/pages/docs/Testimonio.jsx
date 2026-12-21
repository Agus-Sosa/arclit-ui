import { Testimonial, TestimonialGrid } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete, uno detrás del otro.
import testimonialCode from '../../ui/Testimonial.jsx?raw'
import testimonialStyles from '../../ui/testimonial.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const testimonialSource = testimonialCode + testimonialStyles

const behaviors = localized(() => ([
  [d("Es una cita"), d("Se arma con <figure>, <blockquote> y <figcaption>: el lector de pantalla la anuncia como una cita con autor. Las comillas las pone la tarjeta; vos escribís solo el texto.")],
  [d("Autor"), d("`name` es obligatorio; `role` (cargo o empresa) y `avatar` son opcionales. Sin imagen salen las iniciales, y si la imagen no carga también.")],
  [d("Con foto"), d("Con variant=\"photo\" y `avatar`, la foto llena toda la tarjeta y la cita va encima, abajo, sobre un degradado oscuro que la deja legible con cualquier foto. Si la foto falta o no carga, se ve la tarjeta de siempre.")],
  [d("Luz"), d("Con tone=\"lit\" la tarjeta lleva la luz encendida: usalo en el testimonio que querés destacar, no en todos.")],
  [d("En columnas"), d("<TestimonialGrid> las acomoda solas de 1 a 3 columnas según el ancho y las deja a la misma altura.")],
  [d("Solo opiniones reales"), d("Usá únicamente testimonios de personas reales, con su permiso. Los de esta página son ejemplos inventados, solo para mostrar el diseño.")],
]))

const portraits = localized(() => ([
  { file: 'retrato-1.webp', name: d("Lucía Paz"), role: d("Diseñadora"), text: d("Se siente distinto: la luz marca dónde mirar.") },
  { file: 'retrato-2.webp', name: d("Tomás Ruiz"), role: d("Desarrollador"), text: d("Lo puse en mi proyecto en una tarde y no tuve que pelear con el CSS.") },
  { file: 'retrato-3.webp', name: d("Sofía Vega"), role: d("Productora"), text: d("El teclado funciona sin que yo haga nada.") },
]))

export default function Testimonio() {
  return (
    <>
      <PageHeader
        title={d("Testimonio")}
        stamp={{ version: 'v1', name: 'testimonio', file: 'src/ui/ (Testimonial.jsx + testimonial.css)', source: testimonialSource }}
      >{d("La opinión de una persona, en una tarjeta con su nombre y su cargo. Los textos de esta página son ejemplos inventados.")}</PageHeader>

      <Section n="01" title={d("Una tarjeta")} layout="stack"
        code={`<Testimonial name="Lucía Paz" role="Diseñadora">
  Se siente distinto: la luz marca dónde mirar.
</Testimonial>`}
      >
        <Preview className="px-3 py-6 sm:px-4">
          <div className="w-full max-w-sm">
            <Testimonial name={d("Lucía Paz")} role={d("Diseñadora")}>{d("Se siente distinto: la luz marca dónde mirar.")}</Testimonial>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("En columnas")} layout="stack"
        code={`<TestimonialGrid>
  <Testimonial name="Lucía Paz" role="Diseñadora">…</Testimonial>
  <Testimonial name="Tomás Ruiz" role="Desarrollador" tone="lit">…</Testimonial>
  <Testimonial name="Sofía Vega">…</Testimonial>
</TestimonialGrid>`}
      >
        <Preview className="px-3 py-6 sm:px-4">
          <TestimonialGrid className="w-full">
            <Testimonial name={d("Lucía Paz")} role={d("Diseñadora")}>{d("Se siente distinto: la luz marca dónde mirar.")}</Testimonial>
            <Testimonial name={d("Tomás Ruiz")} role={d("Desarrollador")} tone="lit">{d("Lo puse en mi proyecto en una tarde y no tuve que pelear con el CSS.")}</Testimonial>
            <Testimonial name={d("Sofía Vega")}>{d("El teclado funciona sin que yo haga nada.")}</Testimonial>
          </TestimonialGrid>
        </Preview>
      </Section>

      <Section n="03" title={d("Con foto")} layout="stack"
        code={`<TestimonialGrid>
  <Testimonial variant="photo" avatar="/lucia.webp" name="Lucía Paz" role="Diseñadora">…</Testimonial>
  <Testimonial variant="photo" avatar="/tomas.webp" name="Tomás Ruiz" role="Desarrollador">…</Testimonial>
  <Testimonial variant="photo" avatar="/sofia.webp" name="Sofía Vega" role="Productora">…</Testimonial>
</TestimonialGrid>`}
      >
        <Preview className="px-3 py-6 sm:px-4">
          <TestimonialGrid className="w-full">
            {portraits().map((p) => (
              <Testimonial key={p.file} variant="photo" avatar={`${import.meta.env.BASE_URL}ejemplos/${p.file}`} name={p.name} role={p.role}>{p.text}</Testimonial>
            ))}
          </TestimonialGrid>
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
