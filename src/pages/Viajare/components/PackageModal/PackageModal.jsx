import { useEffect } from 'react'
import { Calendar, Users } from 'lucide-react'

function PackageModal({ package: pkg, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`Olá! Gostaria de saber mais sobre o pacote ${pkg.title}`)
    const url = `https://wa.me/?text=${message}`
    window.open(url, '_blank')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 bg-black/80 z-[2000] flex items-center justify-center p-8 transition-all duration-300 animate-vj-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg max-w-[700px] w-full max-h-[90vh] overflow-y-auto relative animate-vj-scale-in">
        <button
          className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-2xl text-[#4a4a4a] z-10 transition-all duration-300 hover:bg-[#f9f9f9] hover:text-[#1a1a1a]"
          onClick={onClose}
        >
          ×
        </button>
        <img src={pkg.image} alt={pkg.title} className="w-full h-[300px] object-cover" />
        <div className="p-10">
          <h3 className="font-vj-serif text-2xl font-bold mb-4">{pkg.title}</h3>
          <div className="flex gap-8 mb-6 pb-6 border-b border-[#e0e0e0]">
            <span className="flex items-center gap-2 text-[#4a4a4a] text-[0.95rem]">
              <Calendar size={16} aria-hidden="true" /> {pkg.duration}
            </span>
            <span className="flex items-center gap-2 text-[#4a4a4a] text-[0.95rem]">
              <Users size={16} aria-hidden="true" /> 2 pessoas
            </span>
          </div>
          <p className="text-[#4a4a4a] leading-[1.8] mb-8">{pkg.fullDescription}</p>
          <p className="font-vj-serif text-2xl text-[#1a5f57] font-bold mb-6">{pkg.price}</p>
          <button
            className="w-full bg-[#1a5f57] text-white p-5 rounded-[4px] font-bold text-[1.125rem] transition-all duration-300 hover:bg-[#134a44]"
            onClick={handleWhatsAppClick}
          >
            Reservar via WhatsApp
          </button>
        </div>
      </div>
    </div>
  )
}

export default PackageModal
