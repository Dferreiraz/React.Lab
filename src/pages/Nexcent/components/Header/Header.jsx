import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../../assets/images/Logo.png'

const links = [
  { href: '#home', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#produto', label: 'Recursos' },
  { href: '#produto', label: 'Produto' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#contato', label: 'FAQ' },
]

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="relative z-[60] bg-white py-5">
      <div className="max-w-[1200px] mx-auto px-5 flex justify-between items-center gap-4">
        <div className="shrink-0">
          <img src={logo} alt="Nexcent Logo" />
        </div>

        <nav className="hidden md:block" aria-label="Navegação principal">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-[10px]">
          <a href="#contato" className="text-[#4CAF50] font-medium px-7 py-[14px]">Entrar</a>
          <a href="#contato" className="inline-block px-7 py-[14px] rounded-[4px] text-base font-medium cursor-pointer border-none text-center bg-[#4CAF50] text-white hover:bg-[#3e8e41] whitespace-nowrap">Cadastre-se</a>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#e2e8f0] text-[#263238]"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="nexcent-mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div id="nexcent-mobile-menu" className="md:hidden border-t border-[#e2e8f0] bg-white px-5 pb-5 pt-2">
          <nav className="flex flex-col" aria-label="Menu mobile">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#f1f5f9] py-3 text-[#263238] font-medium"
              >
                {link.label}
              </a>
            ))}
            <a href="#contato" onClick={() => setMenuOpen(false)} className="py-3 text-[#4CAF50] font-medium">Entrar</a>
            <a href="#contato" onClick={() => setMenuOpen(false)} className="mt-2 rounded-[4px] bg-[#4CAF50] px-5 py-3 text-center font-medium text-white">Cadastre-se</a>
          </nav>
        </div>
      )}
    </header>
  )
}
