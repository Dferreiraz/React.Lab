import experiences from '../../data/experiences.js'

function ExperienceGrid() {
  return (
    <section
      className="py-24 px-8 bg-[#f9f9f9] max-[768px]:py-16 max-[768px]:px-6"
      id="experiencias"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-16">
          <p className="section-label">Estilos de Viagem</p>
          <h2 className="section-title text-[1.5em] font-bold">Experiências Únicas</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8 max-[768px]:grid-cols-1">
          {experiences.map((experience) => (
            <article
              key={experience.id}
              className="group bg-white rounded-lg overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="font-vj-serif text-2xl font-bold mb-3 text-[#1a1a1a]">
                  {experience.title}
                </h3>
                <p className="text-[#4a4a4a] leading-[1.7]">{experience.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExperienceGrid
