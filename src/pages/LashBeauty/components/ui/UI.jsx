import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { prefersReducedMotion } from '../../hooks'
import { waLink } from '../../data/site'
import { IconWa, IconArrow, IconLash } from '../Icons'
import { cx, container, eyebrow, eyebrowBare, sectionTitle, sectionLead } from '../../lib/styles'

/**
 * <Reveal /> — scroll reveal com IntersectionObserver.
 * O observer é descartado após revelar uma única vez.
 */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(() => prefersReducedMotion())

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [inView])

  return (
    <Tag
      ref={ref}
      className={cx(
        'transition-[opacity,transform] duration-[640ms] ease-[cubic-bezier(0.22,0.61,0.28,1)] motion-reduce:transition-none',
        inView
          ? 'translate-y-0 opacity-100'
          : 'translate-y-[22px] opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100',
        className,
      )}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Cabeçalho padrão das seções: eyebrow + título (com <em>) + apoio. */
export function SectionTitle({
  eyebrow: eyebrowText,
  title,
  lead,
  as: Tag = 'h2',
  className = '',
}) {
  return (
    <Reveal className={cx('mb-[clamp(2.25rem,5vw,3.5rem)] grid max-w-[46rem] gap-4', className)}>
      {eyebrowText && <p className={eyebrow}>{eyebrowText}</p>}
      <Tag className={sectionTitle}>{title}</Tag>
      {lead && <p className={sectionLead}>{lead}</p>}
    </Reveal>
  )
}

const buttonVariants = {
  solid:
    'border-lb-ink bg-lb-ink text-lb-cream hover:border-lb-bronze-deep hover:bg-lb-bronze-deep hover:text-lb-cream',
  ghost: 'border-lb-ink bg-transparent text-lb-ink hover:bg-lb-ink hover:text-lb-cream',
  light:
    'border-lb-cream bg-lb-cream text-lb-ink hover:border-lb-nude hover:bg-lb-nude hover:text-lb-ink',
  'light-ghost':
    'border-lb-cream/15 bg-transparent text-lb-cream hover:border-lb-cream hover:bg-lb-cream/10 hover:text-lb-cream',
}

const buttonSizes = {
  sm: 'min-h-[2.625rem] px-[1.15rem] py-2 text-[0.82rem]',
  block: 'w-full',
}

/**
 * <Button /> — um único componente para rota interna (Link), link externo (a)
 * ou ação (button).
 */
export function Button({ to, href, variant = 'solid', size, className = '', children, ...rest }) {
  const classes = cx(
    'inline-flex min-h-[3.125rem] items-center justify-center gap-[0.6rem] rounded-full border px-[1.6rem] py-[0.8rem] text-[0.92rem] font-medium tracking-[0.02em] no-underline transition-all duration-[320ms] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-14px_rgba(28,23,19,0.25)] active:translate-y-0 [&_svg]:flex-none',
    buttonVariants[variant],
    size ? buttonSizes[size] : '',
    className,
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}

/** Faixa escura de conversão reutilizada entre as páginas. */
export function BookingCTA({
  eyebrow: eyebrowText = 'Agendamento',
  title = (
    <>
      Seu próximo atendimento <em>começa aqui</em>.
    </>
  ),
  text = 'Escolha o melhor dia, envie sua mensagem e o Studio confirma seu horário pelo WhatsApp — simples assim.',
}) {
  return (
    <section
      className="relative overflow-hidden bg-lb-ink text-lb-cream"
      aria-labelledby="cta-band-title"
    >
      <IconLash
        className="absolute right-[-2rem] top-1/2 hidden h-auto w-80 -translate-y-1/2 -rotate-[8deg] text-lb-bronze opacity-[0.22] md:block"
        width={180}
        height={120}
      />
      <div className={cx(container, 'relative py-[clamp(3.25rem,8vw,5.5rem)]')}>
        <Reveal className="grid max-w-[42rem] gap-[1.1rem]">
          <p className={cx(eyebrowBare, 'text-lb-sand')}>{eyebrowText}</p>
          <h2
            id="cta-band-title"
            className="font-lb-display text-[clamp(2.1rem,7vw,3.75rem)] font-medium leading-[1.1] text-balance [&_em]:italic [&_em]:text-lb-nude"
          >
            {title}
          </h2>
          <p className="max-w-[34rem] text-lb-cream/75">{text}</p>
          <div className="mt-5 grid gap-3 md:flex md:flex-wrap">
            <Button href={waLink()} variant="light">
              <IconWa /> Agendar pelo WhatsApp
            </Button>
            <Button to="/lash-beauty/agendamento" variant="light-ghost">
              Preencher agendamento <IconArrow />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
