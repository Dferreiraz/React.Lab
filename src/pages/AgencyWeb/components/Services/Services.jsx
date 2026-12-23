import service1 from '../../assets/images/service-1.svg'
import service2 from '../../assets/images/service-2.svg'
import service3 from '../../assets/images/service-3.svg'
import service4 from '../../assets/images/service-4.svg'

export function Services() {
  return (
    <section
      id="servicos"
      className="grid grid-cols-[repeat(4,max-content)] justify-center gap-[25px] px-5 py-[30px] border-b-[0.7px] border-[#C4C4C4] max-w-[1200px] mx-auto max-[884px]:grid-cols-[repeat(2,max-content)] max-[884px]:gap-y-[50px] max-[884px]:gap-x-[90px] max-[480px]:grid-cols-1 max-[480px]:justify-items-center"
    >
      <div className="flex items-center gap-[15px] max-[480px]:justify-center">
        <img src={service1} alt="Imagem sobre página" />
        <div>
          <h2 className="font-['Poppins',sans-serif] font-medium text-[18px]">Web Application</h2>
          <p className="font-['Poppins',sans-serif] text-[#969696] text-sm">Soluções sob medida</p>
        </div>
      </div>
      <div className="flex items-center gap-[15px] max-[480px]:justify-center">
        <img src={service2} alt="Imagem sobre tag de SEO" />
        <div>
          <h2 className="font-['Poppins',sans-serif] font-medium text-[18px]">SEO</h2>
          <p className="font-['Poppins',sans-serif] text-[#969696] text-sm">Soluções sob medida</p>
        </div>
      </div>
      <div className="flex items-center gap-[15px] max-[480px]:justify-center">
        <img src={service3} alt="Imagem sobre Soluções AR/VR" />
        <div>
          <h2 className="font-['Poppins',sans-serif] font-medium text-[18px]">AR/VR Solutions</h2>
          <p className="font-['Poppins',sans-serif] text-[#969696] text-sm">Soluções sob medida</p>
        </div>
      </div>
      <div className="flex items-center gap-[15px] max-[480px]:justify-center">
        <img src={service4} alt="Imagem sobre Aplicações Mobile" />
        <div>
          <h2 className="font-['Poppins',sans-serif] font-medium text-[18px]">
            Mobile Applications
          </h2>
          <p className="font-['Poppins',sans-serif] text-[#969696] text-sm">Soluções sob medida</p>
        </div>
      </div>
    </section>
  )
}
