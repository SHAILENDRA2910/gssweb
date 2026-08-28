import { useEffect } from 'react'

/** Tiny className joiner. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

/** Sets document title + meta description per route (SPA-friendly SEO). */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} — Gold Squirrel Studio`
    if (description) {
      let el = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      if (!el) {
        el = document.createElement('meta')
        el.name = 'description'
        document.head.appendChild(el)
      }
      el.content = description
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [title, description])
}
