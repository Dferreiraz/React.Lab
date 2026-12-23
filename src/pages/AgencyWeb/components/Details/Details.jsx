import icon1 from '../../assets/images/icon-1.svg'
import icon2 from '../../assets/images/icon-2.svg'
import icon3 from '../../assets/images/icon-3.svg'
import aboutService1 from '../../assets/images/about-service-1.svg'
import aboutService2 from '../../assets/images/about-service-2.svg'
import aboutService3 from '../../assets/images/about-service-3.webp'

export function Details() {
  return (
    <section id="sobre" className="flex flex-col gap-20 items-center px-5 py-20">
      <div className="flex flex-col gap-[30px] text-center">
        <h2 className="text-[30px] font-['Poppins',sans-serif] font-semibold max-[884px]:max-w-[458px] max-[480px]:max-w-[360px] max-[480px]:text-[25px]">
          Design, tecnologia e estratégia em um só lugar.
        </h2>
        <p className="font-['Poppins',sans-serif] text-base text-[#969696] max-w-[665px] w-full mx-auto max-[884px]:max-w-[450px] max-[480px]:max-w-[360px]">
          Da concepção ao lançamento, cuidamos de cada etapa do seu produto digital com método e
          atenção aos detalhes.
        </p>
      </div>
      <div className="flex items-center gap-[60px] w-full max-w-[1200px] mx-auto max-[884px]:flex-col max-[884px]:text-center">
        <div className="flex flex-col gap-10 flex-1">
          <div className="flex gap-[25px] items-center max-[884px]:justify-center max-[480px]:max-w-[300px] max-[480px]:mx-auto max-[480px]:flex-col">
            <img src={icon1} alt="ilustração de rosto feliz" />
            <div>
              <span className="text-[18px] font-medium font-['Poppins',sans-serif]">
                Soluções pensadas para pessoas
              </span>
              <p className="text-sm font-['Poppins',sans-serif] text-[#969696]">
                Interfaces claras, acessíveis e focadas em resultado.
              </p>
            </div>
          </div>
          <h3 className="text-[25px] font-['Poppins',sans-serif] font-semibold max-w-[420px]">
            <span className="text-[#1090CB]">Estratégia</span> que conecta marca e público.
          </h3>
          <p className="text-[#5C5C5C] font-['Poppins',sans-serif] leading-[27px] max-w-[445px]">
            Unimos pesquisa, design e desenvolvimento para criar produtos digitais que geram valor.
            Cada projeto é acompanhado de perto, com entregas claras e evolução contínua.
          </p>
        </div>
        <div>
          <img src={aboutService1} alt="Ilustração de celular" />
        </div>
      </div>
      <div className="flex items-center gap-[60px] w-full max-w-[1200px] mx-auto max-[884px]:flex-col max-[884px]:text-center flex-row-reverse">
        <div className="flex flex-col gap-10 flex-1">
          <div className="flex gap-[25px] items-center max-[884px]:justify-center max-[480px]:max-w-[300px] max-[480px]:mx-auto max-[480px]:flex-col">
            <img src={icon2} alt="ilustração de rosto feliz" />
            <div>
              <span className="text-[18px] font-medium font-['Poppins',sans-serif]">
                Soluções pensadas para pessoas
              </span>
              <p className="text-sm font-['Poppins',sans-serif] text-[#969696]">
                Código limpo, performático e fácil de evoluir.
              </p>
            </div>
          </div>
          <h3 className="text-[25px] font-['Poppins',sans-serif] font-semibold max-w-[420px]">
            <span className="text-[#1090CB]">Estratégia</span> que conecta marca e público.
          </h3>
          <p className="text-[#5C5C5C] font-['Poppins',sans-serif] leading-[27px] max-w-[445px]">
            Unimos pesquisa, design e desenvolvimento para criar produtos digitais que geram valor.
            Cada projeto é acompanhado de perto, com entregas claras e evolução contínua.
          </p>
        </div>
        <div>
          <img src={aboutService2} alt="Ilustração de celular" />
        </div>
      </div>
      <div className="flex items-center gap-[60px] w-full max-w-[1200px] mx-auto max-[884px]:flex-col max-[884px]:text-center">
        <div className="flex flex-col gap-10 flex-1">
          <div className="flex gap-[25px] items-center max-[884px]:justify-center max-[480px]:max-w-[300px] max-[480px]:mx-auto max-[480px]:flex-col">
            <img src={icon3} alt="ilustração de rosto feliz" />
            <div>
              <span className="text-[18px] font-medium font-['Poppins',sans-serif]">
                Soluções pensadas para pessoas
              </span>
              <p className="text-sm font-['Poppins',sans-serif] text-[#969696]">
                Interfaces claras, acessíveis e focadas em resultado.
              </p>
            </div>
          </div>
          <h3 className="text-[25px] font-['Poppins',sans-serif] font-semibold max-w-[420px]">
            <span className="text-[#1090CB]">Estratégia</span> que conecta marca e público.
          </h3>
          <p className="text-[#5C5C5C] font-['Poppins',sans-serif] leading-[27px] max-w-[445px]">
            Unimos pesquisa, design e desenvolvimento para criar produtos digitais que geram valor.
            Cada projeto é acompanhado de perto, com entregas claras e evolução contínua.
          </p>
        </div>
        <div>
          <img src={aboutService3} alt="Ilustração de celular" />
        </div>
      </div>
    </section>
  )
}
