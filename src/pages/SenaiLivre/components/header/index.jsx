import LogoGithub from '../../assets/github-icon.svg'

export const Header = () => {
  return (
    <header className="bg-[#e30616] flex justify-end px-[35px] py-[10px]">
      <nav>
        <a
          href="https://github.com/Dferreiraz"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-[15px] text-xl font-semibold text-white no-underline font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]"
        >
          Davi Ferreira
          <img src={LogoGithub} alt="Logo Github" className="w-10" />
        </a>
      </nav>
    </header>
  )
}
