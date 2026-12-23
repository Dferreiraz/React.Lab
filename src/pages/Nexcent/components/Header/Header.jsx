import logo from '../../assets/images/Logo.png'

export const Header = () => {
  return (
    <header className="bg-white py-5">
      <div className="max-w-[1200px] mx-auto px-5 flex justify-between items-center">
        <div>
          <img src={logo} alt="Nexcent Logo" />
        </div>
        <nav>
          <a
            href="#home"
            className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]"
          >
            Início
          </a>
          <a
            href="#servicos"
            className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]"
          >
            Serviços
          </a>
          <a
            href="#produto"
            className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]"
          >
            Recursos
          </a>
          <a
            href="#produto"
            className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]"
          >
            Produto
          </a>
          <a
            href="#depoimentos"
            className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]"
          >
            Depoimentos
          </a>
          <a
            href="#contato"
            className="mx-[15px] text-[#263238] font-medium transition-all duration-300 hover:text-[#4CAF50]"
          >
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-[10px]">
          <a href="#contato" className="text-[#4CAF50] font-medium px-7 py-[14px]">
            Entrar
          </a>
          <a
            href="#contato"
            className="inline-block px-7 py-[14px] rounded-[4px] text-base font-medium cursor-pointer border-none text-center bg-[#4CAF50] text-white hover:bg-[#3e8e41]"
          >
            Cadastre-se
          </a>
        </div>
      </div>
    </header>
  )
}
