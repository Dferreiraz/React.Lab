import { SectionTitle } from '../common/SectionTitle'
import { Card } from '../common/Card'
import { Stethoscope, Activity, Heart, Smile, Sparkles, ShieldCheck } from 'lucide-react'

const specialties = [
  {
    id: 1,
    icon: <ShieldCheck size={28} />,
    title: 'Cirurgia Bucomaxilofacial',
    description:
      'Extrações complexas, cirurgias ortognáticas e procedimentos especializados com máxima segurança.',
  },
  {
    id: 2,
    icon: <Activity size={28} />,
    title: 'Implantes Dentários',
    description:
      'Implantes de alta qualidade realizados por especialista em Bucomaxilofacial formado pela USP.',
  },
  {
    id: 3,
    icon: <Sparkles size={28} />,
    title: 'Harmonização Orofacial',
    description:
      'Procedimentos estéticos faciais como toxina botulínica, preenchimentos e bioestimuladores.',
  },
  {
    id: 4,
    icon: <Smile size={28} />,
    title: 'Clareamento Dental',
    description:
      'Técnicas modernas de clareamento para um sorriso mais bonito, radiante e saudável.',
  },
  {
    id: 5,
    icon: <Heart size={28} />,
    title: 'Profilaxia e Limpeza',
    description:
      'Limpeza dental profissional para prevenção e manutenção ideal da sua saúde bucal.',
  },
  {
    id: 6,
    icon: <Stethoscope size={28} />,
    title: 'Odontologia Geral',
    description:
      'Consultas, diagnósticos precisos e tratamentos odontológicos de rotina para toda a família.',
  },
]

export function Specialties() {
  return (
    <section className="bg-[#F8FAFC] py-20" id="servicos">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full">
        <SectionTitle
          title={
            <>
              Odontologia completa para <br className="hidden md:inline" />
              <span className="text-[#0D9488]">toda a família</span>
            </>
          }
          subtitle="Especialidades"
        />

        <p className="max-w-[600px] mx-auto mb-12 text-[#475569] text-[1.125rem] text-center">
          Da prevenção aos casos cirúrgicos mais complexos, com destaque para a especialidade em
          Cirurgia Bucomaxilofacial.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 min-[1024px]:grid-cols-3">
          {specialties.map((spec) => (
            <Card key={spec.id} className="group h-full">
              <div className="w-14 h-14 bg-[rgba(13,148,136,0.1)] text-[#0D9488] rounded-lg flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-[#0D9488] group-hover:text-white group-hover:scale-105">
                {spec.icon}
              </div>
              <h3 className="text-xl mb-3 text-[#0F172A] font-so-heading font-semibold leading-[1.2]">
                {spec.title}
              </h3>
              <p className="text-[#475569] mb-6 grow">{spec.description}</p>
              <div className="text-[#1D4ED8] font-medium flex items-center gap-2 cursor-pointer transition-[gap] duration-150 mt-auto group-hover:gap-3">
                Saber mais <span>→</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
