import { Kbd } from '../../ui.jsx'
import { CodeBlock, PageHeader, Section } from './parts.jsx'
import { d } from './i18n.js'

const mono = 'font-mono text-sm text-fg'
const text = 'w-full max-w-2xl text-muted'

// Cada fila: el componente y lo que hace el teclado en él. Sale de lo que dice el código de cada uno.
const keyboard = () => [
  [d("Acordeón"), d("Enter y Espacio abren y cierran. Las flechas arriba y abajo pasan de un título al siguiente. Inicio y Fin van a los extremos.")],
  [d("Pestañas"), d("Tab llega a la pestaña activa. Las flechas izquierda y derecha cambian de pestaña. Inicio y Fin van a la primera y a la última.")],
  [d("Control segmentado"), d("Las flechas mueven y eligen, como en un grupo de opciones. Inicio y Fin van a los extremos.")],
  [d("Opciones"), d("Tab entra y sale del grupo. Las flechas cambian de opción.")],
  [d("Interruptor"), d("Espacio y Enter lo cambian.")],
  [d("Deslizador"), d("Flechas, Inicio, Fin, Re Pág y Av Pág, como en un control nativo.")],
  [d("Campo numérico"), d("Las flechas arriba y abajo suman y restan el paso. Re Pág y Av Pág dan diez saltos.")],
  [d("Selector"), d("Flechas, Inicio y Fin mueven la luz. Enter o Espacio eligen. Escape cierra. Escribir una letra salta a la opción que empieza con ella.")],
  [d("Campo con búsqueda"), d("Escribir filtra. Flechas, Inicio y Fin mueven la luz. Enter elige. Escape cierra y deja el valor como estaba.")],
  [d("Menú desplegable"), d("Enter, Espacio o flecha abajo abren. Las flechas recorren las opciones, Enter o Espacio eligen, Escape cierra y devuelve el foco al botón.")],
  [d("Calendario"), d("Flechas (día y semana), Inicio y Fin (semana), Re Pág y Av Pág (mes; con Mayús, año).")],
  [d("Paleta de comandos"), d("Las flechas se mueven y dan la vuelta, Enter elige, Escape cierra. El foco vuelve a donde estaba.")],
  [d("Gráficos"), d("Tab enfoca el gráfico. Las flechas, Inicio y Fin mueven la luz. Escape la devuelve a su lugar.")],
]

export default function Accesibilidad() {
  return (
    <>
      <PageHeader title={d("Teclado y accesibilidad")}>{d("Qué teclas usa cada componente, qué se resuelve solo y qué te toca a vos.")}</PageHeader>

      <Section n="01" title={d("Teclas de cada componente")} layout="stack">
        <p className={text}>{d("Todo lo que se hace con el mouse se puede hacer con el teclado. Estas son las teclas que usa cada componente que tiene más que Tab.")}</p>
        <div className="w-full max-w-3xl overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-fg">
                <th scope="col" className="py-2 pr-6 font-medium">{d("Componente")}</th>
                <th scope="col" className="py-2 font-medium">{d("Teclado")}</th>
              </tr>
            </thead>
            <tbody>
              {keyboard().map(([name, keys]) => (
                <tr key={name} className="border-b border-white/5 align-top">
                  <th scope="row" className="py-3 pr-6 font-medium text-fg">{name}</th>
                  <td className="py-3 text-muted">{keys}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="02" title={d("Lo que se resuelve solo")} layout="stack">
        <ul className={`${text} m-0 flex list-disc flex-col gap-2 pl-5`}>
          <li>{d("El Modal y el Panel atrapan el foco adentro, dejan el resto de la página inerte y se cierran con Escape. Con dismissible en false, el modal es obligatorio: solo se cierra con sus botones.")}</li>
          <li>{d("Escape cierra solo la capa de más adentro: un Tooltip o un Popover dentro de un Modal se cierran sin cerrar el modal.")}</li>
          <li>{d("Al cerrarse, el menú, el popover y la paleta devuelven el foco a donde estaba.")}</li>
          <li>{d("Lo que está cerrado no recibe foco ni lo lee el lector de pantalla: el contenido del acordeón y las opciones del menú son inertes mientras no se ven.")}</li>
          <li>{d("Los avisos (Toast) se anuncian solos en una región de avisos, y cada uno se puede cerrar con Escape.")}</li>
          <li>{d("Los componentes usan los elementos y los roles que corresponden: el interruptor es un botón con role switch, el selector es un combobox y el Tooltip tiene role tooltip.")}</li>
        </ul>
      </Section>

      <Section n="03" title={d("El foco se ve")} layout="stack">
        <p className={text}>
          {d("Arclit no dibuja un anillo de foco aparte: al llegar con el teclado, el borde del propio elemento se enciende con luz. Solo pasa con el teclado, no al hacer clic, así que no molesta con el mouse.")}
        </p>
      </Section>

      <Section n="04" title={d("Movimiento")} layout="stack">
        <p className={text}>
          {d("Si la persona activó reducir el movimiento en su sistema, los botones, los campos y la mayoría de los componentes con animaciones quitan sus transiciones. No hay que configurar nada.")}
        </p>
      </Section>

      <Section n="05" title={d("Lo que te toca a vos")} layout="stack">
        <p className={text}>
          {d("Un botón que solo tiene un ícono no tiene nombre para el lector de pantalla. Dale uno con")} <code className={mono}>aria-label</code>{d(", o con")} <code className={mono}>triggerLabel</code> {d("en el Menú:")}
        </p>
        <CodeBlock
          code={`<Button shape="circle" aria-label="Cerrar">
  <X size={16} />
</Button>

<Menu label={<Ellipsis />} triggerLabel="Más acciones" items={items} />`}
        />
        <p className={text}>
          {d("Los textos fijos de los componentes (\"Cerrar\", \"Buscar\"…) salen en el idioma que elijas con")} <code className={mono}>{'<Language locale="en">'}</code>{d(". Un texto que pasás por una propiedad, como")} <code className={mono}>label</code> {d("o")} <code className={mono}>placeholder</code>{d(", siempre gana sobre el idioma.")}
        </p>
        <p className={text}>
          {d("Para mostrar un atajo en pantalla, usá Kbd:")} <Kbd keys={['Ctrl', 'K']} /> {d("lleva el elemento correcto y el lector de pantalla lo anuncia como una tecla.")}
        </p>
      </Section>
    </>
  )
}
