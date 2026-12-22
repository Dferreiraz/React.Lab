import { usePageMeta } from '../hooks'
import { brand } from '../data/site'
import { images } from '../data/images'
import { Reveal, BookingCTA } from '../components/ui/UI'
import Placeholder from '../components/gallery/Placeholder'
import { container, section, eyebrow, pageHero, pageTitle, pageLead } from '../lib/styles'

export default function Sobre() {
  usePageMeta(
    'Sobre a Niic.Beauty — Nicolly Viana dos Santos | Lash Designer em Franco da Rocha',
    'Conheça Nicolly Viana dos Santos, lash designer em Franco da Rocha — SP. Atendimento exclusivo, design de olhar personalizado e cuidado em cada etapa.',
  )

  const steps = [
    {
      n: '01',
      title: 'Conversa e escuta',
      text: 'Antes de qualquer fio, a gente conversa: o que você gosta, sua rotina e o efeito que faz sentido para você.',
    },
    {
      n: '02',
      title: 'Mapeamento do olhar',
      text: 'O desenho é planejado a partir do formato dos olhos e do rosto — curvatura, comprimento e espessura na medida.',
    },
    {
      n: '03',
      title: 'Aplicação com técnica',
      text: 'Fio a fio aplicado com isolamento correto, respeitando o ciclo e a saúde dos seus cílios naturais.',
    },
    {
      n: '04',
      title: 'Orientação de cuidados',
      text: 'Você sai sabendo exatamente como cuidar das extensões para o resultado durar bonito até a manutenção.',
    },
  ]

  const values = [
    { title: 'Exclusividade', text: 'Um atendimento por vez, com hora marcada e tempo dedicado só a você.' },
    { title: 'Cuidado', text: 'Higiene, conforto e materiais pensados para a saúde dos seus fios naturais.' },
    { title: 'Personalização', text: 'Nada de formato único: o design nasce do seu rosto, não de uma tabela.' },
    { title: 'Honestidade', text: 'A técnica certa para o seu caso — mesmo que seja a mais simples delas.' },
  ]

  return (
    <>
      <section className={pageHero}>
        <div className={container}>
          <Reveal>
            <p className={eyebrow}>Sobre</p>
            <h1 className={pageTitle}>
              Nicolly Viana dos Santos, o olhar por trás da <em>Niic.Beauty</em>.
            </h1>
            <p className={pageLead}>
              Lash designer em {brand.city}, com um jeito de trabalhar que coloca a cliente — e a saúde
              dos fios dela — no centro de tudo.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${section} ${container}`} aria-labelledby="sobre-bio-title">
        <div className="grid gap-[clamp(2.25rem,6vw,4.5rem)] lg:grid-cols-[5fr_6fr] lg:items-center">
          <Reveal className="relative z-0 before:absolute before:inset-0 before:-z-10 before:translate-x-[13px] before:translate-y-[13px] before:rounded-[10px] before:border before:border-lb-sand before:content-['']">
            <div className="aspect-[4/5] overflow-hidden rounded-[10px] bg-lb-beige">
              <Placeholder description={images.nicolly} />
            </div>
            <p className="absolute -bottom-[1.4rem] -right-[0.35rem] select-none font-lb-display text-[clamp(3.2rem,12vw,5rem)] italic leading-none text-lb-nude opacity-90 [-webkit-text-stroke:1px_#6e5233]" aria-hidden="true">
              Niic
            </p>
          </Reveal>

          <Reveal delay={120} className="grid content-start gap-4">
            <h2 id="sobre-bio-title" className="font-lb-display text-[clamp(1.9rem,5.4vw,3rem)] font-medium leading-[1.14] tracking-[-0.01em] text-balance [&_em]:italic [&_em]:text-lb-bronze-deep">
              Proximidade que vira <em>confiança</em>.
            </h2>
            <p className="text-[1.06rem]">
              A Niic.Beauty começou de um incômodo simples: a ideia de que extensão de cílios precisa
              ser apressada ou padronizada. Aqui, o atendimento é o contrário disso — exclusivo, com
              hora marcada e desenho pensado para cada rosto.
            </p>
            <p className="text-lb-ink-soft">
              Nicolly conduz cada etapa pessoalmente, da primeira conversa à finalização. É essa
              presença do início ao fim que faz as clientes se sentirem seguras para experimentar,
              ajustar e voltar.
            </p>
            <p className="text-lb-ink-soft">
              O compromisso é com um resultado que valoriza o que você já tem: cílios que parecem
              seus, na melhor versão possível.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${section} ${container}`} aria-labelledby="process-title">
        <Reveal className="mb-[clamp(2.25rem,5vw,3.5rem)] grid max-w-[46rem] gap-4">
          <p className={eyebrow}>Como é o atendimento</p>
          <h2 id="process-title" className="font-lb-display text-[clamp(1.9rem,5.4vw,3rem)] font-medium leading-[1.14] tracking-[-0.01em] text-balance [&_em]:italic [&_em]:text-lb-bronze-deep">
            Um ritual em <em>quatro tempos</em>.
          </h2>
        </Reveal>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} className="grid grid-cols-[3.4rem_1fr] gap-x-4 gap-y-[0.35rem] rounded-lg border border-lb-ink/10 bg-lb-paper p-[1.4rem] lg:grid-cols-1" delay={i * 80}>
              <span className="row-span-2 font-lb-display text-[1.35rem] italic text-lb-bronze lg:row-span-1">{s.n}</span>
              <h3 className="font-lb-display text-[1.15rem] font-medium">{s.title}</h3>
              <p className="text-[0.92rem] text-lb-ink-soft">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className={`bg-lb-ink py-[clamp(4.25rem,9vw,8rem)] text-lb-cream`} aria-labelledby="values-title">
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
                <h3 className="font-lb-display text-[1.3rem] font-medium text-lb-nude">{v.title}</h3>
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
            Seu olhar merece esse <em>cuidado</em>.
          </>
        }
        text="Agende uma conversa: a Nicolly te ajuda a escolher a técnica certa para o seu caso."
      />
    </>
  )
}
