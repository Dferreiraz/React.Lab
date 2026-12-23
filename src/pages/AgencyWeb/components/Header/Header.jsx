import logo from '../../assets/images/logo.svg'

export function Header() {
  return (
    <header className="flex justify-between items-center px-[5%] py-5 bg-white">
      <div>
        <img src={logo} alt="Logo da Agency Web" />
      </div>

      <div className="flex items-center gap-10">
        <nav>
          <ul className="flex gap-[30px]">
            <li>
              <a
                href="#inicio"
                className="text-[#1090CB] text-base font-normal transition-all duration-300"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#sobre"
                className="text-black text-base font-normal transition-all duration-300 hover:text-[#1090CB]"
              >
                About us
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-black text-base font-normal transition-all duration-300 hover:text-[#1090CB]"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#sobre"
                className="text-black text-base font-normal transition-all duration-300 hover:text-[#1090CB]"
              >
                Blog
              </a>
            </li>
          </ul>
        </nav>

        <nav>
          <a
            href="#contato"
            className="bg-[#1090CB] text-white px-[25px] py-[10px] rounded-[10px] font-bold text-base transition-all duration-300 hover:bg-[#005e89]"
          >
            Contact us
          </a>
        </nav>
      </div>
    </header>
  )
}
