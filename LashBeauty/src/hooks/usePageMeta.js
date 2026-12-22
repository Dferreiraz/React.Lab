import { useEffect } from 'react'

/**
 * SEO sem bibliotecas: define o <title> e a meta description
 * de cada página.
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
