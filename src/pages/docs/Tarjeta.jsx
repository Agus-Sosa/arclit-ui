import { Badge, Button, Card, CardFooter, CardHeader, CardMedia } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete de la tarjeta, uno detrás del otro.
import cardCode from '../../ui/Card.jsx?raw'
import cardStyles from '../../ui/card.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const cardSource = cardCode + cardStyles

const behaviors = localized(() => ([
  [d("El borde"), d("Lleva el arco de luz del sistema (la clase `arc-ring`): casi invisible, con un tramo que brilla abajo. Con el foco adentro, el borde se ilumina entero.")],
  [d("Interactiva"), d("Con `interactive`, la tarjeta entera es un enlace o un botón (se elige con `as`): al pasar el mouse se levanta un poco y la luz sube desde abajo; al apretarla, se hunde.")],
  [d("Encendida"), d("Con tone=\"lit\" la luz ya está arriba, sin hacer nada. Es para algo importante: si todas lo estuvieran, ninguna destacaría.")],
  [d("Con imagen"), d("<CardMedia> va arriba, ocupa todo el ancho y se funde con la tarjeta con un degradado. Si no hay imagen o no carga, muestra una luz de reemplazo (la tarjeta nunca queda con un hueco). El borde de abajo se funde con la tarjeta; con `fade` elegís cuánto: \"soft\" (por defecto), \"strong\" o \"none\" (corte limpio, para imágenes cuyo brillo está abajo). Con `interactive`, la imagen se acerca un poco al pasar el mouse. El `alt` describe lo que muestra; si es decorativa, va vacío.")],
  [d("Con acciones"), d("Una tarjeta con botones adentro no puede ser interactiva: un botón no puede ir dentro de un enlace (el navegador y el lector de pantalla lo manejan mal). Dejala común y poné los botones en <CardFooter>. Si además querés un enlace, que sea solo el título.")],
  [d("Piezas"), d("Se arma con <CardMedia>, <CardHeader title description action>, el contenido que quieras y <CardFooter>. Ninguna es obligatoria.")],
]))

export default function Tarjeta() {
  return (
    <>
      <PageHeader
        title={d("Tarjeta")}
        stamp={{ version: 'v1', name: 'tarjeta', file: 'src/ui/ (Card.jsx + card.css)', source: cardSource }}
      >{d("El contenedor base del sistema. Si es interactiva, la luz sube desde abajo al tocarla.")}</PageHeader>

      <Section n="01" title={d("Base")} layout="stack"
        code={`<Card>
  <CardHeader
    title="Plan del equipo"
    description="Hasta diez personas, con todos los componentes."
    action={<Badge tone="lit">Activo</Badge>}
  />
  <p>Se renueva el 1 de enero.</p>
  <CardFooter>
    <Button size="sm">Administrar</Button>
    <Button size="sm" variant="ghost">Ver historial</Button>
  </CardFooter>
</Card>`}
      >
        <Preview className="py-10">
          <Card className="w-full max-w-sm">
            <CardHeader
              title={d("Plan del equipo")}
              description={d("Hasta diez personas, con todos los componentes.")}
              action={<Badge tone="lit">{d("Activo")}</Badge>}
            />
            <p className="m-0 text-[15px] text-muted">{d("Se renueva el 1 de enero. Podés cambiarlo cuando quieras.")}</p>
            <CardFooter>
              <Button size="sm">{d("Administrar")}</Button>
              <Button size="sm" variant="ghost">{d("Ver historial")}</Button>
            </CardFooter>
          </Card>
        </Preview>
      </Section>

      <Section n="02" title={d("Interactiva")} note={d("Pasá el mouse o llegá con Tab.")} layout="stack"
        code={`<Card as="a" href="#/componentes/boton" interactive>
  <CardHeader title="Botón" description="Tres variantes, tres formas y siete estados." />
</Card>`}
      >
        <Preview className="py-10">
          <Card as="a" href="#/componentes/boton" interactive className="w-full max-w-sm">
            <CardHeader title={d("Botón")} description={d("Tres variantes, tres formas y siete estados.")} />
            <p className="m-0 text-[15px] text-muted">{d("Toda la tarjeta es un enlace a la página del botón.")}</p>
          </Card>
        </Preview>
      </Section>

      <Section n="03" title={d("Encendida")} layout="stack"
        code={`<Card tone="lit">
  <CardHeader title="Todo en orden" description="La luz ya está arriba." />
</Card>`}
      >
        <Preview className="py-10">
          <Card tone="lit" className="w-full max-w-sm">
            <CardHeader title={d("Todo en orden")} description={d("La luz ya está arriba: es lo importante de la pantalla.")} />
          </Card>
        </Preview>
      </Section>

      <Section n="04" title={d("Con imagen")} note={d("La imagen es public/ejemplos/tarjeta.png. Mirá cómo cambia el fundido.")} layout="stack"
        code={`<Card as="a" href="#/componentes/boton" interactive>
  <CardMedia src="/ejemplos/tarjeta.png" alt="Una luz violeta" fade="soft">   // o fade="none"
    <Badge tone="lit" dot>Nuevo</Badge>
  </CardMedia>
  <CardHeader title="Fundido suave" description="fade soft" />
</Card>`}
      >
        <Preview className="py-10">
          <div className="grid w-full max-w-3xl gap-6 sm:grid-cols-2">
            {[
              ['soft', d("Fundido suave (por defecto)")],
              ['none', d("Sin fundido (corte limpio)")],
            ].map(([fade, title]) => (
              <Card key={fade} as="a" href="#/componentes/boton" interactive>
                <CardMedia src={`${import.meta.env.BASE_URL}ejemplos/tarjeta.png`} alt={d("Una luz violeta que sube desde abajo, con un arco fino de luz")} fade={fade}>
                  <Badge tone="lit" dot>{d("Nuevo")}</Badge>
                </CardMedia>
                <CardHeader title={title} description={`fade="${fade}"`} />
              </Card>
            ))}
          </div>
        </Preview>
      </Section>

      <Section n="05" title={d("Con imagen y acciones")} note={d("Imagen, título, descripción y botones.")} layout="stack"
        code={`<Card>
  <CardMedia src="/ejemplos/tarjeta.png" alt="Una luz violeta" fade="none">
    <Badge tone="lit" dot>Nuevo</Badge>
  </CardMedia>
  <CardHeader title="Ya está la versión 2" description="Componentes nuevos y una isla más rápida." />
  <CardFooter>
    <Button size="sm">Ver las novedades</Button>
    <Button size="sm" variant="ghost">Más tarde</Button>
  </CardFooter>
</Card>`}
      >
        <Preview className="py-10">
          <Card className="w-full max-w-sm">
            <CardMedia src={`${import.meta.env.BASE_URL}ejemplos/tarjeta.png`} alt={d("Una luz violeta que sube desde abajo, con un arco fino de luz")} fade="none">
              <Badge tone="lit" dot>{d("Nuevo")}</Badge>
            </CardMedia>
            <CardHeader
              title={d("Ya está la versión 2")}
              description={d("Componentes nuevos, una isla más rápida y la luz en todos los bordes. Mirá qué cambió y probalo en tu proyecto.")}
            />
            <CardFooter>
              <Button size="sm">{d("Ver las novedades")}</Button>
              <Button size="sm" variant="ghost">{d("Más tarde")}</Button>
            </CardFooter>
          </Card>
        </Preview>
      </Section>

      <Section n="06" title={d("Cómo se comporta")} layout="stack">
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
