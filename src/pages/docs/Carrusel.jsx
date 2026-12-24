import { Carousel, CarouselCurved, CarouselImage, CarouselThumbs } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete, uno detrás del otro.
import carouselCode from '../../ui/Carousel.jsx?raw'
import carouselStyles from '../../ui/carousel.css?raw'
import curvedCode from '../../ui/CarouselCurved.jsx?raw'
import curvedStyles from '../../ui/carouselcurved.css?raw'
import thumbsCode from '../../ui/CarouselThumbs.jsx?raw'
import thumbsStyles from '../../ui/carouselthumbs.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const carouselSource = carouselCode + carouselStyles + curvedCode + curvedStyles + thumbsCode + thumbsStyles

const behaviors = localized(() => ([
  [d("La luz"), d("Solo la diapositiva actual está encendida: las demás quedan apagadas. Una luz se estira en el punto de abajo que corresponde.")],
  [d("Imágenes"), d("<CarouselImage src alt eyebrow caption text> llena la diapositiva; la etiqueta, el título y el texto son opcionales y salen abajo, con un riel de luz. Con `fit=\"contain\"` se ve entera, sin recortar. Si la imagen no carga, muestra una luz de reemplazo y no queda un hueco. El `alt` describe lo que muestra; si es decorativa, va vacío.")],
  [d("Cualquier contenido"), d("Cada hijo del carrusel es una diapositiva, no solo las fotos: podés poner una tarjeta, un texto o lo que quieras.")],
  [d("Con miniaturas"), d("<CarouselThumbs items> muestra una imagen grande y, debajo, una tira con todas en pequeño. La actual se enciende en la tira; tocar una miniatura la trae arriba. También se cambia con las flechas o arrastrando la imagen grande, y con el teclado desde la tira.")],
  [d("Curvo"), d("<CarouselCurved items> pone las imágenes en un arco: la actual al centro, grande y encendida, y las demás inclinadas hacia ella y apagadas. Se arrastra con el mouse o el dedo; tocar una vecina la trae al centro. Tocar la imagen del centro, o el botón de información, abre un panel con `eyebrow`, `title` y `text`; Escape lo cierra.")],
  [d("Proporción"), d("Con `ratio` elegís la forma de las diapositivas (por defecto `16 / 9`, y también `4 / 3` o `1 / 1`). Con `ratio=\"auto\"` miden lo que necesita su contenido.")],
  [d("Deslizar"), d("Con el dedo y el trackpad usa el desplazamiento nativo, con imán a cada diapositiva. Con el mouse se arrastra manteniendo el clic: un tirón corto alcanza para pasar, y soltar sobre un botón o un enlace no lo aprieta.")],
  [d("Teclado"), d("Con Tab se llega a la fila. Las flechas izquierda y derecha pasan de una a otra, y Inicio y Fin van a los extremos. Las flechas y los puntos son botones.")],
  [d("El valor"), d("Con `index` y `onChange` lo controlás vos; con `defaultIndex` arranca en otra diapositiva.")],
  [d("Sin controles"), d("`controls={false}` saca las flechas y `dots={false}` saca los puntos. Con una sola diapositiva no se muestra ninguno.")],
  [d("Movimiento"), d("Con \"reducir movimiento\" el salto entre diapositivas es directo, sin deslizar.")],
  [d("Accesibilidad"), d("Es una región con nombre (`label`, obligatorio), y cada diapositiva se anuncia como \"1 de 4\". No avanza sola: así nadie pierde lo que estaba leyendo.")],
]))

const curved = localized(() => {
  const base = `${import.meta.env.BASE_URL}ejemplos/`
  return [
    { src: `${base}paisaje.webp`, alt: d("Un lago de montaña al amanecer, con neblina"), eyebrow: d("Montaña · Amanecer"), title: d("Primera luz"), text: d("La neblina sube del agua mientras el cielo se enciende.") },
    { src: `${base}producto.webp`, alt: d("Unos auriculares negros con reflejos violetas"), eyebrow: d("Estudio · Sonido"), title: d("En silencio"), text: d("Negro mate y un solo filo de luz violeta.") },
    { src: `${base}cafe.webp`, alt: d("Un café con espuma y una medialuna sobre una mesa de madera"), eyebrow: d("Mesa · Mañana"), title: d("Pausa"), text: d("Un café, una medialuna y nada más que hacer.") },
    { src: `${base}ciudad.webp`, alt: d("Un edificio de vidrio que refleja un cielo violeta"), eyebrow: d("Ciudad · Atardecer"), title: d("Reflejos"), text: d("El cielo cambia de color y el vidrio lo devuelve.") },
  ]
})

