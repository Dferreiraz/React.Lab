import { useMemo, useRef, useState } from 'react'
import { galleryItems, galleryCategories } from '../../data/gallery'
import { Reveal, SectionTitle } from '../ui/UI'
import Lightbox from './Lightbox'
import Placeholder from './Placeholder'
import { container, section } from '../../lib/styles'

/**
 * Portfólio — estado real: filtro ativo + índice da foto aberta.
 * O lightbox navega apenas dentro das fotos do filtro ativo.
 */
export default function Gallery() {
  const [filter, setFilter] = useState('todos')
  const [openIndex, setOpenIndex] = useState(null)
  const openerRef = useRef(null)

  const visible = useMemo(
    () => (filter === 'todos' ? galleryItems : galleryItems.filter((i) => i.category === filter)),
    [filter],
  )

  const open = (index) => {
    openerRef.current = document.activeElement
    setOpenIndex(index)
  }

  const close = () => {
    setOpenIndex(null)
    openerRef.current?.focus?.()
  }

  return (
    <section className={`${section} ${container}`} id="portfolio" aria-labelledby="portfolio-title">
      <div className="grid gap-5">
        <SectionTitle
          eyebrow="Portfólio"
          title={
            <>
              Resultados que falam <em>por si</em>.
            </>
          }
          lead="Cada projeto é conduzido de forma individual. Explore os trabalhos por categoria e toque para ver de perto."
        />
        <Reveal delay={100}>
          <p
            className="flex max-w-[34rem] items-baseline gap-[0.6rem] text-[0.82rem] text-lb-ink-soft"
            role="note"
          >
            <span
              className="h-[7px] w-[7px] flex-none -translate-y-px rounded-full bg-lb-bronze"
              aria-hidden="true"
            />
            Fotos ilustrativas de referência — o portfólio oficial com os registros reais está
            chegando.
          </p>
        </Reveal>
      </div>

      <Reveal
        className="mb-6 mt-5 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        delay={60}
      >
        <p className="sr-only">Filtrar fotos por técnica</p>
        {galleryCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`min-h-[44px] flex-none rounded-full border px-[1.15rem] py-[0.4rem] text-[0.85rem] font-medium transition-colors ${
              filter === cat.id
                ? 'border-lb-ink bg-lb-ink text-lb-cream'
                : 'border-lb-ink/15 bg-transparent text-lb-ink-soft hover:border-lb-bronze hover:text-lb-ink'
            }`}
            aria-pressed={filter === cat.id}
            onClick={() => setFilter(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </Reveal>

      {/* key={filter} remontar o grid dá um fade sutil a cada troca de filtro */}
      <ul
        className="grid grid-cols-2 gap-[0.65rem] md:grid-cols-3 md:gap-[0.9rem] lg:grid-cols-4 lg:gap-[1.1rem] lg:[grid-auto-flow:dense]"
        key={filter}
      >
        {visible.map((item, i) => (
          <li
            key={item.id}
            className={`animate-lb-gallery motion-reduce:animate-none ${item.tall ? 'lg:row-span-2' : ''}`}
          >
            <button
              type="button"
              className={`group relative block w-full overflow-hidden rounded-lg bg-lb-beige ${
                item.tall ? 'aspect-[4/5] lg:aspect-auto lg:h-full' : 'aspect-[4/5]'
              }`}
              style={{ animationDelay: `${Math.min(i * 45, 360)}ms` }}
              onClick={() => open(i)}
              aria-label={`Ampliar foto: ${item.label}`}
            >
              <Placeholder src={item.src} alt={item.alt} />
              <span
                className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between gap-[0.6rem] bg-gradient-to-t from-lb-ink/70 to-transparent px-[0.85rem] pb-[0.7rem] pt-[1.6rem] text-[0.78rem] font-medium tracking-[0.02em] text-lb-cream opacity-0 transition-all duration-[320ms] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
                aria-hidden="true"
              >
                <span className="gallery-item-label">{item.label}</span>
                {item.illustrative && (
                  <span className="flex-none text-[0.62rem] uppercase tracking-[0.12em] text-lb-nude">
                    ilustrativa
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox items={visible} index={openIndex} onNavigate={setOpenIndex} onClose={close} />
      )}
    </section>
  )
}
