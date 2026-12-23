import { ArrowUpRight } from 'lucide-react'

export const Footer = () => {
  return (
    <footer className="bg-[#e30616] px-[35px] py-[15px] flex justify-center max-[768px]:p-5">
      <nav className="flex justify-between items-center w-full max-w-[1200px] flex-wrap gap-[15px] max-[768px]:flex-col max-[768px]:text-center max-[768px]:gap-[10px]">
        <p className="text-base font-semibold text-white no-underline transition-opacity duration-300 ease-in-out">
          © 2026 SenaiLivre - Desenvolvido por Davi Ferreira
        </p>
        <a
          href="https://fakestoreapi.com/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="text-base font-semibold text-white no-underline transition-opacity duration-300 ease-in-out hover:opacity-80 hover:underline"
        >
          Documentação da Fake Store API{' '}
          <ArrowUpRight size={16} className="inline-block" aria-hidden="true" />
        </a>
      </nav>
    </footer>
  )
}
