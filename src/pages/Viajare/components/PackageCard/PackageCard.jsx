import { Users } from 'lucide-react'

function PackageCard({ package: pkg, onOpen }) {
  const handleClick = () => {
    onOpen(pkg)
  }

  return (
    <article className="group bg-white rounded-lg overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={pkg.image}
          alt={pkg.title}
          className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-105"
        />
        {pkg.badge && (
          <span className="absolute top-4 left-4 bg-[#1a5f57] text-white px-4 py-2 rounded-[4px] text-sm font-semibold">
            {pkg.badge}
          </span>
        )}
      </div>
      <div className="p-8">
        <p className="text-[#1a5f57] text-sm font-semibold uppercase tracking-[1px] mb-2">
          {pkg.destination}
        </p>
        <h3 className="font-vj-serif text-[1.75rem] font-bold mb-4 text-[#1a1a1a]">{pkg.title}</h3>
        <div className="flex gap-8 mb-6 pb-6 border-b border-[#e0e0e0] max-[480px]:flex-col max-[480px]:gap-4">
          <span className="flex items-center gap-2 text-[#4a4a4a] text-[0.95rem]">
            {' '}
            {pkg.duration}{' '}
          </span>
          <span className="flex items-center gap-2 text-[#4a4a4a] text-[0.95rem]">
            <Users size={16} aria-hidden="true" /> 2 pessoas
          </span>
        </div>
        <p className="text-[#4a4a4a] leading-[1.7] mb-6">{pkg.shortDescription}</p>
        <div className="flex justify-between items-center max-[480px]:flex-col max-[480px]:gap-4 max-[480px]:items-start">
          <div className="flex flex-col">
            <span className="text-sm text-[#777]">A partir de</span>
            <span className="font-vj-serif text-[1.75rem] font-bold text-[#1a5f57]">
              {pkg.price}
            </span>
          </div>
          <button
            className="bg-[#1a5f57] text-white px-6 py-3.5 rounded-[4px] font-semibold transition-all duration-300 hover:bg-[#134a44] hover:-translate-y-0.5 max-[480px]:w-full"
            onClick={handleClick}
          >
            Ver detalhes
          </button>
        </div>
      </div>
    </article>
  )
}

export default PackageCard
