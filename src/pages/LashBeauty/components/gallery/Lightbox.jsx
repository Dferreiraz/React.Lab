import { useEffect, useRef } from 'react'
import { useBodyLock } from '../../hooks'
import { IconClose, IconChevronL, IconChevronR } from '../Icons'
import Placeholder from './Placeholder'

/**
 * Lightbox acessível:
 * — ESC fecha, setas navegam;
 * — Tab fica preso dentro do diálogo;
 * — swipe horizontal no touch;
 * — scroll do body travado e foco inicial no botão de fechar;
 * — navegação circular (última → primeira).
 */
export default function Lightbox({ items, index, onNavigate, onClose }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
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
      if (e.key === 'Tab') {
        const nodes = dialogRef.current?.querySelectorAll(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        )
        if (!nodes || nodes.length === 0) return
        const list = Array.from(nodes)
        const first = list[0]
        const last = list[list.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[800] flex animate-lb-fade items-center justify-center bg-[rgba(24,19,15,0.94)] px-4 pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-14 motion-reduce:animate-none"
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
        if (Math.abs(delta) > 48) delta > 0 ? prev() : next()
        touchX.current = null
      }}
    >
      <figure
        key={item.id}
        className="grid max-h-full w-[min(100%,56rem)] animate-lb-fig gap-3 motion-reduce:animate-none"
      >
        <Placeholder
          src={item.src}
          alt={item.alt}
          fit="contain"
          className="aspect-[16/10] max-h-[calc(100vh-11rem)] rounded-[5px]"
        />
        <figcaption className="flex items-center justify-between gap-4 text-[0.85rem] text-lb-cream/85">
          <span>
            {item.label}
            {item.illustrative && (
              <em className="text-[0.75rem] not-italic text-lb-nude/80"> · foto ilustrativa</em>
            )}
          </span>
          <span className="tabular-nums tracking-[0.14em] text-lb-cream/55" aria-hidden="true">
            {index + 1} / {total}
          </span>
        </figcaption>
      </figure>

      <button
        type="button"
        ref={closeRef}
        className="absolute right-[0.9rem] top-[calc(0.9rem+env(safe-area-inset-top))] grid h-12 w-12 place-items-center rounded-full border border-lb-cream/15 bg-lb-cream/5 text-lb-cream transition-all hover:scale-105 hover:bg-lb-cream/15"
        onClick={onClose}
        aria-label="Fechar foto"
      >
        <IconClose width={22} height={22} />
      </button>
      <button
        type="button"
        className="absolute bottom-[calc(1rem+env(safe-area-inset-bottom))] left-[0.65rem] grid h-12 w-12 place-items-center rounded-full border border-lb-cream/15 bg-lb-cream/5 text-lb-cream transition-all hover:scale-105 hover:bg-lb-cream/15 md:bottom-auto md:left-5 md:top-1/2 md:-translate-y-1/2"
        onClick={prev}
        aria-label="Foto anterior"
      >
        <IconChevronL width={22} height={22} />
      </button>
      <button
        type="button"
        className="absolute bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[0.65rem] grid h-12 w-12 place-items-center rounded-full border border-lb-cream/15 bg-lb-cream/5 text-lb-cream transition-all hover:scale-105 hover:bg-lb-cream/15 md:bottom-auto md:right-5 md:top-1/2 md:-translate-y-1/2"
        onClick={next}
        aria-label="Próxima foto"
      >
        <IconChevronR width={22} height={22} />
      </button>
    </div>
  )
}
