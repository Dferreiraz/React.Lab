function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Conte-nos seu sonho',
      description: 'Nos diga para onde quer ir, o que deseja experimentar e qual seu orçamento.',
    },
    {
      number: '02',
      title: 'Criamos seu roteiro',
      description: 'Nossa equipe de especialistas monta um roteiro personalizado para você.',
    },
    {
      number: '03',
      title: 'Você aprova os detalhes',
      description: 'Ajustamos tudo conforme suas preferências até ficar perfeito.',
    },
    {
      number: '04',
      title: 'Prepare as malas',
      description: 'Tudo pronto! É só aproveitar sua viagem dos sonhos com nosso suporte.',
    },
  ]

  return (
    <section className="py-24 px-8 max-w-[1280px] mx-auto">
      <div className="text-center mb-16">
        <p className="section-label">Como Funciona</p>
        <h2 className="section-title text-[1.5em] font-bold">Planejamos sua Viagem em 4 Passos</h2>
      </div>
      <div className="grid grid-cols-4 gap-8 max-[1024px]:grid-cols-2 max-[480px]:grid-cols-1">
        {steps.map((step) => (
          <div
            key={step.number}
            className="text-center relative after:content-[''] after:absolute after:top-10 after:left-[calc(50%+40px)] after:w-[calc(100%-80px)] after:h-0.5 after:bg-[#e0e0e0] after:z-0 last:after:hidden max-[1024px]:after:hidden"
          >
            <div className="w-20 h-20 bg-[#1a5f57] text-white rounded-full flex items-center justify-center font-vj-serif text-2xl font-bold mx-auto mb-6 relative z-[1]">
              {step.number}
            </div>
            <h3 className="font-vj-serif text-xl font-bold mb-3 text-[#1a1a1a]">{step.title}</h3>
            <p className="text-[#4a4a4a] text-[0.95rem] leading-[1.7]">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProcessSection
