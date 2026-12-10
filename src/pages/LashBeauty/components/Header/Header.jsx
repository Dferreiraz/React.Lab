import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks, waLink, contact, weeklyHours, formatHoursRange } from '../../data/site.js'
import { useBodyLock } from '../../hooks/hooks.js'
import { IconWa, IconIg } from '../Icons.jsx'
import './style.css'

/**
 * Header mobile-first: no celular, logo + hamburger e um menu em
 * tela cheia (área de toque generosa, fecha com link/ESC/clique).
 * A partir de 1024px vira a navegação inline com CTA.
 *
 * Estados reais: menuOpen (aberto/fechado) e scrolled (visual ao rolar).
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useBodyLock(menuOpen)

  // Efeito de scroll passivo: só altera o estado quando cruza 12px.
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

  const headerClass = [
    'header',
    scrolled ? 'header--scrolled' : '',
    menuOpen ? 'header--menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClass}>
      <div className="container header-inner">
        <Link to="/lash-beauty" className="brand" aria-label="Lash Beauty Studio — página inicial">
          <span className="brand-word">
            lash<span className="brand-dot">.</span>beauty
          </span>
          <span className="brand-sub">lash designer</span>
        </Link>

        <nav className="header-nav" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `header-link ${isActive ? 'is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/lash-beauty" state={{ scrollTo: 'portfolio' }} className="header-link">
            Portfólio
          </Link>
        </nav>

        <div className="header-side">
          <Link to="/lash-beauty/agendamento" className="btn btn--sm header-cta">
            Agendar horário
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} id="menu-mobile" aria-hidden={!menuOpen}>
        <nav className="mobile-menu-nav" aria-label="Menu" onClick={() => setMenuOpen(false)}>
          <Link to="/lash-beauty" className="mobile-link" style={{ transitionDelay: menuOpen ? '90ms' : '0ms' }}>
            <span className="mobile-link-num">01</span> Início
          </Link>
          <Link to="/lash-beauty/sobre" className="mobile-link" style={{ transitionDelay: menuOpen ? '150ms' : '0ms' }}>
            <span className="mobile-link-num">02</span> Sobre
          </Link>
          <Link to="/lash-beauty/servicos" className="mobile-link" style={{ transitionDelay: menuOpen ? '210ms' : '0ms' }}>
            <span className="mobile-link-num">03</span> Serviços
          </Link>
          <Link
            to="/lash-beauty"
            state={{ scrollTo: 'portfolio' }}
            className="mobile-link"
            style={{ transitionDelay: menuOpen ? '270ms' : '0ms' }}
          >
            <span className="mobile-link-num">04</span> Portfólio
          </Link>
          <Link to="/lash-beauty/agendamento" className="mobile-link" style={{ transitionDelay: menuOpen ? '330ms' : '0ms' }}>
            <span className="mobile-link-num">05</span> Agendamento
          </Link>
          <Link to="/lash-beauty/contato" className="mobile-link" style={{ transitionDelay: menuOpen ? '390ms' : '0ms' }}>
            <span className="mobile-link-num">06</span> Contato
          </Link>
        </nav>

        <div className="mobile-menu-foot">
          <a className="btn btn--light btn--block" href={waLink()} target="_blank" rel="noopener noreferrer">
            <IconWa /> Agendar pelo WhatsApp
          </a>
          <div className="mobile-menu-meta">
            <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
              <IconIg width={17} height={17} /> {contact.instagramHandle}
            </a>
            <ul className="mobile-menu-hours" aria-label="Horários de atendimento">
              {weeklyHours.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span>
                  <strong>{formatHoursRange(row)}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  )
}
