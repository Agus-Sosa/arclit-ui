import { CodeBlock, PageHeader, Section } from './parts.jsx'
import { d } from './i18n.js'

const text = 'w-full max-w-2xl text-muted'

// Una versión: lo nuevo, en una lista corta.
function Release({ children }) {
  return <ul className={`${text} m-0 flex list-disc flex-col gap-2 pl-5`}>{children}</ul>
}

// Una etiqueta corta sobre una lista (Nuevo / Arreglado).
function Label({ children }) {
  return <p className="m-0 w-full max-w-2xl font-mono text-xs uppercase tracking-wider text-muted">{children}</p>
}

export default function Novedades() {
  return (
    <>
      <PageHeader title={d("Novedades")}>{d("Qué trae cada versión de Arclit, de la más nueva a la más vieja.")}</PageHeader>

      <Section n="01" title="0.3.0" note={d("24 de diciembre de 2026")} layout="stack">
        <Label>{d("Nuevo")}</Label>
        <Release>
          <li>{d("ImagePanels: una fila de fotos donde una se abre y se enciende, y las demás esperan apagadas. En poco espacio pasa a ser una columna.")}</li>
          <li>{d("Carousel se arrastra con el mouse, manteniendo el clic. CarouselThumbs también: la foto siguiente aparece mientras movés, y la tira de miniaturas se arrastra.")}</li>
        </Release>
        <Label>{d("Cambiado")}</Label>
        <Release>
          <li>{d("Carousel y CarouselThumbs: las flechas pasan de los costados de la foto a los lados de los puntos o del número. En una punta se apagan, pero no desaparecen.")}</li>
        </Release>
        <Label>{d("Arreglado")}</Label>
        <Release>
          <li>{d("En Carousel y CarouselThumbs, las flechas ya no tapan el texto abierto, y en el celular ese texto entra completo.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.3.0`} />
      </Section>

      <Section n="02" title="0.2.0" note={d("23 de diciembre de 2026")} layout="stack">
        <Label>{d("Nuevo")}</Label>
        <Release>
          <li>{d("LightArc: el arco de luz de Arclit, para rodear lo que importa o mostrar cuánto va. Puede llevar rayos alrededor.")}</li>
          <li>{d("Progress: con shape arc es el arco de luz, con el porcentaje en el centro.")}</li>
          <li>{d("Stat: con meter, un arco en la esquina muestra cuánto va de la meta.")}</li>
        </Release>
        <Label>{d("Cambiado")}</Label>
        <Release>
          <li>{d("Spinner: el aro siempre se ve entero y una luz lo recorre de punta a punta y vuelve. Los otros cuatro estilos usan el color de tu luz.")}</li>
          <li>{d("EmptyState: el ícono va dentro del arco, que se enciende al apuntar la acción.")}</li>
          <li>{d("ConfirmModal muestra el aro de Arclit mientras espera.")}</li>
        </Release>
        <Label>{d("Arreglado")}</Label>
        <Release>
          <li>{d("Button: la variante ghost se ve entera mientras carga, no apagada.")}</li>
          <li>{d("Badge: el tono outline es solo un borde, sin fondo.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.2.0`} />
      </Section>

      <Section n="03" title="0.1.11" note={d("23 de diciembre de 2026")} layout="stack">
        <Label>{d("Nuevo")}</Label>
        <Release>
          <li>{d("Spinner: el aro de Arclit (variant ring). La luz nace abajo, sube por los dos lados y sale por la abertura.")}</li>
          <li>{d("Spinner: un tamaño nuevo, xl, para pantallas de carga.")}</li>
        </Release>
        <Label>{d("Cambiado")}</Label>
        <Release>
          <li>{d("Spinner usa el aro por defecto, y los botones con loading también. El arco que gira de antes sigue disponible en Spinner con variant arc.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.11`} />
      </Section>

      <Section n="04" title="0.1.10" note={d("22 de diciembre de 2026")} layout="stack">
        <Label>{d("Nuevo")}</Label>
        <Release>
          <li>{d("Table: con meter en una columna, cada número lleva debajo una línea de luz según su valor.")}</li>
        </Release>
        <Label>{d("Cambiado")}</Label>
        <Release>
          <li>{d("Table tiene un diseño nuevo: la columna que ordena se enciende y las filas viajan a su lugar, las elegidas seguidas se unen en un bloque y las páginas se marcan con tramos de luz.")}</li>
        </Release>
        <Label>{d("Arreglado")}</Label>
        <Release>
          <li>{d("Menu se abre por encima de todo y hacia arriba si abajo no hay lugar. Antes una tabla u otro contenedor con desplazamiento podía cortarlo.")}</li>
          <li>{d("En Table, el buscador ya no se corta en pantallas angostas, y los mensajes de tabla vacía y sin resultados siguen el idioma elegido.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.10`} />
      </Section>

      <Section n="05" title="0.1.9" note={d("22 de diciembre de 2026")} layout="stack">
        <Label>{d("Nuevo")}</Label>
        <Release>
          <li>{d("Rating: puntuación con estrellas, enteras o medias (allowHalf), con teclado, tres tamaños y un modo de solo lectura que acepta decimales.")}</li>
          <li>{d("Newsletter: un formulario para pedir el correo, con los avisos de correo inválido, envío, error y listo. No guarda ni manda nada solo: en onSubmit llamás a tu servicio.")}</li>
          <li>{d("Footer: dos formas nuevas (layout centered y compact) y lugar para el formulario de correo, una llamada final y las redes. El pie que ya usabas sigue funcionando igual.")}</li>
        </Release>
        <Label>{d("Cambiado")}</Label>
        <Release>
          <li>{d("Calendar y DatePicker tienen un diseño nuevo: el aro de Arclit rodea el día elegido y, apagado, el de hoy. Los meses vecinos aparecen con su nombre, abajo dice cuánto falta y hay un botón para volver a hoy.")}</li>
          <li>{d("En el calendario, los días de otros meses ahora son puntos y no se pueden elegir: para elegir uno, pasá primero a ese mes.")}</li>
        </Release>
        <Label>{d("Arreglado")}</Label>
        <Release>
          <li>{d("En inglés, la página de todos los componentes ya no titula Entrance al grupo de entrada, sino Input.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.9`} />
      </Section>

      <Section n="06" title="0.1.8" note={d("22 de diciembre de 2026")} layout="stack">
        <Label>{d("Cambiado")}</Label>
        <Release>
          <li>{d("Arclit ahora pide React 19 o más nuevo. Varios componentes (acordeón, menús, calendario, carruseles, barra superior, isla, dock y pestañas) usan el atributo inert para que lo cerrado no reciba foco ni lo lea el lector de pantalla, y React 18 no lo escribe en la página. Con React 18 esos componentes se veían bien pero quedaban al alcance del teclado.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.8`} />
      </Section>

      <Section n="07" title="0.1.7" note={d("21 de diciembre de 2026")} layout="stack">
        <Label>{d("Nuevo")}</Label>
        <Release>
          <li>{d("Testimonial y TestimonialGrid: tarjetas de testimonio con una cita, el nombre y el cargo; la variante con foto pone el retrato de fondo y, si la imagen falta o no carga, vuelve sola a la tarjeta común.")}</li>
          <li>{d("Timeline: una línea de tiempo con estados hecho, actual y pendiente, fecha opcional bajo el título y el estado dicho en palabras para el lector de pantalla.")}</li>
          <li>{d("OtpInput: un código de verificación en casillas separadas, con pegado, borrado hacia atrás, autocompletado del código por SMS y aviso de error.")}</li>
          <li>{d("FileDropzone: una zona para arrastrar o elegir archivos, con límite de cantidad, de tamaño y de tipo, avisos claros de qué se rechazó y lista con botón para quitar cada uno.")}</li>
          <li>{d("ChatBubble, ChatThread y TypingIndicator: burbujas de chat que agrupan mensajes seguidos, con separadores, avisos, estados de envío (solo ícono, con la palabra para el lector de pantalla) y el indicador de que alguien está escribiendo.")}</li>
        </Release>
        <Label>{d("Arreglado")}</Label>
        <Release>
          <li>{d("En la documentación, el buscador ahora cambia de idioma al instante, y la categoría Entrada ya no se traduce como Entrance sino como Input.")}</li>
          <li>{d("En el celular, las demostraciones de la barra lateral y la barra inferior ya no se desbordan ni tapan la barra de navegación, y la lista de componentes es una sola columna.")}</li>
          <li>{d("Una dirección que no existe dentro de la documentación vuelve a su inicio, en lugar de mostrar la portada con la isla encima.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.7`} />
      </Section>

      <Section n="08" title="0.1.6" note={d("20 de diciembre de 2026")} layout="stack">
        <Label>{d("Nuevo")}</Label>
        <Release>
          <li>{d("Carrusel (Carousel y CarouselImage): imágenes que se deslizan con el dedo, el mouse o el teclado, con flechas, puntos y un pie de foto que se abre para leer la descripción.")}</li>
          <li>{d("CarouselCurved: un carrusel en arco con tarjetas en perspectiva; al abrir una, el panel con el detalle aparece al lado y corre a las demás.")}</li>
          <li>{d("CarouselThumbs: una imagen grande con una tira de miniaturas debajo, contador y el mismo pie de foto con descripción.")}</li>
        </Release>
        <Label>{d("Arreglado")}</Label>
        <Release>
          <li>{d("En CarouselThumbs, al moverte con las flechas del teclado el foco ahora acompaña a la miniatura elegida.")}</li>
          <li>{d("En Carousel, las diapositivas que no se ven ya no se pueden alcanzar con Tab ni las lee el lector de pantalla.")}</li>
          <li>{d("Los tres carruseles tienen pruebas automáticas.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.6`} />
      </Section>

      <Section n="09" title="0.1.5" note={d("18 de diciembre de 2026")} layout="stack">
        <Release>
          <li>{d("La isla dinámica ya es parte del paquete: import { Island } from 'arclit/nav'. Recibe el logo y las filas del menú por props, y cada fila puede ser un enlace directo o una sección con una tarjeta por página.")}</li>
          <li>{d("La isla trae su propia capa que oscurece y desenfoca la página mientras está abierta (se apaga con backdrop={false}).")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.5`} />
      </Section>

      <Section n="10" title="0.1.4" note={d("18 de diciembre de 2026")} layout="stack">
        <Release>
          <li>{d("Ahora podés usar Arclit en un proyecto que ya tiene Tailwind y su propia tipografía: el CSS del paquete no trae reset ni variables de tema globales, y sus utilidades van en una capa que las clases de tu proyecto pisan. Importá arclit/styles.css antes que tu propio CSS.")}</li>
          <li>{d("Las tipografías de Arclit pasaron a variables con nombre propio (--arc-font-sans, --arc-font-mono y --arc-font-display), para no pisar las de tu proyecto.")}</li>
          <li>{d("Recorrido (Tour): un paseo guiado que apaga la pantalla y deja encendido solo lo que explicás, con flechas del teclado, foco atrapado y textos en español e inglés.")}</li>
          <li>{d("Los grises sueltos de los componentes pasaron a tres variables de la paleta (--text-faint, --text-soft y --text-strong).")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.4`} />
      </Section>

      <Section n="11" title="0.1.3" note={d("18 de diciembre de 2026")} layout="stack">
        <Release>
          <li>{d("Barra inferior (BottomBar): la navegación de los celulares, con íconos, un botón central destacado y una luz que se desliza de un elemento al siguiente.")}</li>
          <li>{d("El panel lateral acepta side=\"bottom\": una hoja que sube desde abajo, pensada para celulares.")}</li>
          <li>{d("La barra superior esconde lo que lleve el atributo data-wide-only cuando es angosta, así los botones de la derecha ya no la desbordan en pantallas chicas.")}</li>
          <li>{d("Dos guías nuevas en la documentación: teclado y accesibilidad, y cómo copiar componentes a tu proyecto.")}</li>
          <li>{d("El menú de la documentación se adapta al dispositivo: lateral en tablet y escritorio, y una hoja con todas las páginas en el celular.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.3`} />
      </Section>

      <Section n="12" title="0.1.2" note={d("17 de diciembre de 2026")} layout="stack">
        <Release>
          <li>{d("Los grises de fondo y de los componentes son más oscuros, para que la luz violeta resalte más. El texto gris y los colores de la luz no cambian.")}</li>
          <li>{d("Las capas que flotan (menús, calendario, paleta de comandos, campos) usan dos variables nuevas, --float y --float-hover, y siguen la paleta en lugar de tener un gris fijo.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.2`} />
      </Section>

      <Section n="13" title="0.1.1" note={d("17 de diciembre de 2026")} layout="stack">
        <Release>
          <li>{d("El panel lateral se rediseñó: la luz llega hasta el borde, el arco inferior se enciende al abrir, el lado por donde entra lleva un filo de luz y las divisiones se desvanecen hacia los costados.")}</li>
          <li>{d("El panel lateral acepta una prop icon, que muestra un ícono en un círculo con luz, como el del Modal.")}</li>
          <li>{d("Arclit tiene logo y favicon, y el paquete apunta a este sitio como página de inicio.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.1`} />
      </Section>

      <Section n="14" title="0.1.0" note={d("17 de diciembre de 2026")} layout="stack">
        <Release>
          <li>{d("Primera versión pública en npm, con licencia MIT.")}</li>
          <li>{d("Componentes con luz que sube desde abajo y un borde con arco de luz.")}</li>
          <li>{d("El color de toda la librería sale de dos variables de CSS.")}</li>
          <li>{d("Documentación en español y en inglés.")}</li>
        </Release>
        <CodeBlock code={`pnpm add arclit@0.1.0`} />
      </Section>
    </>
  )
}
