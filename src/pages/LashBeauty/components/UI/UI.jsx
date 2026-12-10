import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { prefersReducedMotion } from '../../hooks/hooks.js'
import { waLink } from '../../data/site.js'
import { IconWa, IconArrow, IconLash } from '../Icons.jsx'
import './style.css'

/**
 * <Reveal /> — scroll reveal com IntersectionObserver.
 * Estado real (visível ou não) + efeito colateral (observar o DOM),
 * por isso useState + useEffect. O observer é descartado após
 * revelar uma única vez (economia de performance no mobile).
 */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(() => prefersReducedMotion())

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (prefersReducedMotion()) return undefined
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
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Cabeçalho padrão das seções: eyebrow + título (com <em>) + apoio. */
export function SectionTitle({ eyebrow, title, lead, as: Tag = 'h2', className = '' }) {
  return (
    <Reveal className={`section-head ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className="section-title">{title}</Tag>
      {lead && <p className="section-lead">{lead}</p>}
    </Reveal>
  )
}

/**
 * <Button /> — um único componente para os 3 destinos possíveis:
 * rota interna (Link), link externo (a) ou ação (button).
 * Props decidem o elemento; as variantes vivem nas classes CSS.
 */
export function Button({ to, href, variant = 'solid', size, className = '', children, ...rest }) {
  const classes = ['btn', `btn--${variant}`, size ? `btn--${size}` : '', className]
    .filter(Boolean)
    .join(' ')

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
  eyebrow = 'Agendamento',
  title = (
    <>
      Seu próximo olhar <em>começa aqui</em>.
    </>
  ),
  text = 'Escolha o melhor dia, envie sua mensagem e a Lash Beauty Studio confirma seu horário pelo WhatsApp — simples assim.',
}) {
  return (
    <section className="cta-band section" aria-labelledby="cta-band-title">
      <div className="container cta-band-inner">
        <IconLash className="cta-band-motif" width={180} height={120} />
        <Reveal className="cta-band-copy">
          <p className="eyebrow eyebrow--bare cta-band-eyebrow">{eyebrow}</p>
          <h2 id="cta-band-title" className="cta-band-title">
            {title}
          </h2>
          <p className="cta-band-text">{text}</p>
          <div className="cta-band-actions">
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
