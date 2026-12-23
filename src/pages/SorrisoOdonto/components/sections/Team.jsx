import { SectionTitle } from '../common/SectionTitle'
import { Button } from '../common/Button'
import { ChevronRight } from 'lucide-react'

export function Team() {
  return (
    <section className="bg-white py-20" id="sobre">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full">
        <SectionTitle
          title="Nossa Equipe de Especialistas"
          subtitle="Compromisso e Paixão pelo Seu Sorriso"
        />

        <div className="grid grid-cols-1 gap-8 mb-16 bg-[#F8FAFC] rounded-2xl overflow-hidden last:mb-0 min-[992px]:grid-cols-2 min-[992px]:gap-0 min-[992px]:mb-24">
          <div className="p-8 flex flex-col justify-center min-[992px]:px-16 min-[992px]:py-12">
            <h3 className="text-[1.75rem] mb-6 text-[#0F172A] font-so-heading font-semibold leading-[1.2]">
              Dr. Lucas Almeida — Cirurgião-Dentista
            </h3>
            <p className="text-[#475569] mb-4 text-[1.05rem] leading-[1.6]">
              Especialista em Implantodontia e Reabilitação Oral,{' '}
              <strong>Dr. Lucas atua em odontologia avançada há mais de 15 anos.</strong> Conhecido
              por seu compromisso com a tecnologia de ponta, ele foi um dos primeiros a adotar
              escaneamento intraoral e planejamento digital, garantindo tratamentos precisos e
              estética de alto nível.
            </p>
            <Button
              variant="secondary"
              className="mt-4 self-start !bg-[#0F172A] hover:!bg-[#475569] hover:!shadow-none"
            >
              Ler mais sobre Dr. Lucas <ChevronRight size={18} />
            </Button>
          </div>
          <div className="h-[400px] w-full bg-[#E2E8F0] min-[992px]:h-full min-[992px]:min-h-[500px]">
            <div className="w-full h-full flex items-center justify-center p-8 text-center border-2 border-dashed border-[#64748B] bg-[#F1F5F9] text-[#475569] text-[1.125rem] font-medium">
              <p>
                Placeholder — Foto profissional de um dentista sorrindo, usando jaleco, em
                consultório odontológico.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 mb-16 bg-[#F8FAFC] rounded-2xl overflow-hidden last:mb-0 min-[992px]:grid-cols-2 min-[992px]:gap-0 min-[992px]:mb-24 min-[992px]:[direction:rtl]">
          <div className="p-8 flex flex-col justify-center min-[992px]:px-16 min-[992px]:py-12 min-[992px]:[direction:ltr]">
            <h3 className="text-[1.75rem] mb-6 text-[#0F172A] font-so-heading font-semibold leading-[1.2]">
              Dra. Ana Martins — Cirurgiã-Dentista
            </h3>
            <p className="text-[#475569] mb-4 text-[1.05rem] leading-[1.6]">
              Especialista em Ortodontia e Odontopediatria, a Dra. Ana traz uma abordagem humana e
              centrada no paciente para a odontologia familiar. Ela é apaixonada por oferecer
              atendimento acolhedor usando técnicas modernas e indolores, focando na prevenção e na
              saúde bucal a longo prazo.
            </p>
            <p className="text-[#475569] mb-4 text-[1.05rem] leading-[1.6]">
              Juntos, a equipe combina experiência e inovação para proporcionar o melhor resultado
              estético e funcional para cada paciente.
            </p>
            <Button
              variant="secondary"
              className="mt-4 self-start !bg-[#0F172A] hover:!bg-[#475569] hover:!shadow-none"
            >
              Ler mais sobre Dra. Ana <ChevronRight size={18} />
            </Button>
          </div>
          <div className="h-[400px] w-full bg-[#E2E8F0] min-[992px]:h-full min-[992px]:min-h-[500px]">
            <div className="w-full h-full flex items-center justify-center p-8 text-center border-2 border-dashed border-[#64748B] bg-[#F1F5F9] text-[#475569] text-[1.125rem] font-medium">
              <p>
                Placeholder — Foto profissional de uma dentista sorrindo, usando jaleco, em ambiente
                clínico odontológico.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
