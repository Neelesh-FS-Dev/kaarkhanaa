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
  return `${UNSPLASH_BASE}/${id}?auto=format&fit=crop&w=24&q=20&blur=40`
}
