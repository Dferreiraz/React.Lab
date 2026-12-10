import { useState } from 'react';
import './styles.css';
import logo from '../../assets/images/logo.svg';

const navLinks = [
  { label: 'Home', href: '#inicio' },
  { label: 'About us', href: '#sobre' },
  { label: 'Services', href: '#servicos' },
  { label: 'Contact', href: '#contato' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header>
      <div>
        <img src={logo} alt="Logo da Agency Web" />
      </div>

      <button
        type="button"
        className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMenuOpen((open) => !open)}
        aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={isMenuOpen}
        aria-controls="agencyweb-nav"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div id="agencyweb-nav" className={`container-nav-header ${isMenuOpen ? 'open' : ''}`}>
        <nav className="navigation-header">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={link.href === '#inicio' ? 'menu-active' : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav>
          <a href="#contato" className="btn-header" onClick={closeMenu}>Contact us</a>
        </nav>
      </div>
    </header>
  );
}
