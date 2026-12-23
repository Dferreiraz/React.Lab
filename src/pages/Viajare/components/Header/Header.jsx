import { useState, useEffect } from 'react'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleNavClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${isScrolled ? 'bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] py-4' : 'bg-transparent py-6'}`}
    >
      <div className="max-w-[1280px] mx-auto px-8 flex justify-between items-center">
        <a
          href="/"
          className={`font-vj-serif text-[1.75rem] font-bold transition-all duration-300 ${isScrolled ? 'text-[#1a1a1a]' : 'text-white'}`}
        >
          Viajare
        </a>

        <nav>
          <ul
            className={`flex gap-10 items-center list-none max-[768px]:fixed max-[768px]:top-0 max-[768px]:right-[-100%] max-[768px]:w-[80%] max-[768px]:max-w-[400px] max-[768px]:h-screen max-[768px]:bg-white max-[768px]:flex-col max-[768px]:pt-24 max-[768px]:px-8 max-[768px]:pb-8 max-[768px]:gap-8 max-[768px]:transition-all max-[768px]:duration-300 max-[768px]:shadow-[0_8px_30px_rgba(0,0,0,0.12)] ${isMenuOpen ? 'max-[768px]:right-0' : ''}`}
          >
            <li>
              <a
                href="#destinos"
                className={`text-[0.95rem] font-medium transition-all duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#1a5f57] after:transition-[width] after:duration-300 hover:text-[#1a5f57] hover:after:w-full max-[768px]:text-[#1a1a1a] max-[768px]:text-[1.125rem] ${isScrolled ? 'text-[#4a4a4a]' : 'text-white'}`}
                onClick={handleNavClick}
              >
                Destinos
              </a>
            </li>
            <li>
              <a
                href="#pacotes"
                className={`text-[0.95rem] font-medium transition-all duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#1a5f57] after:transition-[width] after:duration-300 hover:text-[#1a5f57] hover:after:w-full max-[768px]:text-[#1a1a1a] max-[768px]:text-[1.125rem] ${isScrolled ? 'text-[#4a4a4a]' : 'text-white'}`}
                onClick={handleNavClick}
              >
                Pacotes
              </a>
            </li>
            <li>
              <a
                href="#experiencias"
                className={`text-[0.95rem] font-medium transition-all duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#1a5f57] after:transition-[width] after:duration-300 hover:text-[#1a5f57] hover:after:w-full max-[768px]:text-[#1a1a1a] max-[768px]:text-[1.125rem] ${isScrolled ? 'text-[#4a4a4a]' : 'text-white'}`}
                onClick={handleNavClick}
              >
                Experiências
              </a>
            </li>
            <li>
              <a
                href="#sobre"
                className={`text-[0.95rem] font-medium transition-all duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#1a5f57] after:transition-[width] after:duration-300 hover:text-[#1a5f57] hover:after:w-full max-[768px]:text-[#1a1a1a] max-[768px]:text-[1.125rem] ${isScrolled ? 'text-[#4a4a4a]' : 'text-white'}`}
                onClick={handleNavClick}
              >
                Sobre nós
              </a>
            </li>
            <li>
              <a
                href="#contato"
                className="bg-[#1a5f57] text-white px-6 py-3 rounded-[4px] font-semibold text-[0.9rem] transition-all duration-300 hover:bg-[#134a44] hover:-translate-y-0.5"
                onClick={handleNavClick}
              >
                Planeje sua viagem
              </a>
            </li>
          </ul>
        </nav>

        <button
          className="hidden flex-col gap-[5px] bg-transparent p-2 max-[768px]:flex max-[768px]:z-[1001]"
          onClick={handleMenuToggle}
          aria-label="Abrir menu"
          aria-expanded={isMenuOpen}
        >
          <span
            className={`block w-[25px] h-0.5 transition-all duration-300 ${isScrolled ? 'bg-[#1a1a1a]' : 'bg-white'}`}
          ></span>
          <span
            className={`block w-[25px] h-0.5 transition-all duration-300 ${isScrolled ? 'bg-[#1a1a1a]' : 'bg-white'}`}
          ></span>
          <span
            className={`block w-[25px] h-0.5 transition-all duration-300 ${isScrolled ? 'bg-[#1a1a1a]' : 'bg-white'}`}
          ></span>
        </button>
      </div>
    </header>
  )
}

export default Header
