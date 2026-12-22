/* ============================================================
   Dados centrais da marca — fonte única de verdade.
   Nada aqui foi inventado: apenas o que o briefing informou.
   ============================================================ */

export const brand = {
  name: 'Niic.Beauty',
  owner: 'Nicolly Viana dos Santos',
  role: 'Lash Designer',
  city: 'Franco da Rocha — SP',
}

export const contact = {
  whatsappNumber: '5511997190338',
  whatsappDisplay: '+55 11 99719-0338',
  instagramHandle: '@niic.beauty',
  instagramUrl: 'https://www.instagram.com/niic.beauty',
}

export const DEFAULT_WA_MESSAGE = 'Olá, Niic.Beauty! Gostaria de agendar um horário.'

/** Monta o link do WhatsApp com a mensagem já codificada. */
export function waLink(message = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/* Horários exatos informados no briefing — não alterar. */
export const weeklyHours = [
  { label: 'Segunda a sexta', days: [1, 2, 3, 4, 5], open: '07:00', close: '12:30' },
  { label: 'Sábado', days: [6], open: '07:00', close: '20:00' },
  { label: 'Domingo', days: [0], open: '10:00', close: '15:00' },
]

export function formatHoursRange(row) {
  return `${row.open} — ${row.close}`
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
 * fechamento, para toda aplicação terminar dentro do horário.
 */
export function timeSlotsFor(dateStr) {
  if (!dateStr) return []
  const day = new Date(`${dateStr}T12:00:00`).getDay()
  const row = hoursForDay(day)
  if (!row) return []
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
