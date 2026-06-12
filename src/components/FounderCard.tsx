import { motion } from 'framer-motion'
import { founder } from '../data/founder'
import { LazyImage } from './ui/LazyImage'
import { Button } from './ui/Button'
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../utils/motion'

/** Founder introduction block used on the Home page. */
export function FounderCard() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <motion.div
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
          aspect="aspect-[4/5]"
          className="rounded-sm"
          sizes="(max-width: 1024px) 100vw, 45vw"
        />
        <div className="absolute -bottom-6 -right-4 hidden rounded-sm bg-ivory p-6 shadow-[0_30px_70px_-40px_rgba(28,25,23,0.5)] sm:block lg:-right-8">
          <p className="font-serif text-4xl text-ink">11+</p>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-bronze">
            Years of craft
          </p>
        </div>
      </motion.div>

      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <motion.p variants={staggerItem} className="eyebrow mb-4">
          The Founder
        </motion.p>
        <motion.h2 variants={staggerItem} className="text-3xl sm:text-4xl md:text-[2.75rem]">
          {founder.name}
        </motion.h2>
        <motion.p variants={staggerItem} className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-bronze">
          {founder.role}
        </motion.p>

        <motion.p variants={staggerItem} className="mt-7 text-base leading-relaxed text-graphite md:text-lg">
          {founder.bio[0]}
        </motion.p>
        <motion.p variants={staggerItem} className="mt-4 text-base leading-relaxed text-graphite">
          {founder.bio[1]}
        </motion.p>

        <motion.div variants={staggerItem} className="mt-8">
          <Button to="/about" variant="outline" withArrow>
            Read Aditi’s Story
          </Button>
        </motion.div>
      </motion.div>
    </div>
  )
}
