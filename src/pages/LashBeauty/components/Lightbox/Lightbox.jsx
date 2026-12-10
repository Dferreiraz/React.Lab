import { useEffect, useRef } from 'react'
import { useBodyLock } from '../../hooks/hooks.js'
import { IconClose, IconChevronL, IconChevronR } from '../Icons.jsx'
import Placeholder from '../Placeholder/Placeholder.jsx'
import './style.css'

/**
 * Lightbox acessível:
 * — ESC fecha, setas navegam (useEffect de keydown enquanto aberto);
 * — swipe horizontal no touch;
 * — scroll do body travado e foco inicial no botão de fechar;
 * — navegação circular (última → primeira).
 */
export default function Lightbox({ items, index, onNavigate, onClose }) {
  const closeRef = useRef(null)
  const touchX = useRef(null)
  const item = items[index]
  const total = items.length

  useBodyLock(true)

  const prev = () => onNavigate((index - 1 + total) % total)
  const next = () => onNavigate((index + 1) % total)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Foto ampliada: ${item.label}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const delta = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(delta) > 48) (delta > 0 ? prev() : next())
        touchX.current = null
      }}
    >
      <figure className="lightbox-figure" key={item.id}>
        <Placeholder description={item.src} className="img-placeholder--lightbox" />
        <figcaption className="lightbox-caption">
          <span>
            {item.label}
            {item.illustrative && <em> · foto ilustrativa</em>}
          </span>
          <span className="lightbox-counter" aria-hidden="true">
            {index + 1} / {total}
          </span>
        </figcaption>
      </figure>

      <button type="button" ref={closeRef} className="lightbox-btn lightbox-btn--close" onClick={onClose} aria-label="Fechar foto">
        <IconClose width={22} height={22} />
      </button>
      <button type="button" className="lightbox-btn lightbox-btn--prev" onClick={prev} aria-label="Foto anterior">
        <IconChevronL width={22} height={22} />
      </button>
      <button type="button" className="lightbox-btn lightbox-btn--next" onClick={next} aria-label="Próxima foto">
        <IconChevronR width={22} height={22} />
      </button>
    </div>
  )
}
