export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white pt-16">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full grid grid-cols-1 gap-10 pb-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 font-bold font-so-heading text-2xl text-[#1D4ED8]">
            <div className="w-8 h-8 bg-[#0D9488] rounded-full inline-flex items-center justify-center"></div>
            <span className="text-white">Sorriso Odonto</span>
          </div>
          <p className="mt-4 text-[#64748B] text-[0.95rem] max-w-[400px]">
            Cuidados odontológicos completos para você e sua família, com atendimento humanizado,
            profissionais qualificados e foco na saúde e no seu sorriso.
          </p>
          <div className="mt-6 text-xs text-[#64748B] flex flex-col gap-2">
            <p>Clínica Odontológica Especializada</p>
          </div>
        </div>

        <div>
          <h4 className="text-white text-[1.125rem] mb-6 font-so-heading font-semibold leading-[1.2]">
            Especialidades
          </h4>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Clínica Geral
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Ortodontia
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Implantodontia
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Endodontia
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Odontopediatria
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Periodontia
              </a>
            </li>
            <li>
              <a href="#servicos" className="!text-[#0D9488] font-medium text-[0.95rem]">
                Ver todas
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-[1.125rem] mb-6 font-so-heading font-semibold leading-[1.2]">
            Serviços
          </h4>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Avaliação odontológica
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Limpeza e prevenção
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Clareamento dental
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Restauração
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Tratamento de canal
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Implantes dentários
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-[1.125rem] mb-6 font-so-heading font-semibold leading-[1.2]">
            Sobre Nós
          </h4>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href="#sobre"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Sobre nós
              </a>
            </li>
            <li>
              <a
                href="#contato"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Trabalhe conosco
              </a>
            </li>
            <li>
              <a
                href="#contato"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Para empresas
              </a>
            </li>
            <li>
              <a
                href="#contato"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Central de ajuda
              </a>
            </li>
            <li>
              <a
                href="#contato"
                className="text-[#64748B] text-[0.95rem] transition-colors duration-150 hover:text-[#0D9488]"
              >
                Linha Ética de Cuidado
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="bg-black/20 py-4 text-center text-sm text-[#64748B]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full">
          <p>&copy; {new Date().getFullYear()} Sorriso Odonto. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
