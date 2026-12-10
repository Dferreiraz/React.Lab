import { contact } from '../../data/site.js'
import { testimonialsNote } from '../../data/testimonials.js'
import { IconQuote, IconIg } from '../Icons.jsx'
import './style.css'

/** Card de depoimento — renderizado apenas quando houver dados reais. */
export default function TestimonialCard({ testimonial }) {
  return (
    <figure className="t-card">
      <IconQuote className="t-card-quote" width={30} height={30} />
      <blockquote className="t-card-text">{testimonial.quote}</blockquote>
      <figcaption className="t-card-meta">
        <span className="t-card-author">{testimonial.author}</span>
        {testimonial.service && <span className="chip">{testimonial.service}</span>}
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
    <div className="t-empty">
      <IconQuote className="t-empty-quote" width={44} height={44} />
      <p className="t-empty-title">As palavras das clientes moram aqui.</p>
      <p className="t-empty-text">{testimonialsNote}</p>
      <a
        className="link-more"
        href={contact.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <IconIg width={17} height={17} /> Acompanhar pelo Instagram
      </a>
    </div>
  )
}
