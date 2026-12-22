import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks'
import { waLink } from '../data/site'
import { services } from '../data/services'
import { Reveal, BookingCTA } from '../components/ui/UI'
import { IconWa, IconCheck, IconArrow } from '../components/Icons'
import Placeholder from '../components/gallery/Placeholder'
import { container, section, eyebrow, chip, pageHero, pageTitle, pageLead } from '../lib/styles'

export default function Servicos() {
  usePageMeta(
    'Serviços — Fio a Fio, Volume Brasileiro e Volume Russo | Niic.Beauty em Franco da Rocha',
    'Extensão de cílios em Franco da Rocha — SP: fio a fio, volume brasileiro, volume russo e manutenção. Valores sob consulta. Solicite seu orçamento pelo WhatsApp.',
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
      <section className={pageHero}>
        <div className={container}>
          <Reveal>
            <p className={eyebrow}>Serviços</p>
            <h1 className={pageTitle}>
              Técnicas para cada <em>tipo de olhar</em>.
            </h1>
            <p className={pageLead}>
              Quatro caminhos entre o natural e o glam. Os valores são consultados caso a caso — porque
              cada projeto de olhar é único.
            </p>
            <p className={`${chip} mt-[1.35rem]`}>Valores sob consulta</p>
          </Reveal>
        </div>
      </section>

      <section className={`${section} ${container}`} aria-label="Detalhes dos serviços">
        <div className="grid gap-[clamp(3rem,7vw,5rem)]">
          {services.map((s, i) => (
            <Reveal
              as="article"
              key={s.id}
              className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-[clamp(2.5rem,5vw,4.5rem)]"
              aria-labelledby={`svc-${s.slug}`}
            >
              <div className={`relative aspect-[4/3] overflow-hidden rounded-[10px] bg-lb-beige lg:aspect-[4/4.4] ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Placeholder description={s.image} />
                <span className="absolute left-4 top-3 font-lb-display text-[1.6rem] italic text-lb-cream [text-shadow:0_2px_14px_rgba(28,23,19,0.5)]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="grid content-start gap-[0.9rem]">
                <p className={eyebrow}>{s.technique}</p>
                <h2 id={`svc-${s.slug}`} className="font-lb-display text-[clamp(1.7rem,5vw,2.4rem)] font-medium leading-[1.14] text-balance">
                  {s.name}
                </h2>
                <p className="max-w-[40rem] text-lb-ink-soft">{s.description}</p>
                <p className="mt-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-lb-bronze-deep">
                  Indicado para
                </p>
                <ul className="grid gap-2">
                  {s.indications.map((item) => (
                    <li key={item} className="flex items-baseline gap-[0.6rem] text-[0.95rem] text-lb-ink-soft">
                      <IconCheck width={16} height={16} className="flex-none translate-y-[3px] text-lb-bronze" /> {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 grid gap-3 min-[480px]:flex min-[480px]:flex-wrap">
                  <a
                    className="inline-flex min-h-[3.125rem] items-center justify-center gap-[0.6rem] rounded-full border border-lb-ink bg-lb-ink px-[1.6rem] py-[0.8rem] text-[0.92rem] font-medium tracking-[0.02em] text-lb-cream no-underline transition-all hover:-translate-y-0.5 hover:border-lb-bronze-deep hover:bg-lb-bronze-deep"
                    href={waLink(`Olá, Niic.Beauty! Gostaria de solicitar um orçamento para ${s.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconWa /> Consultar valor
                  </a>
                  <Link
                    className="inline-flex min-h-[3.125rem] items-center justify-center gap-[0.6rem] rounded-full border border-lb-ink bg-transparent px-[1.6rem] py-[0.8rem] text-[0.92rem] font-medium tracking-[0.02em] text-lb-ink no-underline transition-all hover:-translate-y-0.5 hover:bg-lb-ink hover:text-lb-cream"
                    to={`/lash-beauty/agendamento?servico=${s.slug}`}
                  >
                    Agendar este serviço <IconArrow />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${section} ${container}`} aria-labelledby="care-title">
        <Reveal className="mb-[clamp(2.25rem,5vw,3.5rem)] grid max-w-[46rem] gap-4">
          <p className={eyebrow}>Pós-atendimento</p>
          <h2 id="care-title" className="font-lb-display text-[clamp(1.9rem,5.4vw,3rem)] font-medium leading-[1.14] tracking-[-0.01em] text-balance [&_em]:italic [&_em]:text-lb-bronze-deep">
            Cuidados que fazem o resultado <em>durar</em>.
          </h2>
          <p className="max-w-[38rem] text-[clamp(1rem,2.6vw,1.125rem)] text-lb-ink-soft">
            Orientações simples que acompanham toda aplicação — e que você recebe detalhadamente no
            atendimento.
          </p>
        </Reveal>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
          {cares.map((c, i) => (
            <Reveal as="li" key={c.n} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-lb-ink/15 py-5 lg:grid-cols-1" delay={(i % 2) * 80}>
              <span className="font-lb-display text-[1.3rem] italic text-lb-bronze">{c.n}</span>
              <div>
                <h3 className="font-lb-display text-[1.1rem] font-medium">{c.title}</h3>
                <p className="mt-[0.3rem] text-[0.92rem] text-lb-ink-soft">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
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
