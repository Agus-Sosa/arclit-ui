import { useState } from 'react'
import { Button, ImagePanels } from '../../ui.jsx'
import panelsCode from '../../ui/ImagePanels.jsx?raw'
import panelsStyles from '../../ui/imagepanels.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const panelsSource = panelsCode + panelsStyles
const base = `${import.meta.env.BASE_URL}ejemplos/`

const places = localized(() => [
  { src: `${base}paisaje.webp`, alt: d("Un lago de montaña al amanecer, con neblina"), eyebrow: d("Montaña · Amanecer"), caption: d("Primera luz"), text: d("La neblina sube del agua mientras el cielo se enciende."), focus: 28 },
  { src: `${base}producto.webp`, alt: d("Unos auriculares negros con reflejos violetas"), eyebrow: d("Estudio · Sonido"), caption: d("En silencio"), text: d("Negro mate y un solo filo de luz violeta."), focus: 64 },
  { src: `${base}cafe.webp`, alt: d("Un café con espuma y una medialuna sobre una mesa de madera"), eyebrow: d("Mesa · Mañana"), caption: d("Pausa"), text: d("Un café, una medialuna y nada más que hacer."), focus: 60 },
  { src: `${base}ciudad.webp`, alt: d("Un edificio de vidrio que refleja un cielo violeta"), eyebrow: d("Ciudad · Atardecer"), caption: d("Reflejos"), text: d("El cielo cambia de color y el vidrio lo devuelve.") },
  { src: `${base}reloj.webp`, alt: d("Un reloj negro con un reflejo violeta en la esfera"), eyebrow: d("Objeto · Detalle"), caption: d("A tiempo"), text: d("Acero negro y un reflejo violeta que cruza la esfera."), focus: 45 },
])

const people = localized(() => [
  { src: `${base}retrato-1.webp`, alt: d("Retrato de Lucía"), eyebrow: d("Diseñadora"), caption: d("Lucía Paz"), focus: 42 },
  { src: `${base}retrato-2.webp`, alt: d("Retrato de Tomás"), eyebrow: d("Desarrollador"), caption: d("Tomás Ruiz") },
  { src: `${base}retrato-3.webp`, alt: d("Retrato de Sofía"), eyebrow: d("Productora"), caption: d("Sofía Vega"), focus: 46 },
])

const behaviors = localized(() => ([
  [d("La luz"), d("Hay una sola y viaja por debajo de la fila hasta el panel que abrís. Ese queda encendido y los demás, apagados, con su nombre de costado.")],
  [d("Las imágenes"), d("Nunca se estiran: cada panel es una ventana que se abre sobre su foto. Con `focus`, de 0 a 100, elegís qué parte se ve cuando está cerrado.")],
  [d("Abrir"), d("Alcanza con apuntar. En el celular se toca. Con `openOn=\"click\"` hay que hacer clic también con el mouse.")],
  [d("Cuántos"), d("Van bien entre 3 y 6. Con más, los cerrados quedan muy finos: ahí conviene un carrusel.")],
  [d("En poco espacio"), d("La fila pasa a ser una columna. Mira el ancho del lugar donde está, no el de la pantalla, así que también anda dentro de una tarjeta.")],
  [d("Teclado"), d("Cada panel es un botón: con Tab se llega y con Enter se abre. Las flechas, Inicio y Fin se mueven y abren a la vez.")],
  [d("Accesibilidad"), d("Es un grupo con nombre (`label`, obligatorio) y cada botón dice si está abierto. El texto de los cerrados no se lee.")],
  [d("Movimiento reducido"), d("Los paneles cambian de golpe, sin deslizarse.")],
]))

export default function PanelesDeImagenes() {
  const [index, setIndex] = useState(1)
  const team = people()
  return (
    <>
      <PageHeader
        title={d("Paneles de imágenes")}
        stamp={{ version: 'v1', name: d("paneles-de-imagenes"), file: 'src/ui/ (ImagePanels.jsx + imagepanels.css)', source: panelsSource }}
      >{d("Una fila de fotos donde una se abre y se enciende, y las demás esperan apagadas.")}</PageHeader>

      <Section n="01" title={d("Básico")} note={d("Pasá el mouse o tocá un panel.")} layout="stack"
        code={`const items = [
  { src: '/paisaje.webp', alt: 'Un lago de montaña', eyebrow: 'Montaña', caption: 'Primera luz', focus: 28 },
  { src: '/cafe.webp', alt: 'Un café con una medialuna', eyebrow: 'Mesa', caption: 'Pausa' },
]

<ImagePanels label="Lugares" items={items} />`}
      >
        <Preview className="py-8">
          <ImagePanels label={d("Lugares")} items={places()} />
        </Preview>
      </Section>

      <Section n="02" title={d("Un equipo")} note={d("Personas de ejemplo. Acá se abre con un clic.")} layout="stack"
        code={`const [index, setIndex] = useState(1)

<ImagePanels label="El equipo" items={people} index={index} onChange={setIndex} openOn="click" height="24rem" />`}
      >
        <Preview className="flex-col gap-4 py-8">
          <div className="w-full max-w-xl">
            <ImagePanels label={d("El equipo")} items={team} index={index} onChange={setIndex} openOn="click" height="24rem" />
          </div>
          <Button variant="off" size="sm" onClick={() => setIndex((i) => (i + 1) % team.length)}>{d("Siguiente")}</Button>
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
