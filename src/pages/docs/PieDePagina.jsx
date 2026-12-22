import { Link } from 'react-router-dom'
import { Globe, Mail, MessageCircle, Rss } from 'lucide-react'
import { Button, Footer, Newsletter } from '../../ui.jsx'
import footerCode from '../../ui/Footer.jsx?raw'
import footerStyles from '../../ui/footer.css?raw'
import { PageHeader, Preview, Section } from './parts.jsx'
import { d, localized } from './i18n.js'

const footerSource = footerCode + footerStyles

const social = localized(() => ([
  { label: d("Blog"), icon: Rss, href: '#' },
  { label: d("Comunidad"), icon: MessageCircle, href: '#' },
  { label: d("Sitio web"), icon: Globe, href: '#' },
  { label: d("Escribinos"), icon: Mail, href: '#' },
]))

// The demos do not send anything: they wait a moment, and an address that starts with "error" fails on purpose.
const pretend = (email) =>
  new Promise((resolve, reject) => setTimeout(() => (email.startsWith('error') ? reject(new Error('demo')) : resolve()), 900))
const stay = (event) => {
  if (event.target.closest('a[href="#"]')) event.preventDefault()
}

const columns = localized(() => ([
  { title: d("Producto"), links: [{ label: d("Resumen") }, { label: d("Informes") }, { label: d("Precios") }] },
  { title: d("Recursos"), links: [{ label: d("Guías") }, { label: d("Documentación") }] },
  { title: d("Empresa"), links: [{ label: d("Sobre nosotros") }, { label: d("Contacto") }] },
]))

const behaviors = localized(() => ([
  [d("Qué lleva"), d("La marca con una frase, columnas de enlaces y una franja de abajo con el aviso legal y un estado. Todo es opcional.")],
  [d("Tres formas"), d("`layout` elige entre `columns` (por defecto), `centered` y `compact`. Las dos últimas ponen los enlaces de todas las columnas en una sola fila.")],
  [d("La suscripción"), d("`newsletter` recibe las propiedades de Newsletter. No guarda correos: en `onSubmit` llamás a tu servicio. Mientras espera, el botón carga; si falla, avisa y conserva lo escrito.")],
  [d("El correo"), d("Se revisa al enviar, no mientras se escribe. Si está mal, el foco vuelve al campo y el lector de pantalla anuncia el error.")],
  [d("Redes"), d("`social` son botones de ícono de 44 px. El ícono lo pasás vos y `label` es su nombre para el lector de pantalla.")],
  [d("Tres clases de enlace"), d("Con `to` usa el componente que le pases en `linkAs` (el Link del enrutador). Con `href`, un <a>. Con solo `onClick`, un <button>.")],
  [d("Cuánto miden"), d("Cada enlace mide al menos 44 px de alto en pantallas táctiles y 36 px en escritorio, y entre uno y otro hay un hueco.")],
  [d("Foco"), d("Con el teclado, el enlace enfocado muestra el anillo claro de Arclit y se enciende el texto.")],
  [d("Pantallas chicas"), d("Las columnas pasan de cuatro a tres y, en celular, a dos, con la marca arriba ocupando todo el ancho.")],
  [d("Accesibilidad"), d("Es un `footer`. Cada columna es una navegación (`nav`) con su título como nombre. El punto de luz es decorativo.")],
]))

