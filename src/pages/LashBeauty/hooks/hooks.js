import { useEffect } from 'react'

/**
 * SEO sem bibliotecas: define o <title> e a meta description
 * de cada página. É um efeito colateral legítimo (muda o DOM
 * fora do React), por isso vive num useEffect.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title
    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', 'description')
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', description)
    }
  }, [title, description])
}

/** true quando a usuária prefere menos movimento. */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Trava o scroll do body enquanto `locked` for true (menu, lightbox). */
export function useBodyLock(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [locked])
}
