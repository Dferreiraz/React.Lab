import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks'
import { brand, contact, waLink, weeklyHours, formatHoursRange } from '../data/site'
import { Reveal } from '../components/ui/UI'
import { IconWa, IconIg, IconPin, IconClock, IconArrow, IconCheck } from '../components/Icons'
import {
  container,
  section,
  field,
  fieldLabel,
  input,
  fieldError,
  eyebrowBare,
  cx,
  pageHero,
  pageTitle,
  pageLead,
} from '../lib/styles'

export default function Contato() {
  usePageMeta(
    'Contato — Studio | Atendimento profissional',
    'Fale com o Studio pelo WhatsApp, acompanhe pelo Instagram e consulte os horários de atendimento.',
  )

  const [form, setForm] = useState({ nome: '', mensagem: '' })
  const [errors, setErrors] = useState({})
  const [sentMessage, setSentMessage] = useState(null)
  const today = new Date().getDay()

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (form.nome.trim().length < 2) errs.nome = 'Informe seu nome.'
    if (form.mensagem.trim().length < 5) errs.mensagem = 'Escreva uma mensagem.'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    const message = `Olá! Meu nome é ${form.nome.trim()}.\n\n${form.mensagem.trim()}`
    setSentMessage(message)
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <section className={pageHero}>
        <div className={container}>
          <Reveal>
            <p className={eyebrowBare}>Contato</p>
            <h1 className={pageTitle}>
              A conversa começa <em>aqui</em>.
            </h1>
            <p className={pageLead}>
              WhatsApp para agendar, Instagram para acompanhar e um formulário rápido para qualquer
              dúvida.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${section} ${container}`} aria-labelledby="canais-title">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
          <Reveal className="grid gap-4" aria-labelledby="canais-title">
            <h2 id="canais-title" className="sr-only">
              Canais de atendimento
            </h2>

            <a
              className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-[10px] border border-lb-ink/10 bg-lb-paper px-[1.25rem] py-[1.15rem] no-underline transition-all hover:-translate-y-[3px] hover:border-lb-sand hover:shadow-[0_12px_30px_-14px_rgba(28,23,19,0.25)]"
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className="grid h-12 w-12 place-items-center rounded-full bg-lb-ink text-lb-cream"
                aria-hidden="true"
              >
                <IconWa width={22} height={22} />
              </span>
              <span className="grid min-w-0 gap-[0.1rem]">
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-lb-bronze-deep">
                  WhatsApp
                </span>
                <span className="[overflow-wrap:anywhere] text-base font-medium">
                  {contact.whatsappDisplay}
                </span>
                <span className="text-[0.8rem] text-lb-ink-soft">
                  Resposta rápida em horário de atendimento
                </span>
              </span>
              <IconArrow className="flex-none text-lb-bronze" width={18} height={18} />
            </a>

            <a
              className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-[10px] border border-lb-ink/10 bg-lb-paper px-[1.25rem] py-[1.15rem] no-underline transition-all hover:-translate-y-[3px] hover:border-lb-sand hover:shadow-[0_12px_30px_-14px_rgba(28,23,19,0.25)]"
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className="grid h-12 w-12 place-items-center rounded-full bg-lb-ink text-lb-cream"
                aria-hidden="true"
              >
                <IconIg width={22} height={22} />
              </span>
              <span className="grid min-w-0 gap-[0.1rem]">
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-lb-bronze-deep">
                  Instagram
                </span>
                <span className="[overflow-wrap:anywhere] text-base font-medium">
                  {contact.instagramHandle}
                </span>
                <span className="text-[0.8rem] text-lb-ink-soft">
                  Bastidores, resultados e agenda da semana
                </span>
              </span>
              <IconArrow className="flex-none text-lb-bronze" width={18} height={18} />
            </a>

            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-[10px] border border-lb-ink/10 bg-lb-paper px-[1.25rem] py-[1.15rem]">
              <span
                className="grid h-12 w-12 place-items-center rounded-full bg-lb-ink text-lb-cream"
                aria-hidden="true"
              >
                <IconPin width={22} height={22} />
              </span>
              <span className="grid min-w-0 gap-[0.1rem]">
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-lb-bronze-deep">
                  Localização
                </span>
                <span className="text-base font-medium">Atendimento em {brand.city}</span>
                <span className="text-[0.8rem] text-lb-ink-soft">
                  O endereço completo é informado no momento do agendamento
                </span>
              </span>
            </div>

            <div
              className="grid justify-items-center gap-[0.6rem] rounded-xl border-[1.5px] border-dashed border-lb-ink/30 bg-lb-paper/50 px-6 py-10 text-center text-lb-bronze-deep"
              role="note"
            >
              <IconPin width={26} height={26} />
              <p className="max-w-[26rem] text-[0.88rem] text-lb-ink-soft">
                <strong className="text-lb-ink">Mapa em breve.</strong> Assim que o endereço for
                divulgado, ele aparece aqui — a estrutura já está pronta.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal className="grid gap-4 rounded-xl bg-lb-ink p-6 text-lb-cream" delay={80}>
              <p className={`${eyebrowBare} text-lb-sand`}>
                <IconClock width={15} height={15} /> Horários de atendimento
              </p>
              <ul className="grid">
                {weeklyHours.map((row) => {
                  const isToday = row.days.includes(today)
                  return (
                    <li
                      key={row.label}
                      className={cx(
                        'flex items-center justify-between gap-4 border-b border-lb-cream/15 py-[0.6rem] text-[0.9rem] text-lb-cream/70 last:border-0',
                        isToday && 'text-lb-cream',
                      )}
                    >
                      <span>
                        {row.label}
                        {isToday && (
                          <em className="ml-2 rounded-full bg-lb-accent px-2 py-[0.1rem] text-[0.62rem] font-semibold uppercase not-italic tracking-[0.14em] text-lb-cream">
                            hoje
                          </em>
                        )}
                      </span>
                      <strong className="font-medium tabular-nums text-lb-cream">
                        {formatHoursRange(row)}
                      </strong>
                    </li>
                  )
                })}
              </ul>
              <Link
                className="mt-1 inline-flex min-h-[2.625rem] w-fit items-center justify-center gap-[0.6rem] rounded-full border border-lb-cream bg-lb-cream px-[1.15rem] py-2 text-[0.82rem] font-medium text-lb-ink no-underline transition-all hover:-translate-y-0.5 hover:bg-lb-nude"
                to="/lash-beauty/agendamento"
              >
                Agendar horário <IconArrow width={16} height={16} />
              </Link>
            </Reveal>

            <Reveal delay={140}>
              {sentMessage ? (
                <div
                  className="grid justify-items-start gap-[0.9rem] rounded-xl border border-lb-ink/10 bg-lb-paper p-[clamp(1.75rem,5vw,2.75rem)] shadow-[0_12px_30px_-14px_rgba(28,23,19,0.25)]"
                  role="status"
                  aria-live="polite"
                >
                  <span
                    className="grid h-[52px] w-[52px] place-items-center rounded-full bg-lb-ink text-lb-cream"
                    aria-hidden="true"
                  >
                    <IconCheck width={26} height={26} />
                  </span>
                  <h3 className="font-lb-display text-[1.5rem] font-medium">Mensagem enviada!</h3>
                  <p className="text-[0.95rem] text-lb-ink-soft">
                    Continuem a conversa pelo WhatsApp — se a janela não abriu, use o botão abaixo.
                  </p>
                  <a
                    className="inline-flex min-h-[3.125rem] items-center justify-center gap-[0.6rem] rounded-full border border-lb-ink bg-lb-ink px-[1.6rem] py-[0.8rem] text-[0.92rem] font-medium text-lb-cream no-underline transition-all hover:-translate-y-0.5 hover:bg-lb-bronze-deep"
                    href={waLink(sentMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconWa /> Abrir WhatsApp
                  </a>
                </div>
              ) : (
                <form
                  className="grid gap-5 rounded-xl border border-lb-ink/15 bg-lb-paper p-[clamp(1.5rem,4.5vw,2.5rem)]"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <p className={eyebrowBare}>Mensagem rápida</p>
                  <div className={field}>
                    <label className={fieldLabel} htmlFor="ct-nome">
                      Nome{' '}
                      <span className="text-lb-bronze-deep" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="ct-nome"
                      className={input}
                      type="text"
                      autoComplete="name"
                      value={form.nome}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, nome: e.target.value }))
                        setErrors((er) => ({ ...er, nome: undefined }))
                      }}
                      aria-invalid={Boolean(errors.nome)}
                    />
                    {errors.nome && (
                      <p className={fieldError} role="alert">
                        {errors.nome}
                      </p>
                    )}
                  </div>
                  <div className={field}>
                    <label className={fieldLabel} htmlFor="ct-msg">
                      Mensagem{' '}
                      <span className="text-lb-bronze-deep" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <textarea
                      id="ct-msg"
                      className={input}
                      rows={4}
                      placeholder="Dúvida sobre técnicas, cuidados, agenda…"
                      value={form.mensagem}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, mensagem: e.target.value }))
                        setErrors((er) => ({ ...er, mensagem: undefined }))
                      }}
                      aria-invalid={Boolean(errors.mensagem)}
                    />
                    {errors.mensagem && (
                      <p className={fieldError} role="alert">
                        {errors.mensagem}
                      </p>
                    )}
                  </div>
                  <button
                    className="inline-flex min-h-[3.125rem] w-full items-center justify-center gap-[0.6rem] rounded-full border border-lb-ink bg-lb-ink px-[1.6rem] py-[0.8rem] text-[0.92rem] font-medium text-lb-cream transition-all hover:-translate-y-0.5 hover:bg-lb-bronze-deep"
                    type="submit"
                  >
                    <IconWa /> Enviar pelo WhatsApp
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
