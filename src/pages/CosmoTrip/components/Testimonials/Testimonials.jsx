import starIcon from '../../assets/star.svg'
import user1 from '../../assets/user1.webp'

const testimonials = [
  { name: 'Matheus Alvarez', text: 'O momento em que vi o planeta azul pela janela foi profundamente emocionante. Lá em cima, tudo parece silencioso e imenso. A sensação de estar flutuando, livre da gravidade, foi libertadora.', img: user1 }
]

const Testimonials = () => {
  return (
    <section className="flex flex-col items-center px-5 py-[60px] gap-[60px]">
      <div className="flex flex-col gap-5 items-center text-center">
        <span className="section-indicator flex gap-2 px-3 py-2.5 text-ct-pink border border-ct-d-gray rounded-[10px] font-ct-title font-bold text-sm">Depoimentos</span>
        <h2 className="text-white font-ct-title text-[45px]">Depoimentos</h2>
        <p className="text-ct-gray text-[18px] max-w-[572px]">Quem já embarcou com a gente garante: viajar para o espaço é uma experiência que muda a forma de ver o universo</p>
      </div>
      <div className="grid grid-cols-1 gap-5 w-full max-w-[420px]">
        {testimonials.map((item, index) => (
          <div className="flex flex-col gap-2.5 bg-ct-l-black p-[30px] rounded-[20px]" key={index}>
            <div className="flex gap-[15px] items-center">
              <img src={item.img} alt={`Foto de perfil de ${item.name}`} loading="lazy" />
              <div>
                <h3 className="text-white font-ct-title text-[21px]">{item.name}</h3>
                <div className="flex gap-[5px]">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src={starIcon} alt="Estrela" loading="lazy" />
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
