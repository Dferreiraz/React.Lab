import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

/**
 * Atalho flutuante para voltar ao hub de projetos.
 * Aparece em todas as rotas de demonstração e fica oculto na Home (/).
 */
export default function BackToHubButton() {
  const { pathname } = useLocation()

  if (pathname === '/') return null

  return (
    <Link
      to="/"
      aria-label="Voltar ao menu principal"
      className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0f172a]/90 px-4 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8b5cf6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b5cf6]"
    >
      <ArrowLeft size={18} aria-hidden="true" />
      <span className="hidden sm:inline">Menu</span>
    </Link>
  )
}
