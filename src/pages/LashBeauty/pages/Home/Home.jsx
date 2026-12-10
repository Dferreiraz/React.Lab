import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { usePageMeta, prefersReducedMotion } from '../../hooks/hooks.js'
import { brand, contact, waLink, weeklyHours, formatHoursRange, hoursForDay } from '../../data/site.js'
import { services } from '../../data/services.js'
import { images } from '../../data/images.js'
import { testimonials } from '../../data/testimonials.js'
import { Reveal, SectionTitle, Button, BookingCTA } from '../../components/UI/UI.jsx'
import ServiceCard from '../../components/ServiceCard/ServiceCard.jsx'
import TestimonialCard, { TestimonialPlaceholder } from '../../components/TestimonialCard/TestimonialCard.jsx'
import Gallery from '../../components/Gallery/Gallery.jsx'
import InstagramSection from '../../components/InstagramSection/InstagramSection.jsx'
import { IconWa, IconArrow, IconPin, IconClock, IconLash, IconIg } from '../../components/Icons.jsx'
import Placeholder from '../../components/Placeholder/Placeholder.jsx'
import './style.css'

/** A Home responde ao estado de navegação "chegue e role até a seção". */
function useScrollToSection() {
  const location = useLocation()
  useEffect(() => {
    const target = location.state?.scrollTo
    if (!target) return
    // pequeno atraso espera o primeiro render assentar
    const t = setTimeout(() => {
      const el = document.getElementById(target)
      el?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    }, 60)
    return () => clearTimeout(t)
  }, [location.state])
}

