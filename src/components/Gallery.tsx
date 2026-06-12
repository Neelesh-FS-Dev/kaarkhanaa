import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryImage } from '../types'
import { img } from '../utils/images'
import { LazyImage } from './ui/LazyImage'
import { staggerContainer, staggerItem, viewportOnce, easeLuxe } from '../utils/motion'

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null)

  const close = useCallback(() => setActive(null), [])
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length],
  )
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length],
  )

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active, close, next, prev])

  return (
    <>
      <m.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4"
      >
        {images.map((image, i) => (
          <m.button
            key={`${image.src}-${i}`}
            variants={staggerItem}
            type="button"
            onClick={() => setActive(i)}
            className="group block w-full overflow-hidden break-inside-avoid bg-cream"
            aria-label={`View ${image.alt}`}
          >
            <div className="relative overflow-hidden">
              <LazyImage
                id={image.src}
                alt={image.alt}
                width={800}
                aspect={i % 3 === 0 ? 'aspect-4/5' : 'aspect-4/3'}
                imgClassName="transition-transform duration-[1.1s] ease-luxe group-hover:scale-[1.05]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {image.caption && (
                <span className="absolute bottom-0 left-0 right-0 translate-y-2 bg-linear-to-t from-ink/60 to-transparent p-4 text-left text-sm text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {image.caption}
                </span>
              )}
            </div>
          </m.button>
        ))}
      </m.div>

      <AnimatePresence>
        {active !== null && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Image gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full text-ivory/80 transition hover:bg-ivory/10 hover:text-ivory"
            >
              <X strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label="Previous image"
              className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center rounded-full text-ivory/80 transition hover:bg-ivory/10 hover:text-ivory md:left-8"
            >
              <ChevronLeft strokeWidth={1.5} className="h-7 w-7" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label="Next image"
              className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center rounded-full text-ivory/80 transition hover:bg-ivory/10 hover:text-ivory md:right-8"
            >
              <ChevronRight strokeWidth={1.5} className="h-7 w-7" />
            </button>

            <m.figure
              key={active}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: easeLuxe }}
              className="max-h-[88vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={img(images[active].src, 1600)}
                alt={images[active].alt}
                className="mx-auto max-h-[80vh] w-auto rounded-sm object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-ivory/70">
                {images[active].caption ?? images[active].alt}
                <span className="ml-2 text-ivory/40">
                  {active + 1} / {images.length}
                </span>
              </figcaption>
            </m.figure>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
