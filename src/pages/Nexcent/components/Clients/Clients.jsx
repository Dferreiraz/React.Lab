import logoCliente1 from '../../assets/images/Logo-Cliente.svg'
import logoCliente2 from '../../assets/images/Logo-Cliente2.svg'
import logoCliente3 from '../../assets/images/Logo-Cliente3.svg'
import logoCliente4 from '../../assets/images/Logo-Cliente4.svg'
import logoCliente5 from '../../assets/images/Logo-Cliente5.svg'
import logoCliente6 from '../../assets/images/Logo-Cliente6.svg'
import logoCliente7 from '../../assets/images/Logo-Cliente7.svg'

const clients = [
  logoCliente1,
  logoCliente2,
  logoCliente3,
  logoCliente4,
  logoCliente5,
  logoCliente6,
  logoCliente7,
]

export const Clients = () => {
  return (
    <section className="py-20">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="max-w-[600px] mx-auto mb-10 text-center">
          <h2 className="text-[36px] mb-[10px] text-[#4D4D4D] font-semibold leading-[1.2]">
            Nossos clientes
          </h2>
          <p>Já trabalhamos com empresas de diversos portes</p>
        </div>
        <div className="flex justify-between items-center flex-wrap gap-5">
          {clients.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Logo do cliente ${index + 1}`}
              className="max-h-10 object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
