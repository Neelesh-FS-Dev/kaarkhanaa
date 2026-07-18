import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { m } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Check, MapPin } from 'lucide-react'
import {
  CTASection,
  Gallery,
  ProjectCard,
  SectionHeading,
} from '../components'
import { useSEO } from '../hooks'
import { useSupabase } from '../context/SupabaseContext'
import { img } from '../utils/images'
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from '../utils/motion'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { getProjectBySlug, getRelatedProjects, loading } = useSupabase()
  const project = slug ? getProjectBySlug(slug) : undefined

  useSEO({
    title: project ? `${project.title} — ${project.category}` : 'Project',
    description: project?.summary,
    image: project ? img(project.coverImage, 1200) : undefined,
    path: `/projects/${slug ?? ''}`,
    type: 'article',
    jsonLd: project
      ? {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description: project.summary,
          locationCreated: project.location,
          dateCreated: String(project.year),
          creator: { '@type': 'Organization', name: 'Kaarkhanaa' },
        }
      : undefined,
  })

  if (!project) {
    if (loading) {
      return (
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-sand border-t-bronze" />
        </div>
      )
    }
    return <NotFound />
  }

  const related = getRelatedProjects(project, 3)
  const facts = [
    { label: 'Category', value: project.category },
    { label: 'Location', value: project.location },
    { label: 'Area', value: project.area },
    { label: 'Year', value: String(project.year) },
    { label: 'Client', value: project.client },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-ink">
        <m.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={img(project.coverImage, 2000)}
            srcSet={`${img(project.coverImage, 768)} 768w, ${img(project.coverImage, 1280)} 1280w, ${img(project.coverImage, 2000)} 2000w`}
            sizes="100vw"
            alt={project.title}
            className="h-full w-full object-cover"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/25 to-ink/30" />
        </m.div>

        <div className="container-x relative w-full pb-16 pt-36 md:pb-20">
          <m.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-ivory/70 transition hover:text-ivory"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              All Projects
            </Link>
            <span className="mt-6 block text-sm font-medium uppercase tracking-[0.16em] text-sand">
              {project.category}
            </span>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.05] text-ivory sm:text-5xl md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 flex items-center gap-2 text-ivory/75">
              <MapPin className="h-4 w-4" strokeWidth={1.5} />
              {project.location} · {project.area} · {project.year}
            </p>
          </m.div>
        </div>
      </section>

      {/* Overview + facts */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-7"
          >
            <p className="eyebrow mb-5">Overview</p>
            <p className="font-serif text-2xl leading-snug text-charcoal md:text-[1.7rem] md:leading-[1.4]">
              {project.summary}
            </p>
            <p className="mt-7 text-base leading-relaxed text-graphite md:text-lg">
              {project.description}
            </p>
          </m.div>

          <m.dl
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5 lg:pl-8"
          >
            {facts.map((f) => (
              <m.div
                key={f.label}
                variants={staggerItem}
                className="flex justify-between gap-6 border-t border-beige py-4"
              >
                <dt className="text-sm uppercase tracking-[0.12em] text-ash">{f.label}</dt>
                <dd className="text-right font-medium text-charcoal">{f.value}</dd>
              </m.div>
            ))}
          </m.dl>
        </div>
      </section>

      {/* Goals / Challenge / Solution */}
      <section className="bg-cream/50 py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-4"
          >
            <p className="eyebrow mb-5">Client Goals</p>
            <ul className="space-y-3.5">
              {project.goals.map((g) => (
                <li key={g} className="flex gap-3 text-graphite">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-bronze" strokeWidth={2} />
                  {g}
                </li>
              ))}
            </ul>
          </m.div>

          <m.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-10 lg:col-span-8"
          >
            <m.div variants={staggerItem}>
              <h3 className="font-serif text-2xl text-ink">The Challenge</h3>
              <p className="mt-4 text-base leading-relaxed text-graphite md:text-lg">
                {project.challenge}
              </p>
            </m.div>
            <m.div variants={staggerItem}>
              <h3 className="font-serif text-2xl text-ink">Our Solution</h3>
              <p className="mt-4 text-base leading-relaxed text-graphite md:text-lg">
                {project.solution}
              </p>
            </m.div>
          </m.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Gallery" title="Inside the project" className="mb-12" />
          <Gallery images={project.galleryImages} />
        </div>
      </section>

      {/* Before / After */}
      {project.beforeAfter && project.beforeAfter.length > 0 && (
        <section className="bg-charcoal py-20 text-ivory md:py-28">
          <div className="container-x">
            <SectionHeading
              eyebrow="Transformation"
              title="Before & after"
              description="Drag the handle to reveal the transformation."
              dark
              className="mb-12"
            />
            <div className="space-y-12">
              {project.beforeAfter.map((ba) => (
                <BeforeAfter key={ba.label} before={ba.before} after={ba.after} label={ba.label} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Materials */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Materials & Finishes" title="The material palette" className="mb-12" />
          <m.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-wrap gap-3"
          >
            {project.materials.map((material) => (
              <m.span
                key={material}
                variants={staggerItem}
                className="rounded-full border border-beige bg-cream/60 px-5 py-2.5 text-sm text-charcoal"
              >
                {material}
              </m.span>
            ))}
          </m.div>

          {project.testimonial && (
            <m.figure
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-16 max-w-3xl border-l-2 border-bronze pl-8"
            >
              <blockquote className="font-serif text-2xl leading-snug text-charcoal md:text-[1.7rem]">
                “{project.testimonial.quote}”
              </blockquote>
              <figcaption className="mt-5 text-sm text-graphite">
                <span className="font-medium text-ink">{project.testimonial.author}</span> ·{' '}
                {project.testimonial.relation}
              </figcaption>
            </m.figure>
          )}
        </div>
      </section>

      {/* Related */}
      <section className="bg-cream/50 py-20 md:py-28">
        <div className="container-x">
          <div className="flex items-end justify-between gap-8">
            <SectionHeading eyebrow="Keep Exploring" title="Related projects" />
            <Link
              to="/projects"
              className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-charcoal transition hover:text-bronze sm:inline-flex"
            >
              View all <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
          <m.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-14 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          >
            {related.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </m.div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

/** Interactive before/after image comparison slider. */
function BeforeAfter({
  before,
  after,
  label,
}: {
  before: string
  after: string
  label: string
}) {
  const [pos, setPos] = useState(50)
  return (
    <div>
      <div className="relative aspect-video w-full select-none overflow-hidden rounded-sm">
        <img
          src={img(after, 1600)}
          alt={`${label} — after`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 h-full overflow-hidden"
          style={{ width: `${pos}%` }}
        >
          <img
            src={img(before, 1600)}
            alt={`${label} — before`}
            className="absolute inset-0 h-full w-full max-w-none object-cover"
            style={{ width: `${(100 / pos) * 100}%` }}
          />
          <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-xs uppercase tracking-wide text-ivory backdrop-blur">
            Before
          </span>
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-ivory/80 px-3 py-1 text-xs uppercase tracking-wide text-ink backdrop-blur">
          After
        </span>
        <div
          className="pointer-events-none absolute inset-y-0"
          style={{ left: `calc(${pos}% - 1px)` }}
        >
          <div className="h-full w-0.5 bg-ivory/90" />
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-ink shadow-lg">
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
            <ArrowUpRight className="h-3.5 w-3.5 rotate-45" strokeWidth={2} />
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Reveal before and after for ${label}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-sm text-ivory/60">{label}</p>
    </div>
  )
}
