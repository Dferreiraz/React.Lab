import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/hooks.js'
import { brand, contact, waLink, weeklyHours, formatHoursRange } from '../../data/site.js'
import { Reveal } from '../../components/UI/UI.jsx'
import { IconWa, IconIg, IconPin, IconClock, IconArrow, IconCheck } from '../../components/Icons.jsx'
import './style.css'

export default function Contato() {
  usePageMeta(
    'Contato — Lash Designer em todo o Brasil | Lash Beauty Studio',
    'Fale com a Lash Beauty Studio: WhatsApp +55 00 00000-0000, Instagram @lashbeautystudio, atendimento em todo o Brasil. Veja os horários e agende seu horário.',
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

    const message = `Olá, Lash Beauty Studio! Meu nome é ${form.nome.trim()}.\n\n${form.mensagem.trim()}`
    setSentMessage(message)
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Contato</p>
            <h1 className="page-title">
              A conversa começa <em>aqui</em>.
            </h1>
            <p className="page-lead">
              WhatsApp para agendar, Instagram para acompanhar e um formulário rápido para qualquer
              dúvida.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="contact-page section" aria-labelledby="canais-title">
        <div className="container contact-page-grid">
          <Reveal className="channels" aria-labelledby="canais-title">
            <h2 id="canais-title" className="visually-hidden">
              Canais de atendimento
            </h2>

            <a className="channel-row" href={waLink()} target="_blank" rel="noopener noreferrer">
              <span className="channel-ic" aria-hidden="true">
                <IconWa width={22} height={22} />
              </span>
              <span className="channel-body">
                <span className="channel-label">WhatsApp</span>
                <span className="channel-value">{contact.whatsappDisplay}</span>
                <span className="channel-note">Resposta rápida em horário de atendimento</span>
              </span>
              <IconArrow className="channel-arrow" width={18} height={18} />
            </a>

            <a className="channel-row" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
              <span className="channel-ic" aria-hidden="true">
                <IconIg width={22} height={22} />
              </span>
              <span className="channel-body">
                <span className="channel-label">Instagram</span>
                <span className="channel-value">{contact.instagramHandle}</span>
                <span className="channel-note">Bastidores, resultados e agenda da semana</span>
              </span>
              <IconArrow className="channel-arrow" width={18} height={18} />
            </a>

            <div className="channel-row channel-row--static">
              <span className="channel-ic" aria-hidden="true">
                <IconPin width={22} height={22} />
              </span>
              <span className="channel-body">
                <span className="channel-label">Localização</span>
                <span className="channel-value">Atendimento em {brand.city}</span>
                <span className="channel-note">O endereço completo é informado no momento do agendamento</span>
              </span>
            </div>

            <div className="map-placeholder" role="note">
              <IconPin width={26} height={26} />
              <p>
                <strong>Mapa em breve.</strong> Assim que o endereço for divulgado, ele aparece aqui —
                a estrutura já está pronta.
              </p>
            </div>
          </Reveal>

          <div className="contact-page-right">
            <Reveal className="hours-card" delay={80}>
              <p className="eyebrow eyebrow--bare">
                <IconClock width={15} height={15} /> Horários de atendimento
              </p>
              <ul className="hours-list">
                {weeklyHours.map((row) => {
                  const isToday = row.days.includes(today)
                  return (
                    <li key={row.label} className={isToday ? 'is-today' : ''}>
                      <span>
                        {row.label}
                        {isToday && <em className="today-badge">hoje</em>}
                      </span>
                      <strong>{formatHoursRange(row)}</strong>
                    </li>
                  )
                })}
              </ul>
              <Link className="btn btn--sm" to="/lash-beauty/agendamento">
                Agendar horário <IconArrow width={16} height={16} />
              </Link>
            </Reveal>

            <Reveal className="contact-form-wrap" delay={140}>
              {sentMessage ? (
                <div className="booking-success" role="status" aria-live="polite">
                  <span className="booking-success-ic" aria-hidden="true">
                    <IconCheck width={26} height={26} />
                  </span>
                  <h3>Mensagem enviada!</h3>
                  <p>Continuem a conversa pelo WhatsApp — se a janela não abriu, use o botão abaixo.</p>
                  <a className="btn" href={waLink(sentMessage)} target="_blank" rel="noopener noreferrer">
                    <IconWa /> Abrir WhatsApp
                  </a>
                </div>
              ) : (
                <form className="booking-form contact-form" onSubmit={handleSubmit} noValidate>
                  <p className="eyebrow eyebrow--bare">Mensagem rápida</p>
                  <div className="field">
                    <label className="field-label" htmlFor="ct-nome">
                      Nome <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="ct-nome"
                      className="input"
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
                      <p className="field-error" role="alert">
                        {errors.nome}
                      </p>
                    )}
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="ct-msg">
                      Mensagem <span className="req" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="ct-msg"
                      className="input"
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
                      <p className="field-error" role="alert">
                        {errors.mensagem}
                      </p>
                    )}
                  </div>
                  <button className="btn btn--block" type="submit">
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
