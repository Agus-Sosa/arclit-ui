/**
 * Elige de qué lado se abre un panel flotante.
 * - below / above: lugar libre (en px) debajo y encima del elemento
 * - needed:        lo que mide el panel
 * - preferred:     'bottom' | 'top', el lado que se quiere si hay lugar
 * Si el preferido no alcanza, va al lado que tenga más lugar (empate: abajo).
 */
export function pickSide({ below, above, needed, preferred }) {
  const room = preferred === 'top' ? above : below
  if (room >= needed) return preferred
  return below >= above ? 'bottom' : 'top'
}