export default function PieDePagina() {
  return (
    <>
      <PageHeader
        title={d("Pie de página")}
        stamp={{ version: 'v1', name: 'footer', file: 'src/ui/ (Footer.jsx + footer.css)', source: footerSource }}
      >{d("El cierre de un sitio: la marca, columnas de enlaces y una línea de luz que lo separa del resto.")}</PageHeader>

      <Section n="01" title={d("Completo")} layout="stack"
        code={`<Footer\n  brand="faro."\n  description="Entendé a tus usuarios sin armar un dashboard."\n  columns={[{ title: 'Producto', links: [{ label: 'Resumen', href: '#' }] }]}\n  legal="© 2026 faro."\n  status="Todos los sistemas funcionan"\n/>`}
      >
        <Preview className="py-2">
          <Footer
            className="w-full"
            brand="faro."
            description={d("Entendé a tus usuarios sin armar un dashboard.")}
            columns={columns()}
            legal={d("© 2026 faro.")}
            status={d("Todos los sistemas funcionan")}
          />
        </Preview>
      </Section>

      <Section n="02" title={d("Con suscripción por correo")} note={d("Es una demostración: no guarda ni envía nada.")} layout="stack"
        code={`<Footer\n  brand="faro."\n  newsletter={{\n    title: 'Novedades, una vez por mes',\n    description: 'Lo nuevo de faro, sin vueltas.',\n    note: 'Te podés dar de baja cuando quieras.',\n    onSubmit: (email) => subscribe(email),\n  }}\n  social={[{ label: 'Blog', icon: Rss, href: '#' }]}\n  columns={columns}\n/>`}
      >
        <Preview className="py-2">
          <Footer
            className="w-full"
            onClick={stay}
            brand="faro."
            description={d("Entendé a tus usuarios sin armar un dashboard.")}
            newsletter={{
              title: d("Novedades, una vez por mes"),
              description: d("Lo nuevo de faro, sin vueltas."),
              note: d("Te podés dar de baja cuando quieras."),
              onSubmit: pretend,
            }}
            social={social()}
            columns={columns()}
            legal={d("© 2026 faro.")}
          />
        </Preview>
        <p className="text-sm text-muted">{d("Para ver el error, probá con un correo que empiece con \"error\", como error@correo.com.")}</p>
      </Section>

      <Section n="03" title={d("Con una llamada final")} layout="stack"
        code={`<Footer\n  cta={{\n    title: 'Empezá a entender a tus usuarios',\n    description: 'Gratis hasta mil visitas por mes.',\n    action: <Button>Crear cuenta</Button>,\n  }}\n  brand="faro."\n  columns={columns}\n/>`}
      >
        <Preview className="py-2">
          <Footer
            className="w-full"
            cta={{
              title: d("Empezá a entender a tus usuarios"),
              description: d("Gratis hasta mil visitas por mes."),
              action: <Button>{d("Crear cuenta")}</Button>,
            }}
            brand="faro."
            columns={columns()}
            legal={d("© 2026 faro.")}
          />
        </Preview>
      </Section>

      <Section n="04" title={d("Centrado")} note={d("Para un sitio chico: todo al medio y los enlaces en una fila.")} layout="stack"
        code={`<Footer\n  layout="centered"\n  brand="faro."\n  columns={columns}\n  social={social}\n  legal="© 2026 faro."\n/>`}
      >
        <Preview className="py-2">
          <Footer
            className="w-full"
            layout="centered"
            onClick={stay}
            brand="faro."
            description={d("Entendé a tus usuarios sin armar un dashboard.")}
            columns={columns()}
            social={social()}
            legal={d("© 2026 faro.")}
          />
        </Preview>
      </Section>

      <Section n="05" title={d("Compacto")} note={d("Para una aplicación, donde el pie no tiene que llamar la atención.")} layout="stack"
        code={`<Footer\n  layout="compact"\n  brand="faro."\n  columns={[{ title: 'Ayuda', links: [{ label: 'Guías', href: '#' }] }]}\n/>`}
      >
        <Preview className="py-2">
          <Footer
            className="w-full"
            layout="compact"
            brand="faro."
            columns={[{ title: d("Recursos"), links: [{ label: d("Guías") }, { label: d("Documentación") }, { label: d("Contacto") }] }]}
            legal={d("© 2026 faro.")}
            status={d("Todos los sistemas funcionan")}
          />
        </Preview>
      </Section>

      <Section n="06" title={d("La suscripción sola")} note={d("Newsletter también funciona fuera del pie, en cualquier sección.")} layout="stack"
        code={`<Newsletter\n  align="center"\n  title="Enterate antes que nadie"\n  onSubmit={(email) => subscribe(email)}\n/>`}
      >
        <Preview className="py-10">
          <Newsletter
            align="center"
            title={d("Enterate antes que nadie")}
            description={d("Un correo cuando sale algo nuevo.")}
            onSubmit={pretend}
          />
        </Preview>
      </Section>

      <Section n="07" title={d("Con el enrutador")} note={d("Los enlaces con `to` usan el Link que le pases.")} layout="stack"
        code={`import { Link } from 'react-router-dom'\n\n<Footer\n  linkAs={Link}\n  columns={[{ title: 'Empezar', links: [{ label: 'Instalación', to: '/instalacion' }] }]}\n/>`}
      >
        <Preview className="py-2">
          <Footer
            className="w-full"
            linkAs={Link}
            columns={[{ title: d("Empezar"), links: [{ label: d("Instalación"), to: '/documentacion/instalacion' }, { label: d("Todos los componentes"), to: '/componentes' }] }]}
          />
        </Preview>
      </Section>

      <Section n="08" title={d("Cómo se comporta")} layout="stack">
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
