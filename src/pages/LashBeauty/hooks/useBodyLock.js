import { useEffect } from 'react'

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
