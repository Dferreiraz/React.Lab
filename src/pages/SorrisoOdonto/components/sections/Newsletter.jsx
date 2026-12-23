import { useState } from 'react'
import { Button } from '../common/Button'
import { Send } from 'lucide-react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Newsletter() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim().length < 2) {
      setFeedback({ type: 'error', message: 'Informe seu nome.' })
      return
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setFeedback({ type: 'error', message: 'Informe um e-mail válido.' })
      return
    }
    setFeedback({
      type: 'success',
      message: 'Inscrição confirmada! Em breve você receberá novidades.',
    })
    setName('')
    setEmail('')
  }

  return (
    <section className="bg-[#F1F5F9] py-12 border-b border-[#E2E8F0]" id="contato">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full flex flex-col items-center text-center min-[992px]:flex-row min-[992px]:justify-between min-[992px]:text-left">
        <h3 className="text-2xl mb-6 text-[#0F172A] max-w-[400px] min-[992px]:mb-0 font-so-heading font-semibold leading-[1.2]">
          Receba novidades e dicas de saúde bucal
        </h3>
        <div className="w-full max-w-[700px]">
          <form
            className="flex flex-col w-full gap-4 min-[576px]:flex-row"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="flex-1">
              <label htmlFor="nl-nome" className="sr-only">
                Seu nome completo
              </label>
              <input
                id="nl-nome"
                type="text"
                placeholder="Seu nome completo"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (feedback) setFeedback(null)
                }}
                aria-invalid={feedback?.type === 'error'}
                aria-describedby="nl-feedback"
                className="w-full px-4 py-3 border border-[#E2E8F0] rounded-lg font-so-body transition-all duration-150 outline-none bg-white focus:border-[#1D4ED8] focus:shadow-[0_0_0_3px_rgba(29,78,216,0.1)]"
              />
            </div>
            <div className="flex-1">
              <label htmlFor="nl-email" className="sr-only">
                Seu e-mail
              </label>
              <input
                id="nl-email"
                type="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (feedback) setFeedback(null)
                }}
                aria-invalid={feedback?.type === 'error'}
                aria-describedby="nl-feedback"
                className="w-full px-4 py-3 border border-[#E2E8F0] rounded-lg font-so-body transition-all duration-150 outline-none bg-white focus:border-[#1D4ED8] focus:shadow-[0_0_0_3px_rgba(29,78,216,0.1)]"
              />
            </div>
            <Button variant="primary" size="lg" className="shrink-0" type="submit">
              Inscrever-se <Send size={18} />
            </Button>
          </form>
          <p
            id="nl-feedback"
            role="status"
            aria-live="polite"
            className={`mt-2 min-h-[1.25rem] text-sm ${feedback?.type === 'error' ? 'text-red-600' : 'text-teal-700'}`}
          >
            {feedback?.message ?? ''}
          </p>
        </div>
      </div>
    </section>
  )
}
