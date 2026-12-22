const testimonials = [
  { name: 'Matheus Alvarez', text: 'O momento em que vi o planeta azul pela janela foi profundamente emocionante. Lá em cima, tudo parece silencioso e imenso. A sensação de estar flutuando, livre da gravidade, foi libertadora.', img: 'https://matheusalvarez.github.io/CosmoTrip_/src/assets/images/user1.svg' },
  { name: 'Vinicius Henrique', text: 'A viagem começou com um treinamento super bem planejado, que me deixou tranquila quanto aos procedimentos e à segurança. Quando finalmente decolamos, senti uma mistura de euforia e paz.', img: 'https://matheusalvarez.github.io/CosmoTrip_/src/assets/images/user2.svg' },
  { name: 'Leonardo Costa', text: 'Estar no espaço parecia ficção científica, mas ali estava eu, orbitando a Terra. O treinamento pré-lançamento foi intenso, mas essencial para entender cada etapa. A bordo, me impressionei com o conforto!', img: 'https://matheusalvarez.github.io/CosmoTrip_/src/assets/images/user3.svg' },
  { name: 'Nicolly Viana', text: 'Desde pequena sou fascinada pelo universo, e essa viagem foi a realização de um sonho antigo. Durante a órbita, pude observar as luzes das cidades, a curvatura do planeta e até a aurora boreal lá de cima.', img: 'https://matheusalvarez.github.io/CosmoTrip_/src/assets/images/user4.svg' },
  { name: 'Kauã Rodrigues', text: 'Como profissional da saúde, minha principal preocupação era a segurança. Fiquei impressionado com o nível de preparo da equipe e os protocolos seguidos em cada fase da missão.', img: 'https://matheusalvarez.github.io/CosmoTrip_/src/assets/images/user5.svg' },
  { name: 'Emanuelly Eva', text: 'Sempre fui apaixonada por astronomia, mas nada me preparou para o que senti ao olhar pela escotilha. A Terra é tão frágil e bela vista de cima. Me vi refletindo sobre nossa existência.', img: 'https://matheusalvarez.github.io/CosmoTrip_/src/assets/images/user6.svg' }
]

const Testimonials = () => {
  return (
    <section className="flex flex-col items-center px-5 py-[60px] gap-[60px]">
      <div className="flex flex-col gap-5 items-center text-center">
        <span className="section-indicator flex gap-2 px-3 py-2.5 text-ct-pink border border-ct-d-gray rounded-[10px] font-ct-title font-bold text-sm">Depoimentos</span>
        <h2 className="text-white font-ct-title text-[45px]">Depoimentos</h2>
        <p className="text-ct-gray text-[18px] max-w-[572px]">Quem já embarcou com a gente garante: viajar para o espaço é uma experiência que muda a forma de ver o universo</p>
      </div>
      <div className="grid grid-cols-3 gap-5 max-w-[1200px] w-full max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
        {testimonials.map((item, index) => (
          <div className="flex flex-col gap-2.5 bg-ct-l-black p-[30px] rounded-[20px]" key={index}>
            <div className="flex gap-[15px] items-center">
              <img src={item.img} alt={`Foto de perfil de ${item.name}`} loading="lazy" />
              <div>
                <h3 className="text-white font-ct-title text-[21px]">{item.name}</h3>
                <div className="flex gap-[5px]">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src="https://matheusalvarez.github.io/CosmoTrip_/src/assets/images/star.svg" alt="Estrela" loading="lazy" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-ct-gray text-sm font-medium leading-[1.5]">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
