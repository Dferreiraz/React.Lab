import './style.css'
import { useState } from 'react'

const faqs = [
  'É seguro viajar para o espaço?',
  'O que está incluso no valor da viagem?',
  'Preciso de treinamento antes do embarque?',
  'Qual é a duração média das viagens?',
  'Quais formas de pagamento são aceitas?'
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section-faq" id="faq">
      <div className="content-destiny">
        <span className="section-indicator">FAQ</span>
        <h2>Perguntas Frequentes</h2>
        <p>Tem dúvidas sobre como funciona uma viagem espacial? Reunimos aqui as perguntas mais comuns para que você possa se preparar e embarcar com total confiança.</p>
      </div>
      <div className="container-faq">
        {faqs.map((question, index) => (
          <div 
            className={`faq-item ${openIndex === index ? 'active' : ''}`} 
            key={index}
            onClick={() => toggleFAQ(index)}
          >
            <h3>{question}</h3>
            <img 
              src="/cosmotrip/icon-plus.svg" 
              alt="Ícone de plus" 
              loading="lazy"
              className={`faq-icon ${openIndex === index ? 'rotated' : ''}`}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default FAQ