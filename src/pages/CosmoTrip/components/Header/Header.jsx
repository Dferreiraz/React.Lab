import logo from '../../assets/Logo.svg'

const Header = () => {
  return (
    <header className="flex justify-evenly items-center py-5 max-[768px]:flex-col max-[768px]:gap-5 max-[768px]:p-5">
      <img src={logo} alt="Logo CosmoTrip" />
      <nav>
        <ul className="flex list-none gap-10 max-[768px]:gap-5 max-[768px]:flex-wrap max-[768px]:justify-center">
          <li>
            <a
              href="#inicio"
              className="text-ct-pink font-bold no-underline font-ct-title transition-all duration-300 hover:text-[#454545]"
            >
              Início
            </a>
          </li>
          <li>
            <a
              href="#destinos"
              className="text-ct-gray no-underline font-ct-title transition-all duration-300 hover:text-[#454545]"
            >
              Destinos
            </a>
          </li>
          <li>
            <a
              href="#pacotes"
              className="text-ct-gray no-underline font-ct-title transition-all duration-300 hover:text-[#454545]"
            >
              Pacotes
            </a>
          </li>
          <li>
            <a
              href="#contato"
              className="text-ct-gray no-underline font-ct-title transition-all duration-300 hover:text-[#454545]"
            >
              Contato
            </a>
          </li>
        </ul>
      </nav>
      <nav>
        <a
          href="#reserva"
          className="bg-ct-pink px-6 py-2 rounded-[10px] text-ct-black no-underline font-bold font-ct-title transition-all duration-300 hover:bg-[#a10073] hover:text-white"
        >
          Reserve sua viagem
        </a>
      </nav>
    </header>
  )
}

export default Header
