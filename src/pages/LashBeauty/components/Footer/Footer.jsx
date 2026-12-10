import { Link } from 'react-router-dom'
import { brand, contact, waLink, weeklyHours, formatHoursRange } from '../../data/site.js'
import { IconWa, IconIg, IconPin, IconLash } from '../Icons.jsx'
import './style.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-wordmark">
            lash<span className="brand-dot">.</span>beauty
          </p>
          <p className="footer-role">{brand.role}</p>
          <IconLash className="footer-motif" width={56} height={36} />
          <p className="footer-city">
            <IconPin width={16} height={16} /> {brand.city}
          </p>
          <div className="footer-social">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da Lash Beauty Studio">
              <IconWa />
            </a>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Lash Beauty Studio"
            >
              <IconIg />
            </a>
          </div>
        </div>

        <nav className="footer-col" aria-label="Links do rodapé">
          <p className="footer-heading">Navegação</p>
          <ul>
            <li><Link to="/lash-beauty">Início</Link></li>
            <li><Link to="/lash-beauty/sobre">Sobre</Link></li>
            <li><Link to="/lash-beauty/servicos">Serviços</Link></li>
            <li><Link to="/lash-beauty/agendamento">Agendamento</Link></li>
            <li><Link to="/lash-beauty/contato">Contato</Link></li>
          </ul>
        </nav>

        <div className="footer-col">
          <p className="footer-heading">Contato</p>
          <ul>
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer">
                {contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                {contact.instagramHandle}
              </a>
            </li>
            <li className="footer-note">Atendimento em {brand.city}</li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Horários</p>
          <ul className="footer-hours">
            {weeklyHours.map((row) => (
              <li key={row.label}>
                <span>{row.label}</span>
                <strong>{formatHoursRange(row)}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {year} {brand.name} — {brand.role} em {brand.city}
        </p>
        <p className="footer-credits">Extensão de cílios com atendimento exclusivo e hora marcada.</p>
      </div>
    </footer>
  )
}
