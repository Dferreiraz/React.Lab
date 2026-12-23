import { Link } from 'react-router-dom'
import { brand, contact, waLink, weeklyHours, formatHoursRange } from '../../data/site'
import { IconWa, IconIg, IconPin, IconLash } from '../Icons'
import { container } from '../../lib/styles'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-[clamp(4.25rem,9vw,8rem)] bg-lb-ink pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-[clamp(3rem,7vw,5rem)] text-lb-cream">
      <div
        className={`${container} grid gap-10 md:grid-cols-[1.3fr_1fr_1fr] lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]`}
      >
        <div>
          <p className="font-lb-display text-[clamp(2rem,6vw,2.6rem)] font-semibold leading-none">
            studio<span className="text-lb-bronze">.</span>
          </p>
          <p className="mt-[0.35rem] text-[0.72rem] font-semibold uppercase tracking-[0.4em] text-lb-nude">
            {brand.role}
          </p>
          <IconLash className="mt-6 text-lb-bronze" width={56} height={36} />
          <p className="mt-[0.9rem] flex items-center gap-2 text-[0.9rem] text-lb-cream/75">
            <IconPin width={16} height={16} /> {brand.city}
          </p>
          <div className="mt-[1.4rem] flex gap-3">
            <a
              className="grid h-11 w-11 place-items-center rounded-full border border-lb-cream/15 text-lb-cream transition-all hover:-translate-y-0.5 hover:border-lb-bronze-deep hover:bg-lb-bronze-deep"
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp do Studio"
            >
              <IconWa />
            </a>
            <a
              className="grid h-11 w-11 place-items-center rounded-full border border-lb-cream/15 text-lb-cream transition-all hover:-translate-y-0.5 hover:border-lb-bronze-deep hover:bg-lb-bronze-deep"
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram do Studio"
            >
              <IconIg />
            </a>
          </div>
        </div>

        <nav aria-label="Links do rodapé">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-lb-sand">
            Navegação
          </p>
          <ul className="grid gap-[0.55rem]">
            <li>
              <Link
                className="inline-flex min-h-[32px] items-center text-[0.95rem] text-lb-cream/80 no-underline transition-colors hover:text-lb-nude"
                to="/lash-beauty"
              >
                Início
              </Link>
            </li>
            <li>
              <Link
                className="inline-flex min-h-[32px] items-center text-[0.95rem] text-lb-cream/80 no-underline transition-colors hover:text-lb-nude"
                to="/lash-beauty/sobre"
              >
                Sobre
              </Link>
            </li>
            <li>
              <Link
                className="inline-flex min-h-[32px] items-center text-[0.95rem] text-lb-cream/80 no-underline transition-colors hover:text-lb-nude"
                to="/lash-beauty/servicos"
              >
                Serviços
              </Link>
            </li>
            <li>
              <Link
                className="inline-flex min-h-[32px] items-center text-[0.95rem] text-lb-cream/80 no-underline transition-colors hover:text-lb-nude"
                to="/lash-beauty/agendamento"
              >
                Agendamento
              </Link>
            </li>
            <li>
              <Link
                className="inline-flex min-h-[32px] items-center text-[0.95rem] text-lb-cream/80 no-underline transition-colors hover:text-lb-nude"
                to="/lash-beauty/contato"
              >
                Contato
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-lb-sand">
            Contato
          </p>
          <ul className="grid gap-[0.55rem]">
            <li>
              <a
                className="inline-flex min-h-[32px] items-center text-[0.95rem] text-lb-cream/80 no-underline transition-colors hover:text-lb-nude"
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-[32px] items-center text-[0.95rem] text-lb-cream/80 no-underline transition-colors hover:text-lb-nude"
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.instagramHandle}
              </a>
            </li>
            <li className="text-[0.85rem] text-lb-cream/55">Atendimento em {brand.city}</li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-lb-sand">
            Horários
          </p>
          <ul>
            {weeklyHours.map((row) => (
              <li
                key={row.label}
                className="flex justify-between gap-4 border-b border-lb-cream/15 py-[0.45rem] text-[0.85rem] text-lb-cream/70 last:border-0"
              >
                <span>{row.label}</span>
                <strong className="font-medium tabular-nums text-lb-cream">
                  {formatHoursRange(row)}
                </strong>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`${container} mt-[clamp(2.5rem,6vw,4rem)] grid gap-[0.35rem] border-t border-lb-cream/15 pt-6 text-[0.82rem] text-lb-cream/60 lg:flex lg:justify-between lg:gap-4`}
      >
        <p>
          © {year} {brand.name} — {brand.role} em {brand.city}
        </p>
        <p>Atendimento profissional exclusivo com hora marcada.</p>
      </div>
    </footer>
  )
}
