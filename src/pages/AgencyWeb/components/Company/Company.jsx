import company01 from '../../assets/images/company-01.svg'
import company02 from '../../assets/images/company-02.svg'
import company03 from '../../assets/images/company-03.svg'
import company04 from '../../assets/images/company-04.svg'

export function Company() {
  return (
    <section className="flex flex-col gap-5 items-center mt-10 px-5 py-20">
      <h2 className="font-['Poppins',sans-serif] font-semibold text-[25px] text-center">
        You will be in good Company
      </h2>
      <div className="flex gap-20 flex-wrap justify-center max-[884px]:grid max-[884px]:grid-cols-[repeat(2,max-content)] max-[884px]:gap-10 max-[480px]:grid-cols-1">
        <img src={company01} alt="Empresa Beneoshop" loading="lazy" className="max-w-full h-auto" />
        <img src={company02} alt="Empresa Caspio" loading="lazy" className="max-w-full h-auto" />
        <img src={company03} alt="Empresa HyperGrid" loading="lazy" className="max-w-full h-auto" />
        <img
          src={company04}
          alt="Empresa Leo Trippi"
          loading="lazy"
          className="max-w-full h-auto"
        />
      </div>
    </section>
  )
}