const thumbs = localized(() => {
  const base = `${import.meta.env.BASE_URL}ejemplos/`
  return [
    ...curved().map((it) => ({ src: it.src, alt: it.alt, eyebrow: it.eyebrow, caption: it.title, text: it.text })),
    { src: `${base}bosque.webp`, alt: d("Un sendero de tierra en un bosque de pinos con niebla"), eyebrow: d("Bosque · Mañana"), caption: d("Sendero"), text: d("La luz entra en diagonal entre los pinos y la niebla no se va.") },
    { src: `${base}escritorio.webp`, alt: d("Un escritorio frente a una ventana con un cielo violeta"), eyebrow: d("Casa · Atardecer"), caption: d("Última hora"), text: d("La laptop cerrada, la lámpara prendida y el día que se apaga.") },
    { src: `${base}reloj.webp`, alt: d("Un reloj negro con un reflejo violeta en la esfera"), eyebrow: d("Objeto · Detalle"), caption: d("A tiempo"), text: d("Acero negro y un reflejo violeta que cruza la esfera.") },
    { src: `${base}calle.webp`, alt: d("Una calle mojada de noche, con luces reflejadas"), eyebrow: d("Ciudad · Noche"), caption: d("Después de la lluvia"), text: d("El asfalto devuelve cada luz de la avenida.") },
  ]
})

export default function Carrusel() {
  const base = `${import.meta.env.BASE_URL}ejemplos/`
  const photos = [
    [`${base}paisaje.webp`, d("Paisaje"), d("Un lago de montaña al amanecer, con neblina")],
    [`${base}producto.webp`, d("Producto"), d("Unos auriculares negros con reflejos violetas")],
    [`${base}cafe.webp`, d("Café"), d("Un café con espuma y una medialuna sobre una mesa de madera")],
    [`${base}ciudad.webp`, d("Ciudad"), d("Un edificio de vidrio que refleja un cielo violeta")],
  ]
  return (
    <>
      <PageHeader
        title={d("Carrusel")}
        stamp={{ version: 'v1', name: 'carrusel', file: 'src/ui/ (Carousel.jsx + CarouselCurved.jsx + CarouselThumbs.jsx + sus .css)', source: carouselSource }}
      >{d("Imágenes que se deslizan de a una. Todo apagado, salvo la actual.")}</PageHeader>

      <Section n="01" title={d("Con imágenes")} note={d("Arrastrá, usá las flechas o tocá un punto.")} layout="stack"
        code={`import { Carousel, CarouselImage } from 'arclit'

<Carousel label="Galería de ejemplo">
  <CarouselImage
    src="/paisaje.webp"
    alt="Un lago de montaña al amanecer"
    eyebrow="Montaña · Amanecer"
    caption="Primera luz"
    text="La neblina sube del agua mientras el cielo se enciende."
  />
  <CarouselImage src="/producto.webp" alt="Unos auriculares negros" eyebrow="Estudio · Sonido" caption="En silencio" />
</Carousel>`}
      >
        <Preview className="p-4 sm:p-8">
          <div className="w-full max-w-2xl">
            <Carousel label={d("Galería de ejemplo")}>
              {curved().map((it) => (
                <CarouselImage key={it.src} src={it.src} alt={it.alt} eyebrow={it.eyebrow} caption={it.title} text={it.text} />
              ))}
            </Carousel>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Otra proporción")} note={d("Con `ratio` elegís la forma.")} layout="stack"
        code={`<Carousel label="Galería de ejemplo" ratio="4 / 3" dots={false}>
  {images}
</Carousel>`}
      >
        <Preview className="p-4 sm:p-8">
          <div className="w-full max-w-sm">
            <Carousel label={d("Galería de ejemplo")} ratio="4 / 3" dots={false}>
              {photos.map(([src, caption, alt]) => (
                <CarouselImage key={caption} src={src} alt={alt} />
              ))}
            </Carousel>
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Curvo")} note={d("Arrastrá, o usá las flechas del teclado.")} layout="stack"
        code={`import { CarouselCurved } from 'arclit'

<CarouselCurved
  label="Galería de ejemplo"
  items={[
    { src: '/paisaje.webp', alt: 'Un lago de montaña', eyebrow: 'Montaña', title: 'Primera luz', text: 'La neblina sube del agua.' },
    { src: '/producto.webp', alt: 'Unos auriculares', eyebrow: 'Estudio', title: 'En silencio', text: 'Negro mate y una luz violeta.' },
  ]}
/>`}
      >
        <Preview className="p-3 sm:p-6">
          <div className="w-full max-w-3xl">
            <CarouselCurved label={d("Galería de ejemplo")} defaultIndex={1} items={curved()} />
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("Con miniaturas")} note={d("Tocá una miniatura para cambiar de imagen.")} layout="stack"
        code={`import { CarouselThumbs } from 'arclit'

<CarouselThumbs
  label="Galería de ejemplo"
  items={[
    { src: '/paisaje.webp', alt: 'Un lago de montaña', eyebrow: 'Montaña · Amanecer', caption: 'Primera luz', text: 'La neblina sube del agua.' },
    { src: '/producto.webp', alt: 'Unos auriculares', eyebrow: 'Estudio · Sonido', caption: 'En silencio' },
    { src: '/cafe.webp', alt: 'Un café con una medialuna', eyebrow: 'Mesa · Mañana', caption: 'Pausa', text: 'Un café y nada más que hacer.' },
  ]}
/>`}
      >
        <Preview className="p-3 sm:p-6">
          <div className="w-full max-w-2xl">
            <CarouselThumbs label={d("Galería de ejemplo")} items={thumbs()} />
          </div>
        </Preview>
      </Section>

      <Section n="05" title={d("Cómo se comporta")} layout="stack">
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
