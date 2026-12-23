import illustration from '../../assets/images/Illustration.png'

export const Hero = () => {
  return (
    <section className="py-24 bg-[#F5F7FA]" id="home" tabIndex={-1}>
      <div className="max-w-[1200px] mx-auto px-5 flex items-center justify-between gap-10 max-[768px]:flex-col max-[768px]:text-center max-[768px]:gap-8">
        <div className="max-w-[600px] max-[768px]:max-w-full">
          <h1 className="text-[clamp(40px,5vw,64px)] mb-4 leading-[1.2] text-[#4D4D4D] font-semibold">
            Lições e insights <br /> <span className="text-[#4CAF50]">de 8 anos</span>
          </h1>
          <p className="text-base mb-8 text-[#717171]">
            Onde fazer seu negócio crescer: site ou redes sociais?
          </p>
          <a
            href="#contato"
            className="inline-block px-7 py-[14px] rounded-[4px] text-base font-medium cursor-pointer border-none text-center bg-[#4CAF50] text-white hover:bg-[#3e8e41]"
          >
            Cadastre-se
          </a>
        </div>
        <div>
          <img src={illustration} alt="Ilustração principal" className="max-w-full h-auto" />
        </div>
      </div>
    </section>
  )
}
