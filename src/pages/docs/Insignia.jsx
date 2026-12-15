import { Bell } from 'lucide-react'
import { Badge, BadgeAnchor, Button } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete de la insignia, uno detrás del otro.
import badgeCode from '../../ui/Badge.jsx?raw'
import badgeStyles from '../../ui/badge.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const badgeSource = badgeCode + badgeStyles

const behaviors = localized(() => ([
  [d("Tres tonos"), d("Apagada (neutral), encendida (lit) y solo contorno (outline). La encendida es para lo activo o importante: si todas lo estuvieran, ninguna destacaría.")],
  [d("Punto de luz"), d("Con `dot` lleva un punto a la izquierda. En la encendida, el punto brilla; con `pulse` late despacio, como una luz de espera.")],
  [d("En una esquina"), d("`BadgeAnchor` pone una insignia en la esquina de otro elemento, por ejemplo un contador de avisos sobre un botón.")],
  [d("Tamaños"), d("size=\"sm\" (por defecto) o \"md\".")],
]))

export default function Insignia() {
  return (
    <>
      <PageHeader
        title={d("Insignia")}
        stamp={{ version: 'v1', name: 'insignia', file: 'src/ui/ (Badge.jsx + badge.css)', source: badgeSource }}
      >{d("Una etiqueta chica para un estado, una categoría o un contador. Solo la encendida lleva luz.")}</PageHeader>

      <Section n="01" title={d("Tonos")} layout="stack"
        code={`<Badge>Borrador</Badge>
<Badge tone="lit">Publicado</Badge>
<Badge tone="outline">Archivado</Badge>`}
      >
        <Preview className="py-10">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Badge>{d("Borrador")}</Badge>
            <Badge tone="lit">{d("Publicado")}</Badge>
            <Badge tone="outline">{d("Archivado")}</Badge>
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Con punto de luz")} layout="stack"
        code={`<Badge dot>Sin conexión</Badge>
<Badge tone="lit" dot>En línea</Badge>
<Badge tone="lit" dot pulse>En vivo</Badge>`}
      >
        <Preview className="py-10">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Badge dot>{d("Sin conexión")}</Badge>
            <Badge tone="lit" dot>{d("En línea")}</Badge>
            <Badge tone="lit" dot pulse>{d("En vivo")}</Badge>
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Tamaños")} layout="stack"
        code={`<Badge tone="lit">Chica</Badge>
<Badge tone="lit" size="md">Mediana</Badge>`}
      >
        <Preview className="py-10">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Badge tone="lit">{d("Chica")}</Badge>
            <Badge tone="lit" size="md">{d("Mediana")}</Badge>
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("En una esquina")} note={d("Un contador sobre otro elemento.")} layout="stack"
        code={`<BadgeAnchor badge={<Badge tone="lit">3</Badge>}>
  <Button shape="circle" aria-label="Avisos, 3 sin leer">
    <Bell size={22} aria-hidden="true" />
  </Button>
</BadgeAnchor>`}
      >
        <Preview className="py-10">
          <div className="flex flex-wrap items-center justify-center gap-10">
            <BadgeAnchor badge={<Badge tone="lit">3</Badge>}>
              <Button shape="circle" aria-label={d("Avisos, 3 sin leer")}>
                <Bell size={22} aria-hidden="true" />
              </Button>
            </BadgeAnchor>
            <BadgeAnchor badge={<Badge tone="lit" dot pulse>{' '}</Badge>}>
              <Button variant="off" shape="circle" aria-label={d("Avisos, hay novedades")}>
                <Bell size={22} aria-hidden="true" />
              </Button>
            </BadgeAnchor>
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
