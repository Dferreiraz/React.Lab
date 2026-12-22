import { waLink } from '../data/site'
import { IconWa } from './Icons'

/**
 * Botão fixo de WhatsApp — presente em todas as páginas.
 * Mobile: círculo de 56px no canto, respeitando a safe-area.
 * Desktop: o rótulo "Agende seu horário" aparece como tooltip.
 */
export default function WhatsAppButton() {
  return (
    <a
      className="group fixed bottom-[calc(1.1rem+env(safe-area-inset-bottom))] right-[clamp(1.25rem,4.5vw,2.5rem)] z-[70] flex items-center gap-[0.65rem] no-underline"
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agende seu horário pelo WhatsApp"
    >
      <span
        className="grid h-14 w-14 place-items-center rounded-full border border-lb-cream/20 bg-lb-ink text-lb-cream shadow-[0_16px_34px_-14px_rgba(28,23,19,0.55)] transition-all duration-[320ms] group-hover:-translate-y-[3px] group-hover:bg-lb-bronze-deep group-focus-visible:-translate-y-[3px] group-focus-visible:bg-lb-bronze-deep"
        aria-hidden="true"
      >
        <IconWa width={26} height={26} />
      </span>
      <span
        className="pointer-events-none absolute right-[calc(100%+0.85rem)] top-1/2 -translate-y-1/2 translate-x-[6px] whitespace-nowrap rounded-[5px] bg-lb-ink px-[0.9rem] py-2 text-[0.8rem] font-medium text-lb-cream opacity-0 transition-all duration-[320ms] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
        aria-hidden="true"
      >
        Agende seu horário
      </span>
    </a>
  )
}
