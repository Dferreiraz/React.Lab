import finalCtaImg from '../../assets/final-cta.webp'

function FinalCta() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Olá! Gostaria de saber mais sobre os pacotes de viagem.')
    const url = `https://wa.me/?text=${message}`
    window.open(url, '_blank')
  }

  return (
    <section
      className="py-32 px-8 text-center text-white bg-[#1a5f57] bg-center bg-cover bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(26, 95, 87, 0.9), rgba(26, 95, 87, 0.9)), url('${finalCtaImg}')`,
      }}
    >
      <div className="max-w-[800px] mx-auto">
        <h2 className="font-vj-serif text-[clamp(2rem,4vw,3rem)] font-bold mb-6">
          Seu próximo destino pode começar hoje.
        </h2>
        <p className="text-xl mb-10 opacity-95">
          Conte para nós o que você está imaginando. Nós cuidamos do resto.
        </p>
        <button
          className="bg-white text-[#1a5f57] px-12 py-5 rounded-[4px] font-bold text-[1.125rem] transition-all duration-300 inline-block cursor-pointer hover:-translate-y-[3px] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
          onClick={handleWhatsAppClick}
        >
          Planejar minha viagem
        </button>
      </div>
    </section>
  )
}

export default FinalCta
