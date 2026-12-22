import { useState } from 'react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const Footer = () => {
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(null)

  const handleNewsletterSubmit = (event) => {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setFeedback({ type: 'error', message: 'Informe um e-mail válido.' })
      return
    }
    setFeedback({ type: 'success', message: 'Inscrição confirmada! Em breve você receberá novidades.' })
    setEmail('')
  }

  return (
    <footer id="contato" className="flex justify-around px-5 py-[60px] gap-10 flex-wrap max-[900px]:flex-col max-[900px]:items-center max-[900px]:text-center">
      <div className="flex items-start gap-[60px] flex-wrap max-[900px]:justify-center max-[900px]:gap-10">
        <img src="https://matheusalvarez.github.io/CosmoTrip_/src/assets/images/Logo.svg" alt="Logo CosmoTrip" loading="lazy" />

        <div className="flex flex-col gap-[25px]">
          <h2 className="text-white text-[20px] font-ct-body font-normal">Menu alternativo</h2>
          <nav>
            <ul className="flex flex-col gap-2 list-none">
              <li><a href="#inicio" className="no-underline text-ct-gray font-ct-body text-[18px] transition-all duration-300 hover:text-ct-pink">Início</a></li>
              <li><a href="#destinos" className="no-underline text-ct-gray font-ct-body text-[18px] transition-all duration-300 hover:text-ct-pink">Destinos</a></li>
              <li><a href="#pacotes" className="no-underline text-ct-gray font-ct-body text-[18px] transition-all duration-300 hover:text-ct-pink">Pacotes</a></li>
              <li><a href="#contato" className="no-underline text-ct-gray font-ct-body text-[18px] transition-all duration-300 hover:text-ct-pink">Contato</a></li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-[25px]">
          <h2 className="text-white text-[20px] font-ct-body font-normal">Ajuda</h2>
          <nav>
            <ul className="flex flex-col gap-2 list-none">
              <li><a href="#ajuda" className="no-underline text-ct-gray font-ct-body text-[18px] transition-all duration-300 hover:text-ct-pink">Central de ajuda</a></li>
              <li><a href="#faq" className="no-underline text-ct-gray font-ct-body text-[18px] transition-all duration-300 hover:text-ct-pink">FAQ</a></li>
              <li><a href="#forum" className="no-underline text-ct-gray font-ct-body text-[18px] transition-all duration-300 hover:text-ct-pink">Fórum</a></li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-[25px]">
          <h2 className="text-white text-[20px] font-ct-body font-normal">Redes Sociais</h2>
          <nav>
            <ul className="flex flex-col gap-2 list-none">
              <li><a href="#facebook" className="no-underline text-ct-gray font-ct-body text-[18px] transition-all duration-300 hover:text-ct-pink">Facebook</a></li>
              <li><a href="#instagram" className="no-underline text-ct-gray font-ct-body text-[18px] transition-all duration-300 hover:text-ct-pink">Instagram</a></li>
              <li><a href="#linkedin" className="no-underline text-ct-gray font-ct-body text-[18px] transition-all duration-300 hover:text-ct-pink">LinkedIn</a></li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="flex flex-col gap-5 max-[900px]:items-center">
        <h2 className="text-white text-[20px] font-ct-body font-normal max-w-[198px]">Inscreva-se para receber atualizações</h2>
        <form className="flex justify-between w-full max-w-[385px] border-b-[0.5px] border-ct-d-gray pb-4 max-[900px]:max-w-full" onSubmit={handleNewsletterSubmit} noValidate>
          <label htmlFor="newsletter-email" className="sr-only">Seu e-mail</label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (feedback) setFeedback(null)
            }}
            aria-invalid={feedback?.type === 'error'}
            aria-describedby="newsletter-feedback"
            className="px-0.5 py-3 bg-transparent text-white text-[18px] w-full placeholder:text-ct-gray"
          />
          <button type="submit" aria-label="Inscrever e-mail na newsletter" className="flex items-center justify-center bg-ct-pink rounded-full p-[11px] cursor-pointer transition-all duration-300 border-none hover:bg-[#a10073]">
            <img src="https://matheusalvarez.github.io/CosmoTrip_/src/assets/images/arrow-narrow-right.svg" alt="" aria-hidden="true" loading="lazy" />
          </button>
        </form>
        <p
          id="newsletter-feedback"
          role="status"
          aria-live="polite"
          className={`min-h-[1.25rem] text-sm ${feedback?.type === 'error' ? 'text-red-400' : 'text-green-400'}`}
        >
          {feedback?.message ?? ''}
        </p>
      </div>
    </footer>
  )
}

export default Footer
