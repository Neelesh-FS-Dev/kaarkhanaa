import { useEffect } from 'react'
import { useSupabase } from '../context/SupabaseContext'

interface SEOOptions {
  title?: string
  description?: string
  image?: string
  /** Path only, e.g. "/projects" */
  path?: string
  type?: 'website' | 'article'
  /** Optional JSON-LD structured data object injected for this page */
  jsonLd?: Record<string, unknown>
  /** Set true for pages that should not be indexed (e.g. 404). */
  noindex?: boolean
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Imperatively manages document <title>, meta tags, canonical link, and
 * optional JSON-LD per route. Lightweight alternative to react-helmet.
 */
export function useSEO({
  title,
  description,
  image = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
  path = '/',
  type = 'website',
  jsonLd,
  noindex = false,
}: SEOOptions) {
  const { site } = useSupabase()
  const activeDescription = description || site.description

  // Serialize so a fresh object literal each render doesn't re-run the effect.
  const jsonLdStr = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${site.name}`
      : `${site.name} — ${site.tagline}`
    const url = `${site.url}${path}`

    document.title = fullTitle

    setMeta('meta[name="description"]', 'name', 'description', activeDescription)
    setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex,follow' : 'index,follow')
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', activeDescription)
    setMeta('meta[property="og:image"]', 'property', 'og:image', image)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setMeta('meta[property="og:type"]', 'property', 'og:type', type)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', activeDescription)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image)

    // Canonical
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    // Per-page JSON-LD
    let script: HTMLScriptElement | null = null
    if (jsonLdStr) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-page-ld', 'true')
      script.textContent = jsonLdStr
      document.head.appendChild(script)
    }

    return () => {
      if (script && script.parentNode) script.parentNode.removeChild(script)
    }
  }, [title, description, image, path, type, jsonLdStr, noindex])
}
