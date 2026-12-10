import { waLink } from '../../data/site.js'
import { IconWa } from '../Icons.jsx'
import './style.css'

/**
 * Botão fixo de WhatsApp — presente em todas as páginas.
 * Mobile: círculo de 56px no canto, respeitando a safe-area.
 * Desktop: o rótulo "Agende seu horário" aparece como tooltip.
 * (Estilos no Footer.css, junto com o "chrome" fixo do site.)
 */
export default function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agende seu horário pelo WhatsApp"
    >
      <span className="wa-float-ic" aria-hidden="true">
        <IconWa width={26} height={26} />
      </span>
      <span className="wa-float-label" aria-hidden="true">
        Agende seu horário
      </span>
    </a>
  )
}
