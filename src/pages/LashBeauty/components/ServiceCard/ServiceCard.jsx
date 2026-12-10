import { Link } from 'react-router-dom'
import { waLink } from '../../data/site.js'
import { IconArrow } from '../Icons.jsx'
import Placeholder from '../Placeholder/Placeholder.jsx'
import './style.css'

/**
 * <ServiceCard /> recebe o serviço + posição por props: o mesmo
 * componente renderiza os 4 serviços vindos de data/services.js.
 * Se amanhã entrar um 5º serviço, basta adicionar no arquivo de
 * dados — o layout se adapta sozinho.
 */
export default function ServiceCard({ service, index = 0, wide = false }) {
  const number = String(index + 1).padStart(2, '0')
  const quoteMsg = `Olá, Lash Beauty Studio! Gostaria de solicitar um orçamento para ${service.name}.`

  return (
    <article className={`svc-card ${wide ? 'svc-card--wide' : ''}`}>
      <Link to="/lash-beauty/servicos" className="svc-card-media" aria-hidden="true" tabIndex={-1}>
        <Placeholder description={service.image} />
        <span className="svc-card-num">{number}</span>
        <span className="svc-card-tech chip chip--dark">{service.technique}</span>
      </Link>

      <div className="svc-card-body">
        <h3 className="svc-card-title">
          <Link to="/lash-beauty/servicos">{service.name}</Link>
        </h3>
        <p className="svc-card-desc">{service.short}</p>
        <div className="svc-card-foot">
          <span className="chip">Consultar valor</span>
          <a
            className="svc-card-wa"
            href={waLink(quoteMsg)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Solicitar orçamento de ${service.name} pelo WhatsApp`}
          >
            Solicitar orçamento <IconArrow width={16} height={16} />
          </a>
        </div>
      </div>
    </article>
  )
}
