import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/hooks.js'
import { waLink } from '../../data/site.js'
import { services } from '../../data/services.js'
import { Reveal, BookingCTA } from '../../components/UI/UI.jsx'
import { IconWa, IconCheck, IconArrow } from '../../components/Icons.jsx'
import Placeholder from '../../components/Placeholder/Placeholder.jsx'
import './style.css'

export default function Servicos() {
  usePageMeta(
    'Serviços — Fio a Fio, Volume Brasileiro e Volume Russo | Lash Beauty Studio em todo o Brasil',
    'Extensão de cílios em todo o Brasil: fio a fio, volume brasileiro, volume russo e manutenção. Valores sob consulta. Solicite seu orçamento pelo WhatsApp.',
  )

  const cares = [
    {
      n: '01',
      title: 'Primeiras 24 horas',
      text: 'Evite água, vapor e maquiagem na região dos olhos para a cola curar por completo.',
    },
    {
      n: '02',
      title: 'Nada de esfregar',
      text: 'Coçar ou puxar os fios encurta a durabilidade e pode levar seus cílios naturais junto.',
    },
    {
      n: '03',
      title: 'Escove todos os dias',
      text: 'Uma escovinha própria mantém os fios alinhados e o desenho sempre arrumado.',
    },
    {
      n: '04',
      title: 'Manutenção em dia',
      text: 'Retornos periódicos repõem os fios do ciclo natural e preservam o resultado.',
    },
  ]

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Serviços</p>
            <h1 className="page-title">
              Técnicas para cada <em>tipo de olhar</em>.
            </h1>
            <p className="page-lead">
              Quatro caminhos entre o natural e o glam. Os valores são consultados caso a caso — porque
              cada projeto de olhar é único.
            </p>
            <p className="page-hero-note chip">Valores sob consulta</p>
          </Reveal>
        </div>
      </section>

      <section className="svc-details section" aria-label="Detalhes dos serviços">
        <div className="container svc-details-list">
          {services.map((s, i) => (
            <Reveal
              as="article"
              key={s.id}
              className={`svc-detail ${i % 2 === 1 ? 'svc-detail--flip' : ''}`}
              aria-labelledby={`svc-${s.slug}`}
            >
              <div className="svc-detail-media">
                <Placeholder description={s.image} />
                <span className="svc-detail-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="svc-detail-body">
                <p className="eyebrow">{s.technique}</p>
                <h2 id={`svc-${s.slug}`} className="svc-detail-title">
                  {s.name}
                </h2>
                <p className="svc-detail-desc">{s.description}</p>
                <p className="svc-indications-label">Indicado para</p>
                <ul className="svc-indications">
                  {s.indications.map((item) => (
                    <li key={item}>
                      <IconCheck width={16} height={16} /> {item}
                    </li>
                  ))}
                </ul>
                <div className="svc-detail-actions">
                  <a
                    className="btn"
                    href={waLink(`Olá, Lash Beauty Studio! Gostaria de solicitar um orçamento para ${s.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconWa /> Consultar valor
                  </a>
                  <Link className="btn btn--ghost" to={`/agendamento?servico=${s.slug}`}>
                    Agendar este serviço <IconArrow />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="care section" aria-labelledby="care-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Pós-atendimento</p>
            <h2 id="care-title" className="section-title">
              Cuidados que fazem o resultado <em>durar</em>.
            </h2>
            <p className="section-lead">
              Orientações simples que acompanham toda aplicação — e que você recebe detalhadamente no
              atendimento.
            </p>
          </Reveal>
          <ol className="care-list">
            {cares.map((c, i) => (
              <Reveal as="li" key={c.n} delay={(i % 2) * 80}>
                <span className="care-num">{c.n}</span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <BookingCTA
        title={
          <>
            Em dúvida sobre qual técnica? <em>A gente descobre juntas.</em>
          </>
        }
        text="Envie uma foto dos seus cílios pelo WhatsApp e receba uma indicação personalizada antes de agendar."
      />
    </>
  )
}
