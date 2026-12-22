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
    <section className="flex flex-col items-center gap-[60px] bg-ct-l-black px-5 py-[60px]" id="faq">
      <div className="flex flex-col gap-5 items-center text-center">
        <span className="section-indicator flex gap-2 px-3 py-2.5 text-ct-pink border border-ct-d-gray rounded-[10px] font-ct-title font-bold text-sm">FAQ</span>
        <h2 className="text-white font-ct-title text-[45px]">Perguntas Frequentes</h2>
        <p className="text-ct-gray text-[18px] max-w-[572px]">Tem dúvidas sobre como funciona uma viagem espacial? Reunimos aqui as perguntas mais comuns para que você possa se preparar e embarcar com total confiança.</p>
      </div>
      <div className="flex flex-col gap-2.5 w-full max-w-[1138px]">
        {faqs.map((question, index) => (
          <div
            className="flex justify-between items-center p-[30px] bg-ct-black rounded-[10px] border-b border-ct-d-gray cursor-pointer transition-all duration-500 hover:bg-ct-pink max-[768px]:p-5"
            key={index}
            onClick={() => toggleFAQ(index)}
          >
            <h3 className="text-[21px] text-white font-ct-title max-[768px]:text-base">{question}</h3>
            <img
              src="https://matheusalvarez.github.io/CosmoTrip_/src/assets/images/icon-plus.svg"
              alt="Ícone de plus"
              loading="lazy"
              className={`transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default FAQ
