import logoSenaiLivre from '../../assets/LogoSenaiLivre.png'

export const Main = () => {
  return (
    <main
      id="conteudo-senai"
      tabIndex={-1}
      className="flex items-center justify-center gap-[50px] px-5 py-[100px] bg-[#0e0e0e] flex-wrap text-center max-[768px]:flex-col max-[768px]:py-[60px]"
    >
      <img src={logoSenaiLivre} alt="" className="max-w-[400px] w-full" />
      <div className="flex flex-col gap-5 max-w-[500px] text-left max-[768px]:text-center max-[768px]:items-center">
        <h1 className="text-[40px] text-[#333] font-bold leading-[1.2]">
          Bem-vindos ao <span className="text-[#e30616]">consumo de API</span> do SENAI livre
        </h1>
        <p className="text-[#666] text-base">Aqui você encontra informações sobre os produtos.</p>
        <nav>
          <a
            href=""
            className="px-6 py-3 rounded-lg font-semibold no-underline transition-all duration-300 inline-block bg-[#e30616] text-white hover:bg-[#b00511]"
          >
            Veja agora
          </a>
          <a
            href=""
            className="px-6 py-3 rounded-lg font-semibold no-underline transition-all duration-300 inline-block bg-transparent text-[#e30616] border-2 border-[#e30616] ml-[10px] hover:bg-[#e30616] hover:text-white max-[768px]:ml-0"
          >
            Saiba mais
          </a>
        </nav>
      </div>
    </main>
  )
}
