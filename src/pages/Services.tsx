import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Clock } from 'lucide-react'
import {
  Button,
  CTASection,
  LazyImage,
  SectionHeading,
} from '../components'
import { useSEO } from '../hooks'
import { services } from '../data'
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from '../utils/motion'

export default function Services() {
  useSEO({
    title: 'Services — What We Offer',
    description:
      'Residential & commercial interiors, space planning, turnkey execution, renovation, and custom furniture — a complete spectrum of interior design services from Kaarkhanaa.',
    path: '/services',
  })

  // Scroll to a service if the URL contains a hash (e.g. /services#turnkey-execution)
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.replace('#', ''))
    if (el) {
      const t = window.setTimeout(
        () => el.scrollIntoView({ behavior: 'smooth', block: 'start' }),
        300,
      )
      return () => window.clearTimeout(t)
    }
  }, [hash])

  return (
    <>
      {/* Header */}
      <section className="bg-ivory pt-36 pb-16 md:pt-44 md:pb-20">
        <div className="container-x">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.p variants={staggerItem} className="eyebrow mb-5">
              Our Services
            </motion.p>
            <motion.h1
              variants={staggerItem}
              className="font-serif text-4xl leading-[1.1] sm:text-5xl md:text-6xl"
            >
              Everything your space needs, under one studio
            </motion.h1>
            <motion.p variants={staggerItem} className="mt-7 text-lg leading-relaxed text-graphite">
              From the first conversation to the final styled handover, we offer a
              complete, founder-led design service — so your project stays cohesive,
              accountable, and beautifully executed.
            </motion.p>
          </motion.div>

          {/* Quick index */}
          <motion.div
            variants={staggerContainer(0.05)}
            initial="hidden"
            animate="visible"
            className="mt-12 flex flex-wrap gap-3"
          >
            {services.map((s) => (
              <motion.a
                key={s.id}
                variants={staggerItem}
                href={`#${s.slug}`}
                className="rounded-full border border-beige bg-cream/50 px-5 py-2.5 text-sm text-charcoal transition-colors hover:border-bronze hover:text-bronze"
              >
                {s.title}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Detailed services */}
      <div className="bg-ivory">
        {services.map((service, i) => (
          <section
            key={service.id}
            id={service.slug}
            className={`scroll-mt-28 py-16 md:py-24 ${i % 2 === 1 ? 'bg-cream/50' : 'bg-ivory'}`}
          >
            <div className="container-x">
              <div
                className={`grid items-start gap-12 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                {/* Image */}
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="lg:sticky lg:top-28"
                >
                  <LazyImage
                    id={service.image}
                    alt={service.title}
                    width={1000}
                    aspect="aspect-[4/3]"
                    className="rounded-sm"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>

                {/* Content */}
                <motion.div
                  variants={staggerContainer(0.1)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  <motion.span variants={staggerItem} className="font-serif text-sm text-bronze">
                    {String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                  </motion.span>
                  <motion.h2 variants={staggerItem} className="mt-3 text-3xl md:text-4xl">
                    {service.title}
                  </motion.h2>
                  <motion.p variants={staggerItem} className="mt-3 text-base font-medium text-bronze">
                    {service.tagline}
                  </motion.p>
                  <motion.p variants={staggerItem} className="mt-5 text-base leading-relaxed text-graphite md:text-lg">
                    {service.overview}
                  </motion.p>

                  {/* Process */}
                  <motion.div variants={staggerItem} className="mt-9">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ash">
                      Our Process
                    </h3>
                    <ol className="mt-5 space-y-5">
                      {service.process.map((step, si) => (
                        <li key={step.title} className="flex gap-4">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-bronze/40 text-sm font-medium text-bronze">
                            {si + 1}
                          </span>
                          <div>
                            <p className="font-medium text-ink">{step.title}</p>
                            <p className="mt-1 text-sm leading-relaxed text-graphite">
                              {step.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </motion.div>

                  {/* Deliverables + timeline */}
                  <motion.div variants={staggerItem} className="mt-9 grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ash">
                        Deliverables
                      </h3>
                      <ul className="mt-5 space-y-2.5">
                        {service.deliverables.map((d) => (
                          <li key={d} className="flex gap-2.5 text-sm text-graphite">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" strokeWidth={2} />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ash">
                        Typical Timeline
                      </h3>
                      <p className="mt-5 flex items-center gap-2.5 text-sm text-graphite">
                        <Clock className="h-4 w-4 text-bronze" strokeWidth={1.5} />
                        {service.timeline}
                      </p>
                      <div className="mt-8">
                        <Button to="/contact" variant="outline" className="text-sm" withArrow>
                          Enquire about this service
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* How we work band */}
      <section className="bg-charcoal py-20 text-ivory md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="How We Work"
            title="A clear, collaborative path from idea to handover"
            dark
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: 'Consult', body: 'A relaxed conversation about your space, needs, and budget.' },
              { step: 'Design', body: 'Concepts, 3D visuals, and material palettes refined with you.' },
              { step: 'Build', body: 'Procurement, on-site execution, and rigorous quality control.' },
              { step: 'Reveal', body: 'Final styling and a clean, documented, move-in-ready handover.' },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-ivory/12 bg-ivory/[0.03] p-7"
              >
                <span className="font-serif text-sm text-sand">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-xl text-ivory">{s.step}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/65">{s.body}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-14 flex justify-center">
            <Button to="/contact" variant="light" withArrow>
              Start Your Project
            </Button>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Not sure where to start?"
        title="Tell us about your space — we’ll guide you from there"
        description="Every great project begins with a conversation. Share a few details and we’ll recommend the right service for your needs."
      />
    </>
  )
}