function Hero() {
  const todayRow = hoursForDay(new Date().getDay())

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <p className="eyebrow">Lash Designer · {brand.city}</p>
          <h1 id="hero-title" className="hero-title">
            Atendimento exclusivo e cílios personalizados para realçar sua <em>autoestima</em> todos os
            dias.
          </h1>
          <p className="hero-sub">Transforme seu olhar em sua melhor marca.</p>
          <div className="hero-actions">
            <Button href={waLink()}>
              <IconWa /> Agendar pelo WhatsApp
            </Button>
            <Button variant="ghost" onClick={scrollToPortfolio}>
              Ver trabalhos <IconArrow />
            </Button>
          </div>
          <ul className="hero-meta">
            <li>
              <IconPin width={17} height={17} /> Atendimento em {brand.city}
            </li>
            <li>
              <IconClock width={17} height={17} />
              Hoje: {todayRow ? formatHoursRange(todayRow) : 'consulte'} · com hora marcada
            </li>
          </ul>
        </Reveal>

        <Reveal className="hero-media" delay={140}>
          <div className="hero-frame">
            <Placeholder description={images.hero} />
          </div>
          <p className="hero-tag chip chip--dark">
            <IconLash width={20} height={20} /> Design de olhar personalizado
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/** Faixa editorial com as técnicas — separadores no motivo da marca. */
function IndexStrip() {
  const words = ['Fio a Fio', 'Volume Brasileiro', 'Volume Russo', 'Manutenção', 'todo o Brasil']
  return (
    <div className="strip" aria-hidden="true">
      <div className="container strip-inner">
        {words.map((w) => (
          <span key={w} className="strip-item">
            {w} <IconLash className="strip-lash" width={26} height={16} />
          </span>
        ))}
      </div>
    </div>
  )
}

/** Posicionamento da marca — manifesto em linhas numeradas. */
function Creed() {
  const pillars = [
    {
      n: '01',
      title: 'Olhar personalizado',
      text: 'Não existe fórmula pronta: o desenho nasce do formato dos seus olhos, do seu rosto e da sua rotina.',
    },
    {
      n: '02',
      title: 'Cuidado em cada etapa',
      text: 'Da conversa inicial aos cuidados pós-aplicação, cada detalhe do atendimento é pensado em você.',
    },
    {
      n: '03',
      title: 'Resultado que acompanha',
      text: 'Beleza com responsabilidade: técnica, higiene e acompanhamento para o olhar seguir impecável.',
    },
  ]

  return (
    <section className="creed section" aria-labelledby="creed-title">
      <div className="container">
        <SectionTitle
          eyebrow="A proposta"
          title={
            <>
              O olhar é a sua <em>assinatura</em>.
            </>
          }
          lead="A Lash Beauty Studio nasceu para tratar extensão de cílios como o que ela é: um trabalho de design, feito com tempo, técnica e atenção exclusiva a cada cliente."
        />
        <div className="creed-list">
          {pillars.map((p, i) => (
            <Reveal key={p.n} className="creed-row" delay={i * 90}>
              <span className="creed-num">{p.n}</span>
              <h3 className="creed-title" id={i === 0 ? 'creed-title' : undefined}>
                {p.title}
              </h3>
              <p className="creed-text">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServicesPreview() {
  return (
    <section className="services-home section" id="servicos-home" aria-labelledby="servicos-home-title">
      <div className="container">
        <div className="services-home-head">
          <SectionTitle
            eyebrow="Serviços"
            title={
              <>
                Técnicas para cada <em>tipo de olhar</em>.
              </>
            }
            lead="Do natural ao glam: quatro caminhos para chegar ao cílios que combinam com você. Valores sob consulta — cada projeto é único."
          />
          <Reveal delay={120}>
            <Link to="/lash-beauty/servicos" className="link-more">
              Conhecer os serviços <IconArrow width={16} height={16} />
            </Link>
          </Reveal>
        </div>
        <div className="svc-grid">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 90} className={i === 0 || i === 3 ? 'svc-span-wide' : ''}>
              <ServiceCard service={s} index={i} wide={i === 0 || i === 3} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="about-home section" id="sobre-home" aria-labelledby="about-home-title">
      <div className="container about-home-grid">
        <Reveal className="about-home-media">
          <div className="about-home-frame">
            <Placeholder description={images.profissional} />
          </div>
          <p className="about-home-sign" aria-hidden="true">
            Lash Beauty
          </p>
        </Reveal>
        <Reveal delay={120} className="about-home-copy">
          <p className="eyebrow">Sobre</p>
          <h2 id="about-home-title" className="section-title">
            Lash Beauty Studio, o olhar por trás da <em>Lash Beauty Studio</em>.
          </h2>
          <p className="about-home-text">
            Cada atendimento é um encontro: a cliente chega, é ouvida e sai com um olhar desenhado para
            ela — e só para ela. É esse cuidado, do mapeamento dos fios à finalização, que define o
            trabalho da Lash Beauty em todo o Brasil.
          </p>
          <Button to="/lash-beauty/sobre" variant="ghost">
            Conhecer a história <IconArrow />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="testimonials section" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionTitle
          eyebrow="Depoimentos"
          title={
            <>
              Confiança que se vê <em>no olhar</em>.
            </>
          }
        />
        {testimonials.length > 0 ? (
          <div className="t-grid">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        ) : (
          <Reveal>
            <TestimonialPlaceholder />
          </Reveal>
        )}
      </div>
    </section>
  )
}

function ContactPreview() {
  return (
    <section className="contact-home section" aria-labelledby="contact-home-title">
      <div className="container contact-home-grid">
        <Reveal className="contact-home-copy">
          <p className="eyebrow">Contato</p>
          <h2 id="contact-home-title" className="section-title">
            Vamos desenhar o seu <em>próximo olhar</em>?
          </h2>
          <p className="section-lead">
            Chame no WhatsApp, acompanhe pelo Instagram ou reserve seu horário direto pelo site.
          </p>
          <div className="contact-home-actions">
            <Button href={waLink()}>
              <IconWa /> Falar no WhatsApp
            </Button>
            <Button to="/lash-beauty/contato" variant="ghost">
              Ver contato <IconArrow />
            </Button>
          </div>
        </Reveal>

        <Reveal as="dl" className="contact-rows" delay={120}>
          <div className="contact-row">
            <dt>
              <IconWa width={18} height={18} /> WhatsApp
            </dt>
            <dd>
              <a href={waLink()} target="_blank" rel="noopener noreferrer">
                {contact.whatsappDisplay}
              </a>
            </dd>
          </div>
          <div className="contact-row">
            <dt>
              <IconIg width={18} height={18} /> Instagram
            </dt>
            <dd>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                {contact.instagramHandle}
              </a>
            </dd>
          </div>
          <div className="contact-row contact-row--stack">
            <dt>
              <IconClock width={18} height={18} /> Horários
            </dt>
            <dd>
              <ul className="contact-hours">
                {weeklyHours.map((row) => (
                  <li key={row.label}>
                    <span>{row.label}</span>
                    <strong>{formatHoursRange(row)}</strong>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="contact-row">
            <dt>
              <IconPin width={18} height={18} /> Localização
            </dt>
            <dd>
              {brand.city}
              <span className="contact-row-note">Endereço informado no momento do agendamento</span>
            </dd>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  usePageMeta(
    'Lash Beauty Studio — Lash Designer em todo o Brasil | Extensão de Cílios',
    'Extensão de cílios em todo o Brasil: fio a fio, volume brasileiro, volume russo e manutenção. Atendimento exclusivo com hora marcada. Agende pelo WhatsApp.',
  )
  useScrollToSection()

  return (
    <>
      <Hero />
      <IndexStrip />
      <Creed />
      <ServicesPreview />
      <Gallery />
      <AboutPreview />
      <TestimonialsSection />
      <BookingCTA />
      <InstagramSection />
      <ContactPreview />
    </>
  )
}
