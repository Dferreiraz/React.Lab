import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import ProjectCard from '../../components/ProjectCard/ProjectCard.jsx'
import './Home.css'

const projects = [
  {
    title: 'Viajare',
    description: 'Agência de turismo fictícia com landing page completa: destinos, pacotes, experiências, depoimentos e formulário de contato.',
    path: '/viajare',
    accentColor: '#06b6d4'
  },
  {
    title: 'Nexcent',
    description: 'Landing page SaaS com seções institucionais, depoimentos e blog, focada em componentização e layout limpo.',
    path: '/nexcent',
    accentColor: '#8b5cf6'
  },
  {
    title: 'AgencyWeb',
    description: 'Site institucional de uma agência de tecnologia, com apresentação de serviços, diferenciais, clientes e contato.',
    path: '/agency-web',
    accentColor: '#1090CB'
  },
  {
    title: 'SenaiLivre',
    description: 'E-commerce que consome a FakeStoreAPI para exibir produtos em catálogo, com integração de dados e interface responsiva.',
    path: '/senai-livre',
    accentColor: '#f97316'
  },
  {
    title: 'Consulta de CEP',
    description: 'Aplicação de consulta de endereço por CEP, integrada à API ViaCEP, com validação e tratamento de erros.',
    path: '/consulta-cep',
    accentColor: '#0ea5e9'
  },
  {
    title: 'Sorriso Odonto',
    description: 'Website institucional para clínica odontológica, com especialidades, equipe, indicadores e newsletter.',
    path: '/sorriso-odonto',
    accentColor: '#00b4d8'
  },
  {
    title: 'SaaS Pro',
    description: 'Dashboard administrativo completo com sidebar, métricas, gráficos, agenda, relatórios e configurações.',
    path: '/saas-pro',
    accentColor: '#3b82f6'
  },
  {
    title: 'TechSolutions',
    description: 'Site institucional para serviços de assistência técnica, com serviços, diferenciais e canais de contato.',
    path: '/techsolutions',
    accentColor: '#10b981'
  },
  {
    title: 'CosmoTrip',
    description: 'Agência de turismo espacial com destinos como Marte, Lua e Saturno, pacotes, depoimentos e FAQ.',
    path: '/cosmo-trip',
    accentColor: '#ff3cac'
  },
  {
    title: 'Lash Beauty',
    description: 'Landing page para estúdio de extensão de cílios, com serviços, galeria, depoimentos e agendamento.',
    path: '/lash-beauty',
    accentColor: '#c3a17c'
  }
]

function Home() {
  return (
    <div className="home-page">
      <Header />
      <main className="main-content">
        <div className="container">
          <section className="hero-section">
            <h1>
              React <span className="highlight">.Lab</span>
            </h1>
            <p className="subtitle">
              Laboratório de desenvolvimento Front-End moderno com React 19, Vite e Tailwind CSS.
            </p>
            <div className="tech-stack">
              <span className="tech-badge">React 19</span>
              <span className="tech-badge">Vite</span>
              <span className="tech-badge">Tailwind CSS</span>
            </div>
          </section>

          <section className="projects-section">
            <h2 className="section-title">Projetos do Laboratório</h2>
            <div className="projects-grid">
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
    </div>
  )
}

export default Home
