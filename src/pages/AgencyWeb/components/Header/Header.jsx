import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../../assets/images/logo.svg'

const links = [
  { href: '#inicio', label: 'Home' },
  { href: '#sobre', label: 'About us' },
  { href: '#servicos', label: 'Services' },
  { href: '#sobre', label: 'Blog' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="relative z-[60] bg-white px-[5%] py-5">
      <div className="flex items-center justify-between gap-4">
        <div className="shrink-0">
          <img src={logo} alt="Logo da Agency Web" />
        </div>

        <div className="hidden items-center gap-10 md:flex">
          <nav aria-label="Navegação principal">
            <ul className="flex gap-[30px]">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-base font-normal text-black transition-all duration-300 hover:text-[#1090CB] first:text-[#1090CB]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <a href="#contato" className="whitespace-nowrap rounded-[10px] bg-[#1090CB] px-[25px] py-[10px] text-base font-bold text-white transition-all duration-300 hover:bg-[#005e89]">Contact us</a>
          </nav>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#e2e8f0] text-black"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="agency-mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div id="agency-mobile-menu" className="md:hidden mt-4 rounded-[10px] border border-[#e2e8f0] bg-white p-4">
          <nav className="flex flex-col" aria-label="Menu mobile">
            {links.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="border-b border-[#f1f5f9] py-3 text-base text-black">
                {link.label}
              </a>
            ))}
            <a href="#contato" onClick={() => setMenuOpen(false)} className="mt-3 whitespace-nowrap rounded-[10px] bg-[#1090CB] px-[25px] py-[10px] text-center text-base font-bold text-white">Contact us</a>
          </nav>
        </div>
      )}
    </header>
  )
}
