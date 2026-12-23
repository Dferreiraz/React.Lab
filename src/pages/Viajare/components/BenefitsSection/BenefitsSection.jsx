import { Target, Trophy, Gem } from 'lucide-react'

function BenefitsSection() {
  const benefits = [
    {
      icon: <Target size={32} aria-hidden="true" />,
      title: 'Atendimento Personalizado',
      description:
        'Cada viagem é única. Criamos roteiros sob medida para atender suas expectativas e desejos.',
    },
    {
      icon: '️',
      title: 'Suporte 24/7',
      description:
        'Estamos com você antes, durante e depois da viagem. Suporte completo em qualquer horário.',
    },
    {
      icon: <Trophy size={32} aria-hidden="true" />,
      title: 'Experiência Comprovada',
      description: 'Mais de 10 anos criando memórias inesquecíveis para milhares de viajantes.',
    },
    {
      icon: <Gem size={32} aria-hidden="true" />,
      title: 'Parcerias Exclusivas',
      description:
        'Acesso a hotéis, passeios e experiências exclusivas que você não encontra em outros lugares.',
    },
  ]

  return (
    <section id="sobre" className="py-24 px-8 bg-[#1a5f57] text-white">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-16">
          <p className="section-label text-white/80">Por que nos escolher</p>
          <h2 className="section-title text-white text-[1.5em] font-bold">Nossos Diferenciais</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="group text-center p-8">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl transition-all duration-300 group-hover:bg-white/20 group-hover:-translate-y-[5px]">
                {benefit.icon}
              </div>
              <h3 className="font-vj-serif text-2xl font-bold mb-4">{benefit.title}</h3>
              <p className="leading-[1.7] opacity-90">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BenefitsSection
