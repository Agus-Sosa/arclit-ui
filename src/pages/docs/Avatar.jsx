import { Avatar, AvatarGroup } from '../../ui.jsx'
// El hash del sello es el de los dos archivos del paquete del avatar, uno detrás del otro.
import avatarCode from '../../ui/Avatar.jsx?raw'
import avatarStyles from '../../ui/avatar.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const avatarSource = avatarCode + avatarStyles

// Una imagen de ejemplo dibujada acá mismo (no depende de ninguna dirección externa).
const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8c7bff"/><stop offset="1" stop-color="#3dd6c8"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><circle cx="32" cy="26" r="11" fill="rgba(255,255,255,.88)"/><path d="M10 64c2-14 12-22 22-22s20 8 22 22z" fill="rgba(255,255,255,.88)"/></svg>',
)}`

const team = localized(() => ([
  { name: d("Ana Pérez"), src: photo, status: 'online' },
  { name: d("Luis Gómez") },
  { name: d("Marta Díaz"), status: 'away' },
  { name: d("Tomás Ruiz") },
  { name: d("Sofía Vega") },
  { name: d("Iván Sosa") },
  { name: d("Lucía Paz") },
]))

const behaviors = localized(() => ([
  [d("Imagen o iniciales"), d("Con `src` muestra la imagen. Sin imagen, o si no carga, muestra las iniciales de las dos primeras palabras del nombre.")],
  [d("Estado"), d("En línea es un punto de luz encendido; ausente, un anillo medio apagado; sin estado (o \"offline\"), nada. La luz significa presencia.")],
  [d("Grupo"), d("Los círculos se pisan un poco, cada uno con un aro del color del fondo. Si hay más que `max`, el último cuenta los que faltan.")],
  [d("Tamaño"), d("Sale de una sola variable (--size). El texto, el punto de estado y el solapamiento del grupo son proporcionales.")],
  [d("Accesibilidad"), d("Cada avatar es una imagen con el nombre como etiqueta, más el estado en palabras (\"Ana Pérez, en línea\"). El grupo anuncia cuántos faltan.")],
]))

export default function AvatarPage() {
  return (
    <>
      <PageHeader
        title={d("Avatar")}
        stamp={{ version: 'v1', name: 'avatar', file: 'src/ui/ (Avatar.jsx + avatar.css)', source: avatarSource }}
      >{d("Un círculo con el arco de luz para representar a una persona. La luz de la esquina dice si está en línea.")}</PageHeader>

      <Section n="01" title={d("Tamaños")} layout="stack"
        code={`<Avatar name="Ana Pérez" size="lg" />   // xs, sm, md, lg o xl`}
      >
        <Preview className="py-10">
          <div className="flex flex-wrap items-end justify-center gap-6">
            {['xs', 'sm', 'md', 'lg', 'xl'].map((size) => (
              <div key={size} className="flex flex-col items-center gap-3">
                <Avatar name={d("Ana Pérez")} size={size} />
                <span className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">{size}</span>
              </div>
            ))}
          </div>
        </Preview>
      </Section>

      <Section n="02" title={d("Con imagen y con iniciales")} layout="stack"
        code={`<Avatar name="Ana Pérez" src={photo} size="lg" />   // con imagen
<Avatar name="Luis Gómez" size="lg" />              // con iniciales`}
      >
        <Preview className="py-10">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="flex flex-col items-center gap-3">
              <Avatar name={d("Ana Pérez")} src={photo} size="lg" />
              <span className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">{d("Imagen")}</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Avatar name={d("Luis Gómez")} size="lg" />
              <span className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">{d("Iniciales")}</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Avatar name={d("Marta Díaz")} src="/esta-imagen-no-existe.png" size="lg" />
              <span className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">{d("No carga")}</span>
            </div>
          </div>
        </Preview>
      </Section>

      <Section n="03" title={d("Estado")} layout="stack"
        code={`<Avatar name="Ana Pérez" size="lg" status="online" />   // online, away u offline`}
      >
        <Preview className="py-10">
          <div className="flex flex-wrap items-center justify-center gap-8">
            {[
              ['online', d("En línea"), d("Ana Pérez")],
              ['away', d("Ausente"), d("Marta Díaz")],
              ['offline', d("Sin estado"), d("Luis Gómez")],
            ].map(([status, caption, name]) => (
              <div key={status} className="flex flex-col items-center gap-3">
                <Avatar name={name} size="lg" status={status} />
                <span className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">{caption}</span>
              </div>
            ))}
          </div>
        </Preview>
      </Section>

      <Section n="04" title={d("Grupo")} note={d("Pasá el mouse por un círculo.")} layout="stack"
        code={`<AvatarGroup people={team} max={4} label="Equipo" />
<AvatarGroup people={team.slice(0, 3)} size="sm" label="Equipo chico" />`}
      >
        <Preview className="flex-col gap-8 py-10">
          <AvatarGroup people={team()} max={4} label={d("Equipo")} />
          <AvatarGroup people={team().slice(0, 3)} size="sm" label={d("Equipo chico")} />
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
