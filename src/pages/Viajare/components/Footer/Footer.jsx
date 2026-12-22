import { useState } from 'react'

function Footer() {
  const [email, setEmail] = useState('')

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (email) {
      alert('Obrigado por se inscrever! Você receberá nossas novidades em breve.')
      setEmail('')
    }
  }

  const handleWhatsAppClick = () => {
    const WHATSAPP_NUMBER = "5511999999999"
    const message = encodeURIComponent('Olá! Gostaria de saber mais sobre os pacotes de viagem.')
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
    window.open(url, '_blank')
  }

  return (
    <footer className="bg-[#1a1a1a] text-white pt-20 px-8 pb-8">
      <div className="max-w-[1280px] mx-auto grid grid-cols-[2fr_1fr_1fr_1.5fr] gap-16 mb-16 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1 max-[768px]:gap-8">
        <div>
          <a href="#" className="mb-4 inline-block font-vj-serif text-[1.75rem] font-bold text-white">Viajare</a>
          <p className="text-white/70 leading-[1.8] mb-6">
            Curadoria de experiências premium para viajantes exigentes. Transformamos sonhos em viagens inesquecíveis desde 2014.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#1a5f57] hover:border-[#1a5f57]" aria-label="Instagram">📷</a>
            <a href="#" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#1a5f57] hover:border-[#1a5f57]" aria-label="Facebook">📘</a>
            <a href="#" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#1a5f57] hover:border-[#1a5f57]" aria-label="YouTube">🎬</a>
          </div>
        </div>

        <div>
          <h4 className="font-vj-serif text-xl mb-6 font-bold">Menu</h4>
          <ul className="list-none flex flex-col gap-3">
            <li><a href="#destinos" className="text-white/70 transition-all duration-300 hover:text-white hover:pl-[5px]">Destinos</a></li>
            <li><a href="#pacotes" className="text-white/70 transition-all duration-300 hover:text-white hover:pl-[5px]">Pacotes</a></li>
            <li><a href="#experiencias" className="text-white/70 transition-all duration-300 hover:text-white hover:pl-[5px]">Experiências</a></li>
            <li><a href="#sobre" className="text-white/70 transition-all duration-300 hover:text-white hover:pl-[5px]">Sobre nós</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-vj-serif text-xl mb-6 font-bold">Sobre</h4>
          <ul className="list-none flex flex-col gap-3">
            <li><a href="#" className="text-white/70 transition-all duration-300 hover:text-white hover:pl-[5px]">Sobre nós</a></li>
            <li><a href="#" className="text-white/70 transition-all duration-300 hover:text-white hover:pl-[5px]">Contato</a></li>
            <li><a href="#" className="text-white/70 transition-all duration-300 hover:text-white hover:pl-[5px]">Privacidade</a></li>
            <li><a href="#" className="text-white/70 transition-all duration-300 hover:text-white hover:pl-[5px]">Termos de uso</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-vj-serif text-xl mb-6 font-bold">Newsletter</h4>
          <p className="text-white/70 mb-4 leading-[1.7]">Inspirações mensais na sua caixa de entrada.</p>
          <form className="flex gap-2" onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              className="flex-1 p-3.5 border border-white/20 bg-white/5 rounded-[4px] text-white placeholder:text-white/50"
              placeholder="Seu e-mail"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="bg-[#1a5f57] text-white px-6 py-3.5 rounded-[4px] font-semibold transition-all duration-300 hover:bg-[#2d7a72]">→</button>
          </form>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto border-t border-white/10 pt-8 flex justify-between items-center flex-wrap gap-4 text-white/60 text-[0.9rem] max-[768px]:flex-col max-[768px]:text-center">
        <p>© 2024 Viajare. Todos os direitos reservados.</p>
        <div className="flex gap-8">
          <a href="#" className="text-white/60 transition-all duration-300 hover:text-white">Política de privacidade</a>
          <a href="#" className="text-white/60 transition-all duration-300 hover:text-white">Termos de uso</a>
        </div>
      </div>

      <a href="#" className="fixed bottom-8 right-8 w-[60px] h-[60px] bg-[#25d366] rounded-full flex items-center justify-center text-white text-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] z-[999] transition-all duration-300 hover:scale-110 hover:shadow-[0_8px_30px_rgba(37,211,102,0.4)]" onClick={handleWhatsAppClick} aria-label="Falar no WhatsApp">
        💬
      </a>
    </footer>
  )
}

export default Footer
