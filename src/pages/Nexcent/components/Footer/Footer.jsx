import logo from '../../assets/images/Logo.png'

export const Footer = () => {
  return (
    <footer className="bg-[#263238] text-white pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="flex justify-between gap-[60px] mb-[60px] max-[968px]:flex-col max-[968px]:gap-10">
          <div className="max-w-[300px]">
            <a href="#top" className="mb-5 inline-block">
              <img src={logo} alt="Nexcent Logo" className="max-w-[150px] h-auto" />
            </a>
            <p className="text-[#89939E] leading-[1.6] mb-6">
              A Nexcent conecta pessoas e comunidades por meio de experiências digitais
              significativas, com soluções pensadas para crescer junto com o seu negócio.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-white transition-[background] duration-300 hover:bg-[#4CAF50]"
                aria-label="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-white transition-[background] duration-300 hover:bg-[#4CAF50]"
                aria-label="Instagram"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-white transition-[background] duration-300 hover:bg-[#4CAF50]"
                aria-label="Twitter"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-white transition-[background] duration-300 hover:bg-[#4CAF50]"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          <div className="flex gap-20 max-[968px]:gap-10 max-[768px]:flex-col max-[768px]:gap-8">
            <div className="min-w-[150px]">
              <h4 className="text-white text-[18px] mb-6 font-semibold leading-[1.2]">Empresa</h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="#top"
                    className="text-[#89939E] text-sm transition-colors duration-300 hover:text-[#4CAF50]"
                  >
                    Sobre nós
                  </a>
                </li>
                <li>
                  <a
                    href="#blog"
                    className="text-[#89939E] text-sm transition-colors duration-300 hover:text-[#4CAF50]"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#contato"
                    className="text-[#89939E] text-sm transition-colors duration-300 hover:text-[#4CAF50]"
                  >
                    Fale conosco
                  </a>
                </li>
                <li>
                  <a
                    href="#contato"
                    className="text-[#89939E] text-sm transition-colors duration-300 hover:text-[#4CAF50]"
                  >
                    Preços
                  </a>
                </li>
                <li>
                  <a
                    href="#depoimentos"
                    className="text-[#89939E] text-sm transition-colors duration-300 hover:text-[#4CAF50]"
                  >
                    Depoimentos
                  </a>
                </li>
              </ul>
            </div>
            <div className="min-w-[150px]">
              <h4 className="text-white text-[18px] mb-6 font-semibold leading-[1.2]">Suporte</h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="#contato"
                    className="text-[#89939E] text-sm transition-colors duration-300 hover:text-[#4CAF50]"
                  >
                    Central de ajuda
                  </a>
                </li>
                <li>
                  <a
                    href="#contato"
                    className="text-[#89939E] text-sm transition-colors duration-300 hover:text-[#4CAF50]"
                  >
                    Termos de serviço
                  </a>
                </li>
                <li>
                  <a
                    href="#contato"
                    className="text-[#89939E] text-sm transition-colors duration-300 hover:text-[#4CAF50]"
                  >
                    Legal
                  </a>
                </li>
                <li>
                  <a
                    href="#contato"
                    className="text-[#89939E] text-sm transition-colors duration-300 hover:text-[#4CAF50]"
                  >
                    Política de privacidade
                  </a>
                </li>
                <li>
                  <a
                    href="#contato"
                    className="text-[#89939E] text-sm transition-colors duration-300 hover:text-[#4CAF50]"
                  >
                    Status
                  </a>
                </li>
              </ul>
            </div>
            <div className="min-w-[150px]">
              <h4 className="text-white text-[18px] mb-6 font-semibold leading-[1.2]">
                Fique por dentro
              </h4>
              <form
                id="newsletter"
                className="flex items-center bg-white/10 rounded-lg px-3 py-2 max-w-[280px] max-[768px]:max-w-full"
                onSubmit={(e) => e.preventDefault()}
              >
                <label htmlFor="nexcent-newsletter" className="sr-only">
                  Seu e-mail
                </label>
                <input
                  id="nexcent-newsletter"
                  type="email"
                  placeholder="Seu e-mail"
                  className="flex-1 bg-transparent border-none outline-none text-white text-sm p-2 placeholder:text-[#89939E]"
                />
                <button
                  type="submit"
                  className="bg-[#4CAF50] border-none rounded-md p-2 cursor-pointer text-white flex items-center justify-center transition-[background] duration-300 hover:bg-[#3e8e41]"
                  aria-label="Inscrever"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex justify-between items-center flex-wrap gap-5 max-[768px]:flex-col max-[768px]:text-center">
          <p className="text-[#89939E] text-sm">© 2023 Nexcent. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a
              href="#contato"
              className="text-[#89939E] text-sm transition-colors duration-300 hover:text-white"
            >
              Política de privacidade
            </a>
            <a
              href="#contato"
              className="text-[#89939E] text-sm transition-colors duration-300 hover:text-white"
            >
              Termos de serviço
            </a>
            <a
              href="#contato"
              className="text-[#89939E] text-sm transition-colors duration-300 hover:text-white"
            >
              Preferências de cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
