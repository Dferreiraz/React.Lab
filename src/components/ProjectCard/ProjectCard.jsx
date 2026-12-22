import { Link } from 'react-router-dom'

function ProjectCard({ title, description, path, accentColor }) {
  return (
    <article className="bg-[#1e293b] border border-[#334155] rounded-xl p-6 transition-all duration-300 flex flex-col">
      <h3 className="text-xl font-semibold mb-3 text-[#f8fafc]">{title}</h3>
      <p className="text-[#94a3b8] text-[0.95rem] leading-relaxed mb-6 flex-1">{description}</p>
      <Link
        to={path}
        className="inline-flex items-center gap-2 font-semibold text-[0.95rem] no-underline hover:gap-3 transition-all"
        style={{ color: accentColor }}
      >
        Acessar Projeto →
      </Link>
    </article>
  )
}

export default ProjectCard
