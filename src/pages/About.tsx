import { motion } from 'framer-motion'
import { Award, Compass, Eye, HandHeart, Leaf, Sparkles } from 'lucide-react'
import {
  Button,
  CTASection,
  LazyImage,
  SectionHeading,
  StatsSection,
} from '../components'
import { useSEO } from '../hooks'
import { founder } from '../data'
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from '../utils/motion'

const journey = [
  { year: '2014', title: 'The studio is founded', body: 'Aditi Jain establishes Kaarkhanaa in Gurgaon with a single residential commission and a clear philosophy.' },
  { year: '2017', title: 'Expanding to commercial', body: 'The studio takes on its first office fit-outs, bringing residential warmth to the workplace.' },
  { year: '2020', title: 'Across three states', body: 'Projects extend into Rajasthan and Maharashtra, deepening our work with regional craft and materials.' },
  { year: '2023', title: 'Editorial recognition', body: 'Featured in leading design publications for a body of work defined by restraint and material honesty.' },
  { year: '2025', title: '150+ spaces delivered', body: 'A milestone of more than 150 completed homes and offices, still founder-led on every project.' },
]

const whyChoose = [
  { icon: Compass, title: 'Founder-led, every project', body: 'Aditi remains personally involved from first sketch to final styling — you work directly with the principal designer.' },
  { icon: Sparkles, title: 'Editorial design sensibility', body: 'Spaces that are magazine-worthy yet entirely liveable, balancing beauty with the realities of daily life.' },
  { icon: HandHeart, title: 'Craft & relationships', body: 'We collaborate with India’s finest artisans and treat every client relationship as a long-term partnership.' },
  { icon: Leaf, title: 'Honest, lasting materials', body: 'Natural, locally sourced materials chosen to age gracefully and reduce environmental impact.' },
  { icon: Award, title: 'Uncompromising execution', body: 'Transparent budgets, disciplined project management, and a finish quality we stake our name on.' },
  { icon: Eye, title: 'A considered point of view', body: 'We design from the inside out — function first, then beauty, never one at the expense of the other.' },
]

export default function About() {
  useSEO({
    title: 'About — Our Story & Philosophy',
    description:
      'Meet Aditi Jain and the philosophy behind Kaarkhanaa — a founder-led interior design studio crafting thoughtful, enduring homes and offices across India.',
    path: '/about',
  })

  return (
    <>
      {/* Hero */}
      <section className="bg-ivory pt-36 pb-16 md:pt-44 md:pb-20">
        <div className="container-x">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.p variants={staggerItem} className="eyebrow mb-5">
              About the Studio
            </motion.p>
            <motion.h1
              variants={staggerItem}
              className="font-serif text-4xl leading-[1.1] sm:text-5xl md:text-6xl"
            >
              Design as an act of care
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="mt-7 text-lg leading-relaxed text-graphite"
            >
              Kaarkhanaa — meaning “workshop” — is a founder-led interior design studio
              based in Gurgaon. We believe a well-designed space should feel as good as
              it looks, and we’ve spent over a decade proving it across more than 150
              homes and offices.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Founder portrait + story */}
      <section className="bg-ivory pb-20 md:pb-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-28">
              <LazyImage
                id={founder.portrait}
                alt={`${founder.name}, ${founder.role}`}
                width={900}
                aspect="aspect-[4/5]"
                className="rounded-sm"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="mt-6">
                <p className="font-serif text-2xl text-ink">{founder.name}</p>
                <p className="mt-1 text-sm font-medium uppercase tracking-[0.14em] text-bronze">
                  {founder.role}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-graphite">
                  {founder.credentials.map((c) => (
                    <li key={c} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-bronze" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-7"
          >
            <motion.h2 variants={staggerItem} className="text-3xl md:text-4xl">
              The founder’s story
            </motion.h2>
            <div className="mt-7 space-y-5">
              {founder.bio.map((para, i) => (
                <motion.p
                  key={i}
                  variants={staggerItem}
                  className="text-base leading-relaxed text-graphite md:text-[1.05rem]"
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-charcoal py-20 text-ivory md:py-28">
        <div className="container-x grid gap-14 md:grid-cols-2 md:gap-20">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <p className="eyebrow text-sand">Our Mission</p>
            <p className="mt-5 font-serif text-2xl leading-snug text-ivory md:text-[1.9rem] md:leading-[1.35]">
              To craft spaces that elevate everyday life — thoughtful, functional, and
              beautiful homes and workplaces that feel unmistakably personal.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <p className="eyebrow text-sand">Our Vision</p>
            <p className="mt-5 font-serif text-2xl leading-snug text-ivory md:text-[1.9rem] md:leading-[1.35]">
              To be India’s most trusted founder-led design studio — known for restraint,
              craft, and interiors that grow more beautiful with the years.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Design Philosophy"
            title="Three principles guide every project"
            description="Our work is grounded in a consistent, considered point of view."
          />
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-14 grid gap-10 md:grid-cols-3"
          >
            {founder.philosophy.map((p, i) => (
              <motion.div key={p.title} variants={staggerItem} className="border-t border-beige pt-7">
                <span className="font-serif text-sm text-bronze">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-2xl text-ink">{p.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-graphite">{p.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="bg-cream/50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Journey"
            title="A decade of considered growth"
          />
          <motion.ol
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-14 space-y-0"
          >
            {journey.map((step) => (
              <motion.li
                key={step.year}
                variants={staggerItem}
                className="grid gap-4 border-t border-beige py-8 md:grid-cols-12 md:gap-8"
              >
                <span className="font-serif text-3xl text-bronze md:col-span-2">{step.year}</span>
                <h3 className="font-serif text-xl text-ink md:col-span-4">{step.title}</h3>
                <p className="text-graphite md:col-span-6">{step.body}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Clients Choose Us"
            title="The Kaarkhanaa difference"
            align="center"
            className="mx-auto"
          />
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {whyChoose.map(({ icon: Icon, title, body }) => (
              <motion.div key={title} variants={staggerItem}>
                <Icon className="h-8 w-8 text-bronze" strokeWidth={1.25} />
                <h3 className="mt-5 font-serif text-xl text-ink">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-graphite">{body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-charcoal py-20 text-ivory md:py-24">
        <div className="container-x">
          <StatsSection dark />
          <div className="mt-14 flex justify-center">
            <Button
              to="/projects"
              variant="outline"
              withArrow
              className="border-ivory/30 text-ivory hover:bg-ivory hover:text-ink"
            >
              See Our Work
            </Button>
          </div>
        </div>
      </section>

      <CTASection
        title="Let’s create something enduring together"
        description="Whether it’s a family home or a growing workplace, we’d love to hear what you’re dreaming of."
      />
    </>
  )
}
