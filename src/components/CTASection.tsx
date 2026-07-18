import { m } from 'framer-motion'
import { LazyImage } from './ui/LazyImage'
import { Button } from './ui/Button'
import { fadeUp, viewportOnce } from '../utils/motion'
import { useSupabase } from '../context/SupabaseContext'

interface CTASectionProps {
  eyebrow?: string
  title?: string
  description?: string
  image?: string
}

export function CTASection({
  eyebrow = 'Let’s begin',
  title = 'Ready to design a space you’ll love coming home to?',
  description = 'Tell us about your home or workspace. We’ll arrange a consultation with Aditi to explore how Kaarkhanaa can bring your vision to life.',
  image = 'photo-1600607687939-ce8a6c25118c',
}: CTASectionProps) {
  const { site } = useSupabase()
  return (
    <section className="relative overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0">
        <LazyImage
          id={image}
          alt="Beautifully designed interior by Kaarkhanaa"
          width={1800}
          className="h-full w-full"
          imgClassName="opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-ink/40" />
      </div>

      <m.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="container-x relative py-24 md:py-32"
      >
        <p className="eyebrow text-sand">{eyebrow}</p>
        <h2 className="mt-5 max-w-3xl text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
          {title}
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70 md:text-lg">
          {description}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button to="/contact" variant="light" withArrow>
            Book a Consultation
          </Button>
          <Button href={site.whatsapp} variant="outline" className="border-ivory/30 text-ivory hover:bg-ivory hover:text-ink">
            Chat on WhatsApp
          </Button>
        </div>
      </m.div>
    </section>
  )
}
