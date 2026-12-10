import { usePageMeta } from '../../hooks/hooks.js'
import { brand } from '../../data/site.js'
import { images } from '../../data/images.js'
import { Reveal, BookingCTA } from '../../components/UI/UI.jsx'
import Placeholder from '../../components/Placeholder/Placeholder.jsx'
import './style.css'

export default function Sobre() {
  usePageMeta(
    'Sobre a Lash Beauty Studio — Lash Beauty Studio | Lash Designer em todo o Brasil',
    'Conheça Lash Beauty Studio, lash designer em todo o Brasil. Atendimento exclusivo, design de olhar personalizado e cuidado em cada etapa.',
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
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Sobre</p>
            <h1 className="page-title">
              Lash Beauty Studio, o olhar por trás da <em>Lash Beauty Studio</em>.
            </h1>
            <p className="page-lead">
              Lash designer em {brand.city}, com um jeito de trabalhar que coloca a cliente — e a saúde
              dos fios dela — no centro de tudo.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sobre-split section" aria-labelledby="sobre-bio-title">
        <div className="container sobre-split-grid">
          <Reveal className="sobre-media">
            <div className="sobre-frame">
              <Placeholder description={images.profissional} />
            </div>
            <p className="sobre-sign" aria-hidden="true">
              Lash Beauty
            </p>
          </Reveal>

          <Reveal className="sobre-bio" delay={120}>
            <h2 id="sobre-bio-title" className="section-title">
              Proximidade que vira <em>confiança</em>.
            </h2>
            <p>
              A Lash Beauty Studio começou de um incômodo simples: a ideia de que extensão de cílios precisa
              ser apressada ou padronizada. Aqui, o atendimento é o contrário disso — exclusivo, com
              hora marcada e desenho pensado para cada rosto.
            </p>
            <p>
              Lash Beauty conduz cada etapa pessoalmente, da primeira conversa à finalização. É essa
              presença do início ao fim que faz as clientes se sentirem seguras para experimentar,
              ajustar e voltar.
            </p>
            <p>
              O compromisso é com um resultado que valoriza o que você já tem: cílios que parecem
              seus, na melhor versão possível.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="process section" aria-labelledby="process-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Como é o atendimento</p>
            <h2 id="process-title" className="section-title">
              Um ritual em <em>quatro tempos</em>.
            </h2>
          </Reveal>
          <ol className="process-list">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} className="process-item" delay={i * 80}>
                <span className="process-num">{s.n}</span>
                <h3 className="process-title">{s.title}</h3>
                <p className="process-text">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="values" aria-labelledby="values-title">
        <div className="container values-inner">
          <Reveal>
            <p className="eyebrow">O que não se negocia</p>
            <h2 id="values-title" className="visually-hidden">
              Valores do atendimento
            </h2>
          </Reveal>
          <ul className="values-list">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 70}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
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
        text="Agende uma conversa: a Lash Beauty te ajuda a escolher a técnica certa para o seu caso."
      />
    </>
  )
}
