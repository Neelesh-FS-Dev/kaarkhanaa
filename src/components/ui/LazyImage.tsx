import { useCallback, useState } from 'react'
import { img, blurImg } from '../../utils/images'
import { cn } from '../../utils/cn'

interface LazyImageProps {
  /** Unsplash photo id (no query string) */
  id: string
  alt: string
  width?: number
  /** Tailwind aspect-ratio class, e.g. "aspect-[4/5]" */
  aspect?: string
  className?: string
  imgClassName?: string
  /** Eager-load (e.g. hero / above-the-fold) */
  priority?: boolean
  sizes?: string
}

/**
 * Lazy-loaded, responsive image with a blur-up placeholder.
 * Uses native lazy loading plus a srcSet for crisp rendering across devices.
 */
export function LazyImage({
  id,
  alt,
  width = 1200,
  aspect,
  className,
  imgClassName,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false)

  // Cached images can finish loading before React attaches `onLoad`, leaving the
  // image stuck at opacity-0 (invisible). The ref callback catches that case.
  const imgRef = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete) setLoaded(true)
  }, [])

  return (
    <div
      className={cn('relative overflow-hidden bg-cream', aspect, className)}
      style={{
        backgroundImage: `url(${blurImg(id)})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <img
        ref={imgRef}
        src={img(id, width)}
        srcSet={`${img(id, Math.round(width / 2))} ${Math.round(width / 2)}w, ${img(id, width)} ${width}w, ${img(id, width * 2)} ${width * 2}w`}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-700 ease-luxe',
          loaded ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
      />
    </div>
  )
}
