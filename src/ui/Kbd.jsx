/**
 * Tecla: muestra un atajo de teclado ("Ctrl", "K"…) como una tecla de verdad, con su canto de abajo más grueso.
 *
 * Props:
 * - keys:     una lista de teclas para un atajo ('Ctrl', 'K'): se muestran seguidas, con un "+" apagado en el medio
 * - children: o una sola tecla, como texto
 *
 * Usa el elemento <kbd>, que es el correcto para esto: el lector de pantalla lo anuncia como una tecla.
 */
export function Kbd({ keys, children }) {
  if (!keys) return <kbd className="kbd">{children}</kbd>
  return (
    <span className="kbd-group">
      {keys.map((key, i) => (
        <span key={`${key}-${i}`} className="kbd-part">
          {i > 0 && (
            <span className="kbd-plus" aria-hidden="true">
              +
            </span>
          )}
          <kbd className="kbd">{key}</kbd>
        </span>
      ))}
    </span>
  )
}
