import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../hooks'
import {
  waLink,
  contact,
  weeklyHours,
  formatHoursRange,
  timeSlotsFor,
  todayISO,
  formatDateBR,
} from '../data/site'
import { services } from '../data/services'
import { Reveal } from '../components/ui/UI'
import { IconWa, IconCheck } from '../components/Icons'
import {
  container,
  section,
  field,
  fieldLabel,
  input,
  fieldError,
  fieldHint,
  eyebrowBare,
  pageHero,
  pageTitle,
  pageLead,
} from '../lib/styles'

const SERVICE_OPTIONS = [
  ...services.map((s) => ({ value: s.name, label: s.name })),
  { value: 'Indicação da profissional', label: 'Ainda não sei — quero uma indicação' },
]

/**
 * Formulário de agendamento → WhatsApp.
 * Os horários são DERIVADOS da data (não vivem em estado): mudar o dia
 * recalcula os slots pelo expediente real e limpa o horário escolhido.
 */
export default function Agendamento() {
  usePageMeta(
    'Agendamento — Atendimento com hora marcada | Studio',
    'Agende seu horário no Studio. Atendimento com hora marcada e confirmação pelo WhatsApp.',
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
    setForm((f) => ({ ...f, [key]: e.target.value }))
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
      'Olá!',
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
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  const steps = [
    {
      title: 'Preencha seus dados',
      text: 'Nome, serviço, data e horário — leva menos de um minuto.',
    },
    {
      title: 'A mensagem é montada',
      text: 'O site organiza tudo no formato certinho para o WhatsApp.',
    },
    {
      title: 'Confirmação na conversa',
      text: 'O Studio confirma seu horário por lá. Sem cadastro, sem complicação.',
    },
  ]

  return (
    <>
      <section className={pageHero}>
        <div className={container}>
          <Reveal>
            <p className={eyebrowBare}>Agendamento</p>
            <h1 className={pageTitle}>
              Reserve seu <em>horário</em>.
            </h1>
            <p className={pageLead}>
              Escolha o melhor dia, monte sua mensagem e finalize direto no WhatsApp do Studio.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${section} ${container}`} aria-labelledby="booking-title">
        <h2 id="booking-title" className="sr-only">
          Formulário de agendamento
        </h2>
        <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-start lg:gap-12">
          <Reveal className="order-1">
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
                <h3 className="font-lb-display text-[1.5rem] font-medium">Mensagem pronta!</h3>
                <p className="text-[0.95rem] text-lb-ink-soft">
                  Seu pedido de agendamento foi aberto no WhatsApp. Se a janela não apareceu, toque
                  no botão abaixo para enviar novamente.
                </p>
                <div className="mt-2 grid w-full gap-3 min-[480px]:flex min-[480px]:flex-wrap">
                  <a
                    className="inline-flex min-h-[3.125rem] items-center justify-center gap-[0.6rem] rounded-full border border-lb-ink bg-lb-ink px-[1.6rem] py-[0.8rem] text-[0.92rem] font-medium text-lb-cream no-underline transition-all hover:-translate-y-0.5 hover:bg-lb-bronze-deep"
                    href={waLink(sentMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconWa /> Abrir WhatsApp
                  </a>
                  <button
                    className="inline-flex min-h-[3.125rem] items-center justify-center gap-[0.6rem] rounded-full border border-lb-ink bg-transparent px-[1.6rem] py-[0.8rem] text-[0.92rem] font-medium text-lb-ink transition-all hover:-translate-y-0.5 hover:bg-lb-ink hover:text-lb-cream"
                    type="button"
                    onClick={() => setSentMessage(null)}
                  >
                    Fazer outro pedido
                  </button>
                </div>
              </div>
            ) : (
              <form
                className="grid gap-5 rounded-xl border border-lb-ink/10 bg-lb-paper p-[clamp(1.5rem,4.5vw,2.5rem)] shadow-[0_12px_30px_-14px_rgba(28,23,19,0.25)]"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className={field}>
                  <label className={fieldLabel} htmlFor="ag-nome">
                    Nome{' '}
                    <span className="text-lb-bronze-deep" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="ag-nome"
                    className={input}
                    type="text"
                    autoComplete="name"
                    placeholder="Como podemos te chamar?"
                    value={form.nome}
                    onChange={set('nome')}
                    aria-invalid={Boolean(errors.nome)}
                    aria-describedby={errors.nome ? 'ag-nome-err' : undefined}
                  />
                  {errors.nome && (
                    <p className={fieldError} id="ag-nome-err" role="alert">
                      {errors.nome}
                    </p>
                  )}
                </div>

                <div className={field}>
                  <label className={fieldLabel} htmlFor="ag-servico">
                    Serviço{' '}
                    <span className="text-lb-bronze-deep" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <select
                    id="ag-servico"
                    className={input}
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
                    <p className={fieldError} id="ag-servico-err" role="alert">
                      {errors.servico}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div className={field}>
                    <label className={fieldLabel} htmlFor="ag-data">
                      Data{' '}
                      <span className="text-lb-bronze-deep" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="ag-data"
                      className={input}
                      type="date"
                      min={todayISO()}
                      value={form.data}
                      onChange={(e) => {
                        const data = e.target.value
                        setForm((f) => ({ ...f, data, horario: '' }))
                        setErrors((errs) => ({ ...errs, data: undefined, horario: undefined }))
                      }}
                      aria-invalid={Boolean(errors.data)}
                      aria-describedby={errors.data ? 'ag-data-err' : undefined}
                    />
                    {errors.data && (
                      <p className={fieldError} id="ag-data-err" role="alert">
                        {errors.data}
                      </p>
                    )}
                  </div>

                  <div className={field}>
                    <label className={fieldLabel} htmlFor="ag-horario">
                      Horário{' '}
                      <span className="text-lb-bronze-deep" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <select
                      id="ag-horario"
                      className={`${input} disabled:cursor-not-allowed disabled:opacity-50`}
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
                      <p className={fieldError} id="ag-horario-err" role="alert">
                        {errors.horario}
                      </p>
                    ) : (
                      <p className={fieldHint} id="ag-horario-hint">
                        {form.data
                          ? 'Horários dentro do expediente do dia.'
                          : 'Os horários aparecem conforme o expediente do dia.'}
                      </p>
                    )}
                  </div>
                </div>

                <div className={field}>
                  <label className={fieldLabel} htmlFor="ag-obs">
                    Observação{' '}
                    <span className="text-[0.72rem] font-normal normal-case tracking-normal text-lb-ink-soft">
                      (opcional)
                    </span>
                  </label>
                  <textarea
                    id="ag-obs"
                    className={input}
                    placeholder="Preferências, dúvidas, primeira visita…"
                    value={form.observacao}
                    onChange={set('observacao')}
                    rows={4}
                  />
                </div>

                <button
                  className="mt-2 inline-flex min-h-[3.125rem] w-full items-center justify-center gap-[0.6rem] rounded-full border border-lb-ink bg-lb-ink px-[1.6rem] py-[0.8rem] text-[0.92rem] font-medium text-lb-cream transition-all hover:-translate-y-0.5 hover:bg-lb-bronze-deep"
                  type="submit"
                >
                  <IconWa /> Enviar pelo WhatsApp
                </button>
                <p className="text-center text-[0.8rem] text-lb-ink-soft">
                  Você será redirecionada ao WhatsApp com a mensagem pronta — é só apertar enviar.
                </p>
              </form>
            )}
          </Reveal>

          <Reveal className="order-2 grid gap-5" delay={120}>
            <div className="grid gap-[1.1rem] rounded-xl border border-lb-ink/15 bg-lb-paper/60 p-6">
              <p className={eyebrowBare}>Como funciona</p>
              <ol className="grid gap-[1.1rem]">
                {steps.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[2.6rem_1fr] gap-3">
                    <span className="font-lb-display text-[1.2rem] italic text-lb-bronze-deep">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-lb-display text-base font-medium">{s.title}</h3>
                      <p className="mt-[0.2rem] text-[0.88rem] text-lb-ink-soft">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid gap-[1.1rem] rounded-xl border border-lb-ink/15 bg-lb-paper/60 p-6">
              <p className={eyebrowBare}>Horários de atendimento</p>
              <ul>
                {weeklyHours.map((row) => (
                  <li
                    key={row.label}
                    className="flex justify-between gap-4 border-b border-lb-ink/10 py-2 text-[0.9rem] text-lb-ink-soft last:border-0"
                  >
                    <span>{row.label}</span>
                    <strong className="font-medium tabular-nums text-lb-ink">
                      {formatHoursRange(row)}
                    </strong>
                  </li>
                ))}
              </ul>
              <p className="text-[0.85rem] text-lb-ink-soft">
                Prefere conversar antes? Chame direto no{' '}
                <a
                  className="font-semibold text-lb-bronze-deep"
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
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
