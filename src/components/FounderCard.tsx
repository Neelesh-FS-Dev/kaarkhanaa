import { m } from 'framer-motion'
import { useSupabase } from '../context/SupabaseContext'
import { LazyImage } from './ui/LazyImage'
import { Button } from './ui/Button'
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../utils/motion'

/** Founder introduction block used on the Home page. */
export function FounderCard() {
  const { founder } = useSupabase()
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <m.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative"
      >
        <LazyImage
          id={founder.portrait}
          alt={`${founder.name}, ${founder.role}`}
          width={900}
          aspect="aspect-4/5"
          className="rounded-sm"
          sizes="(max-width: 1024px) 100vw, 45vw"
        />
        <div className="absolute -bottom-6 -right-4 hidden rounded-sm bg-ivory p-6 shadow-[0_30px_70px_-40px_rgba(28,25,23,0.5)] sm:block lg:-right-8">
          <p className="font-serif text-4xl text-ink">11+</p>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-bronze">
            Years of craft
          </p>
        </div>
      </m.div>

      <m.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <m.p variants={staggerItem} className="eyebrow mb-4">
          The Founder
        </m.p>
        <m.h2 variants={staggerItem} className="text-3xl sm:text-4xl md:text-[2.75rem]">
          {founder.name}
        </m.h2>
        <m.p variants={staggerItem} className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-bronze">
          {founder.role}
        </m.p>

        <m.p variants={staggerItem} className="mt-7 text-base leading-relaxed text-graphite md:text-lg">
          {founder.bio[0]}
        </m.p>
        <m.p variants={staggerItem} className="mt-4 text-base leading-relaxed text-graphite">
          {founder.bio[1]}
        </m.p>

        <m.div variants={staggerItem} className="mt-8">
          <Button to="/about" variant="outline" withArrow>
            Read Aditi’s Story
          </Button>
        </m.div>
      </m.div>
    </div>
  )
}
