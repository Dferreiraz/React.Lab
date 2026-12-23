import { contact } from '../data/site'
import { testimonialsNote } from '../data/testimonials'
import { IconQuote, IconIg } from './Icons'
import { chip, linkMore } from '../lib/styles'

/** Card de depoimento — renderizado apenas quando houver dados reais. */
export default function TestimonialCard({ testimonial }) {
  return (
    <figure className="grid gap-4 rounded-lg border border-lb-ink/10 bg-lb-paper p-[clamp(1.5rem,4vw,2.25rem)]">
      <IconQuote className="text-lb-bronze" width={30} height={30} />
      <blockquote className="font-lb-display text-[1.12rem] leading-[1.5]">
        {testimonial.quote}
      </blockquote>
      <figcaption className="flex flex-wrap items-center justify-between gap-4">
        <span className="text-[0.85rem] font-semibold uppercase tracking-[0.06em] text-lb-ink-soft">
          {testimonial.author}
        </span>
        {testimonial.service && <span className={chip}>{testimonial.service}</span>}
      </figcaption>
    </figure>
  )
}

/**
 * Estado vazio elegante: comunica que os depoimentos reais estão
 * a caminho, sem inventar nenhuma fala de cliente.
 */
export function TestimonialPlaceholder() {
  return (
    <div className="grid justify-items-start gap-[0.9rem] rounded-xl border-[1.5px] border-dashed border-lb-ink/25 bg-lb-paper/65 p-[clamp(1.75rem,5vw,3.25rem)]">
      <IconQuote className="text-lb-bronze" width={44} height={44} />
      <p className="font-lb-display text-[clamp(1.35rem,4vw,1.75rem)]">
        As palavras das clientes moram aqui.
      </p>
      <p className="max-w-[36rem] text-[0.95rem] text-lb-ink-soft">{testimonialsNote}</p>
      <a className={linkMore} href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
        <IconIg width={17} height={17} /> Acompanhar pelo Instagram
      </a>
    </div>
  )
}
