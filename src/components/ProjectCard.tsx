import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../types'
import { img, blurImg } from '../utils/images'
import { staggerItem } from '../utils/motion'
import { cn } from '../utils/cn'

interface ProjectCardProps {
  project: Project
  /** Taller cards for masonry variety */
  tall?: boolean
  className?: string
}

export function ProjectCard({ project, tall = false, className }: ProjectCardProps) {
  return (
    <motion.article variants={staggerItem} className={cn('group', className)}>
      <Link to={`/projects/${project.slug}`} className="block">
        <div
          className={cn(
            'relative overflow-hidden bg-cream',
            tall ? 'aspect-[3/4]' : 'aspect-[4/3]',
          )}
          style={{
            backgroundImage: `url(${blurImg(project.coverImage)})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <img
            src={img(project.coverImage, 900)}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-charcoal backdrop-blur">
            {project.category}
          </span>
          <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-ivory text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl text-ink transition-colors duration-300 group-hover:text-bronze md:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-graphite">{project.location}</p>
          </div>
          <span className="shrink-0 pt-1 text-sm text-ash">{project.year}</span>
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-graphite/90">
          {project.summary}
        </p>
      </Link>
    </motion.article>
  )
}
