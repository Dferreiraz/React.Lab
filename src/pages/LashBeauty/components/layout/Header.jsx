import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks, waLink, contact, weeklyHours, formatHoursRange } from '../../data/site'
import { useBodyLock } from '../../hooks'
import { IconWa, IconIg } from '../Icons'
import { cx, container } from '../../lib/styles'

/**
 * Header mobile-first: no celular, logo + hamburger e um menu em
 * tela cheia (fecha com link/ESC/clique). A partir de 1024px vira a
 * navegação inline com CTA.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useBodyLock(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header
      className={cx(
        'sticky top-0 z-[60] bg-transparent transition-[background-color,box-shadow] duration-[320ms]',
        scrolled &&
          !menuOpen &&
          'bg-lb-cream/95 shadow-[0_1px_0_rgba(28,23,19,0.14),0_10px_28px_-20px_rgba(28,23,19,0.35)]',
      )}
    >
      <div className={cx(container, 'flex h-[4.5rem] items-center justify-between gap-4')}>
        <Link
          to="/lash-beauty"
          className="grid gap-[0.05rem] leading-none no-underline transition-colors"
          aria-label="Studio — página inicial"
        >
          <span
            className={cx(
              'font-lb-display text-[1.4rem] font-semibold tracking-[0.01em] text-lb-ink',
              menuOpen && 'max-lg:text-lb-cream',
            )}
          >
            studio<span className={cx('text-lb-bronze', menuOpen && 'max-lg:text-lb-sand')}>.</span>
          </span>
          <span
            className={cx(
              'text-[0.56rem] font-semibold uppercase tracking-[0.42em] text-lb-bronze-deep',
              menuOpen && 'max-lg:text-lb-cream',
            )}
          >
            serviços profissionais
          </span>
        </Link>

        <nav
          className="hidden items-center gap-[clamp(1.25rem,2.4vw,2.1rem)] lg:flex"
          aria-label="Navegação principal"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cx(
                  'relative px-[0.1rem] py-[0.4rem] text-[0.86rem] font-medium text-lb-ink no-underline transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-lb-bronze-deep after:transition-transform after:duration-[320ms] hover:after:scale-x-100',
                  isActive && 'text-lb-bronze-deep after:scale-x-100',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/lash-beauty"
            state={{ scrollTo: 'portfolio' }}
            className="relative px-[0.1rem] py-[0.4rem] text-[0.86rem] font-medium text-lb-ink no-underline after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-lb-bronze-deep after:transition-transform after:duration-[320ms] hover:after:scale-x-100"
          >
            Portfólio
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/lash-beauty/agendamento"
            className="hidden min-h-[2.625rem] items-center justify-center rounded-full border border-lb-ink bg-lb-ink px-[1.15rem] py-2 text-[0.82rem] font-medium text-lb-cream no-underline transition-all hover:border-lb-bronze-deep hover:bg-lb-bronze-deep lg:inline-flex"
          >
            Agendar horário
          </Link>
          <button
            type="button"
            className="relative z-[70] grid h-11 w-11 place-items-center lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className={cx(
                'absolute h-[2px] w-6 rounded-sm transition-transform duration-[320ms]',
                menuOpen ? 'rotate-45 bg-lb-cream' : '-translate-y-1 bg-lb-ink',
              )}
              aria-hidden="true"
            />
            <span
              className={cx(
                'absolute h-[2px] w-6 rounded-sm transition-transform duration-[320ms]',
                menuOpen ? '-rotate-45 bg-lb-cream' : 'translate-y-1 bg-lb-ink',
              )}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div
        className={cx(
          'fixed inset-0 z-[55] flex flex-col justify-between gap-8 overflow-y-auto bg-lb-ink px-[clamp(1.25rem,4.5vw,2.5rem)] pb-[calc(1.75rem+env(safe-area-inset-bottom))] pt-[calc(4.5rem+1.5rem)] text-lb-cream transition-[transform,visibility] duration-[450ms] lg:hidden',
          menuOpen ? 'visible translate-y-0' : 'invisible -translate-y-[102%]',
        )}
        id="menu-mobile"
        aria-hidden={!menuOpen}
      >
        <nav
          className="grid"
          aria-label="Menu"
          onClick={(e) => {
            if (e.target.closest('a')) setMenuOpen(false)
          }}
        >
          <Link
            to="/lash-beauty"
            className={cx(
              'flex items-baseline gap-4 border-b border-lb-cream/15 py-[0.85rem] font-lb-display text-[clamp(1.65rem,7vw,2.1rem)] text-lb-cream no-underline transition-all duration-[400ms] md:text-[2.3rem]',
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[14px] opacity-0',
            )}
            style={{ transitionDelay: menuOpen ? '90ms' : '0ms' }}
          >
            <span className="font-lb-body text-[0.7rem] font-semibold tracking-[0.2em] text-lb-bronze">
              01
            </span>{' '}
            Início
          </Link>
          <Link
            to="/lash-beauty/sobre"
            className={cx(
              'flex items-baseline gap-4 border-b border-lb-cream/15 py-[0.85rem] font-lb-display text-[clamp(1.65rem,7vw,2.1rem)] text-lb-cream no-underline transition-all duration-[400ms] md:text-[2.3rem]',
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[14px] opacity-0',
            )}
            style={{ transitionDelay: menuOpen ? '150ms' : '0ms' }}
          >
            <span className="font-lb-body text-[0.7rem] font-semibold tracking-[0.2em] text-lb-bronze">
              02
            </span>{' '}
            Sobre
          </Link>
          <Link
            to="/lash-beauty/servicos"
            className={cx(
              'flex items-baseline gap-4 border-b border-lb-cream/15 py-[0.85rem] font-lb-display text-[clamp(1.65rem,7vw,2.1rem)] text-lb-cream no-underline transition-all duration-[400ms] md:text-[2.3rem]',
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[14px] opacity-0',
            )}
            style={{ transitionDelay: menuOpen ? '210ms' : '0ms' }}
          >
            <span className="font-lb-body text-[0.7rem] font-semibold tracking-[0.2em] text-lb-bronze">
              03
            </span>{' '}
            Serviços
          </Link>
          <Link
            to="/lash-beauty"
            state={{ scrollTo: 'portfolio' }}
            className={cx(
              'flex items-baseline gap-4 border-b border-lb-cream/15 py-[0.85rem] font-lb-display text-[clamp(1.65rem,7vw,2.1rem)] text-lb-cream no-underline transition-all duration-[400ms] md:text-[2.3rem]',
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[14px] opacity-0',
            )}
            style={{ transitionDelay: menuOpen ? '270ms' : '0ms' }}
          >
            <span className="font-lb-body text-[0.7rem] font-semibold tracking-[0.2em] text-lb-bronze">
              04
            </span>{' '}
            Portfólio
          </Link>
          <Link
            to="/lash-beauty/agendamento"
            className={cx(
              'flex items-baseline gap-4 border-b border-lb-cream/15 py-[0.85rem] font-lb-display text-[clamp(1.65rem,7vw,2.1rem)] text-lb-cream no-underline transition-all duration-[400ms] md:text-[2.3rem]',
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[14px] opacity-0',
            )}
            style={{ transitionDelay: menuOpen ? '330ms' : '0ms' }}
          >
            <span className="font-lb-body text-[0.7rem] font-semibold tracking-[0.2em] text-lb-bronze">
              05
            </span>{' '}
            Agendamento
          </Link>
          <Link
            to="/lash-beauty/contato"
            className={cx(
              'flex items-baseline gap-4 border-b border-lb-cream/15 py-[0.85rem] font-lb-display text-[clamp(1.65rem,7vw,2.1rem)] text-lb-cream no-underline transition-all duration-[400ms] md:text-[2.3rem]',
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[14px] opacity-0',
            )}
            style={{ transitionDelay: menuOpen ? '390ms' : '0ms' }}
          >
            <span className="font-lb-body text-[0.7rem] font-semibold tracking-[0.2em] text-lb-bronze">
              06
            </span>{' '}
            Contato
          </Link>
        </nav>

        <div className="grid gap-5">
          <a
            className="inline-flex min-h-[3.125rem] w-full items-center justify-center gap-[0.6rem] rounded-full border border-lb-cream bg-lb-cream px-[1.6rem] py-[0.8rem] text-[0.92rem] font-medium text-lb-ink no-underline"
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWa /> Agendar pelo WhatsApp
          </a>
          <div className="grid gap-[0.9rem]">
            <a
              className="inline-flex min-h-[44px] items-center gap-2 justify-self-start text-[0.92rem] text-lb-nude no-underline hover:text-lb-cream"
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconIg width={17} height={17} /> {contact.instagramHandle}
            </a>
            <ul
              className="grid gap-[0.35rem] border-t border-lb-cream/15 pt-[0.9rem]"
              aria-label="Horários de atendimento"
            >
              {weeklyHours.map((row) => (
                <li
                  key={row.label}
                  className="flex justify-between gap-4 text-[0.82rem] text-lb-cream/70"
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
      </div>
    </header>
  )
}
