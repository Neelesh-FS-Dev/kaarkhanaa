/**
 * Builds responsive Unsplash image URLs from a photo id.
 * Keeps mock data terse while still delivering optimized, lazy-loadable imagery.
 */
const UNSPLASH_BASE = 'https://images.unsplash.com'

export function img(
  id: string,
  width = 1200,
  options: { quality?: number; height?: number } = {},
): string {
  if (!id) return ''
  if (id.startsWith('http://') || id.startsWith('https://') || id.startsWith('/') || id.startsWith('data:')) {
    return id
  }
  const { quality = 80, height } = options
  const params = new URLSearchParams({
    auto: 'format',
    fit: 'crop',
    w: String(width),
    q: String(quality),
  })
  if (height) params.set('h', String(height))
  return `${UNSPLASH_BASE}/${id}?${params.toString()}`
}

/** Low-quality blurred placeholder used while the full image loads. */
export function blurImg(id: string): string {
  if (!id) return ''
  if (id.startsWith('http://') || id.startsWith('https://') || id.startsWith('/') || id.startsWith('data:')) {
    // 1x1 transparent gif fallback for custom URLs
    return 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
  }
  return `${UNSPLASH_BASE}/${id}?auto=format&fit=crop&w=24&q=20&blur=40`
}
