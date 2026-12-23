import rocketPink from '../../assets/icon-rocket-pink.svg'
import planetPink from '../../assets/icon-planet-pink.svg'
import astronautPink from '../../assets/icon-astronaut-pink.svg'

const highlights = [
  {
    icon: rocketPink,
    title: 'Partidas Semanais',
    description:
      'Embarque em nossas naves modernas com saídas regulares, garantindo flexibilidade e rapidez para iniciar sua aventura.',
  },
  {
    icon: planetPink,
    title: 'Destinos Incríveis',
    description:
      'Conheça planetas, luas e estações espaciais, cada um com paisagens únicas e experiências marcantes.',
  },
  {
    icon: astronautPink,
    title: 'Experiência Única',
    description:
      'Sinta-se como um verdadeiro astronauta com atividades e treinamentos imersivos durante a viagem.',
  },
]

const Highlights = () => {
  return (
    <section className="flex flex-col gap-[60px] bg-ct-l-black px-5 py-[60px]">
      <div className="flex flex-col gap-5 items-center text-center">
        <span className="section-indicator flex gap-2 px-3 py-2.5 text-ct-pink border border-ct-d-gray rounded-[10px] font-ct-title font-bold text-sm">
          Destaques
        </span>
        <h2 className="text-white font-ct-title text-[45px]">Destaques da Viagem</h2>
        <p className="text-ct-gray text-[18px] max-w-[572px]">
          Confira alguns dos benefícios que fazem da nossa viagem algo realmente especial:
        </p>
      </div>
      <div className="flex justify-center gap-5 flex-wrap">
        {highlights.map((item, index) => (
          <div
            className="flex flex-col items-center gap-5 w-[363px] bg-ct-black px-[35px] py-20 text-center rounded-[20px] transition-all duration-300 hover:-translate-y-[5px] max-[768px]:w-full max-[768px]:max-w-[363px] max-[768px]:px-5 max-[768px]:py-10"
            key={index}
          >
            <img src={item.icon} alt={`Ícone ${item.title}`} loading="lazy" />
            <h3 className="text-white font-ct-title text-[21px]">{item.title}</h3>
            <p className="text-ct-gray text-[18px]">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Highlights
