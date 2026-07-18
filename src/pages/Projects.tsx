import { useMemo, useState } from 'react'
import { m, AnimatePresence, LayoutGroup } from 'framer-motion'
import {
  CTASection,
  FilterBar,
  ProjectCard,
} from '../components'
import { useSEO } from '../hooks'
import { useSupabase } from '../context/SupabaseContext'
import { projectCategories, type ProjectFilter } from '../data/projects'
import { staggerContainer, staggerItem } from '../utils/motion'

export default function Projects() {
  const { projects } = useSupabase()

  useSEO({
    title: 'Projects — Our Portfolio',
    description:
      'Explore Kaarkhanaa’s portfolio of interior design projects — luxury villas, residences, apartments, offices, and commercial spaces across Delhi NCR, Rajasthan & Maharashtra.',
    path: '/projects',
  })

  const [filter, setFilter] = useState<ProjectFilter>('All')

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length }
    for (const cat of projectCategories) {
      if (cat === 'All') continue
      c[cat] = projects.filter((p) => p.category === cat).length
    }
    return c
  }, [projects])

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects],
  )

  return (
    <>
      {/* Header */}
      <section className="bg-ivory pt-36 pb-12 md:pt-44 md:pb-16">
        <div className="container-x">
          <m.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="eyebrow mb-5">Portfolio</p>
            <h1 className="font-serif text-4xl leading-[1.1] sm:text-5xl md:text-6xl">
              Spaces we’ve shaped
            </h1>
            <p className="mt-7 text-lg leading-relaxed text-graphite">
              A curated selection of homes, villas, and workplaces across India. Filter
              by category to explore the breadth of our work.
            </p>
          </m.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="bg-ivory pb-24 md:pb-32">
        <div className="container-x">
          <div className="sticky top-18 z-30 -mx-6 mb-12 border-y border-beige bg-ivory/90 px-6 py-4 backdrop-blur-md md:top-20 md:mx-0 md:rounded-full md:border md:px-6">
            <FilterBar active={filter} onChange={setFilter} counts={counts} />
          </div>

          <LayoutGroup>
            <m.div
              layout
              variants={staggerContainer(0.08)}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((project) => (
                  <m.div
                    key={project.id}
                    layout
                    variants={staggerItem}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
                  >
                    <ProjectCard project={project} />
                  </m.div>
                ))}
              </AnimatePresence>
            </m.div>
          </LayoutGroup>

          {filtered.length === 0 && (
            <p className="py-20 text-center text-graphite">
              No projects in this category yet — please check back soon.
            </p>
          )}
        </div>
      </section>

      <CTASection />
    </>
  )
}
