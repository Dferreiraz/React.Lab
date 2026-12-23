import { useState } from 'react'
import plusIcon from '../../assets/icon-plus.svg'

const faqs = [
  {
    question: 'É seguro viajar para o espaço?',
    answer:
      'Sim. Todas as expedições seguem protocolos de segurança, com treinamento obrigatório, acompanhamento médico e uma equipe especializada durante toda a viagem.',
  },
  {
    question: 'O que está incluso no valor da viagem?',
    answer:
      'Treinamento pré-embarque, hospedagem, alimentação, passeios guiados e seguro de viagem. Experiências extras podem ser contratadas à parte.',
  },
  {
    question: 'Preciso de treinamento antes do embarque?',
    answer:
      'Sim. São dois dias de preparação com orientações de segurança, adaptação à ausência de gravidade e simulações práticas.',
  },
  {
    question: 'Qual é a duração média das viagens?',
    answer:
      'De 3 a 10 dias, conforme o destino escolhido. Cada pacote em nossa seção de destinos informa a duração da experiência.',
  },
  {
    question: 'Quais formas de pagamento são aceitas?',
    answer:
      'Pix, cartão de crédito (com parcelamento) e transferência bancária. As condições aparecem no momento da reserva.',
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      className="flex flex-col items-center gap-[60px] bg-ct-l-black px-5 py-[60px]"
      id="faq"
    >
      <div className="flex flex-col gap-5 items-center text-center">
        <span className="section-indicator flex gap-2 px-3 py-2.5 text-ct-pink border border-ct-d-gray rounded-[10px] font-ct-title font-bold text-sm">
          FAQ
        </span>
        <h2 className="text-white font-ct-title text-[45px]">Perguntas Frequentes</h2>
        <p className="text-ct-gray text-[18px] max-w-[572px]">
          Tem dúvidas sobre como funciona uma viagem espacial? Reunimos aqui as perguntas mais
          comuns para que você possa se preparar e embarcar com total confiança.
        </p>
      </div>
      <div className="flex flex-col gap-2.5 w-full max-w-[1138px]">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index

          return (
            <div
              className="bg-ct-black rounded-[10px] border-b border-ct-d-gray transition-colors duration-500"
              key={item.question}
            >
              <h3 className="m-0">
                <button
                  type="button"
                  id={`faq-trigger-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center gap-5 p-[30px] max-[768px]:p-5 text-left text-white font-ct-title text-[21px] max-[768px]:text-base rounded-[10px] transition-colors duration-500 hover:bg-ct-pink hover:text-ct-black cursor-pointer"
                >
                  <span>{item.question}</span>
                  <img
                    src={plusIcon}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                  />
                </button>
              </h3>
              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-trigger-${index}`}
                hidden={!isOpen}
                className="px-[30px] pb-[30px] max-[768px]:px-5 max-[768px]:pb-5 text-ct-gray text-[16px] leading-[1.6]"
              >
                {item.answer}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FAQ
