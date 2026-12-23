/* ============================================================
   Dados centrais do Studio — fonte única de verdade do template.
   Troque aqui nome, canais e horários para reaproveitar em
   qualquer tipo de negócio.
   ============================================================ */

export const brand = {
  name: 'Studio',
  owner: 'Equipe Studio',
  role: 'Serviços profissionais',
  city: 'Atendimento presencial e online',
}

export const contact = {
  // Dados de exemplo do template: substitua pelos reais.
  whatsappNumber: '5500000000000',
  whatsappDisplay: '(00) 00000-0000',
  instagramHandle: '@studio',
  instagramUrl: 'https://www.instagram.com/',
}

export const DEFAULT_WA_MESSAGE = 'Olá! Gostaria de agendar um horário.'

/** Monta o link do WhatsApp com a mensagem já codificada. */
export function waLink(message = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const weeklyHours = [
  { label: 'Segunda a sexta', days: [1, 2, 3, 4, 5], open: '09:00', close: '18:00' },
  { label: 'Sábado', days: [6], open: '09:00', close: '13:00' },
  { label: 'Domingo', days: [0], open: 'Fechado', close: '' },
]

export function formatHoursRange(row) {
  return row.close ? `${row.open} — ${row.close}` : row.open
}

/** Linha de horário aplicável a um dia da semana (0 = domingo). */
export function hoursForDay(day) {
  return weeklyHours.find((row) => row.days.includes(day))
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function toLabel(total) {
  const h = String(Math.floor(total / 60)).padStart(2, '0')
  const m = String(total % 60).padStart(2, '0')
  return `${h}:${m}`
}

/**
 * Gera os horários de início disponíveis (a cada 30 min) para uma data,
 * respeitando o expediente do dia. O último início é 30 min antes do
 * fechamento, para todo atendimento terminar dentro do horário.
 */
export function timeSlotsFor(dateStr) {
  if (!dateStr) return []
  const day = new Date(`${dateStr}T12:00:00`).getDay()
  const row = hoursForDay(day)
  if (!row || !row.close) return []
  const slots = []
  for (let t = toMinutes(row.open); t <= toMinutes(row.close) - 30; t += 30) {
    slots.push(toLabel(t))
  }
  return slots
}

export function todayISO() {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export function formatDateBR(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export const navLinks = [
  { to: '/lash-beauty', label: 'Início', end: true },
  { to: '/lash-beauty/sobre', label: 'Sobre' },
  { to: '/lash-beauty/servicos', label: 'Serviços' },
  { to: '/lash-beauty/contato', label: 'Contato' },
]
