import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import ProjectCard from '../../components/ProjectCard/ProjectCard.jsx'

const projects = [
  {
    title: 'Viajare',
    description:
      'Agência de turismo com landing page moderna desenvolvido para adquirir conhecimentos sobre as tecnologias e features.',
    path: '/viajare',
    accentColor: '#06b6d4',
  },
  {
    title: 'Nexcent',
    description:
      'Landing page SaaS com design limpo desenvolvido durante o curso Desenvolvedor Front-End no SENAI suiço-brasileira.',
    path: '/nexcent',
    accentColor: '#8b5cf6',
  },
  {
    title: 'AgencyWeb',
    description:
      'Site institucional de agência de tecnologia, desenvolvido durante o curso Desenvolvedor Front-End no SENAI suiço-brasileira.',
    path: '/agency-web',
    accentColor: '#1090CB',
  },
  {
    title: 'SenaiLivre',
    description:
      'Projeto de e-commerce desenvolvido durante o curso de Desenvolvedor Front-End no SENAI Suíço-Brasileiro, criado para praticar consumo de APIs, integração de dados e desenvolvimento de interfaces web.',
    path: '/senai-livre',
    accentColor: '#f97316',
  },
  {
    title: 'Consulta de CEP',
    description:
      'Aplicação desenvolvida durante o curso de Desenvolvedor Front-End no SENAI Suíço-Brasileiro, com foco no consumo e integração de API para consulta de CEP.',
    path: '/consulta-cep',
    accentColor: '#0ea5e9',
  },
  {
    title: 'Sorriso Odonto',
    description:
      'Projeto de portfólio desenvolvido durante o curso de IA Generativa Google Antigravity, com foco na criação de um website moderno, responsivo e intuitivo para uma clínica odontológica.',
    path: '/sorriso-odonto',
    accentColor: '#00b4d8',
  },
  {
    title: 'SaaS Pro',
    description:
      'Projeto de aprendizado criado para explorar a construção de plataformas SaaS modernas, estruturação de dashboards, gerenciamento de layouts administrativos e componentes reutilizáveis.',
    path: '/saas-pro',
    accentColor: '#3b82f6',
  },
  {
    title: 'TechSolutions',
    description: 'Site institucional moderno e responsivo para serviços de assistência técnica.',
    path: '/techsolutions',
    accentColor: '#10b981',
  },
  {
    title: 'CosmoTrip',
    description:
      'Landing page de uma agência de turismo espacial, com destinos, destaques, depoimentos e FAQ interativo.',
    path: '/cosmo-trip',
    accentColor: '#FF3CAC',
  },
  {
    title: 'LashBeauty',
    description: 'Studio profissional com agendamento via WhatsApp.',
    path: '/lash-beauty',
    accentColor: '#96734b',
  },
]

function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 w-full py-12">
        <div className="max-w-[1200px] mx-auto px-6 w-full">
          <section className="flex flex-col items-center text-center pt-12 pb-16">
            <h1 className="text-[3.5rem] font-extrabold mb-4 text-[#f8fafc] tracking-[-0.02em] max-[768px]:text-[2.5rem]">
              React <span className="text-[#8b5cf6]">.Lab</span>
            </h1>
            <p className="text-xl text-[#94a3b8] max-w-[700px] mx-auto mb-10 leading-[1.7] max-[768px]:text-[1.1rem]">
              Laboratório de desenvolvimento Front-End moderno com React, Vite e Tailwind CSS.
            </p>
            <div className="flex justify-center gap-4 flex-wrap mb-16">
              <span className="bg-[#1e293b] border border-[#334155] px-[1.2rem] py-[0.6rem] rounded-full text-sm font-medium text-[#e2e8f0] transition-all duration-200 hover:bg-[#334155] hover:border-[#8b5cf6] hover:-translate-y-0.5">
                React
              </span>
              <span className="bg-[#1e293b] border border-[#334155] px-[1.2rem] py-[0.6rem] rounded-full text-sm font-medium text-[#e2e8f0] transition-all duration-200 hover:bg-[#334155] hover:border-[#8b5cf6] hover:-translate-y-0.5">
                Vite
              </span>
              <span className="bg-[#1e293b] border border-[#334155] px-[1.2rem] py-[0.6rem] rounded-full text-sm font-medium text-[#e2e8f0] transition-all duration-200 hover:bg-[#334155] hover:border-[#8b5cf6] hover:-translate-y-0.5">
                Tailwind CSS
              </span>
              <span className="bg-[#1e293b] border border-[#334155] px-[1.2rem] py-[0.6rem] rounded-full text-sm font-medium text-[#e2e8f0] transition-all duration-200 hover:bg-[#334155] hover:border-[#8b5cf6] hover:-translate-y-0.5">
                React Router
              </span>
            </div>
          </section>

          <section className="py-8 pb-16">
            <h2 className="text-[2.25rem] font-bold mb-10 text-center text-[#f8fafc] max-[768px]:text-[1.75rem]">
              Projetos do Laboratório
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6 max-[768px]:grid-cols-1">
              {projects.map((project) => (
                <ProjectCard
                  key={project.path}
                  title={project.title}
                  description={project.description}
                  path={project.path}
                  accentColor={project.accentColor}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Home
