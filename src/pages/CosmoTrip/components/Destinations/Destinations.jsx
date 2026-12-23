import marte from '../../assets/marte.webp'
import lua from '../../assets/lua.webp'
import saturno from '../../assets/saturno.webp'
import starIcon from '../../assets/star.svg'
import calendarIcon from '../../assets/icon-calender.svg'

const destinations = [
  {
    name: 'Marte',
    description:
      'Viva 10 dias explorando a superfície marciana com vistas deslumbrantes e experiências únicas.',
    rating: '4,9/5',
    reviews: '320 avaliações',
    duration: '10 dias',
    price: 'R$ 85.000,00',
    image: marte,
  },
  {
    name: 'Lua',
    description:
      'Um fim de semana inesquecível na superfície lunar com passeios guiados e observação da Terra.',
    rating: '5/5',
    reviews: '3135 avaliações',
    duration: '3 dias',
    price: 'R$ 45.000,00',
    image: lua,
  },
  {
    name: 'Saturno',
    description:
      'Experimente a vida de um astronauta e participe de pesquisas científicas reais no espaço.',
    rating: '5/5',
    reviews: '120 avaliações',
    duration: '10 dias',
    price: 'R$ 75.000,00',
    image: saturno,
  },
]

const Destinations = () => {
  return (
    <section className="flex flex-col gap-[60px] px-5 py-[60px]" id="destinos">
      <div className="flex flex-col gap-5 items-center text-center">
        <span className="section-indicator flex gap-2 px-3 py-2.5 text-ct-pink border border-ct-d-gray rounded-[10px] font-ct-title font-bold text-sm">
          Destinos Populares
        </span>
        <h2 className="text-white font-ct-title text-[45px]">Destinos Populares</h2>
        <p className="text-ct-gray text-[18px] max-w-[572px]">
          Viajar para o espaço nunca foi tão fácil. Descubra nossos destinos mais procurados e
          escolha a experiência que vai marcar a sua vida.
        </p>
      </div>

      <div id="pacotes" className="flex justify-center gap-5 flex-wrap">
        {destinations.map((dest, index) => (
          <div
            className="group flex flex-col gap-5 w-[364px] bg-ct-l-black rounded-[20px] transition-all duration-300 hover:-translate-y-[10px] hover:shadow-[0_0_6px_0_#FF3CAC] max-[768px]:w-full max-[768px]:max-w-[364px]"
            key={index}
          >
            <img
              src={dest.image}
              alt={`Ilustração do ${dest.name}`}
              loading="lazy"
              className="w-full rounded-t-[20px]"
            />
            <div className="flex flex-col gap-5 p-5">
              <h3 className="text-white font-ct-body text-[27px] text-center">{dest.name}</h3>
              <p className="text-ct-gray text-[18px]">{dest.description}</p>
              <div className="flex items-center gap-2.5 justify-center">
                <div className="flex gap-[5px] hover:scale-110">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src={starIcon} alt="Estrela de avaliação" loading="lazy" />
                  ))}
                </div>
                <p className="text-ct-gray text-sm">
                  ({dest.rating} – {dest.reviews})
                </p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <img src={calendarIcon} alt="Ícone de um calendário" />
                  <p className="text-ct-gray text-sm">{dest.duration}</p>
                </div>
                <div className="text-right">
                  <p className="text-ct-gray text-xs">A partir de</p>
                  <p className="font-ct-title text-white font-bold text-[21px]">{dest.price}</p>
                </div>
              </div>
              <a
                href="#reserva"
                className="bg-ct-pink py-2.5 text-center text-ct-black no-underline rounded-[10px] font-ct-title font-bold text-base transition-all duration-300 hover:bg-[#a10073] hover:text-white"
              >
                Reserve Agora
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Destinations
