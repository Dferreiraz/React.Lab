import './style.css'

const destinations = [
  {
    name: 'Marte',
    description: 'Viva 10 dias explorando a superfície marciana com vistas deslumbrantes e experiências únicas.',
    rating: '4,9/5',
    reviews: '320 avaliações',
    duration: '10 dias',
    price: 'R$85.000,00',
    image: '/cosmotrip/marte.svg'
  },
  {
    name: 'Lua',
    description: 'Um fim de semana inesquecível na superfície lunar com passeios guiados e observação da Terra.',
    rating: '5/5',
    reviews: '3135 avaliações',
    duration: '3 dias',
    price: 'R$45.000,00',
    image: '/cosmotrip/lua.svg'
  },
  {
    name: 'Saturno',
    description: 'Experimente a vida de um astronauta e participe de pesquisas científicas reais no espaço.',
    rating: '5/5',
    reviews: '120 avaliações',
    duration: '10 dias',
    price: 'R$75.000,00',
    image: '/cosmotrip/saturno.svg'
  }
]

const Destinations = () => {
  return (
    <section className="section-destiny" id="destinos">
      <div className="content-destiny">
        <span className="section-indicator">Destinos Populares</span>
        <h2>Destinos Populares</h2>
        <p>Viajar para o espaço nunca foi tão fácil. Descubra nossos destinos mais procurados e escolha a experiência que vai marcar a sua vida.</p>
      </div>

      <div className="cards-destiny-container">
        {destinations.map((dest, index) => (
          <div className="card-destiny" key={index}>
            <img src={dest.image} alt={`Ilustração do ${dest.name}`} loading="lazy" />
            <div className="card-destiny-informations">
              <h3>{dest.name}</h3>
              <p>{dest.description}</p>
              <div className="destiny-reviews">
                <div className="destiny-reviews-stars">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src="/cosmotrip/star.svg" alt="Estrela de avaliação" loading="lazy" />
                  ))}
                </div>
                <p>({dest.rating} – {dest.reviews})</p>
              </div>
              <div className="destiny-details">
                <div className="destiny-details-duration">
                  <img src="/cosmotrip/icon-calender.svg" alt="Ícone de um calendário" />
                  <p>{dest.duration}</p>
                </div>
                <p className="destiny-card-price">{dest.price}</p>
              </div>
              <a href="#reserva" className="btn-book-now">Reserve Agora</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Destinations