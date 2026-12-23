import { Link } from 'react-router-dom'
import { waLink } from '../data/site'
import { IconArrow } from './Icons'
import Placeholder from './gallery/Placeholder'
import { chip, chipDark, cx } from '../lib/styles'

/**
 * <ServiceCard /> recebe o serviço + posição por props: o mesmo
 * componente renderiza os 4 serviços vindos de data/services.js.
 */
export default function ServiceCard({ service, index = 0 }) {
  const number = String(index + 1).padStart(2, '0')
  const quoteMsg = `Olá! Gostaria de solicitar um orçamento para ${service.name}.`

  return (
    <article className="flex h-full flex-col">
      <Link
        to="/lash-beauty/servicos"
        className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-lb-beige lg:aspect-[16/10]"
        aria-hidden="true"
        tabIndex={-1}
      >
        <Placeholder src={service.image} alt={service.alt} />
        <span className="absolute left-[0.85rem] top-[0.65rem] font-lb-display text-[1.35rem] italic text-lb-cream [text-shadow:0_2px_14px_rgba(28,23,19,0.5)]">
          {number}
        </span>
        <span
          className={cx(
            chip,
            chipDark,
            'absolute bottom-[0.65rem] right-[0.65rem] border-transparent bg-lb-ink/70',
          )}
        >
          {service.technique}
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-[1.1rem]">
        <h3 className="font-lb-display text-[1.45rem] font-medium leading-tight">
          <Link
            to="/lash-beauty/servicos"
            className="bg-[linear-gradient(#96734b,#96734b)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat text-inherit no-underline transition-[background-size] hover:bg-[length:100%_1px]"
          >
            {service.name}
          </Link>
        </h3>
        <p className="mt-[0.45rem] flex-1 text-[0.94rem] text-lb-ink-soft">{service.short}</p>
        <div className="mt-[1.1rem] flex flex-wrap items-center justify-between gap-[0.6rem] border-t border-lb-ink/10 pt-4">
          <span className={chip}>Consultar valor</span>
          <a
            className="inline-flex min-h-[44px] items-center gap-[0.45rem] text-[0.82rem] font-semibold uppercase tracking-[0.06em] text-lb-bronze-deep no-underline transition-all hover:gap-3 hover:text-lb-ink"
            href={waLink(quoteMsg)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Solicitar orçamento de ${service.name} pelo WhatsApp`}
          >
            Solicitar orçamento <IconArrow width={16} height={16} />
          </a>
        </div>
      </div>
    </article>
  )
}
