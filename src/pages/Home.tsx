import { m } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import {
  Button,
  CTASection,
  FounderCard,
  ProjectCard,
  SectionHeading,
  StatsSection,
  TestimonialCard,
} from '../components'
import { useSEO } from '../hooks'
import { useSupabase } from '../context/SupabaseContext'
import { img } from '../utils/images'
import {
  easeLuxe,
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from '../utils/motion'

const HERO_IMAGE = 'photo-1618221195710-dd6b41faaea6'

export default function Home() {
  const { getFeaturedProjects, services, site, testimonials } = useSupabase()
  
  useSEO({
    description:
      'Kaarkhanaa by Aditi Jain — a premium, founder-led interior design studio crafting thoughtfully designed homes and offices. 150+ projects across Delhi NCR, Rajasthan & Maharashtra.',
    path: '/',
  })

  const featured = getFeaturedProjects(6)

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative flex min-h-svh items-end overflow-hidden bg-ink">
        <m.div
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: easeLuxe }}
          className="absolute inset-0"
        >
          <img
            src={img(HERO_IMAGE, 2000)}
            srcSet={`${img(HERO_IMAGE, 768)} 768w, ${img(HERO_IMAGE, 1280)} 1280w, ${img(HERO_IMAGE, 2000)} 2000w`}
            sizes="100vw"
            alt="A thoughtfully designed living space by Kaarkhanaa"
            className="h-full w-full object-cover"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/30 to-ink/40" />
        </m.div>

        <div className="container-x relative w-full pb-20 pt-36 md:pb-28">
          <m.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer(0.14, 0.3)}
            className="max-w-4xl"
          >
            <m.p variants={staggerItem} className="eyebrow text-sand">
              Interior Design Studio · Est. 2014 · Gurgaon
            </m.p>
            <m.h1
              variants={staggerItem}
              className="mt-6 font-serif text-[2.6rem] leading-[1.05] text-ivory sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              Thoughtfully Designed
              <br />
              <span className="italic text-sand">Homes &amp; Offices</span>
            </m.h1>
            <m.p
              variants={staggerItem}
              className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/75"
            >
              Kaarkhanaa is a founder-led studio by Aditi Jain, crafting elegant,
              functional spaces where beauty and everyday life live in harmony.
            </m.p>
            <m.div
              variants={staggerItem}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button to="/projects" variant="light" withArrow>
                View Projects
              </Button>
              <Button
                to="/contact"
                variant="outline"
                className="border-ivory/40 text-ivory hover:bg-ivory hover:text-ink"
              >
                Book Consultation
              </Button>
            </m.div>
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-8 right-6 hidden items-center gap-3 text-ivory/60 md:flex lg:right-20"
        >
          <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
          <m.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
          </m.span>
        </m.div>
      </section>

      {/* ---------------------------------------------------------------- Intro + Stats */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="eyebrow mb-5">A studio built on intention</p>
            <p className="font-serif text-2xl leading-snug text-charcoal sm:text-3xl md:text-[2.1rem] md:leading-[1.3]">
              For over a decade, we’ve shaped homes and workplaces that feel
              considered in every detail — composed around the people who live and
              work within them.
            </p>
          </m.div>

          <StatsSection className="mt-16 border-t border-beige pt-16 md:mt-20 md:pt-20" />
        </div>
      </section>

      {/* ---------------------------------------------------------------- Featured Projects */}
      <section className="bg-cream/50 py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title="A portfolio of considered spaces"
              description="A glimpse into recent residences, villas, and workplaces — each shaped around a distinct way of living."
            />
            <Button to="/projects" variant="ghost" withArrow className="shrink-0 self-start md:self-end">
              All Projects
            </Button>
          </div>

          <m.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-14 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          >
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </m.div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Founder */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <FounderCard />
        </div>
      </section>

      {/* ---------------------------------------------------------------- Services */}
      <section className="bg-charcoal py-20 text-ivory md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="What We Do"
            title="Services, end to end"
            description="From a single room to a turnkey home or office, we offer a complete spectrum of interior design services under one studio."
            dark
            className="max-w-2xl"
          />
          <m.div
            variants={staggerContainer(0.09)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service, i) => (
              <ServiceCardDark key={service.id} service={service} index={i} />
            ))}
          </m.div>
          <div className="mt-14">
            <Button
              to="/services"
              variant="outline"
              withArrow
              className="border-ivory/30 text-ivory hover:bg-ivory hover:text-ink"
            >
              Explore All Services
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Testimonials */}
      <section className="bg-cream/50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="In Their Words"
            title="Loved by the people who live in them"
            description="Our greatest measure of success is a client who feels truly at home."
            align="center"
            className="mx-auto"
          />
          <m.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </m.div>
          <p className="mt-10 text-center text-sm text-graphite">
            Serving discerning clients across {site.regions.join(', ')}.
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- CTA */}
      <CTASection />
    </>
  )
}

/**
 * Service card rendered for the dark home section — a lighter inline variant
 * tuned for the charcoal background.
 */
function ServiceCardDark({ service, index }: { service: import('../types').Service; index: number }) {
  return (
    <m.div variants={staggerItem} className="border-t border-ivory/15 pt-7">
      <span className="font-serif text-sm text-sand">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className="mt-4 font-serif text-2xl text-ivory">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ivory/65">{service.tagline}</p>
    </m.div>
  )
}
