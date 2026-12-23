import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { usePageMeta, prefersReducedMotion } from '../hooks'
import { brand, contact, waLink, weeklyHours, formatHoursRange, hoursForDay } from '../data/site'
import { services } from '../data/services'
import { images } from '../data/images'
import { testimonials } from '../data/testimonials'
import { Reveal, SectionTitle, Button, BookingCTA } from '../components/ui/UI'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard, { TestimonialPlaceholder } from '../components/TestimonialCard'
import Gallery from '../components/gallery/Gallery'
import InstagramSection from '../components/InstagramSection'
import { IconWa, IconArrow, IconPin, IconClock, IconLash, IconIg } from '../components/Icons'
import Placeholder from '../components/gallery/Placeholder'
import { container, section, eyebrow, chip, chipDark, cx } from '../lib/styles'

/** A Home responde ao estado de navegação "chegue e role até a seção". */
function useScrollToSection() {
  const location = useLocation()
  useEffect(() => {
    const target = location.state?.scrollTo
    if (!target) return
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
    <section className={`${container} pt-[clamp(1.5rem,4vw,3.5rem)]`} aria-labelledby="hero-title">
      <div className="grid gap-[clamp(2rem,5vw,3rem)] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-[clamp(2.5rem,5vw,5rem)] xl:gap-24">
        <Reveal className="order-2 lg:order-1">
          <p className={eyebrow}>Studio · {brand.city}</p>
          <h1
            id="hero-title"
            className="mt-[1.1rem] font-lb-display text-[clamp(2rem,8vw,3.5rem)] font-medium leading-[1.14] text-balance [&_em]:italic [&_em]:text-lb-bronze-deep"
          >
            Atendimento exclusivo e cuidado personalizado para valorizar o que você <em>já tem</em>.
          </h1>
          <p className="mt-4 font-lb-display text-[clamp(1.15rem,4vw,1.45rem)] italic text-lb-bronze-deep">
            Serviços profissionais com atenção a cada detalhe.
          </p>
          <div className="mt-7 grid gap-3 min-[480px]:flex min-[480px]:flex-wrap">
            <Button href={waLink()}>
              <IconWa /> Agendar pelo WhatsApp
            </Button>
            <Button variant="ghost" onClick={scrollToPortfolio}>
              Ver trabalhos <IconArrow />
            </Button>
          </div>
          <ul className="mt-7 grid gap-[0.55rem] border-t border-lb-ink/10 pt-5">
            <li className="flex items-center gap-[0.6rem] text-[0.86rem] text-lb-ink-soft">
              <IconPin width={17} height={17} className="flex-none text-lb-bronze" /> Atendimento em{' '}
              {brand.city}
            </li>
            <li className="flex items-center gap-[0.6rem] text-[0.86rem] text-lb-ink-soft">
              <IconClock width={17} height={17} className="flex-none text-lb-bronze" />
              Hoje: {todayRow ? formatHoursRange(todayRow) : 'consulte'} · com hora marcada
            </li>
          </ul>
        </Reveal>

        <Reveal
          className="relative z-0 order-1 before:absolute before:inset-0 before:-z-10 before:translate-x-[13px] before:translate-y-[13px] before:rounded-[10px] before:border before:border-lb-sand before:content-[''] lg:order-2"
          delay={140}
        >
          <div className="aspect-[4/5] max-h-[72vh] overflow-hidden rounded-[10px] bg-lb-beige lg:aspect-[3/3.6] lg:max-h-[76vh]">
            <Placeholder src={images.hero} alt="Ambiente do studio com iluminação natural" />
          </div>
          <p
            className={cx(
              chip,
              chipDark,
              'absolute bottom-[0.9rem] left-[0.9rem] border-transparent bg-lb-ink/80',
            )}
          >
            <IconLash width={20} height={20} /> Atendimento sob medida
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/** Faixa editorial com as técnicas — separadores no motivo da marca. */
function IndexStrip() {
  const words = ['Consultoria', 'Atendimento', 'Sessões premium', 'Pacotes', 'Presencial e online']
  return (
    <div
      className="mt-[clamp(4.25rem,9vw,8rem)] overflow-hidden border-y border-lb-ink/15 py-[1.1rem]"
      aria-hidden="true"
    >
      <div className={`${container} flex flex-wrap items-center gap-x-[1.4rem] gap-y-[0.4rem]`}>
        {words.map((w) => (
          <span
            key={w}
            className="inline-flex items-center gap-[1.4rem] whitespace-nowrap font-lb-display text-[clamp(1rem,3vw,1.2rem)] italic text-lb-ink-soft"
          >
            {w} <IconLash className="flex-none text-lb-bronze" width={26} height={16} />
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
      title: 'Atendimento personalizado',
      text: 'Não existe fórmula pronta: cada projeto nasce do seu contexto, das suas prioridades e do seu ritmo.',
    },
    {
      n: '02',
      title: 'Cuidado em cada etapa',
      text: 'Da conversa inicial ao acompanhamento pós-atendimento, cada detalhe é pensado em você.',
    },
    {
      n: '03',
      title: 'Resultado que acompanha',
      text: 'Profissionalismo com continuidade: técnica, organização e acompanhamento para o resultado seguir impecável.',
    },
  ]

  return (
    <section className={`${section} ${container}`} aria-labelledby="creed-title">
      <SectionTitle
        eyebrow="A proposta"
        title={
          <>
            O cuidado é a nossa <em>assinatura</em>.
          </>
        }
        lead="O Studio nasceu para tratar cada atendimento como o que ele é: um trabalho sob medida, feito com tempo, técnica e atenção exclusiva."
      />
      <div className="border-b border-lb-ink/15">
        {pillars.map((p, i) => (
          <Reveal
            key={p.n}
            className="grid grid-cols-[3.4rem_1fr] gap-x-4 gap-y-[0.4rem] border-t border-lb-ink/15 py-[1.6rem] lg:grid-cols-[4.5rem_1fr_1.15fr] lg:items-baseline lg:gap-x-8 lg:py-[2.1rem]"
            delay={i * 90}
          >
            <span className="row-span-2 font-lb-display text-[1.4rem] italic text-lb-bronze-deep lg:row-span-1">
              {p.n}
            </span>
            <h3
              className="font-lb-display text-[clamp(1.2rem,3.6vw,1.5rem)] font-medium"
              id={i === 0 ? 'creed-title' : undefined}
            >
              {p.title}
            </h3>
            <p className="max-w-[34rem] text-[0.95rem] text-lb-ink-soft">{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ServicesPreview() {
  return (
    <section
      className={`${section} ${container}`}
      id="servicos-home"
      aria-labelledby="servicos-home-title"
    >
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <SectionTitle
          eyebrow="Serviços"
          title={
            <>
              Soluções para cada <em>necessidade</em>.
            </>
          }
          lead="Do primeiro diagnóstico ao pacote completo: quatro caminhos para chegar ao que combina com você. Valores sob consulta — cada projeto é único."
        />
        <Reveal delay={120} className="mb-[clamp(2.25rem,5vw,3.5rem)]">
          <Link
            to="/lash-beauty/servicos"
            className="inline-flex items-center gap-[0.55rem] text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-lb-bronze-deep transition-all hover:gap-[0.85rem]"
          >
            Conhecer os serviços <IconArrow width={16} height={16} />
          </Link>
        </Reveal>
      </div>
      <div className="grid gap-x-[clamp(1rem,3vw,2rem)] gap-y-[clamp(1.5rem,4vw,2.5rem)] md:grid-cols-2 lg:grid-cols-12">
        {services.map((s, i) => (
          <Reveal
            key={s.id}
            delay={(i % 2) * 90}
            className={i === 0 || i === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}
          >
            <ServiceCard service={s} index={i} wide={i === 0 || i === 3} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section
      className={`${section} ${container}`}
      id="sobre-home"
      aria-labelledby="about-home-title"
    >
      <div className="grid gap-[clamp(2.25rem,6vw,4rem)] md:grid-cols-[5fr_6fr] md:items-center">
        <Reveal className="relative z-0 before:absolute before:inset-0 before:-z-10 before:-translate-x-[13px] before:translate-y-[13px] before:rounded-[10px] before:border before:border-lb-sand before:content-['']">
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
          <p className={eyebrow}>Sobre</p>
          <h2
            id="about-home-title"
            className="font-lb-display text-[clamp(1.9rem,5.4vw,3rem)] font-medium leading-[1.14] tracking-[-0.01em] text-balance [&_em]:italic [&_em]:text-lb-bronze-deep"
          >
            Uma equipe dedicada, o cuidado por trás do <em>Studio</em>.
          </h2>
          <p className="max-w-[36rem] text-lb-ink-soft">
            Cada atendimento é um encontro: você chega, é ouvido e sai com um plano desenhado para o
            seu caso — e só para ele. É esse cuidado, do primeiro contato à entrega, que define o
            trabalho do Studio.
          </p>
          <Button to="/lash-beauty/sobre" variant="ghost" className="mt-3 justify-self-start">
            Conhecer a história <IconArrow />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className={`${section} ${container}`} aria-labelledby="testimonials-title">
      <SectionTitle
        eyebrow="Depoimentos"
        title={
          <>
            Confiança que se constrói <em>no atendimento</em>.
          </>
        }
      />
      {testimonials.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      ) : (
        <Reveal>
          <TestimonialPlaceholder />
        </Reveal>
      )}
    </section>
  )
}

function ContactPreview() {
  return (
    <section className={`${section} ${container}`} aria-labelledby="contact-home-title">
      <div className="grid gap-[clamp(2.25rem,6vw,4rem)] md:grid-cols-2 md:items-start">
        <Reveal className="grid content-start gap-4">
          <p className={eyebrow}>Contato</p>
          <h2
            id="contact-home-title"
            className="font-lb-display text-[clamp(1.9rem,5.4vw,3rem)] font-medium leading-[1.14] tracking-[-0.01em] text-balance [&_em]:italic [&_em]:text-lb-bronze-deep"
          >
            Vamos planejar o seu <em>próximo projeto</em>?
          </h2>
          <p className="max-w-[38rem] text-[clamp(1rem,2.6vw,1.125rem)] text-lb-ink-soft">
            Chame no WhatsApp, acompanhe pelo Instagram ou reserve seu horário direto pelo site.
          </p>
          <div className="mt-4 grid gap-3 min-[480px]:flex min-[480px]:flex-wrap">
            <Button href={waLink()}>
              <IconWa /> Falar no WhatsApp
            </Button>
            <Button to="/lash-beauty/contato" variant="ghost">
              Ver contato <IconArrow />
            </Button>
          </div>
        </Reveal>

        <Reveal as="dl" className="grid" delay={120}>
          <div className="grid gap-[0.3rem] border-t border-lb-ink/15 py-[1.15rem]">
            <dt className="flex items-center gap-[0.55rem] text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-lb-bronze-deep">
              <IconWa width={18} height={18} className="text-lb-bronze" /> WhatsApp
            </dt>
            <dd className="text-[1.05rem]">
              <a
                className="border-b border-lb-ink/15 no-underline transition-colors hover:border-lb-bronze hover:text-lb-bronze-deep"
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.whatsappDisplay}
              </a>
            </dd>
          </div>
          <div className="grid gap-[0.3rem] border-t border-lb-ink/15 py-[1.15rem]">
            <dt className="flex items-center gap-[0.55rem] text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-lb-bronze-deep">
              <IconIg width={18} height={18} className="text-lb-bronze" /> Instagram
            </dt>
            <dd className="text-[1.05rem]">
              <a
                className="border-b border-lb-ink/15 no-underline transition-colors hover:border-lb-bronze hover:text-lb-bronze-deep"
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.instagramHandle}
              </a>
            </dd>
          </div>
          <div className="grid gap-[0.3rem] border-t border-lb-ink/15 py-[1.15rem]">
            <dt className="flex items-center gap-[0.55rem] text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-lb-bronze-deep">
              <IconClock width={18} height={18} className="text-lb-bronze" /> Horários
            </dt>
            <dd>
              <ul className="mt-[0.35rem] grid gap-[0.4rem]">
                {weeklyHours.map((row) => (
                  <li
                    key={row.label}
                    className="flex justify-between gap-4 text-[0.9rem] text-lb-ink-soft"
                  >
                    <span>{row.label}</span>
                    <strong className="font-medium tabular-nums text-lb-ink">
                      {formatHoursRange(row)}
                    </strong>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="grid gap-[0.3rem] border-y border-lb-ink/15 py-[1.15rem]">
            <dt className="flex items-center gap-[0.55rem] text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-lb-bronze-deep">
              <IconPin width={18} height={18} className="text-lb-bronze" /> Localização
            </dt>
            <dd className="text-[1.05rem]">
              {brand.city}
              <span className="mt-[0.3rem] block text-[0.8rem] text-lb-ink-soft">
                Endereço informado no momento do agendamento
              </span>
            </dd>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  usePageMeta(
    'Studio — Serviços profissionais com excelência e cuidado',
    'Consultoria, atendimento personalizado, sessões premium e pacotes completos. Agendamento com hora marcada e confirmação pelo WhatsApp.',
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
