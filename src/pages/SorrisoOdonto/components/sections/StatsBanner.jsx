const stats = [
  { number: '15+', label: 'Anos de Experiência' },
  { number: '10k+', label: 'Pacientes Atendidos' },
  { number: '25+', label: 'Especialistas' },
  { number: '98%', label: 'Satisfação' },
]

export const StatsBanner = () => {
  return (
    <section className="bg-[#1D4ED8] text-white py-16">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full">
        <div className="grid grid-cols-1 gap-10 text-center min-[576px]:grid-cols-2 min-[992px]:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-5xl font-bold mb-2 text-white font-so-heading leading-none">
                {stat.number}
              </div>
              <div className="text-sm opacity-90 max-w-[200px] mx-auto leading-[1.4]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
