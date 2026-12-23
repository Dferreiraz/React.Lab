import { Link, useLocation } from 'react-router-dom'
import { Atom } from 'lucide-react'

function Header() {
  const location = useLocation()
  const isActive = location.pathname === '/'

  return (
    <header className="sticky top-0 z-[100] bg-[rgba(10,10,15,0.95)] backdrop-blur-[10px] border-b border-[#1e293b] py-4">
      <div className="flex justify-between items-center max-w-[1200px] mx-auto px-6 w-full">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-[#f8fafc] no-underline"
        >
          <Atom size={22} className="text-[#8b5cf6]" aria-hidden="true" />
          <span>React.Lab</span>
        </Link>
        <nav className="flex gap-6 items-center">
          <Link
            to="/"
            className={`text-[0.9rem] no-underline transition-colors ${
              isActive
                ? 'text-[#8b5cf6] font-semibold'
                : 'text-[#94a3b8] font-medium hover:text-[#f8fafc]'
            }`}
          >
            Início
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
