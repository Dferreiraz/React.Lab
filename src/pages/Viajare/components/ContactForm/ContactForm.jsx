import { useState } from 'react'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    message: '',
  })
  const [, setFormStatus] = useState({
    submitted: false,
    error: false,
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Validação simples
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({ submitted: false, error: true })
      alert('Por favor, preencha todos os campos obrigatórios.')
      return
    }
    // Simulação de envio
    setFormStatus({ submitted: true, error: false })
    alert(`Obrigado, ${formData.name}! Sua mensagem foi enviada com sucesso.`)
    // Reset do formulário
    setFormData({
      name: '',
      email: '',
      phone: '',
      destination: '',
      message: '',
    })
    setTimeout(() => {
      setFormStatus({ submitted: false, error: false })
    }, 3000)
  }

  return (
    <section
      className="py-24 px-8 max-w-[800px] mx-auto max-[768px]:py-16 max-[768px]:px-6"
      id="contato"
    >
      <div className="text-center mb-12">
        <p className="section-label">Entre em Contato</p>
        <h2 className="section-title text-[1.5em] font-bold">
          Vamos planejar sua próxima aventura
        </h2>
      </div>
      <form className="grid gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#1a1a1a] text-[0.95rem]" htmlFor="contact-name">
            Nome completo
          </label>
          <input
            type="text"
            className="p-4 border border-[#e0e0e0] rounded-[4px] text-base transition-all duration-300 bg-white text-[#1a1a1a] focus:outline-none focus:border-[#1a5f57] focus:shadow-[0_0_0_3px_rgba(26,95,87,0.1)]"
            id="contact-name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            placeholder="Seu nome"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#1a1a1a] text-[0.95rem]" htmlFor="contact-email">
            E-mail
          </label>
          <input
            type="email"
            className="p-4 border border-[#e0e0e0] rounded-[4px] text-base transition-all duration-300 bg-white text-[#1a1a1a] focus:outline-none focus:border-[#1a5f57] focus:shadow-[0_0_0_3px_rgba(26,95,87,0.1)]"
            id="contact-email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            placeholder="seu@email.com"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#1a1a1a] text-[0.95rem]" htmlFor="contact-phone">
            Telefone
          </label>
          <input
            type="tel"
            className="p-4 border border-[#e0e0e0] rounded-[4px] text-base transition-all duration-300 bg-white text-[#1a1a1a] focus:outline-none focus:border-[#1a5f57] focus:shadow-[0_0_0_3px_rgba(26,95,87,0.1)]"
            id="contact-phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="(00) 00000-0000"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            className="font-semibold text-[#1a1a1a] text-[0.95rem]"
            htmlFor="contact-destination"
          >
            Destino de interesse
          </label>
          <input
            type="text"
            className="p-4 border border-[#e0e0e0] rounded-[4px] text-base transition-all duration-300 bg-white text-[#1a1a1a] focus:outline-none focus:border-[#1a5f57] focus:shadow-[0_0_0_3px_rgba(26,95,87,0.1)]"
            id="contact-destination"
            name="destination"
            value={formData.destination}
            onChange={handleInputChange}
            placeholder="Para onde você quer viajar?"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#1a1a1a] text-[0.95rem]" htmlFor="contact-message">
            Mensagem
          </label>
          <textarea
            className="p-4 border border-[#e0e0e0] rounded-[4px] text-base transition-all duration-300 bg-white text-[#1a1a1a] focus:outline-none focus:border-[#1a5f57] focus:shadow-[0_0_0_3px_rgba(26,95,87,0.1)] resize-y min-h-[150px]"
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            required
            placeholder="Conte-nos mais sobre sua viagem dos sonhos..."
          />
        </div>
        <button
          type="submit"
          className="bg-[#1a5f57] text-white p-5 rounded-[4px] font-bold text-[1.125rem] transition-all duration-300 mt-4 border-none cursor-pointer hover:bg-[#134a44] hover:-translate-y-0.5"
        >
          Enviar mensagem
        </button>
      </form>
    </section>
  )
}

export default ContactForm
