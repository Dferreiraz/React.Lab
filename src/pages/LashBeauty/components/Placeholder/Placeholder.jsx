import './style.css'

/**
 * Placeholder de imagem — ocupa o lugar da foto real até que ela
 * seja enviada. Recebe a descrição do que deve aparecer ali
 * (vinda de data/images.js) e herda as dimensões do container
 * (aspect-ratio/max-height), mantendo o layout intacto.
 */
export default function Placeholder({ description, className = '' }) {
  return (
    <div className={`img-placeholder ${className}`}>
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
      >
        <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
        <circle cx="9" cy="10" r="1.6" />
        <path d="M4.5 17.5 10 13l3 2.5 3.5-3 3 2.5" />
      </svg>
      <span>{description}</span>
    </div>
  )
}
