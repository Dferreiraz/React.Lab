import Sidebar from './Sidebar/Sidebar'
import Topbar from './Topbar/Topbar'

const pageTitles = {
  dashboard: 'Dashboard',
  calendario: 'Calendário',
  servicos: 'Serviços',
  ganhos: 'Ganhos',
  relatorios: 'Relatórios',
  configuracoes: 'Configurações',
}

export default function Layout({ children }) {
  const currentPage = localStorage.getItem('currentPage') || 'dashboard'
  const title = pageTitles[currentPage] || 'Dashboard'

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <Topbar title={title} />
      <main
        id="conteudo-saaspro"
        tabIndex={-1}
        className="ml-[260px] mt-16 flex-1 px-8 py-6 bg-[#F9FAFB] min-h-[calc(100vh-64px)] max-[768px]:ml-0 max-[768px]:p-4"
      >
        {children}
      </main>
    </div>
  )
}
