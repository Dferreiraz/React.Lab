import decorationCircle from '../../assets/decoration-circle.svg'
import rocketIcon from '../../assets/icon-rocket.svg'
import heroIllustration from '../../assets/illustration-hero.webp'

const Hero = () => {
  return (
    <section
      className="flex justify-center items-center gap-[100px] px-5 py-[60px] max-[900px]:flex-col max-[900px]:text-center max-[900px]:gap-10"
      id="inicio"
    >
      <div className="flex flex-col gap-5">
        <span className="flex gap-2 px-3 py-2.5 text-ct-pink border border-ct-d-gray rounded-[10px] font-ct-title font-bold text-sm self-start max-[900px]:self-center">
          <img src={decorationCircle} alt="" />
          Início
        </span>
        <h1 className="text-white max-w-[549px] text-[50px] font-ct-title capitalize leading-[1.2] max-[900px]:max-w-full">
          Sua próxima viagem pode ser para fora <span className="text-ct-pink">deste mundo!</span>
        </h1>
        <p className="text-ct-gray text-[18px] max-w-[546px] max-[900px]:max-w-full">
          Explore Marte, Saturno, Júpiter e além com conforto e segurança.
        </p>
        <nav className="flex gap-5 flex-wrap max-[900px]:justify-center">
          <a
            href="#destinos"
            className="bg-ct-pink text-ct-black rounded-[10px] px-6 py-3.5 no-underline font-ct-body text-[18px] transition-all duration-300 text-center hover:bg-[#a10073] hover:text-white"
          >
            Explorar destinos
          </a>
          <a
            href="#pacotes"
            className="flex items-center gap-1.5 no-underline font-ct-body text-white border-[1.5px] border-ct-d-gray rounded-[10px] px-6 py-3.5 text-base transition-all duration-500 hover:bg-ct-d-gray"
          >
            <img src={rocketIcon} alt="" />
            Ver pacotes
          </a>
        </nav>
      </div>
      <div>
        <img
          src={heroIllustration}
          alt="Ilustração da conexão entre os países"
          className="max-[900px]:max-w-full max-[900px]:h-auto"
        />
      </div>
    </section>
  )
}

export default Hero
