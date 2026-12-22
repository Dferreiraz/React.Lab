import { useApp } from '../../../context/AppContext';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bx-home-alt-2' },
  { id: 'calendario', label: 'Calendário', icon: 'bx-calendar' },
  { id: 'servicos', label: 'Serviços', icon: 'bx-briefcase-alt' },
  { id: 'ganhos', label: 'Ganhos', icon: 'bx-dollar' },
  { id: 'relatorios', label: 'Relatórios', icon: 'bx-bar-chart-alt-2' },
  { id: 'configuracoes', label: 'Configurações', icon: 'bx-cog' }
];

export default function Sidebar() {
  const { currentPage, navigate } = useApp();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[260px] bg-white shadow-[0_2px_4px_rgba(171,190,209,0.2)] flex flex-col z-[100] transition-transform duration-300 max-[768px]:-translate-x-full">
      <div className="p-6 border-b border-[#F3F4F6]">
        <div className="flex items-center gap-3 text-2xl font-bold text-[#4CAF50]">
          <i className="bx bxs-component text-[2rem]"></i>
          <span>SaaS Pro</span>
        </div>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul>
          {menuItems.map((item) => (
            <li key={item.id} className="mb-1">
              <button
                className={`flex items-center gap-3 w-full px-6 py-3.5 border-none cursor-pointer font-['Inter',sans-serif] text-[0.9375rem] font-medium transition-all duration-200 text-left bg-transparent ${
                  currentPage === item.id
                    ? 'bg-[rgba(76,175,80,0.1)] text-[#4CAF50] border-r-[3px] border-[#4CAF50]'
                    : 'text-[#717171] hover:bg-[#F9FAFB] hover:text-[#263238]'
                }`}
                onClick={() => navigate(item.id)}
                data-nav={item.id}
              >
                <i className={`bx ${item.icon} text-xl`}></i>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-6 py-5 border-t border-[#F3F4F6]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[#717171] text-xl">
            <i className="bx bx-user"></i>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-[#263238] text-[0.9375rem]">Admin</span>
            <span className="text-[0.8125rem] text-[#717171]">Administrador</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
