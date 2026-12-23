import TimSmith from '../../assets/images/tim-smith.svg'

import logoCliente1 from '../../assets/images/Logo-Cliente.svg'
import logoCliente2 from '../../assets/images/Logo-Cliente2.svg'
import logoCliente3 from '../../assets/images/Logo-Cliente3.svg'
import logoCliente4 from '../../assets/images/Logo-Cliente4.svg'
import logoCliente5 from '../../assets/images/Logo-Cliente5.svg'
import logoCliente6 from '../../assets/images/Logo-Cliente6.svg'

const clientLogos = [
  logoCliente1,
  logoCliente2,
  logoCliente3,
  logoCliente4,
  logoCliente5,
  logoCliente6,
]

export const Testimonial = () => {
  return (
    <section id="depoimentos" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-[1200px] mx-auto px-5 flex items-center gap-[60px] max-[968px]:flex-col">
        <div className="flex-[0_0_400px] max-[968px]:flex-auto max-[968px]:w-full max-[968px]:max-w-[400px]">
          <img
            src={TimSmith}
            alt="Cliente Nexcent"
            className="w-full h-[400px] object-cover rounded-xl shadow-[0_8px_16px_rgba(171,190,209,0.4)]"
          />
        </div>
        <div className="flex-1">
          <p className="text-base leading-[1.8] mb-8 text-[#717171]">
            A parceria com a Nexcent transformou a forma como enxergamos nosso produto. O time
            entendeu o nosso contexto, propôs soluções claras e entregou com consistência. Hoje
            temos uma base sólida para crescer com tranquilidade.
          </p>
          <div>
            <h4 className="text-xl text-[#4CAF50] mb-1 font-semibold leading-[1.2]">
              Marina Alves
            </h4>
            <p className="text-sm text-[#89939E] mb-10">Associação Esportiva Nacional</p>
          </div>
          <div className="flex items-center justify-between flex-wrap gap-5 max-[968px]:flex-col max-[968px]:items-start">
            <div className="flex gap-6 items-center">
              {clientLogos.map((logo, index) => (
                <img
                  key={index}
                  src={logo}
                  alt={`Client ${index + 1}`}
                  className="max-h-8 object-contain opacity-60 transition-opacity duration-300 hover:opacity-100"
                />
              ))}
            </div>
            <a
              href="#contato"
              className="text-[#4CAF50] font-semibold text-base flex items-center gap-2 transition-all duration-300 hover:gap-3"
            >
              Conheça todos os clientes <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
