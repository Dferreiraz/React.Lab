import { cx } from '../../lib/styles'

/**
 * Mídia do projeto: renderiza a imagem real quando `src` é informado
 * (com proporção preservada via object-cover/contain) e mantém um
 * placeholder textual para quando a foto ainda não existe.
 */
export default function Placeholder({ src, alt, description, className = '', fit = 'cover' }) {
  if (src) {
    const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover'
    return (
      <img
        src={src}
        alt={alt || description || ''}
        loading="lazy"
        className={cx('h-full w-full', fitClass, className)}
      />
    )
  }

  return (
    <div
      className={cx(
        'flex h-full w-full flex-col items-center justify-center gap-[0.6rem] border-[1.5px] border-dashed border-lb-sand bg-lb-beige p-4 text-center text-lb-ink-soft',
        className,
      )}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className="flex-none text-lb-bronze opacity-85"
      >
        <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
        <circle cx="9" cy="10" r="1.6" />
        <path d="M4.5 17.5 10 13l3 2.5 3.5-3 3 2.5" />
      </svg>
      <span className="max-w-[24rem] text-[0.78rem] leading-[1.45]">{description}</span>
    </div>
  )
}
