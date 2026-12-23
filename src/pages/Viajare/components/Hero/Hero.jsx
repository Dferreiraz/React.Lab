import { useState } from 'react'
import heroImg from '../../assets/hero.webp'

function Hero() {
  const [searchData, setSearchData] = useState({
    destination: '',
    date: '',
    type: '',
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setSearchData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSearch = (e) => {
    e.preventDefault()
    alert(`Buscando viagens para: ${searchData.destination || 'qualquer destino'}`)
  }

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden max-[1024px]:min-h-[550px] max-[768px]:h-auto max-[768px]:min-h-screen max-[768px]:pt-24 max-[768px]:pb-12 max-[768px]:flex-col max-[768px]:justify-center max-[480px]:pt-20 max-[480px]:pb-8">
      <div
        className="absolute inset-0 -z-10 bg-center bg-cover"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.4)), url('${heroImg}')`,
        }}
      ></div>
      <div className="text-center text-white max-w-[900px] px-8 z-[1] max-[1024px]:px-6 max-[768px]:px-6 max-[768px]:mb-10 max-[480px]:px-4 max-[480px]:mb-8">
        <h1 className="font-vj-serif text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.2] mb-6 animate-vj-fade-up max-[768px]:text-[clamp(1.75rem,6vw,2.5rem)] max-[768px]:mb-4 max-[480px]:text-[1.6rem]">
          Viaje para lugares que você sempre sonhou conhecer.
        </h1>
        <p className="text-[1.125rem] leading-[1.8] mb-10 animate-vj-fade-up [animation-delay:200ms] max-[768px]:text-base max-[768px]:mb-6 max-[768px]:leading-[1.6] max-[480px]:text-[0.95rem]">
          Descubra destinos incríveis, experiências únicas e roteiros planejados para transformar
          sua próxima viagem em uma história inesquecível.
        </p>
        <div className="flex gap-4 justify-center flex-wrap animate-vj-fade-up [animation-delay:400ms] max-[768px]:flex-col max-[768px]:w-full max-[768px]:gap-3">
          <a
            href="#destinos"
            className="bg-[#1a5f57] text-white px-8 py-4 rounded-[4px] font-semibold text-base transition-all duration-300 hover:bg-[#134a44] hover:-translate-y-[3px] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] max-[768px]:w-full max-[768px]:text-center max-[768px]:p-4"
          >
            Explorar destinos
          </a>
          <a
            href="#contato"
            className="bg-transparent text-white px-8 py-4 rounded-[4px] font-semibold text-base border-2 border-white transition-all duration-300 hover:bg-white hover:text-[#1a1a1a] max-[768px]:w-full max-[768px]:text-center max-[768px]:p-4"
          >
            Planejar minha viagem
          </a>
        </div>
      </div>
      <div className="relative z-10 -mt-16 px-8 max-[1024px]:-mt-8 max-[1024px]:px-6 max-[768px]:mt-0 max-[768px]:px-6 max-[768px]:w-full max-[480px]:px-4">
        <form
          className="max-w-[1000px] mx-auto bg-white p-8 rounded-lg shadow-[0_8px_30px_rgba(0,0,0,0.12)] grid grid-cols-[2fr_1fr_1.5fr_auto] gap-6 items-end max-[1024px]:grid-cols-2 max-[1024px]:gap-5 max-[1024px]:p-6 max-[768px]:grid-cols-1 max-[768px]:p-6 max-[768px]:gap-5 max-[480px]:p-5 max-[480px]:gap-4"
          onSubmit={handleSearch}
        >
          <div className="flex flex-col gap-2 max-[768px]:w-full">
            <label
              className="text-sm font-semibold text-[#4a4a4a] uppercase tracking-[0.5px] max-[480px]:text-[0.8rem]"
              htmlFor="hero-destination"
            >
              Destino
            </label>
            <input
              id="hero-destination"
              type="text"
              className="py-3 border-none border-b border-[#e0e0e0] text-base text-[#1a1a1a] transition-all duration-300 bg-transparent focus:outline-none focus:border-b-[#1a5f57] max-[480px]:text-[0.95rem]"
              placeholder="Para onde você quer ir?"
              name="destination"
              value={searchData.destination}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex flex-col gap-2 max-[768px]:w-full">
            <label
              className="text-sm font-semibold text-[#4a4a4a] uppercase tracking-[0.5px] max-[480px]:text-[0.8rem]"
              htmlFor="hero-date"
            >
              Data
            </label>
            <input
              id="hero-date"
              type="date"
              className="py-3 border-none border-b border-[#e0e0e0] text-base text-[#1a1a1a] transition-all duration-300 bg-transparent focus:outline-none focus:border-b-[#1a5f57] max-[480px]:text-[0.95rem]"
              name="date"
              value={searchData.date}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex flex-col gap-2 max-[768px]:w-full max-[1024px]:col-span-full">
            <label
              className="text-sm font-semibold text-[#4a4a4a] uppercase tracking-[0.5px] max-[480px]:text-[0.8rem]"
              htmlFor="hero-type"
            >
              Tipo de viagem
            </label>
            <select
              id="hero-type"
              className="py-3 border-none border-b border-[#e0e0e0] text-base text-[#1a1a1a] transition-all duration-300 bg-transparent focus:outline-none focus:border-b-[#1a5f57] max-[480px]:text-[0.95rem]"
              name="type"
              value={searchData.type}
              onChange={handleInputChange}
            >
              <option value="">Selecione</option>
              <option value="praia">Praia</option>
              <option value="aventura">Aventura</option>
              <option value="cultura">Cultura</option>
              <option value="natureza">Natureza</option>
              <option value="romantica">Romântica</option>
            </select>
          </div>
          <button
            type="submit"
            className="bg-[#1a5f57] text-white py-3.5 px-8 rounded-[4px] font-semibold text-base h-fit transition-all duration-300 hover:bg-[#134a44] hover:-translate-y-0.5 max-[1024px]:col-span-full max-[1024px]:w-full max-[768px]:w-full max-[768px]:mt-2"
          >
            <span>Buscar</span>
          </button>
        </form>
      </div>
    </section>
  )
}

export default Hero
