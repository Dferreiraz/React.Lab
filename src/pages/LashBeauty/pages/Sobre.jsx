import { usePageMeta } from '../hooks'
import { brand } from '../data/site'
import { images } from '../data/images'
import { Reveal, BookingCTA } from '../components/ui/UI'
import Placeholder from '../components/gallery/Placeholder'
import { container, section, eyebrow, pageHero, pageTitle, pageLead } from '../lib/styles'

export default function Sobre() {
  usePageMeta(
    'Sobre o Studio — Serviços profissionais com atendimento exclusivo',
    'Conheça o Studio: atendimento exclusivo, serviços personalizados e cuidado em cada etapa. Agende pelo WhatsApp.',
  )

  const steps = [
    {
      n: '01',
      title: 'Conversa e escuta',
      text: 'Antes de qualquer fio, a gente conversa: o que você gosta, sua rotina e o efeito que faz sentido para você.',
    },
    {
      n: '02',
      title: 'Diagnóstico e planejamento',
      text: 'O plano é desenhado a partir do seu contexto e das suas prioridades — escopo, prazos e expectativas alinhados.',
    },
    {
      n: '03',
      title: 'Execução com técnica',
      text: 'Cada etapa é conduzida com método e atenção, respeitando o seu tempo e os detalhes do projeto.',
    },
    {
      n: '04',
      title: 'Orientação e acompanhamento',
      text: 'Você sai sabendo exatamente como aproveitar o resultado e quando retornar para a manutenção.',
    },
  ]

  const values = [
    {
      title: 'Exclusividade',
      text: 'Um atendimento por vez, com hora marcada e tempo dedicado só a você.',
    },
    {
      title: 'Cuidado',
      text: 'Higiene, conforto e materiais pensados para a saúde dos seus fios naturais.',
    },
    {
      title: 'Personalização',
      text: 'Nada de formato único: o design nasce do seu rosto, não de uma tabela.',
    },
    {
      title: 'Honestidade',
      text: 'A técnica certa para o seu caso — mesmo que seja a mais simples delas.',
    },
  ]

  return (
    <>
      <section className={pageHero}>
        <div className={container}>
          <Reveal>
            <p className={eyebrow}>Sobre</p>
            <h1 className={pageTitle}>
              Studio, o cuidado por trás de cada <em>atendimento</em>.
            </h1>
            <p className={pageLead}>
              Serviços profissionais com {brand.city}, com um jeito de trabalhar que coloca você no
              centro de tudo.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${section} ${container}`} aria-labelledby="sobre-bio-title">
        <div className="grid gap-[clamp(2.25rem,6vw,4.5rem)] lg:grid-cols-[5fr_6fr] lg:items-center">
          <Reveal className="relative z-0 before:absolute before:inset-0 before:-z-10 before:translate-x-[13px] before:translate-y-[13px] before:rounded-[10px] before:border before:border-lb-sand before:content-['']">
            <div className="aspect-[4/5] overflow-hidden rounded-[10px] bg-lb-beige">
              <Placeholder src={images.equipe} alt="Equipe do studio em atendimento" />
            </div>
            <p
              className="absolute -bottom-[1.4rem] -right-[0.35rem] select-none font-lb-display text-[clamp(3.2rem,12vw,5rem)] italic leading-none text-lb-nude opacity-90 [-webkit-text-stroke:1px_#6e5233]"
              aria-hidden="true"
            >
              Studio
            </p>
          </Reveal>

          <Reveal delay={120} className="grid content-start gap-4">
            <h2
              id="sobre-bio-title"
              className="font-lb-display text-[clamp(1.9rem,5.4vw,3rem)] font-medium leading-[1.14] tracking-[-0.01em] text-balance [&_em]:italic [&_em]:text-lb-bronze-deep"
            >
              Proximidade que vira <em>confiança</em>.
            </h2>
            <p className="text-[1.06rem]">
              O Studio começou de um incômodo simples: a ideia de que serviços profissionais
              precisam ser apressados ou padronizados. Aqui, o atendimento é o contrário disso —
              exclusivo, com hora marcada e plano pensado para cada caso.
            </p>
            <p className="text-lb-ink-soft">
              A equipe conduz cada etapa pessoalmente, da primeira conversa à entrega. É essa
              presença do início ao fim que faz os clientes se sentirem seguros para experimentar,
              ajustar e voltar.
            </p>
            <p className="text-lb-ink-soft">
              O compromisso é com um resultado que valoriza o que você já tem: um atendimento na
              medida, na melhor versão possível.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${section} ${container}`} aria-labelledby="process-title">
        <Reveal className="mb-[clamp(2.25rem,5vw,3.5rem)] grid max-w-[46rem] gap-4">
          <p className={eyebrow}>Como é o atendimento</p>
          <h2
            id="process-title"
            className="font-lb-display text-[clamp(1.9rem,5.4vw,3rem)] font-medium leading-[1.14] tracking-[-0.01em] text-balance [&_em]:italic [&_em]:text-lb-bronze-deep"
          >
            Um ritual em <em>quatro tempos</em>.
          </h2>
        </Reveal>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal
              as="li"
              key={s.n}
              className="grid grid-cols-[3.4rem_1fr] gap-x-4 gap-y-[0.35rem] rounded-lg border border-lb-ink/10 bg-lb-paper p-[1.4rem] lg:grid-cols-1"
              delay={i * 80}
            >
              <span className="row-span-2 font-lb-display text-[1.35rem] italic text-lb-bronze-deep lg:row-span-1">
                {s.n}
              </span>
              <h3 className="font-lb-display text-[1.15rem] font-medium">{s.title}</h3>
              <p className="text-[0.92rem] text-lb-ink-soft">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section
        className={`bg-lb-ink py-[clamp(4.25rem,9vw,8rem)] text-lb-cream`}
        aria-labelledby="values-title"
      >
        <div className={`${container} grid gap-8`}>
          <Reveal>
            <p className={eyebrow}>O que não se negocia</p>
            <h2 id="values-title" className="sr-only">
              Valores do atendimento
            </h2>
          </Reveal>
          <ul className="grid gap-7 md:grid-cols-2 lg:grid-cols-4 lg:gap-x-12">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 70}>
                <h3 className="font-lb-display text-[1.3rem] font-medium text-lb-nude">
                  {v.title}
                </h3>
                <p className="mt-[0.35rem] text-[0.95rem] text-lb-cream/75">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <BookingCTA
        eyebrow="Vamos começar"
        title={
          <>
            Seu próximo projeto merece esse <em>cuidado</em>.
          </>
        }
        text="Agende uma conversa: a equipe te ajuda a escolher o serviço certo para o seu caso."
      />
    </>
  )
}
