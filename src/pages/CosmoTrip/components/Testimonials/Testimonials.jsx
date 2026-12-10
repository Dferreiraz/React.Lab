import './style.css'

const testimonials = [
  { name: 'Matheus Alvarez', text: 'O momento em que vi o planeta azul pela janela foi profundamente emocionante. Lá em cima, tudo parece silencioso e imenso. A sensação de estar flutuando, livre da gravidade, foi libertadora.', img: '/cosmotrip/user1.svg' },
  { name: 'Vinicius Henrique', text: 'A viagem começou com um treinamento super bem planejado, que me deixou tranquila quanto aos procedimentos e à segurança. Quando finalmente decolamos, senti uma mistura de euforia e paz.', img: '/cosmotrip/user2.svg' },
  { name: 'Leonardo Costa', text: 'Estar no espaço parecia ficção científica, mas ali estava eu, orbitando a Terra. O treinamento pré-lançamento foi intenso, mas essencial para entender cada etapa. A bordo, me impressionei com o conforto!', img: '/cosmotrip/user3.svg' },
  { name: 'Nicolly Viana', text: 'Desde pequena sou fascinada pelo universo, e essa viagem foi a realização de um sonho antigo. Durante a órbita, pude observar as luzes das cidades, a curvatura do planeta e até a aurora boreal lá de cima.', img: '/cosmotrip/user4.svg' },
  { name: 'Kauã Rodrigues', text: 'Como profissional da saúde, minha principal preocupação era a segurança. Fiquei impressionado com o nível de preparo da equipe e os protocolos seguidos em cada fase da missão.', img: '/cosmotrip/user5.svg' },
  { name: 'Emanuelly Eva', text: 'Sempre fui apaixonada por astronomia, mas nada me preparou para o que senti ao olhar pela escotilha. A Terra é tão frágil e bela vista de cima. Me vi refletindo sobre nossa existência.', img: '/cosmotrip/user6.svg' }
]

const Testimonials = () => {
  return (
    <section className="section-testimonials">
      <div className="content-destiny">
        <span className="section-indicator">Depoimentos</span>
        <h2>Depoimentos</h2>
        <p>Quem já embarcou com a gente garante: viajar para o espaço é uma experiência que muda a forma de ver o universo</p>
      </div>
      <div className="container-reviews">
        {testimonials.map((item, index) => (
          <div className="card-review" key={index}>
            <div className="user-review">
              <img src={item.img} alt={`Foto de perfil de ${item.name}`} loading="lazy" />
              <div>
                <h3>{item.name}</h3>
                <div className="destiny-reviews-stars">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src="/cosmotrip/star.svg" alt="Estrela" loading="lazy" />
                  ))}
                </div>
              </div>
            </div>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials