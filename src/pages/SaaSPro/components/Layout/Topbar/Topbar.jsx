import { useApp } from '../../../context/appContext'

export default function Topbar({ title }) {
  const { darkMode, toggleDarkMode } = useApp()

  return (
    <header className="fixed top-0 left-[260px] right-0 h-16 bg-white shadow-[0_2px_4px_rgba(171,190,209,0.2)] flex items-center z-[99] transition-[left] duration-300 max-[768px]:left-0">
      <div className="flex items-center justify-between w-full px-8 max-[768px]:px-4">
        <h1 className="text-2xl font-semibold text-[#263238] max-[768px]:text-xl">{title}</h1>
        <div className="flex items-center gap-4">
          <button
            className="bg-transparent border-none text-xl text-[#717171] cursor-pointer p-2 flex items-center justify-center transition-all duration-200 rounded-full hover:text-[#263238] hover:bg-[#F3F4F6] active:scale-95"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
          >
            <i className={`bx ${darkMode ? 'bx-sun' : 'bx-moon'}`}></i>
          </button>
          <button className="relative bg-transparent border-none text-2xl text-[#717171] cursor-pointer p-2 flex items-center justify-center transition-colors duration-200 hover:text-[#263238]">
            <i className="bx bx-bell"></i>
            <span className="absolute top-1 right-1 w-[18px] h-[18px] bg-[#f44336] text-white text-[0.6875rem] font-semibold rounded-full flex items-center justify-center">
              3
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
