import { useState } from 'react';
import './style.css';
import logo from '../../assets/images/Logo.png';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Service', href: '#service' },
  { label: 'Feature', href: '#feature' },
  { label: 'Product', href: '#product' },
  { label: 'Testimonial', href: '#testimonial' },
  { label: 'FAQ', href: '#faq' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-container">
        <div className="logo">
          <img src={logo} alt="Nexcent Logo" />
        </div>

        <button
          type="button"
          className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          aria-controls="nexcent-nav"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div id="nexcent-nav" className={`nav-collapse ${isMenuOpen ? 'open' : ''}`}>
          <nav className="nav-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <a href="#login" className="btn-text" onClick={closeMenu}>Login</a>
            <a href="#signup" className="btn btn-primary" onClick={closeMenu}>Sign up</a>
          </div>
        </div>
      </div>
    </header>
  );
};
