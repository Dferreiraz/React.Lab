import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../../hooks/hooks.js'
import {
  waLink,
  contact,
  weeklyHours,
  formatHoursRange,
  timeSlotsFor,
  todayISO,
  formatDateBR,
} from '../../data/site.js'
import { services } from '../../data/services.js'
import { Reveal } from '../../components/UI/UI.jsx'
import { IconWa, IconCheck } from '../../components/Icons.jsx'
import './style.css'

const SERVICE_OPTIONS = [...services.map((s) => ({ value: s.name, label: s.name })), {
  value: 'Indicação da profissional',
  label: 'Ainda não sei — quero uma indicação',
}]

/**
 * Formulário de agendamento → WhatsApp.
 * Estados reais: dados do formulário, erros de validação, mensagem enviada.
 * Os horários são DERIVADOS da data (não vivem em estado): mudar o dia
 * recalcula os slots pelo expediente real — e limpa o horário escolhido.
 */
export default function Agendamento() {
  usePageMeta(
    'Agendamento — Extensão de Cílios em todo o Brasil | Lash Beauty Studio',
    'Agende seu horário de extensão de cílios em todo o Brasil. Atendimento com hora marcada e confirmação pelo WhatsApp.',
  )

  const [searchParams] = useSearchParams()
  const preselected = searchParams.get('servico')
  const preselectedName = services.find((s) => s.slug === preselected)?.name ?? ''

  const [form, setForm] = useState({
    nome: '',
    servico: preselectedName,
    data: '',
    horario: '',
    observacao: '',
  })
  const [errors, setErrors] = useState({})
  const [sentMessage, setSentMessage] = useState(null)

  const slots = timeSlotsFor(form.data)

  const set = (key) => (e) => {
    const value = e.target.value
    setForm((f) => ({ ...f, [key]: value, ...(key === 'data' ? { horario: '' } : {}) }))
    setErrors((errs) => ({ ...errs, [key]: undefined }))
  }

  const validate = () => {
    const errs = {}
    if (form.nome.trim().length < 2) errs.nome = 'Informe seu nome.'
    if (!form.servico) errs.servico = 'Escolha um serviço.'
    if (!form.data) errs.data = 'Escolha uma data.'
    else if (form.data < todayISO()) errs.data = 'Escolha uma data a partir de hoje.'
    if (!form.horario) errs.horario = 'Escolha um horário.'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    const message = [
      'Olá, Lash Beauty Studio!',
      '',
      'Gostaria de agendar um horário.',
      '',
      `Nome: ${form.nome.trim()}`,
      `Serviço: ${form.servico}`,
      `Data: ${formatDateBR(form.data)}`,
      `Horário: ${form.horario}`,
      `Observação: ${form.observacao.trim() || '—'}`,
    ].join('\n')

    setSentMessage(message)
    // Abre o WhatsApp com a mensagem já preenchida e codificada.
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  const steps = [
    { title: 'Preencha seus dados', text: 'Nome, serviço, data e horário — leva menos de um minuto.' },
    { title: 'A mensagem é montada', text: 'O site organiza tudo no formato certinho para o WhatsApp.' },
    { title: 'Confirmação na conversa', text: 'A Lash Beauty Studio confirma seu horário por lá. Sem cadastro, sem complicação.' },
  ]

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Agendamento</p>
            <h1 className="page-title">
              Reserve seu <em>horário</em>.
            </h1>
            <p className="page-lead">
              Escolha o melhor dia, monte sua mensagem e finalize direto no WhatsApp da Lash Beauty Studio.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="booking section" aria-labelledby="booking-title">
        <h2 id="booking-title" className="visually-hidden">
          Formulário de agendamento
        </h2>
        <div className="container booking-grid">
          <Reveal className="booking-form-wrap">
            {sentMessage ? (
              <div className="booking-success" role="status" aria-live="polite">
                <span className="booking-success-ic" aria-hidden="true">
                  <IconCheck width={26} height={26} />
                </span>
                <h3>Mensagem pronta!</h3>
                <p>
                  Seu pedido de agendamento foi aberto no WhatsApp. Se a janela não apareceu, toque no
                  botão abaixo para enviar novamente.
                </p>
                <div className="booking-success-actions">
                  <a className="btn" href={waLink(sentMessage)} target="_blank" rel="noopener noreferrer">
                    <IconWa /> Abrir WhatsApp
                  </a>
                  <button className="btn btn--ghost" type="button" onClick={() => setSentMessage(null)}>
                    Fazer outro pedido
                  </button>
                </div>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label className="field-label" htmlFor="ag-nome">
                    Nome <span className="req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="ag-nome"
                    className="input"
                    type="text"
                    autoComplete="name"
                    placeholder="Como podemos te chamar?"
                    value={form.nome}
                    onChange={set('nome')}
                    aria-invalid={Boolean(errors.nome)}
                    aria-describedby={errors.nome ? 'ag-nome-err' : undefined}
                  />
                  {errors.nome && (
                    <p className="field-error" id="ag-nome-err" role="alert">
                      {errors.nome}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="ag-servico">
                    Serviço <span className="req" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="ag-servico"
                    className="input"
                    value={form.servico}
                    onChange={set('servico')}
                    aria-invalid={Boolean(errors.servico)}
                    aria-describedby={errors.servico ? 'ag-servico-err' : undefined}
                  >
                    <option value="" disabled>
                      Selecione o serviço
                    </option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.servico && (
                    <p className="field-error" id="ag-servico-err" role="alert">
                      {errors.servico}
                    </p>
                  )}
                </div>

                <div className="booking-form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="ag-data">
                      Data <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="ag-data"
                      className="input"
                      type="date"
                      min={todayISO()}
                      value={form.data}
                      onChange={set('data')}
                      aria-invalid={Boolean(errors.data)}
                      aria-describedby={errors.data ? 'ag-data-err' : undefined}
                    />
                    {errors.data && (
                      <p className="field-error" id="ag-data-err" role="alert">
                        {errors.data}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label className="field-label" htmlFor="ag-horario">
                      Horário <span className="req" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="ag-horario"
                      className="input"
                      value={form.horario}
                      onChange={set('horario')}
                      disabled={!form.data}
                      aria-invalid={Boolean(errors.horario)}
                      aria-describedby={errors.horario ? 'ag-horario-err' : 'ag-horario-hint'}
                    >
                      <option value="" disabled>
                        {form.data ? 'Selecione o horário' : 'Escolha a data primeiro'}
                      </option>
                      {slots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.horario ? (
                      <p className="field-error" id="ag-horario-err" role="alert">
                        {errors.horario}
                      </p>
                    ) : (
                      <p className="field-hint" id="ag-horario-hint">
                        {form.data
                          ? 'Horários dentro do expediente do dia.'
                          : 'Os horários aparecem conforme o expediente do dia.'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="ag-obs">
                    Observação <span className="field-hint-inline">(opcional)</span>
                  </label>
                  <textarea
                    id="ag-obs"
                    className="input"
                    placeholder="Alergias, referências de efeito, primeira aplicação…"
                    value={form.observacao}
                    onChange={set('observacao')}
                    rows={4}
                  />
                </div>

                <button className="btn btn--block booking-submit" type="submit">
                  <IconWa /> Enviar pelo WhatsApp
                </button>
                <p className="booking-fineprint">
                  Você será redirecionada ao WhatsApp com a mensagem pronta — é só apertar enviar.
                </p>
              </form>
            )}
          </Reveal>

          <Reveal className="booking-side" delay={120}>
            <div className="booking-card">
              <p className="eyebrow eyebrow--bare">Como funciona</p>
              <ol className="booking-steps">
                {steps.map((s, i) => (
                  <li key={s.title}>
                    <span className="booking-step-num">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="booking-card">
              <p className="eyebrow eyebrow--bare">Horários de atendimento</p>
              <ul className="booking-hours">
                {weeklyHours.map((row) => (
                  <li key={row.label}>
                    <span>{row.label}</span>
                    <strong>{formatHoursRange(row)}</strong>
                  </li>
                ))}
              </ul>
              <p className="booking-card-note">
                Prefere conversar antes? Chame direto no{' '}
                <a href={waLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp {contact.whatsappDisplay}
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
