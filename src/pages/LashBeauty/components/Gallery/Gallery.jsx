import { useMemo, useState } from 'react'
import { galleryItems, galleryCategories } from '../../data/gallery.js'
import { Reveal, SectionTitle } from '../UI/UI.jsx'
import Lightbox from '../Lightbox/Lightbox.jsx'
import Placeholder from '../Placeholder/Placeholder.jsx'
import './style.css'

/**
 * Portfólio — estado real: filtro ativo + índice da foto aberta.
 * `visible` é derivado (useMemo): recalcula só quando o filtro muda.
 * O lightbox navega apenas dentro das fotos do filtro ativo.
 */
export default function Gallery() {
  const [filter, setFilter] = useState('todos')
  const [openIndex, setOpenIndex] = useState(null)

  const visible = useMemo(
    () => (filter === 'todos' ? galleryItems : galleryItems.filter((i) => i.category === filter)),
    [filter],
  )

  return (
    <section className="gallery section" id="portfolio" aria-labelledby="portfolio-title">
      <div className="container">
        <div className="gallery-head">
          <SectionTitle
            eyebrow="Portfólio"
            title={
              <>
                Resultados que falam <em>por si</em>.
              </>
            }
            lead="Cada olhar é desenhado para o rosto de cada cliente. Explore os trabalhos por técnica e toque para ver de perto."
          />
          <Reveal delay={100}>
            <p className="gallery-note" role="note">
              <span className="gallery-note-dot" aria-hidden="true" />
              Fotos ilustrativas de referência — o portfólio oficial com os registros reais está chegando.
            </p>
          </Reveal>
        </div>

        <Reveal className="gallery-filters" delay={60}>
          <p className="visually-hidden">Filtrar fotos por técnica</p>
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-chip ${filter === cat.id ? 'is-active' : ''}`}
              aria-pressed={filter === cat.id}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </Reveal>

        {/* key={filter} remontar o grid dá um fade sutil a cada troca de filtro */}
        <ul className="gallery-grid" key={filter}>
          {visible.map((item, i) => (
            <li key={item.id} className={item.tall ? 'gallery-item gallery-item--tall' : 'gallery-item'}>
              <button
                type="button"
                className="gallery-item-btn"
                style={{ animationDelay: `${Math.min(i * 45, 360)}ms` }}
                onClick={() => setOpenIndex(i)}
                aria-label={`Ampliar foto: ${item.label}`}
              >
                <Placeholder description={item.src} />
                <span className="gallery-item-info" aria-hidden="true">
                  <span className="gallery-item-label">{item.label}</span>
                  {item.illustrative && <span className="gallery-item-tag">ilustrativa</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {openIndex !== null && (
        <Lightbox
          items={visible}
          index={openIndex}
          onNavigate={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  )
}
