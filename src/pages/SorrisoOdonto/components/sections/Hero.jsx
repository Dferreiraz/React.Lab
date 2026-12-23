import { Button } from '../common/Button'
import heroImg from '../../assets/hero.webp'
import { Star, Stethoscope } from 'lucide-react'

export function Hero() {
  return (
    <section
      className="pt-[120px] pb-16 bg-[linear-gradient(135deg,#F8FAFC_0%,#FFFFFF_100%)] min-h-screen flex items-center"
      id="inicio"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full grid grid-cols-1 gap-12 items-center min-[992px]:grid-cols-2 min-[992px]:gap-8">
        <div className="max-w-[600px]">
          <span className="inline-block text-[#1D4ED8] font-semibold text-sm tracking-[1.5px] uppercase mb-6 px-4 py-2 bg-[rgba(29,78,216,0.1)] rounded-full">
            A SUA SAÚDE EM PRIMEIRO LUGAR
          </span>
          <h1 className="mb-6 text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.2] font-so-heading text-[#0F172A]">
            Porque Seu Sorriso É <span className="text-[#1D4ED8]">Precioso</span>
          </h1>
          <p className="text-[1.125rem] mb-8 text-[#475569]">
            Odontologia completa, acessível e de alta qualidade. Oferecemos tratamentos modernos com
            equipamentos de ponta para garantir o seu bem-estar e a beleza do seu sorriso.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="lg">
              Agendar Consulta
            </Button>
            <Button variant="outline" size="lg">
              Nossos Serviços
            </Button>
          </div>
        </div>
        <div className="relative w-full aspect-square max-w-[500px] mx-auto">
          <div
            className="w-full h-full bg-center bg-cover bg-no-repeat rounded-[40px_120px_40px_40px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] relative overflow-hidden"
            style={{ backgroundImage: `url('${heroImg}')` }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(29,78,216,0.2),transparent)]"></div>
          </div>
          {/* Floating elements for aesthetic */}
          <div className="absolute bg-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-float z-10 max-[768px]:hidden top-[10%] -left-[5%] [animation-delay:0s]">
            <div className="text-2xl bg-[#F8FAFC] w-12 h-12 rounded-full flex items-center justify-center">
              <Star size={24} className="text-amber-500" fill="currentColor" aria-hidden="true" />
            </div>
            <div>
              <p className="font-bold text-[#0F172A] leading-[1.2]">4.9/5</p>
              <p className="text-xs text-[#64748B]">Avaliações</p>
            </div>
          </div>
          <div className="absolute bg-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-float z-10 max-[768px]:hidden bottom-[10%] -right-[5%] [animation-delay:3s]">
            <div className="text-2xl bg-[#F8FAFC] w-12 h-12 rounded-full flex items-center justify-center">
              <Stethoscope size={24} className="text-[#1D4ED8]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-bold text-[#0F172A] leading-[1.2]">+4.000</p>
              <p className="text-xs text-[#64748B]">Profissionais</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
