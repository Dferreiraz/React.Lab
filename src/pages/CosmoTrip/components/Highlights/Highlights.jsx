import './style.css'

const highlights = [
  {
    icon: '/cosmotrip/icon-rocket-pink.svg',
    title: 'Partidas Semanais',
    description: 'Embarque em nossas naves modernas com saídas regulares, garantindo flexibilidade e rapidez para iniciar sua aventura.'
  },
  {
    icon: '/cosmotrip/icon-planet-pink.svg',
    title: 'Destinos Incríveis',
    description: 'Conheça planetas, luas e estações espaciais, cada um com paisagens únicas e experiências marcantes.'
  },
  {
    icon: '/cosmotrip/icon-astronaut-pink.svg',
    title: 'Experiência Única',
    description: 'Sinta-se como um verdadeiro astronauta com atividades e treinamentos imersivos durante a viagem.'
  }
]

const Highlights = () => {
  return (
    <section className="section-highlights">
      <div className="content-destiny">
        <span className="section-indicator">Destaques</span>
        <h2>Destaques da Viagem</h2>
        <p>Confira alguns dos benefícios que fazem da nossa viagem algo realmente especial:</p>
      </div>
      <div className="container-card-highlights">
        {highlights.map((item, index) => (
          <div className="card-highlights" key={index}>
            <img src={item.icon} alt={`Ícone ${item.title}`} loading="lazy" />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Highlights